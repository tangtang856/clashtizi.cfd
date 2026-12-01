import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { ROOT_DIR, SITE_ORIGIN, collectHtmlFiles } from "./lib.ts";
import { AIRPORTS } from "../src/data/airports.ts";

interface ContentIssue {
  file: string;
  message: string;
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function main() {
  const htmlFiles = collectHtmlFiles();
  const issues: ContentIssue[] = [];
  const bodyHashes = new Map<string, string>();

  // 1. Check content depth and duplicate bodies
  for (const file of htmlFiles) {
    const html = fs.readFileSync(path.join(ROOT_DIR, file), "utf8");
    const mainText = stripTags(html);

    if (mainText.length < 180) {
      issues.push({ file, message: `Page body too thin (${mainText.length} chars)` });
    }

    const hash = crypto.createHash("sha256").update(mainText).digest("hex");
    const prev = bodyHashes.get(hash);
    if (prev) {
      issues.push({ file, message: `Duplicate page body content with ${prev}` });
    }
    bodyHashes.set(hash, file);

    // Check against fabricated star ratings / fake speedtest claims
    if (/★{3,}|实测速度\s*[:：]\s*\d+\s*Mbps/i.test(mainText)) {
      issues.push({ file, message: "Detected potential fabricated star rating or unverified Mbps claim" });
    }
  }

  // 2. Check src/data/airports.ts vs js/data.js parity
  const dataJsRaw = fs.readFileSync(path.join(ROOT_DIR, "js/data.js"), "utf8");
  for (const airport of AIRPORTS) {
    if (!dataJsRaw.includes(`"${airport.id}"`)) {
      issues.push({ file: "js/data.js", message: `Missing airport "${airport.id}" from src/data/airports.ts` });
    }
    const profileFile = path.join(ROOT_DIR, `airport/${airport.slug}/index.html`);
    if (!fs.existsSync(profileFile)) {
      issues.push({ file: `airport/${airport.slug}/index.html`, message: "Missing airport profile page" });
    }
  }

  // 3. Check docs/keyword-map.csv targets exist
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
      if (!fs.existsSync(path.join(ROOT_DIR, localPath))) {
        issues.push({ file: "docs/keyword-map.csv", message: `Mapped URL missing HTML file: ${localPath}` });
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

  console.log(`[audit:content] PASS: Validated ${htmlFiles.length} pages, ${AIRPORTS.length} airport DB entries, and docs/keyword-map.csv.`);
}

main();
