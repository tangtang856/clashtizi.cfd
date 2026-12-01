import fs from "node:fs";
import path from "node:path";
import { DIST_DIR, SITE_ORIGIN, collectHtmlFiles, htmlPathToCanonicalUrl } from "./lib.ts";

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
    const html = fs.readFileSync(path.join(DIST_DIR, file), "utf8");
    const is404 = file === "404.html" || file === "404/index.html";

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

    // 2. Meta description check & Brand TDK Keywords check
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
      issues.push({ file, message: "404 must specify noindex" });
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

    // 6. No unreplaced {{...}} variables or localhost in URLs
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
  }

  // 8. Validate robots.txt & sitemap-index.xml -> sitemap-*.xml inside dist/
  const robotsTxtPath = path.join(DIST_DIR, "robots.txt");
  if (!fs.existsSync(robotsTxtPath)) {
    issues.push({ file: "dist/robots.txt", message: "Missing robots.txt" });
  } else {
    const robotsTxt = fs.readFileSync(robotsTxtPath, "utf8");
    if (!robotsTxt.includes(`${SITE_ORIGIN}/sitemap-index.xml`)) {
      issues.push({ file: "dist/robots.txt", message: "robots.txt missing Sitemap declaration" });
    }
  }

  const sitemapIndexPath = path.join(DIST_DIR, "sitemap-index.xml");
  if (!fs.existsSync(sitemapIndexPath)) {
    issues.push({ file: "dist/sitemap-index.xml", message: "Missing sitemap-index.xml" });
  } else {
    const indexXml = fs.readFileSync(sitemapIndexPath, "utf8");
    const childLocs = extractTagContent(indexXml, /<loc>([\s\S]*?)<\/loc>/gi);
    const sitemapUrls = new Set<string>();

    for (const childUrl of childLocs) {
      const childRel = childUrl.replace(`${SITE_ORIGIN}/`, "");
      const childPath = path.join(DIST_DIR, childRel);
      if (!fs.existsSync(childPath)) {
        issues.push({ file: "dist/sitemap-index.xml", message: `Missing referenced sitemap file: ${childRel}` });
        continue;
      }
      const childXml = fs.readFileSync(childPath, "utf8");
      for (const u of extractTagContent(childXml, /<loc>([\s\S]*?)<\/loc>/gi)) {
        sitemapUrls.add(u);
      }
    }

    for (const url of indexableCanonicals) {
      if (!sitemapUrls.has(url)) {
        issues.push({ file: "dist/sitemap-*.xml", message: `Missing indexable URL in sitemap: ${url}` });
      }
    }
    for (const url of sitemapUrls) {
      if (url.includes("/404")) {
        issues.push({ file: "dist/sitemap-*.xml", message: "404 page must not appear in sitemap" });
      }
      if (!indexableCanonicals.has(url)) {
        issues.push({ file: "dist/sitemap-*.xml", message: `Sitemap URL has no matching built HTML page: ${url}` });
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

  console.log(`[audit:seo] PASS: Checked ${htmlFiles.length} built HTML pages in dist/, sitemaps (${indexableCanonicals.size} URLs), schemas, and TDK metadata.`);
}

main();
