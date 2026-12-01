import fs from "node:fs";
import path from "node:path";

export const ROOT_DIR = process.cwd();
export const DIST_DIR = path.join(ROOT_DIR, "dist");
export const SITE_ORIGIN = "https://clashtizi.cfd";

/** 递归收集 dist/ 中构建产出的所有 HTML 文件（相对 dist/ 的正斜杠路径） */
export function collectHtmlFiles(dir: string = DIST_DIR): string[] {
  if (!fs.existsSync(dir)) {
    throw new Error(`dist/ directory does not exist at ${dir}. Run "npm run build" first.`);
  }
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(path.join(dir, entry.name)));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      const rel = path.relative(DIST_DIR, path.join(dir, entry.name)).replace(/\\/g, "/");
      results.push(rel);
    }
  }
  return results.sort();
}

/** 将相对 dist/ 的 HTML 文件路径映射为线上正式规范 URL */
export function htmlPathToCanonicalUrl(relPath: string): string {
  const normalized = relPath.replace(/\\/g, "/");
  if (normalized === "index.html") return `${SITE_ORIGIN}/`;
  if (normalized.endsWith("/index.html")) {
    return `${SITE_ORIGIN}/${normalized.slice(0, -"index.html".length)}`;
  }
  return `${SITE_ORIGIN}/${normalized}`;
}
