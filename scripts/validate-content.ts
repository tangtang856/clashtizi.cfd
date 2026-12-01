import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DIST_DIR, ROOT_DIR, SITE_ORIGIN, collectHtmlFiles } from "./lib.ts";
import { AIRPORTS } from "../src/data/airports.ts";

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
  }

  // 2. Check AIRPORTS parity across airport/, review/, and search-index.json
  const searchJsonPath = path.join(DIST_DIR, "search-index.json");
  if (!fs.existsSync(searchJsonPath)) {
    issues.push({ file: "dist/search-index.json", message: "Missing built search-index.json" });
  } else {
    const searchRaw = fs.readFileSync(searchJsonPath, "utf8");
    for (const airport of AIRPORTS) {
      if (!searchRaw.includes(`/airport/${airport.slug}/`)) {
        issues.push({ file: "dist/search-index.json", message: `Missing /airport/${airport.slug}/ in search index` });
      }
      if (!fs.existsSync(path.join(DIST_DIR, `airport/${airport.slug}/index.html`))) {
        issues.push({ file: `airport/${airport.slug}/index.html`, message: "Missing built airport profile page" });
      }
      if (!fs.existsSync(path.join(DIST_DIR, `review/${airport.slug}/index.html`))) {
        issues.push({ file: `review/${airport.slug}/index.html`, message: "Missing built review page" });
      }
    }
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
