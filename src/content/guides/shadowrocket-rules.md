---
title: "Shadowrocket（小火箭）分流规则配置与流量节省教程"
seoTitle: "Shadowrocket（小火箭）分流规则配置：防止国内网站走代理"
description: "iPhone 小火箭 Shadowrocket 分流设置详解：如何从“全局代理”正确切换为“配置（Config）”规则分流，防止微信、网银与国内视频消耗机场流量。"
keywords: ["Shadowrocket分流","小火箭规则配置","Shadowrocket国内直连","小火箭耗流量"]
platform: "iOS / iPadOS"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/ios/","title":"iOS 基础配置教程"},{"href":"/blog/icloud-photos-backup-traffic/","title":"iPhone 相册备份流量排查"},{"href":"/guides/custom-rules-chatgpt/","title":"自定义 ChatGPT 分流规则"},{"href":"/guides/","title":"返回 30 篇教程总目录"}]
---
<div class="callout">
        <div class="callout-title">小火箭新手最容易犯的错：全局路由选成“代理”</div>
        <p style="margin:0;">如果 Shadowrocket 首页的“全局路由”被改成了“代理（Proxy）”，那么你打开淘宝、抖音、微信甚至 iCloud 更新都会通过海外机场节点兜一圈，不仅国内 App 变慢，还会在几天内耗尽月度流量。</p>
      </div>

      <h2>一、标准配置操作步骤</h2>
      <ol>
        <li>打开 Shadowrocket 首页，点击“全局路由（Global Routing）”，确认选中的是“配置（Config）”而不是“代理（Proxy）”。</li>
        <li>切换到底部第二个“配置（Config）”标签页，确保当前激活的规则配置文件包含完整的中国大陆 IP 与域名直连列表（例如本地默认 default.conf 或机场下发规则）。</li>
        <li>若需让 ChatGPT/OpenAI 自动固定走美日节点而非香港，可在规则页点击添加规则：类型选 `DOMAIN-SUFFIX`，域名填 `openai.com`，策略选择你指定的美国/日本节点组。</li>
        <li>返回首页重新开关一次连接，使用“连通性测试”与访问国内网站验证延迟是否恢复本地直连速度。</li>
      </ol>

      <h2>二、关键注意事项与优化建议</h2>
      <ul>
        <li>不要在“代理”路由模式下使用手机观看国内 B站、爱奇艺或下载大型系统更新。</li>
        <li>开启“订阅 → 打开时更新”可保证机场变更节点端口时自动同步。</li>
      </ul>

      <h2>三、常见问题解答</h2>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>为什么选了“配置”分流后，某些银行 App 还是提示网络异常？</summary>
          <div class="faq-answer">部分本地金融 App 会检测系统 VPN 图标，可在 Shadowrocket 规则中把对应银行域名设为 DIRECT，或临时断开开关完成敏感金融验证。</div>
        </details>
      </div>

      <h2>四、延伸学习与机场搭配参考</h2>
      <p>尚未购买订阅链接可先浏览 <a href="/recommend/beginner/">新手入门梯子推荐</a> 或 <a href="/ranking/overall/">14 家机场综合排行榜</a>；继续阅读相邻教程：<a href="/guides/quantumult-x-ios/">iOS Quantumult X（圈X）基础订阅导入与分流教程</a> · <a href="/guides/karing-guide/">Karing 全平台代理客户端配置与多协议兼容教程</a>。</p>
