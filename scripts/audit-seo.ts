import fs from "node:fs";
import path from "node:path";
import { ROOT_DIR, SITE_ORIGIN, collectHtmlFiles, htmlPathToCanonicalUrl } from "./lib.ts";

interface AuditIssue {
  file: string;
  message: string;
}

function extractTagContent(html: string, regex: RegExp): string[] {
  const matches: string[] = [];
  for (const m of html.matchAll(regex)) {
    matches.push((m[1] ?? "").trim());
  }
  return matches;
}

function main() {
  const htmlFiles = collectHtmlFiles();
  const issues: AuditIssue[] = [];
  const seenTitles = new Map<string, string>();
  const indexableCanonicals = new Set<string>();

  for (const file of htmlFiles) {
    const html = fs.readFileSync(path.join(ROOT_DIR, file), "utf8");
    const is404 = file === "404.html";

    // 1. Title check
    const titles = extractTagContent(html, /<title[^>]*>([\s\S]*?)<\/title>/gi);
    if (titles.length !== 1 || !titles[0]) {
      issues.push({ file, message: `Missing or multiple <title> tags (found ${titles.length})` });
    } else {
      const prev = seenTitles.get(titles[0]);
      if (prev) {
        issues.push({ file, message: `Duplicate <title> "${titles[0]}" also used in ${prev}` });
      }
      seenTitles.set(titles[0], file);
    }

    // 2. Meta description check & Brand keywords (TDK) check
    const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
    if (!descMatch || !descMatch[1].trim()) {
      issues.push({ file, message: "Missing or empty meta description" });
    }
    if ((file.startsWith("airport/") || file.startsWith("review/")) && file !== "review/index.html") {
      const kwMatch = html.match(/<meta\s+name=["']keywords["']\s+content=["']([^"']*)["']/i);
      if (!kwMatch || !kwMatch[1].trim()) {
        issues.push({ file, message: "Missing or empty meta keywords (TDK)" });
      }
    }

    // 3. Exactly one H1
    const h1Matches = extractTagContent(html, /<h1[^>]*>([\s\S]*?)<\/h1>/gi);
    if (h1Matches.length !== 1 || !h1Matches[0].replace(/<[^>]+>/g, "").trim()) {
      issues.push({ file, message: `Expected exactly 1 non-empty <h1>, found ${h1Matches.length}` });
    }

    // 4. Robots meta
    const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i);
    if (!robotsMatch || !robotsMatch[1].trim()) {
      issues.push({ file, message: "Missing meta robots tag" });
    } else if (is404 && !robotsMatch[1].toLowerCase().includes("noindex")) {
      issues.push({ file, message: "404.html must specify noindex" });
    }

    // 5. Canonical check (non-404 pages)
    const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i);
    if (!is404) {
      const expected = htmlPathToCanonicalUrl(file);
      if (!canonicalMatch || canonicalMatch[1] !== expected) {
        issues.push({
          file,
          message: `Canonical mismatch: expected "${expected}", got "${canonicalMatch?.[1] ?? "missing"}"`,
        });
      } else {
        indexableCanonicals.add(expected);
      }
    }

    // 6. No unreplaced {{...}} variables anywhere, and no localhost/127.0.0.1 in URLs/attributes
    if (/\{\{[^}]+\}\}/.test(html)) {
      issues.push({ file, message: "Found unreplaced {{var}} template placeholder" });
    }
    for (const m of html.matchAll(/\b(?:href|src|content)=["'](https?:\/\/[^"']+)["']/gi)) {
      if (/localhost|127\.0\.0\.1/i.test(m[1])) {
        issues.push({ file, message: `Forbidden localhost/127.0.0.1 in URL attribute: ${m[1]}` });
      }
    }

    // 7. JSON-LD validation
    for (const m of html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
      if (/localhost|127\.0\.0\.1/i.test(m[1])) {
        issues.push({ file, message: "Forbidden localhost/127.0.0.1 in JSON-LD schema" });
      }
      try {
        JSON.parse(m[1]);
      } catch (err) {
        issues.push({ file, message: `Invalid JSON-LD schema: ${(err as Error).message}` });
      }
    }

    // 8. Enforce strict relative paths for CSS, JS, images, and internal links
    for (const m of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
      const val = m[1];
      if (val.startsWith("/") && !val.startsWith("//")) {
        issues.push({ file, message: `Forbidden root-absolute path "${val}" (breaks file:// relative rule)` });
      }
    }
  }

  // 9. Sitemap & robots.txt validation
  const robotsTxtPath = path.join(ROOT_DIR, "robots.txt");
  if (!fs.existsSync(robotsTxtPath)) {
    issues.push({ file: "robots.txt", message: "Missing robots.txt" });
  } else {
    const robotsTxt = fs.readFileSync(robotsTxtPath, "utf8");
    if (!robotsTxt.includes(`${SITE_ORIGIN}/sitemap-index.xml`)) {
      issues.push({ file: "robots.txt", message: "robots.txt missing Sitemap declaration" });
    }
  }

  const sitemapPath = path.join(ROOT_DIR, "sitemap.xml");
  if (!fs.existsSync(sitemapPath)) {
    issues.push({ file: "sitemap.xml", message: "Missing sitemap.xml" });
  } else {
    const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
    const locs = extractTagContent(sitemapXml, /<loc>([^<]+)<\/loc>/gi);
    const locSet = new Set(locs);
    if (locs.length !== locSet.size) {
      issues.push({ file: "sitemap.xml", message: "Duplicate URLs found in sitemap.xml" });
    }
    if (locSet.has(`${SITE_ORIGIN}/404.html`)) {
      issues.push({ file: "sitemap.xml", message: "404.html must be excluded from sitemap.xml" });
    }
    for (const canonical of indexableCanonicals) {
      if (!locSet.has(canonical)) {
        issues.push({ file: "sitemap.xml", message: `Indexable page missing from sitemap.xml: ${canonical}` });
      }
    }
    for (const loc of locSet) {
      if (!indexableCanonicals.has(loc)) {
        issues.push({ file: "sitemap.xml", message: `Sitemap URL does not match any indexable HTML page: ${loc}` });
      }
    }
  }

  if (issues.length > 0) {
    console.error(`[audit:seo] FAILED with ${issues.length} issue(s):`);
    for (const issue of issues) {
      console.error(`  - ${issue.file}: ${issue.message}`);
    }
    process.exit(1);
  }

  console.log(`[audit:seo] PASS: Checked ${htmlFiles.length} HTML pages, sitemaps, schemas, and relative path rules.`);
}

main();
