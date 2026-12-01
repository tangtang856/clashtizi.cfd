---
title: "什么是浏览器 WebRTC 真实 IP 泄露？基础检测与防护方法"
seoTitle: "什么是 WebRTC IP 泄露？浏览器隐私保护基础设置检查"
description: "科普浏览器 WebRTC 实时通信协议可能绕过普通系统 HTTP 代理暴露本地网络 IP 的原理，以及在主流浏览器中关闭或限制的实用设置。"
keywords: ["WebRTC IP泄露","浏览器IP泄露检测","禁用WebRTC"]
category: "故障排查与运维"
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/dns-leak-check/","title":"DNS 泄露检测教程"},{"href":"/guides/tun-mode-setup/","title":"TUN 虚拟网卡开启教程"},{"href":"/blog/zero-log-claim-reality/","title":"理性看待无日志宣传"},{"href":"/blog/","title":"查看全部 100 篇文章目录"}]
---
<div class="callout">
        <div class="callout-title">普通 HTTP/SOCKS 系统代理有时无法完全接管浏览器的 UDP STUN/WebRTC 探测请求</div>
        <p style="margin:0;">当你仅开启浏览器系统代理而非 TUN 虚拟网卡时，部分网页可以通过 JavaScript 调用浏览器的 WebRTC 接口向外部 STUN 服务器发 UDP 请求，从而暴露出你的本地内网地址甚至真实宽带出口 IP。</p>
      </div>

      <h2>一、两步降低 WebRTC 泄露风险</h2>
      <p>如果你对出口环境一致性要求较高（如海外调查或防地域交叉检测），可以做以下两项检查：</p>
      <ul>
        <li>桌面端开启 Clash 的 **TUN 模式** 接管三层 UDP 流量，从系统底层堵住旁路探测。</li>
        <li>或在 Firefox `about:config` 设置 `media.peerconnection.enabled = false`（注意关闭后部分基于浏览器的网页语音通话如 Google Meet 可能不可用，按需启用）。</li>
      </ul>

      <h2>延伸阅读与选型入口</h2>
      <p>欢迎结合 <a href="/ranking/overall/">14 家机场综合核验榜单</a>、<a href="/compare/">机场参数横向对比工具</a> 与 <a href="/guides/">30 篇客户端教程</a> 做进一步比对。相邻文章：<a href="/blog/auto-select-vs-manual-node/">Clash 自动测速选节点（url-test）vs 手动选节点：不同场景怎么选</a> · <a href="/blog/avoid-bt-download-on-proxy/">流量一夜归零警告：如何防止 BT/P2P 下载、网盘同步偷跑机场配额</a>。</p>
