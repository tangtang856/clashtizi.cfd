import { AIRPORTS, type Airport, type Plan } from "../data/airports";

export type RecommendCategory = "budget" | "premium" | "beginner" | "stable" | "ai" | "streaming";
export type RankingType = "overall" | "value" | "budget" | "stable";

export function formatUnitPrice(price: number, trafficGB: number): string {
  if (!trafficGB || trafficGB <= 0) return "尚未核实";
  return `¥${(price / trafficGB).toFixed(3)}/GB`;
}

export function getLowestMonthlyPlan(airport: Airport): Plan {
  const monthly = airport.plans.filter(
    (p) => p.billingCycle === "monthly" && p.verified && p.trafficGB > 0
  );
  if (monthly.length > 0) {
    return [...monthly].sort((a, b) => a.price - b.price)[0];
  }
  return airport.plans[0];
}

export function getBestValueMonthlyPlan(airport: Airport): Plan {
  const monthly = airport.plans.filter(
    (p) => p.billingCycle === "monthly" && p.verified && p.trafficGB > 0
  );
  if (monthly.length > 0) {
    return [...monthly].sort((a, b) => a.price / a.trafficGB - b.price / b.trafficGB)[0];
  }
  return airport.plans[0];
}

export function getBillingLabel(cycle: Plan["billingCycle"]): string {
  const map: Record<Plan["billingCycle"], string> = {
    monthly: "月付",
    quarterly: "季付",
    "half-yearly": "半年付",
    "yearly-converted": "年付折算月均",
    yearly: "年付",
    "pay-as-you-go": "不限时按量",
  };
  return map[cycle];
}

export function getHongKongRef(airport: Airport): { latencyMs: number; speedMbps: number } {
  const hk = airport.benchmarkNodes.find((n) => n.region.includes("HK") || n.region.includes("香港"));
  return hk ? { latencyMs: hk.latencyMs, speedMbps: hk.speedMbps } : airport.benchmarkNodes[0];
}

export function getRecommendedAirports(category: RecommendCategory): Airport[] {
  return AIRPORTS.filter((a) => a.categories.includes(category));
}

export function getRankedAirports(type: RankingType): Airport[] {
  if (type === "overall") {
    return [...AIRPORTS];
  }
  if (type === "value") {
    return [...AIRPORTS].sort((a, b) => {
      const pa = getBestValueMonthlyPlan(a);
      const pb = getBestValueMonthlyPlan(b);
      return pa.price / pa.trafficGB - pb.price / pb.trafficGB;
    });
  }
  if (type === "budget") {
    return [...AIRPORTS].sort((a, b) => a.startingPrice - b.startingPrice);
  }
  // stable: prioritize pure IEPL/IPLC & multi-entry, keeping verified rank order within tiers
  const scoreStable = (a: Airport) => {
    if (a.lineType.includes("纯专线") || a.lineType.includes("双入口")) return 3;
    if (a.lineType.includes("IEPL") || a.lineType.includes("IPLC") || a.lineType.includes("专线")) return 2;
    return 1;
  };
  return [...AIRPORTS].sort((a, b) => scoreStable(b) - scoreStable(a));
}

export const SCENARIO_META: Record<
  RecommendCategory,
  {
    title: string;
    seoTitle: string;
    description: string;
    badge: string;
    summary: string;
  }
