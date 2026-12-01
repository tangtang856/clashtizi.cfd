/* 静态同步数据层：与 src/data/airports.ts 保持一致，供前端搜索与横向对比工具在 file:// 及线上直接读取 */
window.CLASHTIZI_DATA = {
  airports: [
    {
      id: "breezenet",
      name: "微风网络 Breezenet",
      slug: "breezenet",
      affiliateUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
      couponCode: "weifeng90",
      billingSummary: "¥8 / 月起（200GB/月）；进阶 ¥18/月（500GB）",
      lineType: "IEPL/IPLC 专线",
      startingPlanText: "¥8 / 月（200GB）",
      perGbText: "¥0.040 / GB（入门月付）· ¥0.036 / GB（进阶500GB）",
      billingType: "月付订阅",
      protocols: ["VLESS", "Shadowsocks", "Trojan"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国"],
      deviceLimit: "4–6 台设备",
      aiSupport: "ChatGPT Plus、Claude 3.5 Sonnet、Perplexity、Midjourney",
      streamingSupport: "Netflix 4K、Disney+、YouTube 4K、TikTok",
      advantages: [
        "¥8/月起步即可享 200GB 大流量（¥0.040/GB）",
        "IEPL/IPLC 专线支持 VLESS、SS、Trojan",
        "提供专属优惠码 weifeng90"
      ],
      disadvantages: [
        "促销高峰期入门版节点偶尔需智能排队",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/breezenet/index.html",
      reviewUrl: "review/breezenet/index.html"
    },
    {
      id: "muguang",
      name: "暮光网络",
      slug: "muguang",
      affiliateUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
      couponCode: "",
      billingSummary: "¥20 / 月起（120GB/月）；进阶 ¥38/月（300GB）",
      lineType: "专线节点",
      startingPlanText: "¥20 / 月（120GB）",
      perGbText: "¥0.167 / GB（基础月付）· ¥0.127 / GB（进阶300GB）",
      billingType: "月付订阅",
      protocols: ["VLESS", "Shadowsocks"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "德国", "英国"],
      deviceLimit: "4–6 台设备",
      aiSupport: "ChatGPT、Claude、Gemini",
      streamingSupport: "Netflix、Disney+、YouTube Premium",
      advantages: [
        "专线节点架构配合 VLESS 协议，平稳低抖动",
        "120GB–300GB 配额满足日常办公与 4K 观影"
      ],
      disadvantages: [
        "设备并发限 4–6 台，无免费试用",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/muguang/index.html",
      reviewUrl: "review/muguang/index.html"
    },
    {
      id: "feimaoyun",
      name: "飞猫云",
      slug: "feimaoyun",
      affiliateUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
      couponCode: "flycat888",
      billingSummary: "年付折算约 ¥7/月（150GB）；畅享月付 ¥16/月（350GB）",
      lineType: "IEPL/IPLC + 优质中转混合调度",
      startingPlanText: "年付折算约 ¥7/月（150GB）；纯月付 ¥16/月（350GB）",
      perGbText: "¥0.047/GB（年付折算）· ¥0.046/GB（畅享月付）",
      billingType: "月付 / 年付折算",
      protocols: ["Shadowsocks", "V2Ray", "Trojan"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "韩国", "德国", "英国"],
      deviceLimit: "4–6 台设备",
      aiSupport: "ChatGPT、Claude、Copilot",
      streamingSupport: "Netflix、Disney+、YouTube Premium",
      advantages: [
        "畅享月付 ¥16/月含 350GB（¥0.046/GB），年付折算低至 ¥7/月",
        "IEPL/IPLC 与优质中转双线调度，优惠码 flycat888"
      ],
      disadvantages: [
        "冷门小众国家节点较少；年付整年总价待确认",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/feimaoyun/index.html",
      reviewUrl: "review/feimaoyun/index.html"
    },
    {
      id: "wuyou",
      name: "无忧（无忧链接）",
      slug: "wuyou",
      affiliateUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
      couponCode: "wuyou666",
      billingSummary: "¥19 / 月起（100GB/月）；进阶 ¥36/月（260GB）",
      lineType: "IPLC 专线",
      startingPlanText: "¥19 / 月（100GB）",
      perGbText: "¥0.190 / GB（基础）· ¥0.138 / GB（进阶260GB）",
      billingType: "月付订阅",
      protocols: ["Shadowsocks", "V2Ray"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国"],
      deviceLimit: "4–6 台设备",
      aiSupport: "ChatGPT、Claude",
      streamingSupport: "Netflix、Disney+、YouTube HD",
      advantages: [
        "¥19/月即可体验真实 IPLC 专线，优惠码 wuyou666",
        "100GB–260GB 均衡配额适合日常办公学习"
      ],
      disadvantages: [
        "基础档端口上限 400Mbps，不含 VLESS 协议",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/wuyou/index.html",
      reviewUrl: "review/wuyou/index.html"
    },
    {
      id: "lingmao",
      name: "灵猫",
      slug: "lingmao",
      affiliateUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
      couponCode: "",
      billingSummary: "¥25 / 月起（150GB/月）；旗舰 ¥48/月（350GB）",
      lineType: "IPLC 专线",
      startingPlanText: "¥25 / 月（150GB）",
      perGbText: "¥0.167 / GB（专线版）· ¥0.137 / GB（旗舰350GB）",
      billingType: "月付订阅",
      protocols: ["V2Ray", "Shadowsocks"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国"],
      deviceLimit: "4–6 台设备",
      aiSupport: "ChatGPT、Claude 3.5 Sonnet、Gemini",
      streamingSupport: "Netflix、Disney+、YouTube 4K",
      advantages: [
        "纯正 IPLC 专线与 150GB 起步大流量组合",
        "旗舰档千兆端口支持原生流媒体与 AI 解锁"
      ],
      disadvantages: [
        "¥25/月起步，无额外折扣码",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/lingmao/index.html",
      reviewUrl: "review/lingmao/index.html"
    },
    {
      id: "flashleap",
      name: "闪跃 FlashLeap",
      slug: "flashleap",
      affiliateUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
      couponCode: "shanyue",
      billingSummary: "¥24 / 月起（150GB/月）；进阶 ¥46/月（360GB）",
      lineType: "IPLC 纯专线",
      startingPlanText: "¥24 / 月（150GB）",
      perGbText: "¥0.160 / GB（入门）· ¥0.128 / GB（进阶360GB）",
      billingType: "月付订阅",
      protocols: ["Shadowsocks", "Trojan", "V2Ray"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "德国", "英国"],
      deviceLimit: "4–6 台设备",
      aiSupport: "ChatGPT、Claude、Midjourney",
      streamingSupport: "Netflix 4K、Disney+、YouTube 4K",
      advantages: [
        "IPLC 纯专线骨干，主打低延迟游戏与 4K 观影",
        "兼容 SS/Trojan/V2Ray 三协议，支持优惠码 shanyue"
      ],
      disadvantages: [
        "活动火爆期热门节点偶尔需抢购",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/flashleap/index.html",
      reviewUrl: "review/flashleap/index.html"
    },
    {
      id: "firefly",
      name: "萤火虫（Firefly）",
      slug: "firefly",
      affiliateUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
      couponCode: "firefly",
      billingSummary: "年付折算约 ¥8/月（60GB）；标准月付 ¥16/月（160GB）",
      lineType: "优质线路",
      startingPlanText: "年付折算约 ¥8/月（60GB）；月付 ¥16/月（160GB）",
      perGbText: "¥0.133/GB（年付折算）· ¥0.100/GB（标准月付）",
      billingType: "月付 / 年付折算",
      protocols: ["VLESS", "Trojan"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "德国", "英国"],
      deviceLimit: "3–5 台设备",
      aiSupport: "ChatGPT、Claude",
      streamingSupport: "Netflix、YouTube Premium",
      advantages: [
        "年付折算约 ¥8/月，标准月付 ¥16/月给 160GB",
        "VLESS + Trojan 现代协议，支持优惠码 firefly"
      ],
      disadvantages: [
        "入门年付折算档仅 60GB 与 3 台设备并发",
        "非纯 IPLC 内网专线；本站实测尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/firefly/index.html",
      reviewUrl: "review/firefly/index.html"
    },
    {
      id: "kuajie",
      name: "跨界（跨界云）",
      slug: "kuajie",
      affiliateUrl: "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
      couponCode: "",
      billingSummary: "¥20 / 月起（120GB/月）；旗舰 ¥42/月（320GB）",
      lineType: "全专线架构",
      startingPlanText: "¥20 / 月（120GB）",
      perGbText: "¥0.167 / GB（基础）· ¥0.131 / GB（旗舰320GB）",
      billingType: "月付订阅",
      protocols: ["Shadowsocks", "Trojan"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国"],
      deviceLimit: "4–6 台设备",
      aiSupport: "ChatGPT、Claude、Perplexity",
      streamingSupport: "Netflix、Disney+、YouTube 4K",
      advantages: [
        "全专线架构设计，兼顾 Shadowsocks 轻量低功耗",
        "120GB–320GB 月度流量配置均衡"
      ],
      disadvantages: [
        "月付套餐偶有售罄需等补货",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/kuajie/index.html",
      reviewUrl: "review/kuajie/index.html"
    },
    {
      id: "yinxingren",
      name: "隐形人",
      slug: "yinxingren",
      affiliateUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
      couponCode: "yxr888",
      billingSummary: "¥24 / 月起（144GB/月）；主力 ¥48/月（350GB）",
      lineType: "IEPL 纯专线",
      startingPlanText: "¥24 / 月（144GB）",
      perGbText: "¥0.167 / GB（入门）· ¥0.137 / GB（主力350GB）",
      billingType: "月付订阅",
      protocols: ["Shadowsocks", "Trojan", "Hysteria2"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国", "韩国"],
      deviceLimit: "5–8 台设备",
      aiSupport: "ChatGPT、Claude 3.5、Midjourney、Gemini、Copilot",
      streamingSupport: "Netflix 4K、Disney+、YouTube Premium、HBO Max",
      advantages: [
        "IEPL 纯专线搭配 Hysteria2/Trojan/SS 全协议",
        "5–8 台设备并发，支持优惠码 yxr888 与双 ISP 解锁"
      ],
      disadvantages: [
        "起步月付 ¥24 高于入门直连机场，无免费试用",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/yinxingren/index.html",
      reviewUrl: "review/yinxingren/index.html"
    },
    {
      id: "feiv",
      name: "飞V",
      slug: "feiv",
      affiliateUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
      couponCode: "",
      billingSummary: "¥4.9 / 月起（100GB/月）；另有 ¥29 不限时 200GB",
      lineType: "优化线路",
      startingPlanText: "¥4.9 / 月（100GB）",
      perGbText: "¥0.049/GB（月付）· ¥0.145/GB（¥29 不限时200GB）",
      billingType: "月付 / 按量不限时",
      protocols: ["Trojan", "V2Ray"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "德国", "英国"],
      deviceLimit: "3–5 台设备",
      aiSupport: "ChatGPT、Claude",
      streamingSupport: "YouTube HD、Bilibili港澳台、部分流媒体",
      advantages: [
        "¥4.9/月起步试错成本极低",
        "提供 ¥29/200GB 罕见不限时包，非常适合备用"
      ],
      disadvantages: [
        "优化线路晚高峰带宽（300–500Mbps）与节点数偏精简",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/feiv/index.html",
      reviewUrl: "review/feiv/index.html"
    },
    {
      id: "laddercloud",
      name: "梯子云 LadderCloud",
      slug: "laddercloud",
      affiliateUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
      couponCode: "",
      billingSummary: "¥25 / 月起（125GB/月）；海量版 ¥48/月（350GB）",
      lineType: "优化中转/专线",
      startingPlanText: "¥25 / 月（125GB）",
      perGbText: "¥0.200 / GB（基础）· ¥0.137 / GB（海量350GB）",
      billingType: "月付订阅",
      protocols: ["Shadowsocks", "Trojan", "V2Ray"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国"],
      deviceLimit: "4–6 台设备",
      aiSupport: "ChatGPT、Claude、Gemini",
      streamingSupport: "Netflix、Disney+、YouTube Premium",
      advantages: [
        "优化中转与专线调度结合，高阶档提供千兆端口",
        "支持 SS、Trojan、V2Ray 三主流协议"
      ],
      disadvantages: [
        "500GB 弹性方案具体报价尚未核实；基础单价 ¥0.200/GB",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 500GB档报价及实测尚未核实",
      profileUrl: "airport/laddercloud/index.html",
      reviewUrl: "review/laddercloud/index.html"
    },
    {
      id: "wavenet",
      name: "浪网 WaveNet",
      slug: "wavenet",
      affiliateUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
      couponCode: "",
      billingSummary: "¥30 / 月起（150GB/月）；旗舰 ¥58/月（360GB）",
      lineType: "自研客户端优化线路",
      startingPlanText: "¥30 / 月（150GB）",
      perGbText: "¥0.200 / GB（优化版）· ¥0.161 / GB（旗舰360GB）",
      billingType: "月付订阅",
      protocols: ["VLESS", "Trojan"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国"],
      deviceLimit: "5–8 台设备",
      aiSupport: "ChatGPT Plus、Claude 3.5 Sonnet、Perplexity",
      streamingSupport: "Netflix 4K、Disney+",
      advantages: [
        "150GB–360GB 充沛配额搭配 5–8 台高并发设备",
        "自研客户端优化线路结合 VLESS + Trojan 协议"
      ],
      disadvantages: [
        "¥30/月起，门槛面向中高预算用户",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/wavenet/index.html",
      reviewUrl: "review/wavenet/index.html"
    },
    {
      id: "lingdongcloud",
      name: "灵动云",
      slug: "lingdongcloud",
      affiliateUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
      couponCode: "",
      billingSummary: "¥20 / 月起（100GB/月）；畅享 ¥36/月（260GB）",
      lineType: "优化节点",
      startingPlanText: "¥20 / 月（100GB）",
      perGbText: "¥0.200 / GB（基础）· ¥0.138 / GB（畅享260GB）",
      billingType: "月付订阅",
      protocols: ["Trojan", "Shadowsocks"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "德国", "英国"],
      deviceLimit: "4–6 台设备",
      aiSupport: "ChatGPT、Claude",
      streamingSupport: "Netflix、YouTube 4K、Disney+",
      advantages: [
        "100GB–260GB 档位划分清晰透明",
        "Trojan 与 Shadowsocks 协议兼容度广"
      ],
      disadvantages: [
        "促销折扣活动少，优化节点同价位单价相对一般",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/lingdongcloud/index.html",
      reviewUrl: "review/lingdongcloud/index.html"
    },
    {
      id: "quanqiuyun",
      name: "全球云",
      slug: "quanqiuyun",
      affiliateUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
      couponCode: "tt88",
      billingSummary: "约 ¥20 / 月起（120GB/月）；海量 ¥38/月（300GB）",
      lineType: "中转优化",
      startingPlanText: "约 ¥20 / 月（120GB）",
      perGbText: "¥0.167 / GB（经典）· ¥0.127 / GB（海量300GB）",
      billingType: "月付订阅",
      protocols: ["VLESS", "Trojan"],
      regions: ["香港", "台湾", "日本", "新加坡", "美国", "德国", "英国"],
      deviceLimit: "4–6 台设备",
      aiSupport: "ChatGPT、Claude",
      streamingSupport: "Netflix、Disney+、YouTube 4K",
      advantages: [
        "深度优化中转架构结合 VLESS + Trojan 双主流协议",
        "120GB–300GB 经典配置，支持优惠码 tt88"
      ],
      disadvantages: [
        "中转架构理论延迟略高于纯内网 IEPL 专线",
        "本站独立实测速度与节点倍率尚未核实"
      ],
      testStatusLabel: "参考站公开资料 / 本站实测尚未核实",
      profileUrl: "airport/quanqiuyun/index.html",
      reviewUrl: "review/quanqiuyun/index.html"
    }
  ],
  searchIndex: [
    { title: "首页：机场推荐与 VPN 节点选购指南", desc: "围绕机场推荐、梯子推荐、性价比机场与 14 家核验品牌总览", url: "index.html", tag: "首页" },
    { title: "高性价比机场推荐与低预算方案", desc: "¥4.9–¥16 月付大流量与不限时备选分析", url: "recommend/budget/index.html", tag: "专题推荐" },
    { title: "高端 IEPL 专线机场推荐", desc: "闪跃、隐形人、灵猫与浪网等专线选型", url: "recommend/premium/index.html", tag: "专题推荐" },
    { title: "新手梯子与机场入门推荐指南", desc: "微风网络、飞猫云、飞V 等低门槛试水指导", url: "recommend/beginner/index.html", tag: "专题推荐" },
    { title: "高稳定性 VPN 机场推荐", desc: "纯 IPLC 专线与主备机场搭配思路", url: "recommend/stable/index.html", tag: "专题推荐" },
    { title: "AI 服务专用机场节点推荐", desc: "ChatGPT、Claude、Midjourney 与 Gemini 节点指南", url: "recommend/ai/index.html", tag: "专题推荐" },
    { title: "流媒体解锁机场节点推荐", desc: "Netflix 4K、Disney+ 与 YouTube 观影参考", url: "recommend/streaming/index.html", tag: "专题推荐" },
    { title: "机场综合核验排行榜", desc: "14 家品牌透明维度排序与核验规则", url: "ranking/overall/index.html", tag: "排行榜" },
    { title: "性价比机场每 GB 单价排行榜", desc: "月付、年付折算与不限时按量包分表核算", url: "ranking/value/index.html", tag: "排行榜" },
    { title: "低预算与备用机场榜单", desc: "¥4.9–¥20 区间入门月付及不限时流量包筛选", url: "ranking/budget/index.html", tag: "排行榜" },
    { title: "稳定性优先机场核验榜单", desc: "IPLC/IEPL 纯专线与自研优化架构对比", url: "ranking/stable/index.html", tag: "排行榜" },
    { title: "机场横向对比工具", desc: "在 14 家机场中任选 2–4 家对比价格、每 GB 成本与协议", url: "compare/index.html", tag: "工具" },
    { title: "微风网络 Breezenet 资料档案", desc: "¥8/月 200GB IEPL/IPLC 专线 · 优惠码 weifeng90", url: "airport/breezenet/index.html", tag: "资料库" },
    { title: "暮光网络资料档案", desc: "¥20/月 120GB 专线节点 + VLESS", url: "airport/muguang/index.html", tag: "资料库" },
    { title: "飞猫云资料档案", desc: "年付折算 ¥7/月 150GB · 月付 ¥16/350GB · flycat888", url: "airport/feimaoyun/index.html", tag: "资料库" },
    { title: "无忧（无忧链接）资料档案", desc: "¥19/月 100GB IPLC 专线 · 优惠码 wuyou666", url: "airport/wuyou/index.html", tag: "资料库" },
    { title: "灵猫资料档案", desc: "¥25/月 150GB IPLC 专线与千兆旗舰档", url: "airport/lingmao/index.html", tag: "资料库" },
    { title: "闪跃 FlashLeap 资料档案", desc: "¥24/月 150GB IPLC 纯专线 · 优惠码 shanyue", url: "airport/flashleap/index.html", tag: "资料库" },
    { title: "萤火虫（Firefly）资料档案", desc: "年付折算 ¥8/月 60GB · 月付 ¥16/160GB · firefly", url: "airport/firefly/index.html", tag: "资料库" },
    { title: "跨界（跨界云）资料档案", desc: "¥20/月 120GB 全专线架构 + Shadowsocks", url: "airport/kuajie/index.html", tag: "资料库" },
    { title: "隐形人资料档案", desc: "¥24/月 144GB IEPL 纯专线 · 优惠码 yxr888", url: "airport/yinxingren/index.html", tag: "资料库" },
    { title: "飞V资料档案", desc: "¥4.9/月 100GB 超低起步 + ¥29 不限时 200GB", url: "airport/feiv/index.html", tag: "资料库" },
    { title: "梯子云 LadderCloud 资料档案", desc: "¥25/月 125GB 优化中转/专线", url: "airport/laddercloud/index.html", tag: "资料库" },
    { title: "浪网 WaveNet 资料档案", desc: "¥30/月 150GB 自研客户端优化线路", url: "airport/wavenet/index.html", tag: "资料库" },
    { title: "灵动云资料档案", desc: "¥20/月 100GB 优化节点 + Trojan", url: "airport/lingdongcloud/index.html", tag: "资料库" },
    { title: "全球云资料档案", desc: "¥20/月 120GB 中转优化 · 优惠码 tt88", url: "airport/quanqiuyun/index.html", tag: "资料库" },
    { title: "微风网络 Breezenet 独立评测", desc: "¥8/月 200GB 性价比分析与注意事项", url: "review/breezenet/index.html", tag: "独立评测" },
    { title: "暮光网络独立评测", desc: "专线节点与 VLESS 适用场景分析", url: "review/muguang/index.html", tag: "独立评测" },
    { title: "飞猫云独立评测", desc: "年付折算与 ¥16 畅享月付性价比评估", url: "review/feimaoyun/index.html", tag: "独立评测" },
    { title: "无忧（无忧链接）独立评测", desc: "20 元内 IPLC 专线优缺点分析", url: "review/wuyou/index.html", tag: "独立评测" },
    { title: "灵猫独立评测", desc: "IPLC 专线稳定性与 4K 流媒体定位", url: "review/lingmao/index.html", tag: "独立评测" },
    { title: "闪跃 FlashLeap 独立评测", desc: "低延迟纯专线与三协议兼容评测", url: "review/flashleap/index.html", tag: "独立评测" },
    { title: "萤火虫（Firefly）独立评测", desc: "轻度入门定价与 VLESS 优缺点", url: "review/firefly/index.html", tag: "独立评测" },
    { title: "跨界（跨界云）独立评测", desc: "全专线轻量 SS 协议与跨境适用性", url: "review/kuajie/index.html", tag: "独立评测" },
    { title: "隐形人独立评测", desc: "IEPL 纯专线 + Hy2 与高并发评测", url: "review/yinxingren/index.html", tag: "独立评测" },
    { title: "飞V独立评测", desc: "¥4.9 月付与 ¥29 不限时备用场景评测", url: "review/feiv/index.html", tag: "独立评测" },
    { title: "梯子云 LadderCloud 独立评测", desc: "弹性大流量与中转专线架构评估", url: "review/laddercloud/index.html", tag: "独立评测" },
    { title: "浪网 WaveNet 独立评测", desc: "自研优化线路与高预算定位分析", url: "review/wavenet/index.html", tag: "独立评测" },
    { title: "灵动云独立评测", desc: "均衡配置与 Trojan 协议适用分析", url: "review/lingdongcloud/index.html", tag: "独立评测" },
    { title: "全球云独立评测", desc: "中转优化架构与 VLESS/Trojan 评测", url: "review/quanqiuyun/index.html", tag: "独立评测" },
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
    { title: "什么是节点流量倍率", desc: "0.5x、1x 与 2x 扣费计算方式解析", url: "glossary/traffic-multiplier/index.html", tag: "知识百科" },
    { title: "常见代理协议对比：SS/Trojan/Hy2/VLESS", desc: "主流协议特点与客户端兼容说明", url: "glossary/proxy-protocols/index.html", tag: "知识百科" },
    { title: "什么是原生 IP 与流媒体 AI 解锁", desc: "广播 IP、原生 IP 与家宽 IP 差异解析", url: "glossary/native-ip-unlock/index.html", tag: "知识百科" }
  ]
};
