import fs from "node:fs";
import path from "node:path";
import { ROOT_DIR, collectHtmlFiles } from "./lib.ts";

interface LinkError {
  file: string;
  attr: string;
  target: string;
  reason: string;
}

function main() {
  const htmlFiles = collectHtmlFiles();
  const errors: LinkError[] = [];
  let totalChecked = 0;

  for (const file of htmlFiles) {
    const absFile = path.join(ROOT_DIR, file);
    const html = fs.readFileSync(absFile, "utf8");
    const dir = path.dirname(absFile);

    // Collect element IDs for same-page fragment checks
    const ids = new Set<string>();
    for (const m of html.matchAll(/\bid=["']([^"']+)["']/gi)) {
      ids.add(m[1]);
    }

    for (const m of html.matchAll(/\b(href|src)=["']([^"']+)["']/gi)) {
      const attr = m[1];
      const rawTarget = m[2].trim();

      // Skip canonical/og:url/external URLs/data URIs
      if (
        rawTarget.startsWith("http://") ||
        rawTarget.startsWith("https://") ||
        rawTarget.startsWith("mailto:") ||
        rawTarget.startsWith("tel:") ||
        rawTarget.startsWith("data:")
      ) {
        continue;
      }

      totalChecked += 1;

      if (rawTarget.startsWith("/")) {
        errors.push({
          file,
          attr,
          target: rawTarget,
          reason: "Root-absolute path forbidden (must use relative path for file:// compatibility)",
        });
        continue;
      }

      if (rawTarget.startsWith("#")) {
        const frag = rawTarget.slice(1);
        if (frag && !ids.has(frag)) {
          errors.push({ file, attr, target: rawTarget, reason: `Missing fragment target #${frag}` });
        }
        continue;
      }

      const [relPart, frag] = rawTarget.split("#");
      const cleanRel = relPart.split("?")[0];
      const resolved = path.resolve(dir, cleanRel);

      if (!fs.existsSync(resolved)) {
        errors.push({
          file,
          attr,
          target: rawTarget,
          reason: `Resolved file does not exist: ${path.relative(ROOT_DIR, resolved)}`,
        });
        continue;
      }

      if (fs.statSync(resolved).isDirectory()) {
        errors.push({
          file,
          attr,
          target: rawTarget,
          reason: "Links must target an explicit .html file (directory links fail under file://)",
        });
        continue;
      }

      if (frag && resolved.endsWith(".html")) {
        const targetHtml = fs.readFileSync(resolved, "utf8");
        if (!new RegExp(`\\bid=["']${frag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`, "i").test(targetHtml)) {
          errors.push({ file, attr, target: rawTarget, reason: `Missing fragment #${frag} in ${cleanRel}` });
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error(`[audit:links] FAILED with ${errors.length} broken/invalid link(s):`);
    for (const err of errors) {
      console.error(`  - ${err.file} (${err.attr}="${err.target}"): ${err.reason}`);
    }
    process.exit(1);
  }

  console.log(`[audit:links] PASS: Verified ${totalChecked} relative links and assets across ${htmlFiles.length} HTML files.`);
}

main();
