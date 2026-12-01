---
title: "Clash 启动报错端口 7890 被占用或虚拟网卡驱动被拦截怎么办？"
seoTitle: "Windows 本地端口 7890 被占用或与杀毒软件冲突解决思路"
description: "解决 Windows 运行 Clash Verge Rev / v2rayN 时提示 `bind: Only one usage of each socket address` 或 TUN 服务无法安装的问题。"
keywords: ["7890端口被占用","Clash启动报错","Clash和杀毒软件冲突"]
category: "故障排查与运维"
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/windows-system-proxy-fix/","title":"Windows 系统代理残留清除"},{"href":"/guides/windows/","title":"Windows 客户端配置教程"},{"href":"/blog/how-to-spot-phishing-airport/","title":"如何识别钓鱼假冒客户端"},{"href":"/blog/","title":"查看全部 100 篇文章目录"}]
---
<div class="callout">
        <div class="callout-title">端口冲突是因为旧核心进程后台残留，或者另一款软件占用了 7890</div>
        <p style="margin:0;">Windows 下如果上次未完全退出客户端或同时装了 FlClash/Clash Verge/v2rayN，就会弹出端口已被占用的报错，换个混合端口或结束残留核心进程即可。</p>
      </div>

      <h2>一、两种快速修复办法</h2>
      <p>无需重装系统，按下面任选一招即可解决：</p>
      <ul>
        <li>方法一（杀残留进程）：按 `Ctrl + Shift + Esc` 打开任务管理器，在详细信息里找到残留的 `mihomo.exe`、`clash-meta.exe` 或 `xray.exe` 全部结束任务，再重新打开客户端。</li>
        <li>方法二（改监听端口）：在客户端设置中把混合端口从 `7890` 改为 `17890` 等未被占用的高位端口并保存。</li>
        <li>如遇安全软件误报拦截虚拟网卡驱动或内核二进制，确认软件来自官方 GitHub 后加入信任区。</li>
      </ul>

      <h2>延伸阅读与选型入口</h2>
      <p>欢迎结合 <a href="/ranking/overall/">14 家机场综合核验榜单</a>、<a href="/compare/">机场参数横向对比工具</a> 与 <a href="/guides/">30 篇客户端教程</a> 做进一步比对。相邻文章：<a href="/blog/subscription-expired-or-reset/">机场节点忽然全部变红（Timeout）？从套餐到期到订阅迁移的完整排查</a> · <a href="/blog/macos-battery-drain-fix/">MacBook 挂机场后发热掉电明显？macOS 客户端省电与架构优化技巧</a>。</p>