> = {
  budget: {
    title: "低预算性价比机场推荐",
    seoTitle: "2026 低预算性价比机场推荐（¥4.9–¥20/月月付筛选）",
    description:
      "针对学生与轻度用户的低预算梯子筛选：涵盖微风网络 ¥8/200GB、飞V ¥4.9/100GB、飞猫云 ¥16/350GB 等核验月付方案。",
    badge: "BUDGET / 月付 ≤ ¥20",
    summary: "严格剔除虚假不限时与未知报价，以纯月付单 GB 成本与真实起步价筛选高性价比入口。",
  },
  premium: {
    title: "高端 IEPL / IPLC 专线机场推荐",
    seoTitle: "2026 高端 IEPL 与 IPLC 纯专线机场推荐指南",
    description:
      "聚焦跨国办公、远程协作与低丢包稳定性需求的 IEPL/IPLC 专线机场档案汇总：隐形人、闪跃、无忧、灵猫与微风网络。",
    badge: "PREMIUM / IEPL & IPLC",
    summary: "不经公网国际拥堵出口，优先考量点对点内网专线架构、晚高峰参考丢包与双入口冗余能力。",
  },
  beginner: {
    title: "新手小白入门机场推荐",
    seoTitle: "2026 新手梯子推荐：低试错成本、全端兼容的入门机场清单",
    description:
      "适合首次配置代理的新手用户：包含月付试错门坎低、兼容 Clash Verge Rev / Shadowrocket 的稳定品牌与防坑提醒。",
    badge: "BEGINNER / 新手零门槛",
    summary: "建议优先选月付 ¥8–¥20 区间且支持全主流客户端的品牌，配合本站 30 篇客户端教程快速上手。",
  },
  stable: {
    title: "高稳定性晚高峰优先机场推荐",
    seoTitle: "2026 稳定优先 VPN 机场推荐：双入口与低丢包专线清单",
    description:
      "面向日常开发、远程办公与重度视频用户筛选具备多入口冗余、专线通道与明确设备配额的稳定梯子方案。",
    badge: "STABILITY / 晚高峰优先",
    summary: "结合参考站 0.1%–0.2% 晚高峰参考丢包率与多协议备用通道筛选（含未本地复测声明）。",
  },
  ai: {
    title: "ChatGPT / Claude AI 服务专用机场推荐",
    seoTitle: "2026 支持 ChatGPT、Claude 与 Gemini 的 AI 专用机场节点推荐",
    description:
      "精选支持美/日/新/英洁净落地节点、避免香港区域限制的 AI 服务优选机场：隐形人、微风网络、暮光、闪跃与无忧。",
    badge: "AI READY / ChatGPT · Claude",
    summary: "使用 AI 工具请配合规则分流避开香港 IP，优先固定美国、日本或新加坡落地节点。",
  },
  streaming: {
    title: "Netflix 4K / Disney+ 流媒体解锁机场推荐",
    seoTitle: "2026 Netflix 4K、Disney+ 与 YouTube 高速流媒体解锁机场推荐",
    description:
      "梳理具备大流量月配额（120GB–350GB）及原生流媒体解锁标注的机场清单，兼顾 HK/TW/JP/SG/US 节点带宽基准。",
    badge: "STREAMING / 4K 原生解锁",
    summary: "观看 4K 流媒体建议预留至少 120GB/月以上真实可用流量，并提前核对节点倍率规则。",
  },
};

export const RANKING_META: Record<
  RankingType,
  {
    title: string;
    seoTitle: string;
    description: string;
    rule: string;
    badge: string;
  }
> = {
  overall: {
    title: "14 家机场综合核验排行榜",
    seoTitle: "2026 机场综合排行榜：14 家核验品牌价格、流量与专线对比",
    description:
      "依指定顺序并核验公开套餐资料整理的 2026 中文机场综合排行榜，涵盖微风网络、暮光网络、飞猫云、无忧等 14 家机场节点与价格对比。",
    rule: "严格按指定排序展示 14 家核验品牌，公开标注资费来源（jiediantuijian.shop）及尚未本地复测项。",
    badge: "RANKING / OVERALL #01-#14",
  },
  value: {
    title: "机场性价比（每 GB 单价）排行榜",
    seoTitle: "2026 机场性价比排行榜：每 GB 单价自动核算对比（含月付/不限时区分）",
    description:
      "基于每 GB 单价 = 月付价格 / 可用流量自动核算排序，严格区分纯月付、年付折算与不限时流量包，梯子云 500GB 未知报价不参与排序。",
    rule: "统一采用可核验月付主力档位自动计算每 GB 单价由低到高排序；年付折算与不限时包单独备注。",
    badge: "RANKING / ¥ PER GB",
  },
  budget: {
    title: "低预算月付门槛机场排行榜",
    seoTitle: "2026 低预算梯子排行榜：¥4.9 起步高性价比平价机场榜单",
    description:
      "按实际可验证最低月付起步价从低到高排序，覆盖飞V ¥4.9、微风网络 ¥8、飞猫云 ¥16 等低门槛正规订阅。",
    rule: "仅统计可核验公开月付起步价（升序），不将年付折算均价冒充单月门槛价。",
    badge: "RANKING / LOWEST ENTRY",
  },
  stable: {
    title: "专线稳定性与晚高峰架构排行榜",
    seoTitle: "2026 高稳定性机场排行榜：IEPL/IPLC 专线与双入口架构排序",
    description:
      "根据专线等级（IEPL/IPLC 纯专线与双入口冗余 > 专线+中转 > 普通优化直连）及参考丢包率梳理的稳定性排行榜。",
    rule: "在无全网长周期本地探针实测前，不虚构主观稳定性评分，只按线路物理架构与公开冗余规格分级。",
    badge: "RANKING / ARCHITECTURE",
  },
};

export function extractHeadings(html: string): Array<{ id: string; text: string; level: number }> {
  const headings: Array<{ id: string; text: string; level: number }> = [];
  let idx = 0;
  for (const m of html.matchAll(/<h([23])(?:\s+id=["']([^"']+)["'])?[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    idx += 1;
    const level = Number(m[1]);
    const text = m[3].replace(/<[^>]+>/g, "").trim();
    const id = m[2] || `sec-${idx}`;
    headings.push({ id, text, level });
  }
  return headings;
}

export function injectHeadingIds(html: string): string {
  let idx = 0;
  return html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (full, level, attrs, inner) => {
    idx += 1;
    if (/\bid=/.test(attrs)) return full;
    return `<h${level} id="sec-${idx}"${attrs}>${inner}</h${level}>`;
  });
}
