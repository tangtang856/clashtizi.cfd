import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DIST_DIR, ROOT_DIR, SITE_ORIGIN, collectHtmlFiles } from "./lib.ts";
import { AIRPORTS } from "../src/data/airports.ts";
import { BRAND_NARRATIVES } from "../src/data/brandNarratives.ts";

interface ContentIssue {
  file: string;
  message: string;
}

function stripChromeAndTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<div[^>]*id=["']searchModal["'][\s\S]*?<\/div>\s*<\/div>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function main() {
  const htmlFiles = collectHtmlFiles();
  const issues: ContentIssue[] = [];
  const bodyHashes = new Map<string, string>();

  // 1. Check content depth and uniqueness
  for (const file of htmlFiles) {
    const html = fs.readFileSync(path.join(DIST_DIR, file), "utf8");
    const mainText = stripChromeAndTags(html);

    if (mainText.length < 180) {
      issues.push({ file, message: `Page body too thin (${mainText.length} chars)` });
    }

    const hash = crypto.createHash("sha256").update(mainText).digest("hex");
    const prev = bodyHashes.get(hash);
    if (prev) {
      issues.push({ file, message: `Duplicate page body content with ${prev}` });
    }
    bodyHashes.set(hash, file);

    if (/★{3,}|实测速度\s*[:：]\s*\d+\s*Mbps/i.test(mainText)) {
      issues.push({ file, message: "Detected potential fabricated star rating or unverified Mbps claim" });
    }

    const isSequentialDetail =
      (file.startsWith("blog/") ||
        file.startsWith("guides/") ||
        file.startsWith("glossary/") ||
        file.startsWith("airport/") ||
        file.startsWith("review/")) &&
      file !== "blog/index.html" &&
      file !== "guides/index.html" &&
      file !== "glossary/index.html" &&
      file !== "review/index.html";

    if (isSequentialDetail && (!html.includes("data-seq-next") || !html.includes("data-seq-prev"))) {
      issues.push({ file, message: "Missing sequential Prev/Next article navigation links (data-seq-prev / data-seq-next)" });
    }
  }

  // 2. Check AIRPORTS parity across airport/, review/, search-index.json, search-data.js, and root mirror
  const searchJsonPath = path.join(DIST_DIR, "search-index.json");
  const searchJsPath = path.join(DIST_DIR, "search-data.js");
  if (!fs.existsSync(searchJsonPath) || !fs.existsSync(searchJsPath)) {
    issues.push({ file: "dist/search-index.json", message: "Missing built search-index.json or search-data.js" });
  } else {
    const searchRaw = fs.readFileSync(searchJsonPath, "utf8");
    const searchJsRaw = fs.readFileSync(searchJsPath, "utf8");
    for (const airport of AIRPORTS) {
      const expectedTarget = `airport/${airport.slug}/index.html`;
      if (!searchRaw.includes(expectedTarget) || !searchJsRaw.includes(expectedTarget)) {
        issues.push({ file: "dist/search-index.json", message: `Missing ${expectedTarget} in search index` });
      }
      if (!fs.existsSync(path.join(DIST_DIR, expectedTarget))) {
        issues.push({ file: expectedTarget, message: "Missing built airport profile page" });
      }
      if (!fs.existsSync(path.join(DIST_DIR, `review/${airport.slug}/index.html`))) {
        issues.push({ file: `review/${airport.slug}/index.html`, message: "Missing built review page" });
      }
      const nar = BRAND_NARRATIVES[airport.id];
      if (!nar || nar.architectureDeepDive.length < 2 || nar.competitorContrast.length < 2) {
        issues.push({ file: `src/data/brandNarratives.ts`, message: `Incomplete brand narrative depth for ${airport.id}` });
      }
    }
  }
  if (!fs.existsSync(path.join(ROOT_DIR, "index.html"))) {
    issues.push({ file: "index.html", message: "Missing mirrored root index.html for local file:// entry" });
  }

  // 3. Check docs/keyword-map.csv targets exist in dist/
  const csvPath = path.join(ROOT_DIR, "docs/keyword-map.csv");
  if (!fs.existsSync(csvPath)) {
    issues.push({ file: "docs/keyword-map.csv", message: "Missing keyword-map.csv" });
  } else {
    const lines = fs.readFileSync(csvPath, "utf8").trim().split(/\r?\n/).slice(1);
    for (const line of lines) {
      const cols = line.split(",");
      const targetUrl = cols[2]?.trim() ?? "";
      if (!targetUrl.startsWith(SITE_ORIGIN)) {
        issues.push({ file: "docs/keyword-map.csv", message: `Invalid Target URL: ${targetUrl}` });
        continue;
      }
      const rel = targetUrl.slice(SITE_ORIGIN.length).replace(/^\//, "");
      const localPath = rel === "" ? "index.html" : `${rel}index.html`;
      if (!fs.existsSync(path.join(DIST_DIR, localPath))) {
        issues.push({ file: "docs/keyword-map.csv", message: `Mapped URL missing in dist/: ${localPath}` });
      }
    }
  }

  if (issues.length > 0) {
    console.error(`[audit:content] FAILED with ${issues.length} issue(s):`);
    for (const issue of issues) {
      console.error(`  - ${issue.file}: ${issue.message}`);
    }
    process.exit(1);
  }

  console.log(`[audit:content] PASS: Validated ${htmlFiles.length} built pages, ${AIRPORTS.length} airport DB entries, search-index.json, and docs/keyword-map.csv.`);
}

main();
