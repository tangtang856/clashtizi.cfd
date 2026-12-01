import fs from "node:fs";
import path from "node:path";
import { DIST_DIR, collectHtmlFiles } from "./lib.ts";

interface LinkError {
  file: string;
  attr: string;
  target: string;
  reason: string;
}

function resolveDistTarget(htmlFileRel: string, cleanTarget: string): string | null {
  if (cleanTarget.startsWith("/")) {
    const trimmed = cleanTarget.replace(/^\/+/, "");
    const direct = path.join(DIST_DIR, trimmed);
    if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
    const asIndex = path.join(DIST_DIR, trimmed, "index.html");
    if (fs.existsSync(asIndex) && fs.statSync(asIndex).isFile()) return asIndex;
    return null;
  }

  const baseDir = path.dirname(path.join(DIST_DIR, htmlFileRel));
  const resolved = path.resolve(baseDir, cleanTarget);
  if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) return resolved;
  const resolvedIdx = path.join(resolved, "index.html");
  if (fs.existsSync(resolvedIdx) && fs.statSync(resolvedIdx).isFile()) return resolvedIdx;
  return null;
}

function main() {
  const htmlFiles = collectHtmlFiles();
  const errors: LinkError[] = [];
  let totalChecked = 0;

  for (const file of htmlFiles) {
    const absFile = path.join(DIST_DIR, file);
    const rawHtml = fs.readFileSync(absFile, "utf8");
    // Strip inline script/style bodies so JS template literals (e.g. `${escapeHtml(url)}`) are not mistaken for HTML attributes
    const html = rawHtml
      .replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, "<script$1></script>")
      .replace(/<style\b([^>]*)>[\s\S]*?<\/style>/gi, "<style$1></style>");

    const ids = new Set<string>();
    for (const m of html.matchAll(/\bid=["']([^"']+)["']/gi)) {
      ids.add(m[1]);
    }

    for (const m of html.matchAll(/\b(href|src)=["']([^"']+)["']/gi)) {
      const attr = m[1];
      const rawTarget = m[2].trim();

      if (
        rawTarget.startsWith("http://") ||
        rawTarget.startsWith("https://") ||
        rawTarget.startsWith("mailto:") ||
        rawTarget.startsWith("tel:") ||
        rawTarget.startsWith("data:") ||
        rawTarget.startsWith("//")
      ) {
        continue;
      }

      totalChecked += 1;

      if (rawTarget.startsWith("#")) {
        const frag = rawTarget.slice(1);
        if (frag && !ids.has(frag)) {
          errors.push({ file, attr, target: rawTarget, reason: `Missing fragment target #${frag}` });
        }
        continue;
      }

      const [relPart, frag] = rawTarget.split("#");
      const cleanPath = relPart.split("?")[0];
      const resolvedFile = resolveDistTarget(file, cleanPath);

      if (!resolvedFile) {
        errors.push({
          file,
          attr,
          target: rawTarget,
          reason: `Resolved dist target does not exist for ${cleanPath}`,
        });
        continue;
      }

      if (frag && resolvedFile.endsWith(".html")) {
        const targetHtml = fs.readFileSync(resolvedFile, "utf8");
        if (!new RegExp(`\\bid=["']${frag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`, "i").test(targetHtml)) {
          errors.push({ file, attr, target: rawTarget, reason: `Missing fragment #${frag} in ${cleanPath}` });
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error(`[audit:links] FAILED with ${errors.length} broken link(s):`);
    for (const err of errors.slice(0, 30)) {
      console.error(`  - ${err.file} (${err.attr}="${err.target}"): ${err.reason}`);
    }
    if (errors.length > 30) {
      console.error(`  ...and ${errors.length - 30} more.`);
    }
    process.exit(1);
  }

  console.log(`[audit:links] PASS: Verified ${totalChecked} links and assets across ${htmlFiles.length} built HTML files.`);
}

main();
