import fs from "node:fs";
import path from "node:path";
import { ROOT_DIR } from "./lib.ts";

const DIST_DIR = path.join(ROOT_DIR, "dist");

const STATIC_ROOT_FILES = new Set([
  "index.html",
  "404.html",
  "favicon.svg",
  "robots.txt",
  "sitemap-index.xml",
  "sitemap.xml",
  "c8a4e9b2f1d740a6b3e5c912d8f4a701.txt",
]);

const STATIC_DIRS = new Set([
  "css",
  "js",
  "recommend",
  "ranking",
  "airport",
  "review",
  "compare",
  "guides",
  "blog",
  "glossary",
  "about",
  "contact",
  "editorial-policy",
  "privacy-policy",
  "disclaimer",
]);

function copyRecursive(src: string, dest: string): number {
  let count = 0;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const item of fs.readdirSync(src)) {
      count += copyRecursive(path.join(src, item), path.join(dest, item));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
    count += 1;
  }
  return count;
}

function main() {
  if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(DIST_DIR, { recursive: true });

  let totalFiles = 0;

  for (const file of STATIC_ROOT_FILES) {
    const src = path.join(ROOT_DIR, file);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing required root asset: ${file}`);
    }
    fs.copyFileSync(src, path.join(DIST_DIR, file));
    totalFiles += 1;
  }

  for (const dir of STATIC_DIRS) {
    const src = path.join(ROOT_DIR, dir);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing required content directory: ${dir}`);
    }
    totalFiles += copyRecursive(src, path.join(DIST_DIR, dir));
  }

  console.log(`[build] Pure HTML/CSS static bundle ready in dist/ (${totalFiles} files copied).`);
}

main();
