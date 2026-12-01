import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { ROOT_DIR, SITE_ORIGIN, collectHtmlFiles, htmlPathToCanonicalUrl } from "./lib.ts";

const DEFAULT_KEY = "c8a4e9b2f1d740a6b3e5c912d8f4a701";
const STATE_FILE = path.join(ROOT_DIR, ".indexnow-state.json");
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

interface IndexNowState {
  hashes: Record<string, string>;
  lastSubmittedAt?: string;
}

function loadState(): IndexNowState {
  if (!fs.existsSync(STATE_FILE)) return { hashes: {} };
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, "utf8")) as IndexNowState;
  } catch {
    return { hashes: {} };
  }
}

function saveState(state: IndexNowState) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), "utf8");
}

function hashFile(filePath: string): string {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

function verifyKeyFile(key: string) {
  const keyFile = path.join(ROOT_DIR, `${key}.txt`);
  if (!fs.existsSync(keyFile)) {
    throw new Error(`IndexNow key file missing at project root: ${key}.txt`);
  }
  const content = fs.readFileSync(keyFile, "utf8").trim();
  if (content !== key) {
    throw new Error(`IndexNow key file content mismatch: expected ${key}, got ${content}`);
  }
}

async function submitWithRetry(urlList: string[], key: string, dryRun: boolean) {
  const host = new URL(SITE_ORIGIN).host;
  const payload = {
    host,
    key,
    keyLocation: `${SITE_ORIGIN}/${key}.txt`,
    urlList,
  };

  if (dryRun) {
    console.log("[indexnow] DRY RUN payload:");
    console.log(JSON.stringify(payload, null, 2));
    return true;
  }

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload),
      });
      const body = await res.text();
      console.log(`[indexnow] Attempt ${attempt}: HTTP ${res.status} ${res.statusText}${body ? ` | ${body}` : ""}`);

      if (res.status === 200 || res.status === 202) {
        console.log("[indexnow] Notice: HTTP 200/202 only confirms receipt by IndexNow, NOT guaranteed Bing indexing.");
        return true;
      }
      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        return false;
      }
    } catch (err) {
      console.error(`[indexnow] Attempt ${attempt} network error: ${(err as Error).message}`);
    }
    await new Promise((r) => setTimeout(r, attempt * 1500));
  }
  return false;
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const submitAll = args.includes("--all");
  const key = process.env.INDEXNOW_KEY || DEFAULT_KEY;

  verifyKeyFile(key);

  const urlArgIdx = args.indexOf("--url");
  const urlsArgIdx = args.indexOf("--urls");

  let targetUrls: string[] = [];
  const state = loadState();
  const nextHashes: Record<string, string> = { ...state.hashes };

  if (urlArgIdx !== -1 && args[urlArgIdx + 1]) {
    targetUrls = [args[urlArgIdx + 1]];
  } else if (urlsArgIdx !== -1 && args[urlsArgIdx + 1]) {
    targetUrls = args[urlsArgIdx + 1].split(",").map((u) => u.trim()).filter(Boolean);
  } else {
    const htmlFiles = collectHtmlFiles().filter((f) => f !== "404.html");
    for (const file of htmlFiles) {
      const fileHash = hashFile(path.join(ROOT_DIR, file));
      if (submitAll || state.hashes[file] !== fileHash) {
        targetUrls.push(htmlPathToCanonicalUrl(file));
      }
      nextHashes[file] = fileHash;
    }
  }

  if (targetUrls.length === 0) {
    console.log("[indexnow] No new or modified URLs detected since last submission. Skipping.");
    return;
  }

  console.log(`[indexnow] Preparing ${targetUrls.length} URL(s)...`);
  const ok = await submitWithRetry(targetUrls, key, dryRun);
  if (!ok) {
    console.error("[indexnow] Submission failed after retries.");
    process.exit(1);
  }

  if (!dryRun && urlArgIdx === -1 && urlsArgIdx === -1) {
    saveState({ hashes: nextHashes, lastSubmittedAt: new Date().toISOString() });
    console.log(`[indexnow] Updated local state in .indexnow-state.json.`);
  }
}

main();
