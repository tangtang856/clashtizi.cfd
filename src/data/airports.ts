export type BillingCycle =
  | "monthly"
  | "quarterly"
  | "half-yearly"
  | "yearly"
  | "pay-as-you-go";

export interface Plan {
  name: string;
  billingCycle: BillingCycle;
  price: number;
  currency: "CNY" | "USD";
  trafficGB: number;
  multiplierNote: string;
  deviceLimit?: string;
  verified: boolean;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  description: string;

  officialUrl?: string;
  affiliateUrl?: string;

  startingPrice?: number;
  currency?: "CNY" | "USD";
  billingSummary: string;
  lineType: string;

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit?: string;

  aiSupport?: string[];
  streamingSupport?: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];

  sources: string[];

  lastVerified?: string;

  testStatus: "tested" | "official-data" | "unverified";
  speedTestNote: string;
  categories: Array<"budget" | "premium" | "beginner" | "stable" | "ai" | "streaming">;
}

export const SITE_CONFIG = {
  siteName: "Clash梯子资讯",
  domain: "https://clashtizi.cfd",
  lastUpdated: "2026-12-01",
  usdToCnyRef: 7.25, // 仅用于跨币种参考展示，页面均标注原币种
};

export const AIRPORTS: Airport[] = [
  {
    id: "flyingbird",
    name: "FlyingBird（飞鸟机场）",
    slug: "flyingbird",
    description:
      "主打全 IPLC 专线接入的月付周期型机场，采用 Shadowsocks 与 Trojan 协议，不限速且不限制同时在线设备数，适合日常主力上网、4K 流媒体与 AI 服务。",
    officialUrl: "https://flyingbird.cc（防封域名可能迭代，请核对官方发布页）",
    startingPrice: 15,
    currency: "CNY",
    billingSummary: "¥15 / 月起（100GB/月，30天重置）",
    lineType: "全 IPLC 专线（官方公开资料）",
    plans: [
      {
        name: "青铜套餐",
        billingCycle: "monthly",
        price: 15,
        currency: "CNY",
        trafficGB: 100,
        multiplierNote: "以客户端节点标示倍率为准（常规节点按 1x 计）",
        deviceLimit: "不限设备数",
        verified: true,
      },
      {
        name: "白银套餐",
        billingCycle: "monthly",
        price: 30,
        currency: "CNY",
        trafficGB: 200,
        multiplierNote: "以客户端节点标示倍率为准",
        deviceLimit: "不限设备数",
        verified: true,
      },
      {
        name: "黄金套餐",
        billingCycle: "monthly",
        price: 75,
        currency: "CNY",
        trafficGB: 500,
        multiplierNote: "以客户端节点标示倍率为准",
        deviceLimit: "不限设备数",
        verified: true,
      },
      {
        name: "钻石套餐",
        billingCycle: "monthly",
        price: 150,
        currency: "CNY",
        trafficGB: 1000,
        multiplierNote: "以客户端节点标示倍率为准",
        deviceLimit: "不限设备数",
        verified: true,
      },
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "日本", "新加坡", "台湾", "美国", "韩国等主流地区（具体实时节点以面板为准）"],
    deviceLimit: "官方资料标注不限同时在线设备数（仅限个人/家庭合理使用）",
    aiSupport: ["ChatGPT（据公开资料支持解锁，实际以节点落地为准）", "Claude（视节点地区而定）"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K"],
    advantages: [
      "入门青铜套餐仅 ¥15/月（100GB），在专线机场中月付门槛较低",
      "官方资料显示不限制设备数与峰值带宽，适合多设备用户",
      "支持按月购买并可单独购买补流量叠加包，降低长周期锁仓风险",
    ],
    disadvantages: [
      "无永久免费或按量不限时套餐，月度未用完流量每 30 天重置清零",
      "本站尚未进行独立多地晚高峰连续实测，真实晚高峰速率标注为尚未核实",
      "商业机场受上游链路波动影响时，仍建议优先选择月付周期",
    ],
    suitableFor: ["预算 15–30 元/月的主力用户", "多设备同时在线用户", "需要专线低延迟的新手用户"],
    sources: [
      "FlyingBird 公开套餐资料与第三方评测汇编（2026-12 核验整理）",
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    speedTestNote: "尚未核实（仅收录公开套餐与协议资料，未展示虚构测速图）",
    categories: ["budget", "beginner", "stable", "ai", "streaming"],
  },
  {
    id: "mojie",
    name: "魔戒机场（Mojie）",
    slug: "mojie",
    description:
      "国内知名的纯按量付费（不限时）机场，流量购买后不过期且不限制设备数，采用直连与公网隧道中转节点，非常适合作备用梯子或低频轻度使用。",
    officialUrl: "https://mojie.me（域名存在防封镜像，请注意辨别）",
    startingPrice: 14.9,
    currency: "CNY",
    billingSummary: "约 ¥14.9 / 130GB（不限时按量包，非月付）",
    lineType: "直连 + 公网隧道中转",
    plans: [
      {
        name: "按量基础包（130GB）",
        billingCycle: "pay-as-you-go",
        price: 14.9,
        currency: "CNY",
        trafficGB: 130,
        multiplierNote: "不限时流量包；不同倍率节点按倍率扣费，不可等同于固定月付单价",
        deviceLimit: "不限设备数",
        verified: true,
      },
      {
        name: "按量进阶包（210GB）",
        billingCycle: "pay-as-you-go",
        price: 29.9,
        currency: "CNY",
        trafficGB: 210,
        multiplierNote: "不限时流量包；不同地区节点倍率可能不同",
        deviceLimit: "不限设备数",
        verified: true,
      },
      {
        name: "按量大容量包（420GB）",
        billingCycle: "pay-as-you-go",
        price: 42,
        currency: "CNY",
        trafficGB: 420,
        multiplierNote: "公开价格区间约 ¥42–¥52，以官网下单页实时标价为准",
        deviceLimit: "不限设备数",
        verified: true,
      },
    ],
    protocols: ["Shadowsocks", "Trojan（部分客户端支持 Mihomo/Clash 通用订阅）"],
    regions: ["香港", "日本", "新加坡", "美国", "台湾等常见地区"],
    deviceLimit: "不限同时在线设备数量",
    aiSupport: ["ChatGPT（依赖可用非港节点，解锁状态随 IP 波动）"],
    streamingSupport: ["YouTube", "部分节点支持 Netflix（低价中转节点解锁稳定性未核实）"],
    advantages: [
      "按量付费且流量永久不限时，用多少扣多少，完全不浪费闲置月租",
      "极佳的主力机场“备用气囊”，突发断连时可随时顶上",
      "不限设备数量，适合手机、电脑、平板偶尔查阅资料",
    ],
    disadvantages: [
      "线路为直连与公网中转（非全 IPLC），晚高峰稳定度通常弱于高价专线",
      "不同期或不同节点的流量倍率与可用率存在波动，实际速率尚未核实",
      "按量包单次价格不可直接当作包月性价比与月付套餐混排",
    ],
    suitableFor: ["每月流量极少的轻度用户", "已有主力机场、需要备用线路的用户", "短期出差临时上网"],
    sources: [
      "魔戒机场公开按量套餐记录与社区整理资料（2026-12 核验整理）",
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    speedTestNote: "尚未核实（实际晚高峰丢包与倍率明细请以购后客户端实测为准）",
    categories: ["budget", "beginner"],
  },
  {
    id: "just-my-socks",
    name: "Just My Socks（搬瓦工官方）",
    slug: "just-my-socks",
    description:
      "海外主机商搬瓦工（BandwagonHost）官方自营的代理服务，主打非中国大陆主体运营、支持 IP 被墙自动免费更换，提供洛杉矶 CN2 GIA、香港 CMI 与伦敦等节点。",
    officialUrl: "https://justmysocks.net / https://justmysocks5.net",
    startingPrice: 5.88,
    currency: "USD",
    billingSummary: "$5.88 / 月起（约 ¥42.6/月，LA 500GB 套餐）",
    lineType: "CN2 GIA / CMI+NTT 海外直连优化线路",
    plans: [
      {
        name: "LA 500（洛杉矶）",
        billingCycle: "monthly",
        price: 5.88,
        currency: "USD",
        trafficGB: 500,
        multiplierNote: "1x 计费；2.5Gbps 带宽",
        deviceLimit: "最多 5 台设备",
        verified: true,
      },
      {
        name: "London 500（伦敦）",
        billingCycle: "monthly",
        price: 6.8,
        currency: "USD",
        trafficGB: 500,
        multiplierNote: "1x 计费；欧洲方向优化",
        deviceLimit: "最多 5 台设备",
        verified: true,
      },
      {
        name: "HK CMI+NTT 500（香港）",
        billingCycle: "monthly",
        price: 8.99,
        currency: "USD",
        trafficGB: 500,
        multiplierNote: "1x 计费；香港低延迟入口",
        deviceLimit: "最多 5 台设备",
        verified: true,
      },
      {
        name: "LA 1000（洛杉矶大流量）",
        billingCycle: "monthly",
        price: 9.88,
        currency: "USD",
        trafficGB: 1000,
        multiplierNote: "1x 计费；5Gbps 带宽",
        deviceLimit: "不限设备数",
        verified: true,
      },
    ],
    protocols: ["Shadowsocks", "V2Ray (VMess)"],
    regions: ["美国洛杉矶（CN2 GIA）", "英国伦敦", "中国香港（CMI+NTT）", "日本（部分高级套餐/节点）"],
    deviceLimit: "基础 500GB 套餐限 5 台设备，LA 1000 及以上套餐不限设备数",
    aiSupport: ["ChatGPT（美国原生或非限制区段表现相对友好，具体 IP 状态动态变化）"],
    streamingSupport: ["YouTube", "部分流媒体（不以全地区原生流媒体解锁作为核心卖点）"],
    advantages: [
      "海外正规商家 BandwagonHost 官方运营，跑路风险极低",
      "特色“IP 被墙自动更换”机制，免去自建 VPS 手动换 IP 烦恼",
      "LA 500 给出 500GB 大流量且无复杂倍率陷阱，美元计费清晰透明",
    ],
    disadvantages: [
      "美元定价门槛约 $5.88/月起，相比国内十几元入门机场略贵",
      "地区覆盖远少于主流多国机场，缺少冷门国家与大量家宽落地",
      "界面偏传统英文控制台，新手首次获取订阅与配置需要对照教程",
    ],
    suitableFor: ["极度看重长期稳健与商家背景的用户", "需要大流量美西节点办公/AI 用户", "不愿频繁更换梯子品牌的省心党"],
    sources: [
      "Just My Socks 官方公开套餐页（2026-12 核验整理）",
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    speedTestNote: "尚未核实（官方标称 2.5Gbps–5Gbps 端口，实际三网本地速率因宽带而异）",
    categories: ["stable", "ai", "beginner"],
  },
  {
    id: "flowercloud",
    name: "FlowerCloud（花云）",
    slug: "flowercloud",
    description:
      "运营多年的老牌第一梯队高端专线机场，采用纯正 IEPL 专线与国内双入口（联通+移动），提供大量海外高质量及冷门落地节点，在流媒体与 AI 场景口碑突出。",
    officialUrl: "https://flowercloud.net（请通过官方发布页核对最新可用入口）",
    startingPrice: 39,
    currency: "CNY",
    billingSummary: "¥39 / 月起（Lite 约 100–150GB），另有 Air 年付 ¥128/年",
    lineType: "纯 IEPL 专线 + 国内双入口",
    plans: [
      {
        name: "Air 轻享年付版",
        billingCycle: "yearly",
        price: 128,
        currency: "CNY",
        trafficGB: 240,
        multiplierNote: "年付共 240GB（每月约 20GB），仅限个人年付，不可与其他月付套餐混淆",
        deviceLimit: "以官方实时面板限制为准",
        verified: true,
      },
      {
        name: "Lite 套餐",
        billingCycle: "monthly",
        price: 39,
        currency: "CNY",
        trafficGB: 100,
        multiplierNote: "公开资料标注约 100–150GB/月，按保守下限 100GB 核算",
        deviceLimit: "以官方实时面板限制为准",
        verified: true,
      },
      {
        name: "Plus 套餐",
        billingCycle: "monthly",
        price: 58,
        currency: "CNY",
        trafficGB: 300,
        multiplierNote: "公开资料标注约 300–400GB/月，按保守下限 300GB 核算",
        deviceLimit: "以官方实时面板限制为准",
        verified: true,
      },
      {
        name: "Max 套餐",
        billingCycle: "monthly",
        price: 113,
        currency: "CNY",
        trafficGB: 1000,
        multiplierNote: "每月约 1000GB，适合重度团队或 4K 观影",
        deviceLimit: "以官方实时面板限制为准",
        verified: true,
      },
    ],
    protocols: ["Shadowsocks", "Trojan（需留意官网订阅开关安全策略）"],
    regions: ["香港", "日本", "台湾", "新加坡", "美国", "含冷门地区及星链/家宽类落地（以实时列表为准）"],
    deviceLimit: "尚未核实具体同时在线设备上限（购买前请核对套餐详情）",
    aiSupport: ["ChatGPT", "Claude", "Gemini（多地区原生/优质落地支持度高）"],
    streamingSupport: ["Netflix", "Disney+", "HBO Max", "YouTube 4K"],
    advantages: [
      "老牌专线架构配合双入口冗余，应对单线波动能力较强",
      "落地节点种类丰富，兼顾冷门地区与高纯净度 AI/流媒体需求",
      "提供 ¥128/年的 Air 极轻量年付档位供轻度备份使用",
    ],
    disadvantages: [
      "月付入门价 ¥39/月，不适合预算极低的纯白嫖或低价党",
      "部分安全策略下需在官网手动开启订阅链接开关，新手需阅读指引",
      "具体各节点即时倍率与设备数限制标注为部分尚未核实",
    ],
    suitableFor: ["注重节点纯净度与多地区落地的进阶用户", "高频使用 AI 工具与流媒体观影人群", "预算 39–60 元/月的品质用户"],
    sources: [
      "FlowerCloud 公开套餐汇总与社区使用记录（2026-12 核验整理）",
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    speedTestNote: "尚未核实（未采集独立实测吞吐与丢包数据）",
    categories: ["premium", "stable", "ai", "streaming"],
  },
  {
    id: "wgetcloud",
    name: "WgetCloud（全球加速）",
    slug: "wgetcloud",
    description:
      "成立于 2021 年的高端专线机场，采用国内优质 BGP 接入结合海外专线与亚马逊 Global Accelerator 加速，支持后台直接自定义分流规则与定制客户端。",
    officialUrl: "https://wgetcloud.com（请通过官方渠道验证防钓鱼地址）",
    startingPrice: 79,
    currency: "CNY",
    billingSummary: "¥79 / 月起（基础专线 160GB/月）",
    lineType: "国内 BGP 入口 + 高品质专线 / Global Accelerator",
    plans: [
      {
        name: "基础专线",
        billingCycle: "monthly",
        price: 79,
        currency: "CNY",
        trafficGB: 160,
        multiplierNote: "季付/年付折算流量会有递增，以官网计算为准",
        deviceLimit: "支持官网按需选购设备增值包",
        verified: true,
      },
      {
        name: "优质专线",
        billingCycle: "monthly",
        price: 89,
        currency: "CNY",
        trafficGB: 180,
        multiplierNote: "1x 基础核算（高倍率特殊节点以列表标注为准）",
        deviceLimit: "支持官网按需选购设备增值包",
        verified: true,
      },
      {
        name: "精品专线",
        billingCycle: "monthly",
        price: 99,
        currency: "CNY",
        trafficGB: 200,
        multiplierNote: "适合对晚高峰路由优先级要求更高的用户",
        deviceLimit: "支持官网按需选购设备增值包",
        verified: true,
      },
    ],
    protocols: ["Trojan（主力）", "Shadowsocks（部分路由器配置支持）"],
    regions: ["香港", "日本", "台湾", "新加坡", "美国", "英国", "韩国", "德国", "加拿大", "澳大利亚等全球多国"],
    deviceLimit: "默认支持基础设备数并可在官网自定义增值（具体默认上限尚未核实）",
    aiSupport: ["ChatGPT", "Claude", "Gemini（官方内置分流模板支持常见 AI 域名）"],
    streamingSupport: ["Netflix", "Disney+", "Spotify", "YouTube"],
    advantages: [
      "官网后台内置分流规则自定义功能，无需依赖第三方不明订阅转换站，安全性更高",
      "提供 Windows 与 macOS 官方定制客户端，同时也全面兼容 Clash/Shadowrocket/Stash",
      "路由分级清晰（基础/优质/精品），新用户常见首单优惠（以官网实时活动为准）",
    ],
    disadvantages: [
      "定价偏高端（¥79/月起），每 GB 单价明显高于性价比中转机场",
      "部分默认设备配额需要通过官网增值包扩展，选购时需留意总成本",
      "缺少独立测速曲线核验，当前性能状态标注为官方公开资料",
    ],
    suitableFor: ["注重订阅隐私与安全性的开发/办公用户", "希望开箱即用定制客户端的 macOS/Windows 用户", "预算充足的稳定专线需求者"],
    sources: [
      "WgetCloud 公开产品文档与行业资料整理（2026-12 核验整理）",
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    speedTestNote: "尚未核实（仅核验公开套餐、协议与分流特性）",
    categories: ["premium", "stable", "ai", "streaming"],
  },
  {
    id: "tagvpn",
    name: "TagVPN（TAG 机场）",
    slug: "tagvpn",
    description:
      "运营多年的老牌 IEPL 专线机场，以覆盖 80+ 至 200+ 国家/地区的超广冷门节点与原生/家宽 IP 著称，适合跨境电商、特定地区业务与冷门流媒体需求。",
    officialUrl: "https://tagvpn.net",
    startingPrice: undefined,
    currency: "CNY",
    billingSummary: "季付/年付为主（当前实时档位精确价格与流量尚未核实）",
    lineType: "IEPL 专线 + 多国原生/家宽落地",
    plans: [],
    protocols: ["Shadowsocks / Trojan（具体实时支持清单以官网面板为准）"],
    regions: ["覆盖 80+ 国家与地区（含大量欧美、南美、东南亚及冷门小国节点）"],
    deviceLimit: "尚未核实",
    aiSupport: ["支持主流海外 AI 地区节点（具体区段解锁实时状态尚未核实）"],
    streamingSupport: ["多国跨区流媒体（冷门国家库存优势明显，实时解锁尚未核实）"],
    advantages: [
      "全球国家与地区覆盖数量在中文机场中处于第一梯队",
      "适合需要小众国家 IP（如特定地区注册、外贸、跨区验证）的用户",
      "老牌 IEPL 架构，运营周期较长",
    ],
    disadvantages: [
      "当前各档位精确月付/季付价格、具体流量上限与设备数尚未核实，不参与价格自动排序",
      "一般偏向季付或年付门槛，不适合仅想十几元试水的新手",
    ],
    suitableFor: ["需要冷门国家/地区节点的跨境业务人员", "跨区流媒体深度用户", "已了解机场机制的进阶用户"],
    sources: [
      "TagVPN 公开介绍与地区覆盖汇总（2026-12；精确价格待核实）",
    ],
    lastVerified: "2026-12-01",
    testStatus: "unverified",
    speedTestNote: "尚未核实（实时档位价格、精确流量配额与测速数据均标记为尚未核实，不参与性价比自动排名）",
    categories: ["premium", "streaming"],
  },
];
