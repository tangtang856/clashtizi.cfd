/* 静态同步数据层：与 src/data/airports.ts 保持一致，供前端搜索与横向对比工具在 file:// 及线上直接读取 */
window.CLASHTIZI_DATA = {
  usdToCnyRef: 7.25,
  airports: [
    {
      id: "flyingbird",
      name: "FlyingBird（飞鸟机场）",
      slug: "flyingbird",
      billingSummary: "¥15 / 月起（100GB/月，30天重置）",
      lineType: "全 IPLC 专线（官方公开资料）",
      startingPlanText: "¥15 / 月（100GB）",
      perGbText: "¥0.15 / GB（月付青铜套餐 1x 基准）",
      billingType: "月付/周期订阅",
      protocols: ["Shadowsocks", "Trojan"],
      regions: ["香港", "日本", "新加坡", "台湾", "美国", "韩国等"],
      deviceLimit: "不限设备数（个人合理使用）",
      aiSupport: "ChatGPT、Claude（视落地节点而定）",
      streamingSupport: "Netflix、Disney+、YouTube 4K",
      advantages: [
        "¥15/月（100GB）专线月付门槛较低",
        "不限设备同时在线数，适合多端",
        "支持按月付费及叠加补流量包"
      ],
      disadvantages: [
        "30天周期重置，未用完流量不结转",
        "本站尚未开展独立多地晚高峰连续实测"
      ],
      testStatusLabel: "官方公开资料 / 速率尚未核实",
      profileUrl: "airport/flyingbird/index.html",
      reviewUrl: "review/flyingbird/index.html"
    },
    {
      id: "mojie",
      name: "魔戒机场（Mojie）",
      slug: "mojie",
      billingSummary: "约 ¥14.9 / 130GB（不限时按量包）",
      lineType: "直连 + 公网隧道中转",
      startingPlanText: "约 ¥14.9（130GB 不限时）",
      perGbText: "约 ¥0.115 / GB（按量不限时包，不与月付混排）",
      billingType: "按量付费（不限时）",
      protocols: ["Shadowsocks", "Trojan"],
      regions: ["香港", "日本", "新加坡", "美国", "台湾等"],
      deviceLimit: "不限设备数",
      aiSupport: "ChatGPT（依赖非港可用节点，状态随 IP 波动）",
      streamingSupport: "YouTube、部分 Netflix 节点（稳定性未核实）",
      advantages: [
        "流量永久不过期，适合轻度或应急备用",
        "极低沉没成本，不限同时在线设备数",
        "支持 130GB 至大容量多种流量包"
      ],
      disadvantages: [
        "非全 IPLC 专线，晚高峰波动概率高于高端专线",
        "部分节点倍率与实时速度尚未核实"
      ],
      testStatusLabel: "官方公开资料 / 速率尚未核实",
      profileUrl: "airport/mojie/index.html",
      reviewUrl: "review/mojie/index.html"
    },
    {
      id: "just-my-socks",
      name: "Just My Socks（搬瓦工官方）",
      slug: "just-my-socks",
      billingSummary: "$5.88 / 月起（500GB/月，LA CN2 GIA）",
      lineType: "CN2 GIA / CMI+NTT 优化直连",
      startingPlanText: "$5.88 / 月（约 ¥42.6/月，500GB）",
      perGbText: "$0.0118 / GB（约 ¥0.085 / GB 参考折算）",
      billingType: "月付（美元计费）",
      protocols: ["Shadowsocks", "V2Ray (VMess)"],
      regions: ["美国洛杉矶", "英国伦敦", "中国香港", "日本"],
      deviceLimit: "500GB 档限 5 台；1TB 档不限设备",
      aiSupport: "ChatGPT（美西区段支持度相对友好）",
      streamingSupport: "YouTube、部分区域流媒体（非全解锁定位）",
      advantages: [
        "海外正规主机商自营，运营稳健、跑路风险极低",
        "IP 被墙支持自动免费更换",
        "500GB 大流量且 1x 透明计费"
      ],
      disadvantages: [
        "美元月付约 ¥42 起，高于入门机场",
        "节点覆盖国家较少，缺少冷门小国节点",
        "英文面板对零基础新手有轻微上手门槛"
      ],
      testStatusLabel: "官方公开资料 / 速率尚未核实",
      profileUrl: "airport/just-my-socks/index.html",
      reviewUrl: "review/just-my-socks/index.html"
    },
    {
      id: "flowercloud",
      name: "FlowerCloud（花云）",
      slug: "flowercloud",
      billingSummary: "¥39 / 月起（Lite 约 100–150GB），另有 Air ¥128/年",
      lineType: "纯 IEPL 专线 + 国内双入口",
      startingPlanText: "¥39 / 月（Lite 约 100–150GB）",
      perGbText: "¥0.26–¥0.39 / GB（Lite 月付区间）",
      billingType: "月付 / 特定年付",
      protocols: ["Shadowsocks", "Trojan"],
      regions: ["港/日/台/新/美 + 多冷门及家宽/星链落地"],
      deviceLimit: "尚未核实具体同时在线设备上限",
      aiSupport: ["ChatGPT", "Claude", "Gemini（多地区高纯净落地）"].join("、"),
      streamingSupport: "Netflix、Disney+、HBO Max、YouTube 4K",
      advantages: [
        "国内双入口 + 纯 IEPL 专线冗余较强",
        "海外落地质量与冷门地区覆盖丰富",
        "AI 与多区流媒体解锁口碑较好"
      ],
      disadvantages: [
        "月付门槛 ¥39 起，预算要求偏中高",
        "官网订阅开关安全策略需新手手动确认",
        "具体设备限制与实时速度尚未核实"
      ],
      testStatusLabel: "官方公开资料 / 部分参数尚未核实",
      profileUrl: "airport/flowercloud/index.html",
      reviewUrl: "review/flowercloud/index.html"
    },
    {
      id: "wgetcloud",
      name: "WgetCloud（全球加速）",
      slug: "wgetcloud",
      billingSummary: "¥79 / 月起（基础专线 160GB/月）",
      lineType: "国内 BGP + 专线 / Global Accelerator",
      startingPlanText: "¥79 / 月（160GB）",
      perGbText: "¥0.494 / GB（基础专线月付）",
      billingType: "月付/季付/年付",
      protocols: ["Trojan", "Shadowsocks"],
      regions: ["港/日/台/新/美/英/韩/德/加/澳等全球多国"],
      deviceLimit: "默认配额 + 官网增值包（默认数尚未核实）",
      aiSupport: "ChatGPT、Claude、Gemini（内置分流规则）",
      streamingSupport: "Netflix、Disney+、Spotify、YouTube",
      advantages: [
        "官网后台支持自定义分流，无需第三方订阅转换",
        "提供 Windows / macOS 官方定制客户端",
        "专线分级明确，稳定定位清晰"
      ],
      disadvantages: [
        "¥79/月起，每 GB 成本偏高",
        "扩展设备数可能产生额外增值费用",
        "独立晚高峰测速曲线尚未核实"
      ],
      testStatusLabel: "官方公开资料 / 部分参数尚未核实",
      profileUrl: "airport/wgetcloud/index.html",
      reviewUrl: "review/wgetcloud/index.html"
    },
    {
      id: "tagvpn",
      name: "TagVPN（TAG 机场）",
      slug: "tagvpn",
      billingSummary: "季付/年付为主（实时档位精确价格与流量尚未核实）",
      lineType: "IEPL 专线 + 多国原生/家宽落地",
      startingPlanText: "尚未核实",
      perGbText: "尚未核实（不参与价格自动排序）",
      billingType: "季付/年付（尚未核实）",
      protocols: ["Shadowsocks / Trojan（以官网面板为准）"],
      regions: ["覆盖 80+ 国家与地区（冷门地区优势明显）"],
      deviceLimit: "尚未核实",
      aiSupport: "主流地区支持（实时状态尚未核实）",
      streamingSupport: "多国跨区流媒体（实时状态尚未核实）",
      advantages: [
        "全球 80+ 国家/地区超广覆盖，适合冷门 IP 需求",
        "老牌 IEPL 架构，专注跨区业务与家宽落地"
      ],
      disadvantages: [
        "当前精确档位价格、流量配额与设备上限尚未核实",
        "偏重季付/年付，不适合低价月付试水"
      ],
      testStatusLabel: "部分资料尚未核实（不参与自动排序）",
      profileUrl: "airport/tagvpn/index.html",
      reviewUrl: ""
    }
  ],
  searchIndex: [
    { title: "首页：机场推荐与 VPN 节点选购指南", desc: "围绕机场推荐、梯子推荐、性价比机场与 VPN 节点的总览门户", url: "index.html", tag: "首页" },
    { title: "高性价比机场推荐与低预算方案", desc: "月付低预算套餐与按量不限时备选分析", url: "recommend/budget/index.html", tag: "专题推荐" },
    { title: "高端 IEPL 专线机场推荐", desc: "适合办公、开发与高频跨区需求的专线方案", url: "recommend/premium/index.html", tag: "专题推荐" },
    { title: "新手梯子与机场入门推荐指南", desc: "首次选购机场节点必看避坑清单与月付原则", url: "recommend/beginner/index.html", tag: "专题推荐" },
    { title: "高稳定性 VPN 机场推荐", desc: "降低断连与跑路风险的线路冗余与商家核查", url: "recommend/stable/index.html", tag: "专题推荐" },
    { title: "AI 服务专用机场节点推荐", desc: "面向 ChatGPT、Claude、Gemini 的节点地区选择", url: "recommend/ai/index.html", tag: "专题推荐" },
    { title: "流媒体解锁机场节点推荐", desc: "Netflix、Disney+、YouTube 4K 跨区观影参考", url: "recommend/streaming/index.html", tag: "专题推荐" },
    { title: "机场综合核验排行榜", desc: "公开评分权重与透明核验维度对比", url: "ranking/overall/index.html", tag: "排行榜" },
    { title: "性价比机场每 GB 单价排行榜", desc: "严格区分月付、年付与按量不限时，杜绝虚构排序", url: "ranking/value/index.html", tag: "排行榜" },
    { title: "低预算与备用机场榜单", desc: "小额月付与按量备用套餐筛选参考", url: "ranking/budget/index.html", tag: "排行榜" },
    { title: "稳定性优先机场核验榜单", desc: "面向长期稳定办公的线路架构对比", url: "ranking/stable/index.html", tag: "排行榜" },
    { title: "机场横向对比工具", desc: "选择 2–4 家机场对比价格、流量、每 GB 成本与协议", url: "compare/index.html", tag: "工具" },
    { title: "FlyingBird（飞鸟机场）资料档案", desc: "¥15/月起 IPLC 专线套餐参数与协议信息", url: "airport/flyingbird/index.html", tag: "资料库" },
    { title: "魔戒机场（Mojie）资料档案", desc: "按量付费不限时流量包参数与适用场景", url: "airport/mojie/index.html", tag: "资料库" },
    { title: "Just My Socks（JMS）资料档案", desc: "搬瓦工官方 CN2 GIA 套餐与自动换 IP 机制", url: "airport/just-my-socks/index.html", tag: "资料库" },
    { title: "FlowerCloud（花云）资料档案", desc: "双入口 IEPL 专线与多地区落地资料", url: "airport/flowercloud/index.html", tag: "资料库" },
    { title: "WgetCloud（全球加速）资料档案", desc: "BGP + 专线与内置自定义分流资料", url: "airport/wgetcloud/index.html", tag: "资料库" },
    { title: "TagVPN（TAG）资料档案", desc: "80+ 国家地区覆盖与待核验说明", url: "airport/tagvpn/index.html", tag: "资料库" },
    { title: "FlyingBird（飞鸟机场）独立评测", desc: "专线定位、优缺点分析与购买注意事项", url: "review/flyingbird/index.html", tag: "独立评测" },
    { title: "魔戒机场（Mojie）独立评测", desc: "按量付费模式适合谁、有什么局限", url: "review/mojie/index.html", tag: "独立评测" },
    { title: "Just My Socks（JMS）独立评测", desc: "海外主体稳健性、CN2 GIA 与局限分析", url: "review/just-my-socks/index.html", tag: "独立评测" },
    { title: "FlowerCloud（花云）独立评测", desc: "双入口 IEPL、流媒体与 AI 解锁评估", url: "review/flowercloud/index.html", tag: "独立评测" },
    { title: "WgetCloud（全球加速）独立评测", desc: "自定义分流安全性与高定价定位分析", url: "review/wgetcloud/index.html", tag: "独立评测" },
    { title: "Windows 机场客户端配置教程", desc: "Clash Verge Rev 下载、导入订阅与分流设置", url: "guides/windows/index.html", tag: "使用教程" },
    { title: "Android 安卓手机机场配置教程", desc: "Clash Meta / v2rayN 导入订阅与后台保活", url: "guides/android/index.html", tag: "使用教程" },
    { title: "iOS 苹果设备配置教程", desc: "外区 Apple ID 与 Shadowrocket / Stash 导入说明", url: "guides/ios/index.html", tag: "使用教程" },
    { title: "macOS 苹果电脑配置教程", desc: "Mac 系统代理与 TUN 模式配置详解", url: "guides/macos/index.html", tag: "使用教程" },
    { title: "Clash Verge Rev 新手安装与订阅教程", desc: "通用多平台开源客户端完整配置流程", url: "guides/clash-verge-rev/index.html", tag: "使用教程" },
    { title: "如何挑选靠谱机场：买前必查 6 项指标", desc: "从计费周期、线路、协议到防骗核验指南", url: "blog/how-to-choose-airport/index.html", tag: "选购指南" },
    { title: "性价比机场核算方法与流量倍率避坑", desc: "如何计算真实每 GB 单价并识别倍率陷阱", url: "blog/value-airport-guide/index.html", tag: "选购指南" },
    { title: "传统 VPN 与代理机场有什么区别", desc: "原理、协议、速度与适用场景全面对比", url: "blog/vpn-vs-airport/index.html", tag: "科普文章" },
    { title: "直连、中转与 IEPL 专线机场节点区别", desc: "三种底层线路在延迟、晚高峰与价格上的差异", url: "blog/iepl-vs-direct-line/index.html", tag: "科普文章" },
    { title: "支持 ChatGPT 与 Netflix 的节点挑选指南", desc: "如何避开风控地区并检查落地 IP 纯净度", url: "blog/ai-streaming-node-guide/index.html", tag: "选购指南" },
    { title: "什么是 IEPL 与 IPLC 专线", desc: "内网跨境专线术语百科与识别要点", url: "glossary/iepl-iplc/index.html", tag: "知识百科" },
    { title: "什么是机场订阅链接", desc: "订阅 URL 原理与防泄露安全建议", url: "glossary/airport-subscription/index.html", tag: "知识百科" },
    { title: "什么是节点流量倍率", desc: "0.5x、1x 与 2x 流量扣费计算方式解析", url: "glossary/traffic-multiplier/index.html", tag: "知识百科" },
    { title: "常见代理协议对比：SS/Trojan/Hy2/VLESS", desc: "主流协议特点与客户端兼容说明", url: "glossary/proxy-protocols/index.html", tag: "知识百科" },
    { title: "什么是原生 IP 与流媒体 AI 解锁", desc: "广播 IP、原生 IP 与家宽 IP 差异解析", url: "glossary/native-ip-unlock/index.html", tag: "知识百科" }
  ]
};
