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
      {
          "title": "微风网络 Breezenet官网参数、套餐价格与节点参考测速",
          "desc": "微风网络 Breezenet官方资料档案：微风入门版 ¥8/月(200GB)、微风进阶版 ¥18/月(500GB)，采用IEPL/IPLC 专线与VLESS/Shadowsocks/Trojan协议，支持4–6 台设备；香港参考延迟 15ms、节点参考下行 701–831Mbps（引自参考站基准数据），优惠码 weifeng90。",
          "url": "airport/breezenet/index.html",
          "tag": "资料库"
      },
      {
          "title": "飞猫云官网参数、套餐价格与节点参考测速",
          "desc": "飞猫云官方资料档案：特惠年付折算 ¥7/月(150GB)、畅享月付版 ¥16/月(350GB)，采用IEPL/IPLC + 优质中转混合调度与Shadowsocks/V2Ray/Trojan协议，支持4–6 台设备；香港参考延迟 15ms、节点参考下行 668–773Mbps（引自参考站基准数据），优惠码 flycat888。",
          "url": "airport/feimaoyun/index.html",
          "tag": "资料库"
      },
      {
          "title": "飞V官网参数、套餐价格与节点参考测速",
          "desc": "飞V官方资料档案：轻量入门版 ¥4.9/月(100GB)、不限时海量版 ¥29不限时(200GB)，采用优化线路与Trojan/V2Ray协议，支持3–5 台设备；香港参考延迟 22ms、节点参考下行 534–625Mbps（引自参考站基准数据）。",
          "url": "airport/feiv/index.html",
          "tag": "资料库"
      },
      {
          "title": "萤火虫（Firefly）官网参数、套餐价格与节点参考测速",
          "desc": "萤火虫（Firefly）官方资料档案：特惠年付折算 ¥8/月(60GB)、标准月付版 ¥16/月(160GB)，采用优质线路与VLESS/Trojan协议，支持3–5 台设备；香港参考延迟 19ms、节点参考下行 450–546Mbps（引自参考站基准数据），优惠码 firefly。",
          "url": "airport/firefly/index.html",
          "tag": "资料库"
      },
      {
          "title": "闪跃 FlashLeap官网参数、套餐价格与节点参考测速",
          "desc": "闪跃 FlashLeap官方资料档案：纯专线入门版 ¥24/月(150GB)、纯专线进阶版 ¥46/月(360GB)，采用IPLC 纯专线与Shadowsocks/Trojan/V2Ray协议，支持4–6 台设备；香港参考延迟 11ms、节点参考下行 829–960Mbps（引自参考站基准数据），优惠码 shanyue。",
          "url": "airport/flashleap/index.html",
          "tag": "资料库"
      },
      {
          "title": "跨界（跨界云）官网参数、套餐价格与节点参考测速",
          "desc": "跨界（跨界云）官方资料档案：全专线基础版 ¥20/月(120GB)、全专线旗舰版 ¥42/月(320GB)，采用全专线架构与Shadowsocks/Trojan协议，支持4–6 台设备；香港参考延迟 15ms、节点参考下行 704–835Mbps（引自参考站基准数据）。",
          "url": "airport/kuajie/index.html",
          "tag": "资料库"
      },
      {
          "title": "梯子云 LadderCloud官网参数、套餐价格与节点参考测速",
          "desc": "梯子云 LadderCloud官方资料档案：中转基础版 ¥25/月(125GB)、海量专线版 ¥48/月(350GB)，采用优化中转/专线与Shadowsocks/Trojan/V2Ray协议，支持4–6 台设备；香港参考延迟 15ms、节点参考下行 704–814Mbps（引自参考站基准数据）。",
          "url": "airport/laddercloud/index.html",
          "tag": "资料库"
      },
      {
          "title": "灵动云官网参数、套餐价格与节点参考测速",
          "desc": "灵动云官方资料档案：均衡基础版 ¥20/月(100GB)、畅享月付版 ¥36/月(260GB)，采用优化节点与Trojan/Shadowsocks协议，支持4–6 台设备；香港参考延迟 22ms、节点参考下行 477–559Mbps（引自参考站基准数据）。",
          "url": "airport/lingdongcloud/index.html",
          "tag": "资料库"
      },
      {
          "title": "灵猫官网参数、套餐价格与节点参考测速",
          "desc": "灵猫官方资料档案：IPLC 专线版 ¥25/月(150GB)、旗舰大流量版 ¥48/月(350GB)，采用IPLC 专线与V2Ray/Shadowsocks协议，支持4–6 台设备；香港参考延迟 12ms、节点参考下行 749–879Mbps（引自参考站基准数据）。",
          "url": "airport/lingmao/index.html",
          "tag": "资料库"
      },
      {
          "title": "暮光网络官网参数、套餐价格与节点参考测速",
          "desc": "暮光网络官方资料档案：专线基础月付 ¥20/月(120GB)、海量进阶月付 ¥38/月(300GB)，采用专线节点与VLESS/Shadowsocks协议，支持4–6 台设备；香港参考延迟 15ms、节点参考下行 713–818Mbps（引自参考站基准数据）。",
          "url": "airport/muguang/index.html",
          "tag": "资料库"
      },
      {
          "title": "全球云官网参数、套餐价格与节点参考测速",
          "desc": "全球云官方资料档案：中转经典版 ¥20/月(120GB)、中转海量版 ¥38/月(300GB)，采用中转优化与VLESS/Trojan协议，支持4–6 台设备；香港参考延迟 12ms、节点参考下行 719–848Mbps（引自参考站基准数据），优惠码 tt88。",
          "url": "airport/quanqiuyun/index.html",
          "tag": "资料库"
      },
      {
          "title": "浪网 WaveNet官网参数、套餐价格与节点参考测速",
          "desc": "浪网 WaveNet官方资料档案：自研优化版 ¥30/月(150GB)、自研旗舰版 ¥58/月(360GB)，采用自研客户端优化线路与VLESS/Trojan协议，支持5–8 台设备；香港参考延迟 12ms、节点参考下行 853–995Mbps（引自参考站基准数据）。",
          "url": "airport/wavenet/index.html",
          "tag": "资料库"
      },
      {
          "title": "无忧（无忧链接）官网参数、套餐价格与节点参考测速",
          "desc": "无忧（无忧链接）官方资料档案：无忧基础版 ¥19/月(100GB)、无忧进阶版 ¥36/月(260GB)，采用IPLC 专线与Shadowsocks/V2Ray协议，支持4–6 台设备；香港参考延迟 14ms、节点参考下行 675–802Mbps（引自参考站基准数据），优惠码 wuyou666。",
          "url": "airport/wuyou/index.html",
          "tag": "资料库"
      },
      {
          "title": "隐形人官网参数、套餐价格与节点参考测速",
          "desc": "隐形人官方资料档案：纯专线入门版 ¥24/月(144GB)、纯专线主力版 ¥48/月(350GB)，采用IEPL 纯专线与Shadowsocks/Trojan/Hysteria2协议，支持5–8 台设备；香港参考延迟 10ms、节点参考下行 849–991Mbps（引自参考站基准数据），优惠码 yxr888。",
          "url": "airport/yinxingren/index.html",
          "tag": "资料库"
      },
      {
          "title": "为什么 16–25 元月付档位是多数机场用户的“性价比甜点区”",
          "desc": "横向观察暮光网络、飞猫云、无忧、萤火虫、跨界云、闪跃、隐形人与全球云等主力套餐，解析为何 20 元档在专线质量与价格间最均衡。",
          "url": "blog/20-yuan-airport-sweet-spot/index.html",
          "tag": "博客文章"
      },
      {
          "title": "2026 年机场节点技术演进趋势：VLESS、Hysteria2 与 AI 双 ISP 落地成标配",
          "desc": "总结 2026 年中文代理机场行业的三大技术变化：客户端全面转向 Mihomo/sing-box、协议升级为 VLESS/Hy2，以及围绕 AI 与 4K 流媒体优化的落地竞争。",
          "url": "blog/2026-airport-industry-trends/index.html",
          "tag": "博客文章"
      },
      {
          "title": "支持 ChatGPT 与流媒体的机场节点挑选方法",
          "desc": "实战解析为什么有些 VPN 机场节点打开 ChatGPT 报地区不可用或 Netflix 只显示自制剧，教你检查原生 IP 解锁与分流规则。",
          "url": "blog/ai-streaming-node-guide/index.html",
          "tag": "博客文章"
      },
      {
          "title": "机场优惠码使用指南：首单立减、循环折扣与本站核验优惠码汇总",
          "desc": "梳理机场下单填写优惠码时最容易忽略的规则：首购一次性折扣 vs 续费循环折扣、套餐门槛限制，以及微风网络/飞猫云/隐形人等可用优惠码汇总。",
          "url": "blog/airport-coupon-usage-guide/index.html",
          "tag": "博客文章"
      },
      {
          "title": "机场官网忽然打不开怎么办？提前保存防封地址与备用入口指南",
          "desc": "为什么昨天还能登录的机场官网今天打不开了？教你区分官网域名被屏蔽与节点彻底宕机，并养成保存发布页和官方通知频道的习惯。",
          "url": "blog/airport-domain-blocking-backup/index.html",
          "tag": "博客文章"
      },
      {
          "title": "机场套餐支持无理由退款吗？购买前必须明确的售后现实",
          "desc": "客观说明中文商业代理机场行业普遍的退款政策现状（虚拟数字化消耗品特性），帮助用户在下单前用月付控制风险。",
          "url": "blog/airport-refund-policy-reality/index.html",
          "tag": "博客文章"
      },
      {
          "title": "新机场买前/购后 48 小时自检清单：4 个关键时段验证法",
          "desc": "刚花几元或十几元买了一个月的新机场套餐，如何在前两天迅速测出它适不适合自己当地的电信/联通/移动宽带？",
          "url": "blog/airport-trial-before-buy/index.html",
          "tag": "博客文章"
      },
      {
          "title": "安卓手机切 Wi-Fi / 5G 移动网络时梯子短暂卡死怎么优化？",
          "desc": "解释为什么手机离开家里 Wi-Fi 切入 5G 蜂窝网络瞬间代理会卡住十秒甚至需要重连，给出协议与客户端网络切换优化建议。",
          "url": "blog/android-5g-wifi-switch-drop/index.html",
          "tag": "博客文章"
      },
      {
          "title": "机场宣传里的“智能调度”与 Anycast 任播是什么意思？",
          "desc": "拆解机场后台常用的 DNS 智能解析调度与 Anycast 概念，帮助新手看懂专业术语，不被过度营销概念迷惑。",
          "url": "blog/anycast-and-cdn-relay/index.html",
          "tag": "博客文章"
      },
      {
          "title": "苹果 iCloud 同步、App Store 更新与系统升级到底该走直连还是代理？",
          "desc": "针对 iPhone 与 Mac 用户剖析苹果官方域名分流逻辑：如何在保持 App Store 外区商店搜索顺畅的同时，把大体积系统安装包与 iCloud 留在直连上。",
          "url": "blog/apple-services-routing/index.html",
          "tag": "博客文章"
      },
      {
          "title": "为什么机场会有“审计规则”？常见屏蔽端口、BT 与垃圾邮件限制说明",
          "desc": "客观看待机场服务商在服务端部署的审计拦截规则（如封锁 BT/PT 下载、SMTP 25 端口、挖矿与恶意扫描），保障整条线路 IP 池安全。",
          "url": "blog/audit-rules-explained/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Clash 自动测速选节点（url-test）vs 手动选节点：不同场景怎么选",
          "desc": "剖析机场策略组里常见的“自动选择（url-test）”、“故障转移（fallback）”与“手动选择（select）”的区别，说明为何 AI 场景禁用自动跳变。",
          "url": "blog/auto-select-vs-manual-node/index.html",
          "tag": "博客文章"
      },
      {
          "title": "流量一夜归零警告：如何防止 BT/P2P 下载、网盘同步偷跑机场配额",
          "desc": "很多用户莫名其妙两天用光 200GB 流量，真凶往往是开了全局或 TUN 模式同时后台挂着 BT 下载或海外网盘同步。教你 3 步防偷跑。",
          "url": "blog/avoid-bt-download-on-proxy/index.html",
          "tag": "博客文章"
      },
      {
          "title": "主备机场搭配思路：为什么老用户普遍会多备一个不限时节点",
          "desc": "没有哪家商用机场能保证 365 天零分钟维护。教你用最小额外成本（约二十几元买一份不限时流量包）消除断网焦虑。",
          "url": "blog/backup-airport-strategy/index.html",
          "tag": "博客文章"
      },
      {
          "title": "什么是机场“三网 BGP 入口”？它和单线中转有什么区别",
          "desc": "用通俗语言解释机场架构中的 BGP 多线机房入口概念：如何让电信、联通、移动用户都能以较短路由接入中转或专线。",
          "url": "blog/bgp-entry-explained/index.html",
          "tag": "博客文章"
      },
      {
          "title": "如何通过机场港澳台节点解锁 B站（Bilibili）港澳台限定番剧？",
          "desc": "讲解 B站大陆版权受限番剧的原理：如何只把 B站港澳台番剧接口域名分流到香港/台湾节点，而保持常规视频流量依然走国内直连。",
          "url": "blog/bili-hk-tw-region-unlock/index.html",
          "tag": "博客文章"
      },
      {
          "title": "微风网络 Breezenet vs 飞猫云：两款超低单价性价比机场全面对比",
          "desc": "详细对比微风网络（¥8/200GB、¥18/500GB、VLESS+IEPL）与飞猫云（年折¥7/150GB、畅享月付¥16/350GB、含韩国节点）的差异与选型建议。",
          "url": "blog/breezenet-vs-feimaoyun/index.html",
          "tag": "博客文章"
      },
      {
          "title": "微风网络 vs 飞V：预算 10 元以内选 200GB 专线还是 ¥4.9/不限时？",
          "desc": "对比 ¥8/月起 IEPL 专线的微风网络 Breezenet 与 ¥4.9/月起优化线路兼不限时流量包的飞V，帮极低预算用户做出清晰判断。",
          "url": "blog/breezenet-vs-feiv/index.html",
          "tag": "博客文章"
      },
      {
          "title": "什么是浏览器 WebRTC 真实 IP 泄露？基础检测与防护方法",
          "desc": "科普浏览器 WebRTC 实时通信协议可能绕过普通系统 HTTP 代理暴露本地网络 IP 的原理，以及在主流浏览器中关闭或限制的实用设置。",
          "url": "blog/browser-webrtc-ip-leak/index.html",
          "tag": "博客文章"
      },
      {
          "title": "大学校园网环境下配置机场的常见限制与排查方法",
          "desc": "解决宿舍校园网（深澜/锐捷/Dr.COM）接通校园网认证后，机场节点全部超时、系统代理无法生效或订阅拉取报错的问题。",
          "url": "blog/campus-network-airport-guide/index.html",
          "tag": "博客文章"
      },
      {
          "title": "使用 ChatGPT / GPT-4o 怎么选机场节点地区？降低风控与降智实用技巧",
          "desc": "总结使用 ChatGPT Plus 时选定美/日/新/台节点的核心规范，解释为什么频繁换 IP 或香港节点会导致报错、验证码增多或模型降智表现。",
          "url": "blog/chatgpt-node-selection-rules/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Claude 3.5 Sonnet 账号防封指南：为什么机场 IP 稳定性极其重要",
          "desc": "分析 Anthropic Claude 对高风控机房 IP 和短时间多国 IP 跳跃的敏感程度，给出配合机场分流规则安全使用 Claude 的建议。",
          "url": "blog/claude-account-ip-safety/index.html",
          "tag": "博客文章"
      },
      {
          "title": "为什么上网总卡在 Cloudflare 真人验证转圈？原因分析与缓解办法",
          "desc": "解释大量海外网站接入 Cloudflare Turnstile / 5 秒盾后，为什么廉价共享机场节点会频繁要求勾选验证甚至循环失败。",
          "url": "blog/cloudflare-captcha-loop/index.html",
          "tag": "博客文章"
      },
      {
          "title": "CN2 GIA 优化直连 vs IEPL 内网专线：跨境路线技术对比",
          "desc": "科普海外机房常见的电信 CN2 GIA 精品直连线路与机场普遍采用的 IEPL/IPLC 跨境内网专线在抗阻断能力与延迟上的核心区别。",
          "url": "blog/cn2-gia-vs-iepl/index.html",
          "tag": "博客文章"
      },
      {
          "title": "跨境电商卖家必读：共享机场节点 vs 独立住宅静态 IP 的适用边界",
          "desc": "诚实提醒 Amazon、Shopee、TikTok Shop 等跨境店铺主账号运营者：哪些操作适合用专线机场、哪些高敏店铺后台必须使用独享静态 IP。",
          "url": "blog/cross-border-ecommerce-ip/index.html",
          "tag": "博客文章"
      },
      {
          "title": "机场“限制 3–8 台设备同时在线”是如何判定的？多设备并发说明",
          "desc": "详细解释机场后端面板限制在线设备数的常见判定原理（同时在线出口 IP 数 vs 并发连接特征），以及软路由代理全家算几台设备。",
          "url": "blog/device-limit-explained/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Disney+ 与 HBO Max（Max）跨区观看对机场节点的要求差异",
          "desc": "对比 Disney+（支持港台日新美多区）与 Max/HBO（重点开放美/部分拉美及欧亚新站点）在节点地区支持与风控拦截上的不同。",
          "url": "blog/disney-plus-hbo-unlock/index.html",
          "tag": "博客文章"
      },
      {
          "title": "开发者必备：GitHub Clone 与 Docker Pull 走机场代理提速避坑",
          "desc": "解决 `git clone` 报错 `Failed to connect to github.com port 443` 以及 Docker Desktop 拉镜像依然慢的问题，理清守护进程代理作用域。",
          "url": "blog/docker-github-clone-speed/index.html",
          "tag": "博客文章"
      },
      {
          "title": "双线/多入口冗余调度如何减少机场断连？架构原理解析",
          "desc": "解释机场中常见的双线冗余调度（如移动+联通或 BGP 多入口）在面对单省市运营商故障或机房清洗时的切换保护机制。",
          "url": "blog/dual-entry-redundancy/index.html",
          "tag": "博客文章"
      },
      {
          "title": "别忽略英国、德国节点：欧洲冷门地区在晚高峰与高风控下的独特价值",
          "desc": "揭示大多数人忽略的冷门技巧：晚上亚洲香港/日本节点被挤爆或总弹验证时，切换到英国/德国节点往往更清净顺滑。",
          "url": "blog/europe-uk-de-nodes/index.html",
          "tag": "博客文章"
      },
      {
          "title": "晚高峰网络拥堵科普：为什么梯子白天飞快、晚上 8 点后就卡顿",
          "desc": "从国际出口带宽排队与机场共享入口负载两个层面，通俗解释为什么晚上 20:00–23:00 是检验机场真实质量的唯一试金石。",
          "url": "blog/evening-peak-congestion/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Fake-IP 与 Redir-Host 模式怎么选？Clash DNS 解析核心区别解析",
          "desc": "科普 Mihomo/OpenClash 中的 Fake-IP（如 198.18.0.x 虚假映射）和传统 Redir-Host 在解析速度、防污染及局域网设备兼容性上的差异。",
          "url": "blog/fake-ip-vs-redir-host/index.html",
          "tag": "博客文章"
      },
      {
          "title": "萤火虫（Firefly）vs 飞猫云：两款均提供低价年折方案的机场对比",
          "desc": "比较萤火虫 Firefly（年折约¥8/60GB、月付¥16/160GB、VLESS+Trojan）与飞猫云（年折约¥7/150GB、月付¥16/350GB、IEPL/中转）。",
          "url": "blog/firefly-vs-feimaoyun/index.html",
          "tag": "博客文章"
      },
      {
          "title": "为什么不建议长期使用“免费 VPN”或公开免费订阅节点",
          "desc": "深入剖析零成本免费 VPN 与公开免费机场节点背后的真实商业变现逻辑：数据劫持、恶意广告注入、IP 污染与极高不可用率。",
          "url": "blog/free-vpn-risks/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Google Gemini 打不开或提示地区不可用？机场节点地区与账号归属排查",
          "desc": "解决访问 Gemini 时出现“Gemini is not currently supported in your country”的常见原因：排除香港节点、检查 Google 账号关联地区与 IP 定位。",
          "url": "blog/gemini-region-access/index.html",
          "tag": "博客文章"
      },
      {
          "title": "VS Code、Cursor 与 GitHub Copilot 走本地代理不卡顿设置教程",
          "desc": "解决写代码时 Cursor Tab 补全报错、Copilot 连接超时或扩展商店无法安装的问题，整理 IDE 内置代理字段与 TUN 两种方案。",
          "url": "blog/github-copilot-ide-proxy/index.html",
          "tag": "博客文章"
      },
      {
          "title": "科研与学术检索（Google Scholar / arXiv / IEEE）机场节点选型建议",
          "desc": "高校研究生与科研工作者日常查文献看重的是长连接不断开、少弹验证码且支持学校/个人多设备，本文给出实用配置建议。",
          "url": "blog/google-scholar-academic-research/index.html",
          "tag": "博客文章"
      },
      {
          "title": "为什么 Google 搜索总显示外语结果或默认地区变成其他国家？",
          "desc": "解决使用机场节点访问 Google Search 时页面突然变成韩文、德文或繁体地区结果的问题，教你区分节点落地位置与浏览器语言设置。",
          "url": "blog/google-search-region-redirect/index.html",
          "tag": "博客文章"
      },
      {
          "title": "机场“香港节点”优缺点全解析：为什么延迟最低却也有明显短板",
          "desc": "全面分析香港节点作为中文用户主力日常节点的优势（物理近、10–22ms极低延迟、中文流媒体友好）与三大短板（不支持 AI、晚高峰最拥挤）。",
          "url": "blog/hong-kong-nodes-pros-cons/index.html",
          "tag": "博客文章"
      },
      {
          "title": "每月买多少 GB 机场流量才够用？不同使用场景流量消耗估算表",
          "desc": "对照日常图文检索、GitHub 代码开发、AI 对话与 YouTube/Netflix 1080P/4K 观影的实际流量消耗，帮你精准挑选 60GB、150GB 或 350GB+ 套餐。",
          "url": "blog/how-much-traffic-per-month/index.html",
          "tag": "博客文章"
      },
      {
          "title": "如何挑选靠谱机场：购买前必查的 6 项核心指标",
          "desc": "机场推荐与梯子选购实战清单：购买 VPN 机场前必须核查的 6 项指标，涵盖月付试错、线路真伪、倍率、协议生态、设备限制及账号隔离。",
          "url": "blog/how-to-choose-airport/index.html",
          "tag": "博客文章"
      },
      {
          "title": "程序员与 AI 重度用户选机场：稳定低丢包、TUN 模式与落地纯净度指南",
          "desc": "分析开发者使用 GitHub、Docker、Cursor/Copilot、ChatGPT 与 Claude 时的核心痛点，解释为何应该优先专线 + 固定地区落地而非超低价直连。",
          "url": "blog/how-to-pick-for-ai-devs/index.html",
          "tag": "博客文章"
      },
      {
          "title": "个人或家庭设备超过 5 台怎么买机场？并发上限与软路由解法",
          "desc": "针对同时拥有手机、备机、平板、办公本和台式机的重度多端用户，筛选支持 5–8 台设备并发的套餐并解释软路由合流方案。",
          "url": "blog/how-to-pick-for-multi-device/index.html",
          "tag": "博客文章"
      },
      {
          "title": "学生党选机场省钱指南：10–16 元月付方案与校园网适配攻略",
          "desc": "面向高校学生预算痛点：既不想花上百元一次年付冒风险，又需要稳定查学术文献、用 AI 辅助学习，如何把每月花费控制在十元上下。",
          "url": "blog/how-to-pick-for-students/index.html",
          "tag": "博客文章"
      },
      {
          "title": "预算 20 元以下月付机场全盘点：不同需求对应哪一家最合适",
          "desc": "梳理 14 家机场中月付门槛在 ¥4.9 至 ¥20 区间的全部 9 个选择，按“极低价格”、“超大流量”、“专线入门”与“VLESS协议”分类归位。",
          "url": "blog/how-to-pick-under-20/index.html",
          "tag": "博客文章"
      },
      {
          "title": "防骗必修：如何识别假冒开源客户端下载站与钓鱼机场镜像",
          "desc": "总结网上常见的两种翻墙圈骗局：搜索引擎假冒 Clash/v2rayN 官网木马，以及高仿老牌机场界面的充值钓鱼网站，给出自保核验清单。",
          "url": "blog/how-to-spot-phishing-airport/index.html",
          "tag": "博客文章"
      },
      {
          "title": "下载 HuggingFace 开源大模型权重时，如何防止一晚上耗光机场月流量",
          "desc": "提醒 AI 算法工程师与本地部署玩家：单个 Llama/Qwen/Flux 模型权重动辄 15–40GB，下载前先核查机场配额、倍率及国内镜像替代方案。",
          "url": "blog/huggingface-model-download/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Hysteria2 协议原理解析：如何在高丢包环境下跑满宽带",
          "desc": "拆解 Hysteria2 基于 UDP QUIC 的 Brutal 拥塞控制思路，说明它适合什么网络环境以及在机场中的实际定位。",
          "url": "blog/hysteria2-quic-explained/index.html",
          "tag": "博客文章"
      },
      {
          "title": "iPhone 充电自动同步 iCloud 照片会消耗机场流量吗？",
          "desc": "解答苹果手机用户最常担心的夜间后台流量消耗问题：对比国区云上贵州 iCloud 与外区 iCloud 在小火箭/Stash 规则模式下的走向。",
          "url": "blog/icloud-photos-backup-traffic/index.html",
          "tag": "博客文章"
      },
      {
          "title": "直连、中转与 IEPL 专线机场节点区别解析",
          "desc": "详解机场节点三种常见传输架构：海外服务器直连、国内公网隧道中转、以及 IEPL/IPLC 内网专线在延迟、晚高峰表现与成本上的区别。",
          "url": "blog/iepl-vs-direct-line/index.html",
          "tag": "博客文章"
      },
      {
          "title": "机场选购指南与网络科普文章目录（共 100 篇）",
          "desc": "Clash梯子资讯 100 篇原创指南与科普文章总目录：全面覆盖套餐预算避坑、三网宽带路由、协议原理、AI/出海办公、流媒体地区、14 家品牌对比决策及故障运维。",
          "url": "blog/index.html",
          "tag": "博客文章"
      },
      {
          "title": "iPhone 锁屏几分钟梯子就断了？看懂 iOS 沙盒内存限制与“按需连接”",
          "desc": "科普 iOS 系统 NEPacketTunnelProvider 网络扩展严格的 15MB–50MB 内存上限限制，解释为什么节点数太多、规则集过于臃肿会导致 iPhone 锁屏闪退。",
          "url": "blog/ios-background-disconnect/index.html",
          "tag": "博客文章"
      },
      {
          "title": "机场节点中的 IPv4 与 IPv6 双栈环境配置注意事项",
          "desc": "解释家用宽带开启 IPv6 后可能对机场分流造成的影响，以及部分站点使用 IPv6 落地对访问海外服务的利弊。",
          "url": "blog/ipv4-vs-ipv6-nodes/index.html",
          "tag": "博客文章"
      },
      {
          "title": "日本机场节点怎么用？亚太跨洋枢纽与二次元/AI 多重用途解析",
          "desc": "解析日本（东京/大阪）节点在机场网络中的特殊地位：兼顾北方联通/电信低延迟、日区动漫流媒体以及 AI 服务常用备选地。",
          "url": "blog/japan-nodes-use-cases/index.html",
          "tag": "博客文章"
      },
      {
          "title": "机场韩国节点适用人群：韩区流媒体、游戏及低延迟东亚备选",
          "desc": "盘点具备韩国首尔节点的机场（如飞猫云、隐形人），分析韩国节点在延迟（33–35ms）、韩区娱乐内容及北方宽带访问中的优势。",
          "url": "blog/korea-nodes-use-cases/index.html",
          "tag": "博客文章"
      },
      {
          "title": "梯子云 LadderCloud vs 灵猫：同样 ¥25/月起步的两款中坚机场对比",
          "desc": "横向对比梯子云（¥25/125GB 优化中转/专线，SS/Trojan/V2Ray）与灵猫（¥25/150GB IPLC 专线，V2Ray/SS）的差异。",
          "url": "blog/laddercloud-vs-lingmao/index.html",
          "tag": "博客文章"
      },
      {
          "title": "延迟 15ms 就一定比 120ms 看视频更快吗？彻底搞懂延迟与带宽的区别",
          "desc": "很多新手选节点只看客户端测速的绿色毫秒数（ms），结果 15ms 的香港节点看 4K 视频却一直缓冲？本文解释延迟与下行速率的区别。",
          "url": "blog/latency-vs-bandwidth/index.html",
          "tag": "博客文章"
      },
      {
          "title": "灵猫 vs 暮光网络：¥20–¥25 月付主流专线型机场对比",
          "desc": "对比暮光网络（¥20/120GB，VLESS+SS，专线节点）与灵猫（¥25/150GB，IPLC专线，V2Ray+SS）的资费单价与协议侧重点。",
          "url": "blog/lingmao-vs-muguang/index.html",
          "tag": "博客文章"
      },
      {
          "title": "MacBook 挂机场后发热掉电明显？macOS 客户端省电与架构优化技巧",
          "desc": "为苹果 MacBook 用户排查代理客户端异常耗电的原因：ARM 原生包核查、按需开启 TUN 模式与关闭过于高频的后台延迟测速。",
          "url": "blog/macos-battery-drain-fix/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Discord 语音与 Midjourney 出图加载慢？代理分流与 TUN 优化设置",
          "desc": "解决 Discord 桌面客户端一直转圈更新失败、语音频道无声或 Midjourney 高清大图预览极慢的问题。",
          "url": "blog/midjourney-discord-proxy/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Clash 删库之后：为什么现在教程都推荐 Mihomo 内核与 Clash Verge Rev",
          "desc": "梳理 Clash 开源生态的演进脉络，解释什么是 Mihomo（原 Clash.Meta）内核，以及为什么桌面端和移动端现在都应迁移到新内核图形界面。",
          "url": "blog/mihomo-core-evolution/index.html",
          "tag": "博客文章"
      },
      {
          "title": "中国移动宽带及 5G 流量用户选机场避坑与协议建议",
          "desc": "分析中国移动宽带与手机 5G 网络下常见的地区性 TLS 干扰、UDP QOS 限速与香港/新加坡路由特征，给出针对性排错建议。",
          "url": "blog/mobile-broadband-airport-guide/index.html",
          "tag": "博客文章"
      },
      {
          "title": "月付机场与年付折算机场怎么选：新手防锁仓实用建议",
          "desc": "对比月付重置与年付折算（如飞猫云年折¥7/月与纯月付¥16/月）的资金风险与适用人群，帮助新手避开年付锁仓陷阱。",
          "url": "blog/monthly-vs-annual-airport/index.html",
          "tag": "博客文章"
      },
      {
          "title": "使用机场节点联机外服游戏指南：NAT 类型、UDP 转发与专线延迟",
          "desc": "说明机场代理节点与专业游戏加速器的核心差异，解释为什么联机需要开启 TUN 模式、支持 UDP 转发且优选低丢包纯专线。",
          "url": "blog/nat-type-and-gaming/index.html",
          "tag": "博客文章"
      },
      {
          "title": "用机场看 Netflix 4K HDR 究竟需要多快网速、每月准备多少流量",
          "desc": "用客观技术规格换算 Netflix 1080P 与 4K HDR（约 15–25Mbps 码率）对应的下行要求与月度流量消耗，帮追剧党合理选档。",
          "url": "blog/netflix-4k-bandwidth-need/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Netflix 只显示《怪奇物语》等自制剧？非原生/机房 IP 检测机制详解",
          "desc": "解释为什么挂了美国或日本节点却搜不到当地版权剧集、只剩下 Netflix Originals，以及机场通过双 ISP/DNS 解锁解决该问题的原理。",
          "url": "blog/netflix-originals-only-issue/index.html",
          "tag": "博客文章"
      },
      {
          "title": "为什么看似微小的 1%–3% 丢包会让梯子卡成幻灯片？",
          "desc": "从 TCP 滑动窗口与拥塞控制机制通俗解释：为什么晚高峰稳定零丢包的专线（0.0% 丢包）体验会远好于标称大带宽却有丢包的直连线路。",
          "url": "blog/packet-loss-impact/index.html",
          "tag": "博客文章"
      },
      {
          "title": "不限时按量付费机场适合谁？如何与月付套餐搭配使用",
          "desc": "深度分析不限时按量流量包（以飞V ¥29/200GB 为例）的真实划算区间，解释为何轻度用户和主力机场备用人群最适合按量付费。",
          "url": "blog/pay-as-you-go-airport-guide/index.html",
          "tag": "博客文章"
      },
      {
          "title": "全球云 vs 灵动云：¥20 入门月付中转与优化节点对比",
          "desc": "对比全球云（约¥20/120GB、中转优化、VLESS+Trojan、码 tt88）与灵动云（¥20/100GB、优化节点、Trojan+SS）的配置与定位差异。",
          "url": "blog/quanqiuyun-vs-lingdongcloud/index.html",
          "tag": "博客文章"
      },
      {
          "title": "跨国远程会议（Zoom / Teams / Google Meet）如何选节点不卡顿",
          "desc": "远程视频会议最怕的不是带宽不够而是晚间抖动与丢包。本文总结会议用户如何利用 TUN 模式、UDP 转发与纯专线节点稳定参会。",
          "url": "blog/remote-work-zoom-teams/index.html",
          "tag": "博客文章"
      },
      {
          "title": "软路由（OpenClash/PassWall）vs 单设备客户端：家庭网络怎么选更好",
          "desc": "客观对比全屋软路由网关代理与单终端分别装 App 各自利弊，帮家庭用户和独居租房党选出最不折腾的部署方式。",
          "url": "blog/router-vs-device-client/index.html",
          "tag": "博客文章"
      },
      {
          "title": "2026 年了，为什么很多 IPLC/IEPL 纯专线机场依然主力使用 Shadowsocks",
          "desc": "解答许多用户的困惑：为什么老牌和纯专线机场（如隐形人、闪跃、灵猫、跨界云、无忧）依然保留或主打 Shadowsocks 协议？",
          "url": "blog/shadowsocks-still-relevant/index.html",
          "tag": "博客文章"
      },
      {
          "title": "合租或把机场订阅发给朋友共用有哪些风险？后端风控机制说明",
          "desc": "很多新手买完 350GB 或 500GB 套餐觉得用不完想分给室友或同事共用，本文分析这种做法为什么容易触发设备并发限制甚至封号。",
          "url": "blog/shared-account-ban-risk/index.html",
          "tag": "博客文章"
      },
      {
          "title": "新加坡节点为什么是 AI、流媒体与东南亚跨境业务的平衡之选？",
          "desc": "分析新加坡节点（参考延迟 35–59ms）的特点：英文商业内容全、受支持 AI 平台广、移动宽带路由表现往往不错，且能避开港台高并发。",
          "url": "blog/singapore-nodes-use-cases/index.html",
          "tag": "博客文章"
      },
      {
          "title": "预算 50 元怎么花更聪明：单买一家高配机场 vs “主力月付 + 不限时备用”组合",
          "desc": "从网络工程容灾视角算一笔账：同等 50 元左右预算，单押一家高阶套餐和“一家 20 元主力 + 飞V 29 元不限时备用”各自适合什么人。",
          "url": "blog/single-airport-vs-combo/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Clash 规则模式（Rule）vs 全局模式（Global）：日常到底该开哪一个？",
          "desc": "新手最常误触的模式开关对比：详细解释 Rule 分流、Global 全局代理与 Direct 直连模式的工作逻辑与流量影响。",
          "url": "blog/split-tunneling-rule-vs-global/index.html",
          "tag": "博客文章"
      },
      {
          "title": "第三方在线订阅转换安全吗？如何避免把订阅密钥送给陌生服务器",
          "desc": "科普“在线订阅转换”的工作原理与隐藏泄露风险，说明何时需要转换、以及如何改用机场内置转换或本地开源客户端免转换直用。",
          "url": "blog/subconverter-security-risk/index.html",
          "tag": "博客文章"
      },
      {
          "title": "机场节点忽然全部变红（Timeout）？从套餐到期到订阅迁移的完整排查",
          "desc": "昨天还能用的节点今天突然全部超时变红？按流量耗尽、后端域名更换、系统时间误差、本地网络阻断四个方向逐一排查。",
          "url": "blog/subscription-expired-or-reset/index.html",
          "tag": "博客文章"
      },
      {
          "title": "台湾节点实用价值分析：中文内容、动画疯与 AI 兼顾的多面手",
          "desc": "介绍机场中台湾节点（参考延迟 15–32ms）的独特优势：既保留接近香港的超低亚洲延迟，又能顺带访问巴哈姆特动画疯、台湾本土流媒体以及常见 AI 服务。",
          "url": "blog/taiwan-nodes-use-cases/index.html",
          "tag": "博客文章"
      },
      {
          "title": "中国电信宽带用户选机场指南：避开晚高峰 163 骨干网拥堵",
          "desc": "解释为什么电信用户白天连海外直连节点很快、晚上 8 点后丢包严重，以及如何挑选配备优质国内入口或 IEPL 专线的机场。",
          "url": "blog/telecom-broadband-airport-guide/index.html",
          "tag": "博客文章"
      },
      {
          "title": "TikTok 黑屏没网络或 0 播放？解析 TikTok 对节点地区、原生 IP 与手机环境的检测",
          "desc": "解释为什么手机挂普通香港节点无法打开 TikTok，以及观看海外短视频对手机 SIM 卡环境、系统语言、节点地区和纯净 IP 的要求。",
          "url": "blog/tiktok-unlock-requirements/index.html",
          "tag": "博客文章"
      },
      {
          "title": "什么是 TLS 指纹伪装（uTLS）？为什么需要更新现代客户端内核",
          "desc": "用通俗易懂的方式讲解 TLS ClientHello 指纹识别原理、为什么旧客户端容易被阻断，以及 Chrome/Firefox 指纹模拟（uTLS）的作用。",
          "url": "blog/tls-fingerprint-utls/index.html",
          "tag": "博客文章"
      },
      {
          "title": "出国出差或留学期间，手机上原本买的机场还能用吗？注意事项说明",
          "desc": "解释人到海外（日本、新加坡、欧美等）后还要不要开机场节点，以及回国追剧看国内视频需要用“回国线路”而非普通出境机场的区别。",
          "url": "blog/travel-abroad-do-you-need-airport/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Trojan 协议原理解析：伪装成正常 HTTPS 网页流量的经典方案",
          "desc": "通俗讲解 Trojan 代理协议如何把传输流量伪装成标准 Web HTTPS 访问，以及为什么它在专线与中转机场中长盛不衰。",
          "url": "blog/trojan-protocol-explained/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Hysteria2 为什么时快时慢？读懂国内宽带的 UDP QoS 限速策略",
          "desc": "深入浅出解释基于 UDP 的 Hysteria2/TUIC 协议与国内省市运营商 UDP 限速（QoS）之间的关系，并给出切换方案。",
          "url": "blog/udp-qos-and-hy2/index.html",
          "tag": "博客文章"
      },
      {
          "title": "10 元以下超低价机场靠谱吗？拆解低价梯子的成本逻辑",
          "desc": "解析市面上 ¥4.9 至 ¥8 月付机场如何控制成本，对比优化直连与入门专线特价档，并给出安全购入建议。",
          "url": "blog/under-10-yuan-airport-truth/index.html",
          "tag": "博客文章"
      },
      {
          "title": "中国联通宽带（4837/9929）选机场与节点体验特征解析",
          "desc": "梳理中国联通宽带在跨境访问时的优势与常见短板，帮助联通用户判断何时中转已足够、何时需要上纯专线。",
          "url": "blog/unicom-broadband-airport-guide/index.html",
          "tag": "博客文章"
      },
      {
          "title": "“无限流量机场”真相拆解：什么是隐藏的 FUP 公平使用原则",
          "desc": "科普机场与海外 VPS 行业常见的 FUP（Fair Usage Policy）限速机制，解释为何明确标明 150GB–500GB 定额的套餐往往更稳定透明。",
          "url": "blog/unlimited-traffic-trap/index.html",
          "tag": "博客文章"
      },
      {
          "title": "为什么美西（洛杉矶/圣何塞）节点在 AI 与海外开发中不可替代？",
          "desc": "解释为何美国节点物理延迟虽在 115–146ms，却依然是 OpenAI、Claude、GitHub、美区流媒体与海外电商不可或缺的核心地区。",
          "url": "blog/us-west-nodes-use-cases/index.html",
          "tag": "博客文章"
      },
      {
          "title": "性价比机场核算方法：每 GB 单价与流量倍率避坑指南",
          "desc": "教你用公式计算性价比机场的真实每 GB 流量成本：拆解月付重置、年付折扣、不限时按量包以及节点流量倍率如何影响最终花费。",
          "url": "blog/value-airport-guide/index.html",
          "tag": "博客文章"
      },
      {
          "title": "VLESS 协议深度解析：为什么越来越多高速机场采用 VLESS",
          "desc": "解析 VLESS 轻量级无加密头设计、配合 TLS/Reality 后的性能优势，以及支持 VLESS 的现代机场与客户端选型指南。",
          "url": "blog/vless-protocol-deep-dive/index.html",
          "tag": "博客文章"
      },
      {
          "title": "V2Ray (VMess) 节点全部超时？先校准电脑或手机系统时间",
          "desc": "科普 V2Ray VMess 协议特有的动态时间戳鉴权机制，解释为什么本地时钟慢了 2 分钟就会导致节点全军覆没及一键校准方法。",
          "url": "blog/vmess-time-sync-issue/index.html",
          "tag": "博客文章"
      },
      {
          "title": "传统 VPN 与代理机场的区别：原理、速度与选型对比",
          "desc": "深入对比传统商业 VPN（如 OpenVPN/WireGuard 客户端）与中文语境下的代理机场（Clash/Shadowrocket 订阅节点）在协议特征、分流能力、延迟和价格上的核心差异。",
          "url": "blog/vpn-vs-airport/index.html",
          "tag": "博客文章"
      },
      {
          "title": "浪网 WaveNet vs 隐形人：同样支持 5–8 台并发的高阶方案对比",
          "desc": "对比全站唯二标明支持 5–8 台设备并发的两家高阶机场：隐形人（¥24/144GB IEPL）与浪网 WaveNet（¥30/150GB 自研客户端优化）。",
          "url": "blog/wavenet-vs-yinxingren/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Clash 测速全是绿色数字，为什么浏览器却一直打不开网页？",
          "desc": "深入解释客户端测试绿色数字与实际网页打不开之间的四大脱节原因：DNS 污染、系统代理未开、落地 IP 被目标站屏蔽以及端口冲突。",
          "url": "blog/when-to-switch-nodes/index.html",
          "tag": "博客文章"
      },
      {
          "title": "新买机场速度慢、网页加载转圈？先按这 5 步检查本地环境",
          "desc": "买完梯子发现只有几百 KB/s 别急着认定机场垃圾，先自查本地是否同时开了其他加速器/杀毒软件冲突、选错了高延迟远端节点或未关全局。",
          "url": "blog/why-speed-slow-local-check/index.html",
          "tag": "博客文章"
      },
      {
          "title": "Clash 启动报错端口 7890 被占用或虚拟网卡驱动被拦截怎么办？",
          "desc": "解决 Windows 运行 Clash Verge Rev / v2rayN 时提示 `bind: Only one usage of each socket address` 或 TUN 服务无法安装的问题。",
          "url": "blog/windows-proxy-port-conflict/index.html",
          "tag": "博客文章"
      },
      {
          "title": "无忧（无忧链接）vs 跨界（跨界云）：¥19 与 ¥20 专线机场怎么选",
          "desc": "比较无忧（¥19/100GB IPLC 专线，优惠码 wuyou666）和跨界云（¥20/120GB 全专线架构，SS+Trojan）的优缺点。",
          "url": "blog/wuyou-vs-kuajie/index.html",
          "tag": "博客文章"
      },
      {
          "title": "隐形人 vs 闪跃 FlashLeap：同为 ¥24/月纯专线机场该怎么选？",
          "desc": "深入对比两款起步价同为 ¥24/月的企业级 IPLC/IEPL 纯专线代表（隐形人 144GB+Hy2+5–8台 vs 闪跃 150GB+三协议+4–6台）。",
          "url": "blog/yinxingren-vs-flashleap/index.html",
          "tag": "博客文章"
      },
      {
          "title": "YouTube 4K 流畅播放与 YouTube Premium 跨区账号节点注意事项",
          "desc": "说明 YouTube 对节点的宽容度特点，以及跨区订阅 YouTube Premium 会员在日常观看和续费扣款时的地区规范提醒。",
          "url": "blog/youtube-premium-ad-free-region/index.html",
          "tag": "博客文章"
      },
      {
          "title": "如何理性看待“零日志（No-Logs）”宣传？个人上网隐私防护边界",
          "desc": "从技术现实出发剖析 VPN 与商业机场在账户计费、审计日志与 HTTPS 端到端加密之间的真实隐私边界，教你如何做好自身防护。",
          "url": "blog/zero-log-claim-reality/index.html",
          "tag": "博客文章"
      },
      {
          "title": "14 家机场套餐与节点参数横向对比工具",
          "desc": "免费机场横向对比工具，支持在 14 家核验机场中任选 2–4 家对比起步价格、优惠码、套餐流量、参考每 GB 单价、节点地区、支持协议、设备限制、AI 与流媒体支持。",
          "url": "compare/index.html",
          "tag": "工具"
      },
      {
          "title": "编辑政策、核验标准与排行榜依据",
          "desc": "Clash梯子资讯编辑政策：全面披露内容来源、推荐标准、排行榜计算依据、更新机制、商业合作原则及联盟推广说明。",
          "url": "editorial-policy/index.html",
          "tag": "网站信息"
      },
      {
          "title": "什么是机场订阅链接",
          "desc": "机场订阅链接（Subscription URL）百科：解释订阅地址如何自动下发节点服务器列表与分流规则，以及防泄露与重置订阅的安全做法。",
          "url": "glossary/airport-subscription/index.html",
          "tag": "知识百科"
      },
      {
          "title": "什么是 IEPL 与 IPLC 专线",
          "desc": "IEPL 与 IPLC 专线名词百科：解释国际以太网专线与国际私用出租线路的定义、对机场节点延迟的影响及购买辨别要点。",
          "url": "glossary/iepl-iplc/index.html",
          "tag": "知识百科"
      },
      {
          "title": "机场与 VPN 节点知识百科",
          "desc": "机场术语知识百科：读懂 IEPL/IPLC 专线、机场订阅链接、节点流量倍率、代理协议（SS/Trojan/Hysteria2/VLESS）与原生 IP 解锁原理。",
          "url": "glossary/index.html",
          "tag": "知识百科"
      },
      {
          "title": "什么是原生 IP 与解锁机制",
          "desc": "解析机房广播 IP、原生 IP 与住宅家宽 IP 的区别，说明为什么它们会直接影响 Netflix、Disney+ 和 ChatGPT 的风控表现。",
          "url": "glossary/native-ip-unlock/index.html",
          "tag": "知识百科"
      },
      {
          "title": "常见代理协议对比：SS、Trojan、Hysteria2 与 VLESS",
          "desc": "解析机场常见传输协议 Shadowsocks、Trojan、VMess、VLESS Reality 与 Hysteria2 的工作原理与客户端兼容差异。",
          "url": "glossary/proxy-protocols/index.html",
          "tag": "知识百科"
      },
      {
          "title": "什么是节点流量倍率",
          "desc": "机场节点流量倍率百科：解释 0.5x、1x、2x 与 5x 倍率在账单扣费中的真实含义，教你避开虚假大流量陷阱。",
          "url": "glossary/traffic-multiplier/index.html",
          "tag": "知识百科"
      },
      {
          "title": "机场订阅链接泄露应急处理与账户安全加固规范",
          "desc": "发现账户流量莫名其妙暴涨、设备并发超限或误把订阅链接发给了别人？立即按这 4 步执行重置订阅 Token 与账户隔离防护。",
          "url": "guides/airport-security-hygiene/index.html",
          "tag": "使用教程"
      },
      {
          "title": "开启“允许局域网连接”：让 Switch / PS5 / 电视共享电脑梯子教程",
          "desc": "不刷软路由也能让游戏机和智能电视连上机场节点！教你通过 Clash 的“允许局域网连接（Allow LAN）”功能把电脑变成临时网关代理。",
          "url": "guides/android-hotspot-share/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Android 安卓手机机场客户端配置教程",
          "desc": "Android 安卓手机科学上网客户端教程：Clash Meta for Android 与 v2rayNG 安装导入订阅、分应用代理与防杀后台设置。",
          "url": "guides/android/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Apple TV (tvOS) 安装配置代理客户端观看 4K 流媒体教程",
          "desc": "苹果电视盒 Apple TV 4K 运行原生 tvOS 版 Shadowrocket、Stash 或 Surge 的基本方法，解决大屏观看 Netflix、Disney+ 与 YouTube 4K 的订阅同步问题。",
          "url": "guides/apple-tv-proxy/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Clash Verge Rev 安装与订阅配置教程",
          "desc": "Clash Verge Rev（Mihomo 内核）完整安装与使用指南：涵盖订阅自动更新设置、代理组节点测速切换、Rule 与 Global 模式差异及安全下载提醒。",
          "url": "guides/clash-verge-rev/index.html",
          "tag": "使用教程"
      },
      {
          "title": "自定义 Clash 分流规则：让 ChatGPT 与 Claude 固定走非港节点",
          "desc": "解决日常节点选香港看视频很快、但打开 ChatGPT 或 Claude 就报地区不可用的痛点：手把手配置策略组分离日常流量与 AI 流量。",
          "url": "guides/custom-rules-chatgpt/index.html",
          "tag": "使用教程"
      },
      {
          "title": "自定义流媒体分流：Netflix、Disney+ 与 YouTube 独立指定节点教程",
          "desc": "教你利用 Clash 策略组分别控制 YouTube（走香港/台湾高速）、Netflix（走新加坡/台湾原生解锁）与 B站港澳台番剧，做到互不干扰。",
          "url": "guides/custom-rules-netflix/index.html",
          "tag": "使用教程"
      },
      {
          "title": "DNS 泄露检测方法与 Clash DNS 模式配置教程",
          "desc": "什么是代理环境下的 DNS 泄露？教你用常规工具排查海外域名解析是否仍暴露在本地运营商，并理解 Clash 中 Fake-IP 与 Redir-Host 的差异。",
          "url": "guides/dns-leak-check/index.html",
          "tag": "使用教程"
      },
      {
          "title": "FlClash 跨平台 ClashMeta 客户端配置与使用教程",
          "desc": "FlClash 新手使用教程：基于 ClashMeta 内核的多端开源客户端，一次学会在电脑与安卓手机导入订阅、配置规则分流与覆写设置。",
          "url": "guides/flclash-guide/index.html",
          "tag": "使用教程"
      },
      {
          "title": "开发者终端（Git / npm / pip / Docker）走代理端口设置教程",
          "desc": "不开启全局 TUN 模式也能让命令行飞快拉取代码与依赖：整理 Git、npm、pnpm、pip 与 Docker Daemon 配置本地 Clash 7890 端口的标准命令。",
          "url": "guides/git-npm-proxy/index.html",
          "tag": "使用教程"
      },
      {
          "title": "全平台机场客户端安装与配置教程中心（共 30 篇）",
          "desc": "共 30 篇机场客户端安装与高级设置教程：涵盖 Windows、Android、iOS、macOS、Linux、OpenWrt 软路由、Clash Verge Rev、v2rayN、Shadowrocket、Stash、分流规则及故障排查。",
          "url": "guides/index.html",
          "tag": "使用教程"
      },
      {
          "title": "美区/港区 Apple ID 安全使用与外区客户端下载指南",
          "desc": "苹果 iPhone 下载 Shadowrocket（小火箭）、Stash 等代理软件时，如何安全使用外区 Apple ID 并彻底避免“锁机”或隐私泄漏风险。",
          "url": "guides/ios-apple-id-safety/index.html",
          "tag": "使用教程"
      },
      {
          "title": "iOS（iPhone/iPad）机场客户端配置教程",
          "desc": "iPhone / iPad 苹果 iOS 机场配置教程：如何安全切换非国区 App Store 账号下载 Shadowrocket 小火箭或 Stash，以及导入机场订阅设置分流。",
          "url": "guides/ios/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Karing 全平台代理客户端配置与多协议兼容教程",
          "desc": "Karing（基于 sing-box 核心）使用指南：支持 Windows、macOS、iOS 与 Android，轻松导入 Clash/V2Ray 订阅并兼容 Hysteria2、VLESS 与 Trojan。",
          "url": "guides/karing-guide/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Linux（Ubuntu / Debian）桌面与命令行配置机场代理教程",
          "desc": "Linux 服务器与桌面工作站使用机场节点指南：包含 Clash Verge Rev Linux 版安装、无界面服务器 Mihomo 部署及终端环境变量代理。",
          "url": "guides/linux-clash/index.html",
          "tag": "使用教程"
      },
      {
          "title": "macOS 苹果电脑机场客户端配置教程",
          "desc": "macOS 苹果电脑科学上网配置教程：区分 Apple Silicon（M1/M2/M3/M4）与 Intel 芯片下载 Clash Verge Rev，导入订阅与终端 TUN 模式设置。",
          "url": "guides/macos/index.html",
          "tag": "使用教程"
      },
      {
          "title": "多家机场订阅合并使用技巧：主力专线 + 不限时备用方案配置",
          "desc": "不想在主力机场维护时手忙脚乱重新找订阅？教你用客户端“多配置切换”或“Proxy-Providers”把两家机场整合到一起。",
          "url": "guides/multi-airport-merge/index.html",
          "tag": "使用教程"
      },
      {
          "title": "OpenWrt OpenClash 基础配置与 Fake-IP 模式教程",
          "desc": "OpenWrt 软路由 OpenClash 使用详解：切换 Meta 内核、添加机场 Clash 订阅、选择 Fake-IP 与 Redir-Host 模式以及排查路由器 DNS 异常。",
          "url": "guides/openwrt-openclash/index.html",
          "tag": "使用教程"
      },
      {
          "title": "OpenWrt 软路由 PassWall 插件导入机场订阅教程",
          "desc": "家庭软路由 OpenWrt PassWall 基础配置步骤：包括节点订阅添加、协议核心匹配、大陆白名单模式设置及设备性能注意事项。",
          "url": "guides/openwrt-passwall/index.html",
          "tag": "使用教程"
      },
      {
          "title": "iOS Quantumult X（圈X）基础订阅导入与分流教程",
          "desc": "Quantumult X 苹果手机配置入门：手把手演示服务器订阅添加、节点延时测速、策略组切换及常见协议兼容注意事项。",
          "url": "guides/quantumult-x-ios/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Shadowrocket（小火箭）分流规则配置与流量节省教程",
          "desc": "iPhone 小火箭 Shadowrocket 分流设置详解：如何从“全局代理”正确切换为“配置（Config）”规则分流，防止微信、网银与国内视频消耗机场流量。",
          "url": "guides/shadowrocket-rules/index.html",
          "tag": "使用教程"
      },
      {
          "title": "sing-box 核心客户端基础配置与订阅适配指南",
          "desc": "了解新一代通用代理内核 sing-box 的特点、图形前端选型（SFI/SFA/SFM/Karing/v2rayN）以及机场订阅格式适配方法。",
          "url": "guides/sing-box-client/index.html",
          "tag": "使用教程"
      },
      {
          "title": "iOS Stash 客户端配置教程：订阅导入与规则覆写入门",
          "desc": "苹果 iPhone/iPad 上 Clash 生态兼容客户端 Stash 教程：覆盖外区下载提醒、Clash 订阅无缝导入、AI 分流策略组锁定及覆写配置技巧。",
          "url": "guides/stash-ios/index.html",
          "tag": "使用教程"
      },
      {
          "title": "使用机场分流规则加速 Steam 商店与社区（避免下载耗光流量）",
          "desc": "解决 Steam 商店/创意工坊/个人资料打不开报错 105/118，同时确保几十 GB 的大型游戏安装包走国内 CDN 直连下载不浪费机场流量。",
          "url": "guides/steam-epic-accelerator/index.html",
          "tag": "使用教程"
      },
      {
          "title": "机场订阅更新失败、超时与节点全红的排查刷新教程",
          "desc": "Clash 或小火箭更新订阅时报错超时、证书错误或节点全部无法连接怎么办？整理 4 种常见原因与免翻墙恢复订阅更新的步骤。",
          "url": "guides/subscription-auto-update/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Telegram（桌面与手机端）代理连接与防无限连接中排查教程",
          "desc": "Telegram 一直提示“Connecting...”转圈？教你核对 Clash 规则接管方式或配置 Telegram 内置本地 SOCKS5/HTTP 代理端口。",
          "url": "guides/telegram-proxy-setup/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Clash TUN 虚拟网卡模式开启教程（Windows / macOS）",
          "desc": "为什么浏览器能翻墙但命令行 Git/npm、桌面 App 或外服游戏依然连不上？手把手教你安装服务模式并开启 Clash Verge Rev 的 TUN 虚拟网卡。",
          "url": "guides/tun-mode-setup/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Windows v2rayN 客户端安装与机场订阅配置教程",
          "desc": "Windows 端老牌开源工具 v2rayN 教程：支持 V2Ray/VMess、VLESS、Trojan 与 Shadowsocks，涵盖核心内核切换、订阅导入与系统代理设置。",
          "url": "guides/v2rayn-windows/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Android v2rayNG 客户端订阅导入与分应用代理教程",
          "desc": "安卓手机轻量客户端 v2rayNG 使用指南：涵盖通用订阅导入、分应用代理白名单、绕过局域网与大陆地址设置及后台保活技巧。",
          "url": "guides/v2rayng-android/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Windows 退出代理软件后无法上网？系统代理残留清除教程",
          "desc": "解决 Windows 电脑异常关机或强杀 Clash/v2rayN 后，微信还能发消息但浏览器全面打不开网页（ERR_PROXY_CONNECTION_FAILED）的常见故障。",
          "url": "guides/windows-system-proxy-fix/index.html",
          "tag": "使用教程"
      },
      {
          "title": "Windows 机场客户端下载与配置教程",
          "desc": "Windows 10/11 机场节点配置图文步骤：推荐开源客户端 Clash Verge Rev 下载渠道核验、订阅链接导入、系统代理开启与常见断网排查。",
          "url": "guides/windows/index.html",
          "tag": "使用教程"
      },
      {
          "title": "2026 机场推荐与 VPN 节点选购指南",
          "desc": "2026 实用机场推荐与梯子推荐指南，汇集 14 家核验机场节点、高性价比机场套餐每 GB 成本核算、优惠码整理、独立评测与客户端教程。",
          "url": "index.html",
          "tag": "首页"
      },
      {
          "title": "低预算与备用机场套餐榜单（¥20 以内月付档）",
          "desc": "2026 低预算机场排行榜：汇总 ¥4.9 至 ¥20 月付门槛的机场套餐与 ¥29 不限时流量包，帮助学生与轻度用户控制试错成本。",
          "url": "ranking/budget/index.html",
          "tag": "排行榜"
      },
      {
          "title": "机场多维度核验排行榜目录",
          "desc": "Clash梯子资讯排行榜目录：包含综合核验榜、每 GB 单价性价比榜、低预算榜单与稳定性优先榜单，所有规则完全公开。",
          "url": "ranking/index.html",
          "tag": "排行榜"
      },
      {
          "title": "14 家机场综合核验排行榜",
          "desc": "2026 机场综合排行榜：涵盖微风网络、隐形人、闪跃、飞猫云、飞V 等 14 家机场，公开评分维度与核验边界，不含虚构测速打分。",
          "url": "ranking/overall/index.html",
          "tag": "排行榜"
      },
      {
          "title": "稳定性优先机场核验榜单",
          "desc": "稳定性优先机场排行榜：筛选具备 IPLC/IEPL 纯专线、全专线与自研优化架构的品牌（隐形人、闪跃、灵猫、跨界、浪网等），不含虚构在线率百分比。",
          "url": "ranking/stable/index.html",
          "tag": "排行榜"
      },
      {
          "title": "性价比机场每 GB 单价排行榜",
          "desc": "2026 性价比机场排行榜：按公式“套餐价格 ÷ 实际可用流量”透明计算 14 家机场每 GB 单价，月付、年付折算与不限时按量包独立分表。",
          "url": "ranking/value/index.html",
          "tag": "排行榜"
      },
      {
          "title": "AI 服务专用机场节点选择与地区指南",
          "desc": "AI 专用 VPN 机场节点选型指南：对比隐形人、微风网络、灵猫、浪网 WaveNet 与闪跃对 ChatGPT Plus、Claude、Midjourney 与 Gemini 的支持。",
          "url": "recommend/ai/index.html",
          "tag": "专题推荐"
      },
      {
          "title": "新手梯子与机场节点入门推荐指南",
          "desc": "面向零基础用户的新手梯子与机场入门推荐：微风网络、飞猫云、飞V 与萤火虫低门槛试错对比，附 4 步客户端导入流程。",
          "url": "recommend/beginner/index.html",
          "tag": "专题推荐"
      },
      {
          "title": "高性价比机场推荐与低预算方案指南",
          "desc": "高性价比机场与便宜机场推荐指南：拆解微风网络 ¥8/200GB、飞猫云 ¥16/350GB、飞V ¥4.9/100GB 及 ¥29 不限时流量包的每 GB 成本。",
          "url": "recommend/budget/index.html",
          "tag": "专题推荐"
      },
      {
          "title": "按使用场景选择机场专题目录",
          "desc": "按使用场景划分的机场专题推荐目录：低预算性价比、高端 IEPL 专线、新手入门、长期稳定、AI 服务与流媒体解锁。",
          "url": "recommend/index.html",
          "tag": "专题推荐"
      },
      {
          "title": "高端 IEPL 专线机场推荐与适用场景",
          "desc": "高端专线机场推荐：对比隐形人、闪跃 FlashLeap、灵猫、浪网 WaveNet 与跨界云的纯专线架构、协议与设备并发能力。",
          "url": "recommend/premium/index.html",
          "tag": "专题推荐"
      },
      {
          "title": "高稳定性 VPN 机场与主备搭配参考",
          "desc": "稳定 VPN 机场怎么选？重点考察隐形人、闪跃 FlashLeap、灵猫、跨界云与浪网 WaveNet 等专线架构，配合飞V 不限时包作备用冗余。",
          "url": "recommend/stable/index.html",
          "tag": "专题推荐"
      },
      {
          "title": "流媒体解锁机场节点与跨区选型参考",
          "desc": "流媒体 4K 解锁机场节点选购指南：面向 Netflix 4K、Disney+ 与 YouTube 4K 选配大流量月付套餐，对比微风网络进阶版、飞猫云、隐形人、闪跃与浪网。",
          "url": "recommend/streaming/index.html",
          "tag": "专题推荐"
      },
      {
          "title": "微风网络如何？微风网络 Breezenet套餐价格、流量与节点测速评测",
          "desc": "微风网络怎么样值不值得买？本文汇总 微风网络 Breezenet 最新套餐资费（微风入门版 ¥8/月(200GB)、微风进阶版 ¥18/月(500GB)）、IEPL/IPLC 专线、VLESS/Shadowsocks/Trojan协议、香港参考延迟 15ms、节点参考下行 701–831Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/breezenet/index.html",
          "tag": "独立评测"
      },
      {
          "title": "飞猫云如何？飞猫云套餐价格、流量与节点测速评测",
          "desc": "飞猫云怎么样值不值得买？本文汇总 飞猫云 最新套餐资费（特惠年付折算 ¥7/月(150GB)、畅享月付版 ¥16/月(350GB)）、IEPL/IPLC + 优质中转混合调度、Shadowsocks/V2Ray/Trojan协议、香港参考延迟 15ms、节点参考下行 668–773Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/feimaoyun/index.html",
          "tag": "独立评测"
      },
      {
          "title": "飞V机场如何？飞V套餐价格、流量与节点测速评测",
          "desc": "飞V机场怎么样值不值得买？本文汇总 飞V 最新套餐资费（轻量入门版 ¥4.9/月(100GB)、不限时海量版 ¥29不限时(200GB)）、优化线路、Trojan/V2Ray协议、香港参考延迟 22ms、节点参考下行 534–625Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/feiv/index.html",
          "tag": "独立评测"
      },
      {
          "title": "萤火虫机场如何？萤火虫（Firefly）套餐价格、流量与节点测速评测",
          "desc": "萤火虫机场怎么样值不值得买？本文汇总 萤火虫（Firefly） 最新套餐资费（特惠年付折算 ¥8/月(60GB)、标准月付版 ¥16/月(160GB)）、优质线路、VLESS/Trojan协议、香港参考延迟 19ms、节点参考下行 450–546Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/firefly/index.html",
          "tag": "独立评测"
      },
      {
          "title": "闪跃 FlashLeap如何？闪跃 FlashLeap套餐价格、流量与节点测速评测",
          "desc": "闪跃 FlashLeap怎么样值不值得买？本文汇总 闪跃 FlashLeap 最新套餐资费（纯专线入门版 ¥24/月(150GB)、纯专线进阶版 ¥46/月(360GB)）、IPLC 纯专线、Shadowsocks/Trojan/V2Ray协议、香港参考延迟 11ms、节点参考下行 829–960Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/flashleap/index.html",
          "tag": "独立评测"
      },
      {
          "title": "14 家机场独立评测合集",
          "desc": "Clash梯子资讯 14 家机场独立评测目录：覆盖微风网络、隐形人、闪跃、飞猫云、飞V、灵猫、暮光网络、无忧、萤火虫、跨界、梯子云、浪网、灵动云与全球云。",
          "url": "review/index.html",
          "tag": "独立评测"
      },
      {
          "title": "跨界云如何？跨界（跨界云）套餐价格、流量与节点测速评测",
          "desc": "跨界云怎么样值不值得买？本文汇总 跨界（跨界云） 最新套餐资费（全专线基础版 ¥20/月(120GB)、全专线旗舰版 ¥42/月(320GB)）、全专线架构、Shadowsocks/Trojan协议、香港参考延迟 15ms、节点参考下行 704–835Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/kuajie/index.html",
          "tag": "独立评测"
      },
      {
          "title": "梯子云如何？梯子云 LadderCloud套餐价格、流量与节点测速评测",
          "desc": "梯子云怎么样值不值得买？本文汇总 梯子云 LadderCloud 最新套餐资费（中转基础版 ¥25/月(125GB)、海量专线版 ¥48/月(350GB)）、优化中转/专线、Shadowsocks/Trojan/V2Ray协议、香港参考延迟 15ms、节点参考下行 704–814Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/laddercloud/index.html",
          "tag": "独立评测"
      },
      {
          "title": "灵动云如何？灵动云套餐价格、流量与节点测速评测",
          "desc": "灵动云怎么样值不值得买？本文汇总 灵动云 最新套餐资费（均衡基础版 ¥20/月(100GB)、畅享月付版 ¥36/月(260GB)）、优化节点、Trojan/Shadowsocks协议、香港参考延迟 22ms、节点参考下行 477–559Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/lingdongcloud/index.html",
          "tag": "独立评测"
      },
      {
          "title": "灵猫机场如何？灵猫套餐价格、流量与节点测速评测",
          "desc": "灵猫机场怎么样值不值得买？本文汇总 灵猫 最新套餐资费（IPLC 专线版 ¥25/月(150GB)、旗舰大流量版 ¥48/月(350GB)）、IPLC 专线、V2Ray/Shadowsocks协议、香港参考延迟 12ms、节点参考下行 749–879Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/lingmao/index.html",
          "tag": "独立评测"
      },
      {
          "title": "暮光网络如何？暮光网络套餐价格、流量与节点测速评测",
          "desc": "暮光网络怎么样值不值得买？本文汇总 暮光网络 最新套餐资费（专线基础月付 ¥20/月(120GB)、海量进阶月付 ¥38/月(300GB)）、专线节点、VLESS/Shadowsocks协议、香港参考延迟 15ms、节点参考下行 713–818Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/muguang/index.html",
          "tag": "独立评测"
      },
      {
          "title": "全球云如何？全球云套餐价格、流量与节点测速评测",
          "desc": "全球云怎么样值不值得买？本文汇总 全球云 最新套餐资费（中转经典版 ¥20/月(120GB)、中转海量版 ¥38/月(300GB)）、中转优化、VLESS/Trojan协议、香港参考延迟 12ms、节点参考下行 719–848Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/quanqiuyun/index.html",
          "tag": "独立评测"
      },
      {
          "title": "浪网 WaveNet如何？浪网 WaveNet套餐价格、流量与节点测速评测",
          "desc": "浪网 WaveNet怎么样值不值得买？本文汇总 浪网 WaveNet 最新套餐资费（自研优化版 ¥30/月(150GB)、自研旗舰版 ¥58/月(360GB)）、自研客户端优化线路、VLESS/Trojan协议、香港参考延迟 12ms、节点参考下行 853–995Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/wavenet/index.html",
          "tag": "独立评测"
      },
      {
          "title": "无忧链接如何？无忧（无忧链接）套餐价格、流量与节点测速评测",
          "desc": "无忧链接怎么样值不值得买？本文汇总 无忧（无忧链接） 最新套餐资费（无忧基础版 ¥19/月(100GB)、无忧进阶版 ¥36/月(260GB)）、IPLC 专线、Shadowsocks/V2Ray协议、香港参考延迟 14ms、节点参考下行 675–802Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/wuyou/index.html",
          "tag": "独立评测"
      },
      {
          "title": "隐形人机场如何？隐形人套餐价格、流量与节点测速评测",
          "desc": "隐形人机场怎么样值不值得买？本文汇总 隐形人 最新套餐资费（纯专线入门版 ¥24/月(144GB)、纯专线主力版 ¥48/月(350GB)）、IEPL 纯专线、Shadowsocks/Trojan/Hysteria2协议、香港参考延迟 10ms、节点参考下行 849–991Mbps（参考站基准）、AI与流媒体解锁及优缺点分析。",
          "url": "review/yinxingren/index.html",
          "tag": "独立评测"
      }
  ]
};
