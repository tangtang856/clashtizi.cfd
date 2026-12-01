import fs from "node:fs";
import path from "node:path";

export const ROOT_DIR = process.cwd();
export const SITE_ORIGIN = "https://clashtizi.cfd";

const IGNORED_DIRS = new Set([
  "node_modules",
  "dist",
  ".git",
  "src",
  "scripts",
  "docs",
]);

/** 递归收集所有站内 HTML 文件（相对项目根目录的路径，正斜杠） */
export function collectHtmlFiles(dir: string = ROOT_DIR): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name) || entry.name.startsWith(".")) continue;
      results.push(...collectHtmlFiles(path.join(dir, entry.name)));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      const rel = path.relative(ROOT_DIR, path.join(dir, entry.name)).replace(/\\/g, "/");
      results.push(rel);
    }
  }
  return results.sort();
}

/** 将相对 HTML 文件路径映射为线上正式规范 URL */
export function htmlPathToCanonicalUrl(relPath: string): string {
  const normalized = relPath.replace(/\\/g, "/");
  if (normalized === "index.html") return `${SITE_ORIGIN}/`;
  if (normalized.endsWith("/index.html")) {
    return `${SITE_ORIGIN}/${normalized.slice(0, -"index.html".length)}`;
  }
  return `${SITE_ORIGIN}/${normalized}`;
}
