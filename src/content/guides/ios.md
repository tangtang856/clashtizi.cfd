---
title: "iOS（iPhone/iPad）机场客户端配置教程"
seoTitle: "iOS 苹果设备机场配置教程：外区 ID 与客户端订阅导入说明"
description: "iPhone / iPad 苹果 iOS 机场配置教程：如何安全切换非国区 App Store 账号下载 Shadowrocket 小火箭或 Stash，以及导入机场订阅设置分流。"
keywords: []
platform: "全平台通用"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/android/","title":"Android 安卓手机教程"},{"href":"/guides/macos/","title":"macOS 苹果电脑教程"},{"href":"/recommend/beginner/","title":"新手入门推荐指南"},{"href":"/glossary/airport-subscription/","title":"订阅链接安全说明"}]
---
<div class="callout callout-warn">
        <div class="callout-title">安全提示：切勿在系统“iCloud 设置”登录陌生共享账号</div>
        <p style="margin:0;">如果需要登录外区 Apple ID 下载 <strong>Shadowrocket</strong>（俗称小火箭，美区约 $2.99 买断）或 <strong>Stash</strong>，请仅在 <strong>App Store 商店页面右上角</strong> 退出与登录，绝不要在系统主设置顶部登录陌生账号以防锁机。</p>
      </div>

      <h2>一、iOS 主流客户端选择</h2>
      <ul>
        <li><strong>Shadowrocket（小火箭）：</strong>轻量、协议兼容最广（SS/Trojan/VMess/VLESS/Hy2），性价比高，适合大多数用户。</li>
        <li><strong>Stash / Quantumult X：</strong>分流规则与界面交互体验更丰富，与桌面端 Clash 配置规则兼容性强，适合进阶用户。</li>
      </ul>

      <h2>二、Shadowrocket 导入订阅步骤</h2>
      <ol>
        <li>登录机场官网，在仪表盘点击“一键导入到 Shadowrocket”或复制“通用订阅链接”。</li>
        <li>打开 Shadowrocket，点击右上角 <strong>+</strong> 号，类型选择 <strong>Subscribe（订阅）</strong>，将链接粘贴到 URL 栏，备注填机场名称后点击右上角“完成”。</li>
        <li>等待节点列表拉取完成，点击“连通性测试”检查可用节点，在首页“全局路由”保持默认的 <strong>配置（Config）</strong> 模式，打开顶部连接开关即可。</li>
      </ol>
