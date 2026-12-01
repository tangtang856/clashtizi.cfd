---
title: "macOS 苹果电脑机场客户端配置教程"
seoTitle: "macOS 苹果电脑机场配置教程：系统代理与 TUN 模式说明"
description: "macOS 苹果电脑科学上网配置教程：区分 Apple Silicon（M1/M2/M3/M4）与 Intel 芯片下载 Clash Verge Rev，导入订阅与终端 TUN 模式设置。"
keywords: []
platform: "全平台通用"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/clash-verge-rev/","title":"Clash Verge Rev 专题教程"},{"href":"/guides/windows/","title":"Windows 配置教程"},{"href":"/guides/ios/","title":"iOS 手机配置教程"},{"href":"/recommend/stable/","title":"开发者稳定机场推荐"}]
---
<div class="callout">
        <div class="callout-title">芯片架构对应版本提示</div>
        <p style="margin:0;">M1 / M2 / M3 / M4 系列苹果电脑请下载 <code>aarch64</code>（或 <code>arm64</code>）安装包；旧款 Intel 处理器 Mac 请下载 <code>x64</code> 安装包。</p>
      </div>

      <h2>一、推荐客户端与安装</h2>
      <p>macOS 上除了免费开源的 <a href="/guides/clash-verge-rev/">Clash Verge Rev</a> 外，也可选择付费原生客户端 Surge 或 Stash for Mac。新手机场用户建议先用免费开源版完成订阅配置。</p>

      <h2>二、系统代理与终端 TUN 模式</h2>
      <ol>
        <li>将应用拖入 <code>Applications</code> 文件夹，首次打开若提示“无法验证开发者”，前往“系统设置 → 隐私与安全性”点击“仍要打开”。</li>
        <li>在“订阅”中粘贴机场 Clash 订阅链接并激活，模式保持 <strong>Rule（规则）</strong>。</li>
        <li>在“设置”中开启 <strong>系统代理</strong>；如果需要让 Homebrew、Git、npm、Python pip 等终端命令也顺畅连接，点击安装服务模式后开启 <strong>TUN 模式</strong>。</li>
      </ol>
