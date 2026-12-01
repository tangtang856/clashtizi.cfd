import type { CollectionEntry } from "astro:content";
import { AIRPORTS, type Airport } from "../data/airports";

type BlogEntry = CollectionEntry<"blog">;
type GuideEntry = CollectionEntry<"guides">;

/** 从文章文本中自动识别提及的机场品牌并补充核心推荐（去重且保序） */
export function getMatchedAirports(text: string, limit = 3): Airport[] {
  const matched: Airport[] = [];
  const lower = text.toLowerCase();

  for (const airport of AIRPORTS) {
    if (
      lower.includes(airport.shortName.toLowerCase()) ||
      lower.includes(airport.slug.toLowerCase()) ||
      (airport.couponCode && lower.includes(airport.couponCode.toLowerCase()))
    ) {
      matched.push(airport);
    }
  }

  for (const fallbackId of ["breezenet", "feimaoyun", "yinxingren", "flashleap"]) {
    if (matched.length >= limit) break;
    const item = AIRPORTS.find((a) => a.id === fallbackId);
    if (item && !matched.some((m) => m.id === item.id)) {
      matched.push(item);
    }
  }

  return matched.slice(0, limit);
}

/** 根据文章分类与关键词匹配同专栏/相关性最高的相邻文章（不含自身与上下篇直连） */
export function getRelatedPosts(
  current: BlogEntry,
  allPosts: BlogEntry[],
  excludeIds: string[],
  limit = 4
): BlogEntry[] {
  const excluded = new Set([current.id, ...excludeIds]);
  const kwSet = new Set(current.data.keywords.map((k) => k.toLowerCase()));

  const scored = allPosts
    .filter((p) => !excluded.has(p.id))
    .map((p) => {
      let score = 0;
      if (p.data.category === current.data.category) score += 10;
      for (const kw of p.data.keywords) {
        if (kwSet.has(kw.toLowerCase())) score += 4;
      }
      const titleWords = current.data.title;
      for (const brand of AIRPORTS) {
        if (titleWords.includes(brand.shortName) && p.data.title.includes(brand.shortName)) {
          score += 8;
        }
      }
      return { entry: p, score };
    })
    .sort((a, b) => b.score - a.score || a.entry.id.localeCompare(b.entry.id));

  return scored.slice(0, limit).map((x) => x.entry);
}

/** 为博客文章自动匹配关联度最高的操作教程 */
export function getMatchedGuidesForPost(
  current: BlogEntry,
  allGuides: GuideEntry[],
  limit = 3
): GuideEntry[] {
  const hay = `${current.id} ${current.data.title} ${current.data.category} ${current.data.keywords.join(" ")}`.toLowerCase();

  const rules: Array<[RegExp, string[]]> = [
    [/chatgpt|claude|gemini|ai|copilot|huggingface|midjourney/, ["custom-rules-chatgpt", "clash-verge-rev", "tun-mode-setup"]],
    [/netflix|disney|youtube|tiktok|bili|流媒体/, ["custom-rules-netflix", "apple-tv-proxy", "shadowrocket-rules"]],
    [/windows|port|端口/, ["windows", "clash-verge-rev", "windows-system-proxy-fix", "v2rayn-windows"]],
    [/ios|apple|icloud|stash|小火箭|shadowrocket/, ["ios", "ios-apple-id-safety", "shadowrocket-rules", "stash-ios"]],
    [/android|5g|热点/, ["android", "v2rayng-android", "flclash-guide", "android-hotspot-share"]],
    [/macos|battery/, ["macos", "clash-verge-rev", "tun-mode-setup"]],
    [/router|路由器|openwrt|docker|github/, ["openwrt-openclash", "git-npm-proxy", "tun-mode-setup"]],
    [/dns|webrtc|leak|钓鱼|phishing|zero-log/, ["dns-leak-check", "airport-security-hygiene", "subscription-auto-update"]],
    [/backup|冗余|合并|multi-airport/, ["multi-airport-merge", "subscription-auto-update", "clash-verge-rev"]],
  ];

  const pickedIds: string[] = [];
  for (const [pattern, slugs] of rules) {
    if (pattern.test(hay)) {
      for (const s of slugs) {
        if (!pickedIds.includes(s)) pickedIds.push(s);
      }
    }
  }

  for (const def of ["clash-verge-rev", "ios", "dns-leak-check"]) {
    if (!pickedIds.includes(def)) pickedIds.push(def);
  }

  return pickedIds
    .map((id) => allGuides.find((g) => g.id === id))
    .filter((g): g is GuideEntry => Boolean(g))
    .slice(0, limit);
}

/** 为教程自动匹配深度原理与选型文章 */
export function getMatchedPostsForGuide(
  guide: GuideEntry,
  allPosts: BlogEntry[],
  limit = 4
): BlogEntry[] {
  const hay = `${guide.id} ${guide.data.title} ${guide.data.platform} ${guide.data.keywords.join(" ")}`.toLowerCase();

  const scored = allPosts
    .map((p) => {
      let score = 0;
      const pHay = `${p.id} ${p.data.title} ${p.data.keywords.join(" ")}`.toLowerCase();
      for (const token of ["windows", "ios", "android", "macos", "chatgpt", "netflix", "dns", "tun", "clash", "vless", "hy2", "hysteria2", "订阅"]) {
        if (hay.includes(token) && pHay.includes(token)) score += 6;
      }
      if (p.data.category.includes("客户端") || p.data.category.includes("排查")) score += 2;
      return { entry: p, score };
    })
    .sort((a, b) => b.score - a.score || a.entry.id.localeCompare(b.entry.id));

  return scored.slice(0, limit).map((x) => x.entry);
}

/** 为指定机场档案/评测页查找关联评测文章与必读教程 */
export function getRelatedContentForAirport(
  airport: Airport,
  allPosts: BlogEntry[],
  allGuides: GuideEntry[]
) {
  const matchedPosts = allPosts
    .filter((p) => {
      const hay = `${p.id} ${p.data.title} ${p.data.description} ${p.body || ""}`.toLowerCase();
      return (
        hay.includes(airport.shortName.toLowerCase()) ||
        hay.includes(airport.slug.toLowerCase())
      );
    })
    .slice(0, 4);

  const recommendedGuides = ["clash-verge-rev", "ios", "subscription-auto-update", "custom-rules-chatgpt"]
    .map((id) => allGuides.find((g) => g.id === id))
    .filter((g): g is GuideEntry => Boolean(g));

  return { matchedPosts, recommendedGuides };
}
