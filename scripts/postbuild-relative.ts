import fs from "node:fs";
import path from "node:path";
import { DIST_DIR, ROOT_DIR, collectHtmlFiles } from "./lib.ts";

function toRelativeTarget(rawTarget: string, relToRoot: string): string {
  const [beforeHash, frag] = rawTarget.split("#");
  const [cleanPath, query] = beforeHash.split("?");

  let mapped = "";
  if (cleanPath === "/") {
    mapped = "index.html";
  } else {
    const trimmed = cleanPath.replace(/^\/+/, "");
    const directFile = path.join(DIST_DIR, trimmed);
    const asIndex = path.join(DIST_DIR, trimmed, "index.html");

    if (trimmed.endsWith("/")) {
      mapped = `${trimmed}index.html`;
    } else if (fs.existsSync(directFile) && fs.statSync(directFile).isFile()) {
      mapped = trimmed;
    } else if (fs.existsSync(asIndex) && fs.statSync(asIndex).isFile()) {
      mapped = `${trimmed}/index.html`;
    } else {
      mapped = trimmed;
    }
  }

  let result = `${relToRoot}${mapped}`;
  if (query) result += `?${query}`;
  if (frag) result += `#${frag}`;
  return result;
}

function rewriteHtmlForFileProtocol(html: string, relFile: string): string {
  const depth = relFile.split("/").length - 1;
  const relToRoot = depth === 0 ? "" : "../".repeat(depth);
  const dataRootVal = depth === 0 ? "./" : "../".repeat(depth);

  // Protect inline <script> and <style> bodies while rewriting attributes
  const preserved: string[] = [];
  let work = html.replace(/<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/gi, (full, tag, attrs, body) => {
    const rewrittenAttrs = attrs.replace(/\b(src|href)=(["'])(\/[^"']*)\2/gi, (_m: string, a: string, q: string, val: string) => {
      if (val.startsWith("//")) return `${a}=${q}${val}${q}`;
      return `${a}=${q}${toRelativeTarget(val, relToRoot)}${q}`;
    });
    const idx = preserved.length;
    preserved.push(`<${tag}${rewrittenAttrs}>${body}</${tag}>`);
    return `__PRESERVE_TAG_${idx}__`;
  });

  work = work.replace(/data-root=(["'])\/["']/i, `data-root=${'"'}${dataRootVal}${'"'}`);

  work = work.replace(/\b(href|src)=(["'])(\/[^"']*)\2/gi, (_m, attr, quote, val) => {
    if (val.startsWith("//")) return `${attr}=${quote}${val}${quote}`;
    return `${attr}=${quote}${toRelativeTarget(val, relToRoot)}${quote}`;
  });

  work = work.replace(/__PRESERVE_TAG_(\d+)__/g, (_m, i) => preserved[Number(i)]);
  return work;
}

function mirrorDistToRoot() {
  const staleRootAstro = path.join(ROOT_DIR, "_astro");
  if (fs.existsSync(staleRootAstro)) {
    fs.rmSync(staleRootAstro, { recursive: true, force: true });
  }

  const protectedRootNames = new Set([
    ".git",
    ".astro",
    "dist",
    "docs",
    "node_modules",
    "public",
    "scripts",
    "src",
    ".gitignore",
    "astro.config.mjs",
    "package.json",
    "package-lock.json",
    "tsconfig.json",
  ]);

  let copied = 0;
  for (const entry of fs.readdirSync(DIST_DIR, { withFileTypes: true })) {
    if (protectedRootNames.has(entry.name)) {
      throw new Error(`Refusing to overwrite protected project entry: ${entry.name}`);
    }
    const srcPath = path.join(DIST_DIR, entry.name);
    const destPath = path.join(ROOT_DIR, entry.name);
    if (entry.isDirectory()) {
      fs.cpSync(srcPath, destPath, { recursive: true, force: true });
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
    copied += 1;
  }
  return copied;
}

function main() {
  const htmlFiles = collectHtmlFiles();
  for (const relFile of htmlFiles) {
    const absPath = path.join(DIST_DIR, relFile);
    const html = fs.readFileSync(absPath, "utf8");
    const updated = rewriteHtmlForFileProtocol(html, relFile);
    fs.writeFileSync(absPath, updated, "utf8");
  }

  const mirrored = mirrorDistToRoot();
  console.log(
    `[postbuild] Converted ${htmlFiles.length} built HTML pages in dist/ to strict file://-compatible relative paths and mirrored ${mirrored} entries to project root.`
  );
}

main();
