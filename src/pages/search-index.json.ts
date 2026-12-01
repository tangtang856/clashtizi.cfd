import type { APIRoute } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { AIRPORTS } from "../data/airports";
import { RANKING_META, SCENARIO_META } from "../utils/airports";

export async function buildSearchItems() {
  const blogs = await getCollection("blog");
  const guides = await getCollection("guides");
  const glossary = await getCollection("glossary");

  return [
    ...AIRPORTS.map((a, idx) => ({
      title: `#${idx + 1} ${a.name} 机场档案与资费`,
      url: `airport/${a.slug}/index.html`,
      type: "机场档案",
      keywords: [a.name, a.shortName, a.couponCode || "", a.lineType, ...a.protocols, ...a.seoKeywords].join(" "),
      description: a.tagline,
    })),
    ...AIRPORTS.map((a) => ({
      title: `${a.name} 怎么样？深度评测与节点测速`,
      url: `review/${a.slug}/index.html`,
      type: "深度评测",
      keywords: [a.name, `${a.shortName}评测`, `${a.shortName}怎么样`, a.couponCode || "", ...a.seoKeywords].join(" "),
      description: a.description,
    })),
    ...Object.entries(SCENARIO_META).map(([key, meta]) => ({
      title: meta.title,
      url: `recommend/${key}/index.html`,
      type: "专题推荐",
      keywords: `${meta.title} 机场推荐 vpn推荐`,
      description: meta.description,
    })),
    ...Object.entries(RANKING_META).map(([key, meta]) => ({
      title: meta.title,
      url: `ranking/${key}/index.html`,
      type: "排行榜",
      keywords: `${meta.title} 性价比 排行榜`,
      description: meta.description,
    })),
    {
      title: "机场横向参数对比工具（2-4家并排）",
      url: "compare/index.html",
      type: "对比工具",
      keywords: "对比 比较 机场对比",
      description: "支持从 14 家核验机场中自由勾选 2-4 家横向对比价格、单GB成本与节点速度。",
    },
    ...guides.map((g: CollectionEntry<"guides">) => ({
      title: g.data.title,
      url: `guides/${g.id}/index.html`,
      type: "使用教程",
      keywords: `${g.data.platform} ${g.data.keywords.join(" ")}`,
      description: g.data.description,
    })),
    ...glossary.map((g: CollectionEntry<"glossary">) => ({
      title: g.data.title,
      url: `glossary/${g.id}/index.html`,
      type: "术语百科",
      keywords: `${g.data.category} ${g.data.title}`,
      description: g.data.description,
    })),
    ...blogs.map((b: CollectionEntry<"blog">) => ({
      title: b.data.title,
      url: `blog/${b.id}/index.html`,
      type: "博客文章",
      keywords: `${b.data.category} ${b.data.keywords.join(" ")}`,
      description: b.data.description,
    })),
  ];
}

export const GET: APIRoute = async () => {
  const items = await buildSearchItems();
  return new Response(JSON.stringify(items), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
