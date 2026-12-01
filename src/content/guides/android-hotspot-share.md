---
title: "开启“允许局域网连接”：让 Switch / PS5 / 电视共享电脑梯子教程"
seoTitle: "局域网共享代理：让 PS5、Switch、电视共享电脑或手机的梯子"
description: "不刷软路由也能让游戏机和智能电视连上机场节点！教你通过 Clash 的“允许局域网连接（Allow LAN）”功能把电脑变成临时网关代理。"
keywords: ["允许局域网连接","Clash共享代理","PS5挂梯子","Switch共享Clash"]
platform: "Windows / macOS / Android"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/apple-tv-proxy/","title":"Apple TV 代理设置教程"},{"href":"/guides/openwrt-passwall/","title":"OpenWrt PassWall 软路由教程"},{"href":"/blog/nat-type-and-gaming/","title":"NAT 类型与外服联机科普"},{"href":"/guides/","title":"返回 30 篇教程总目录"}]
---
<div class="callout">
        <div class="callout-title">前提条件：所有设备必须在同一个 Wi-Fi 局域网内</div>
        <p style="margin:0;">电脑与游戏机/电视连接在同一个路由器下，只需打开电脑客户端的 `Allow LAN`，并在游戏机 Wi-Fi 设置里填入电脑局域网 IP 与端口即可实现代理转发。</p>
      </div>

      <h2>一、标准配置操作步骤</h2>
      <ol>
        <li>在 Windows 或 macOS 的 Clash Verge Rev 中打开设置，开启 **允许局域网连接（Allow LAN）**，记下混合端口（如 `7890`）。</li>
        <li>查看电脑当前的局域网内网 IP 地址（例如 Windows 下运行 `ipconfig` 查得 `192.168.1.105`，并确保电脑防火墙放行 `7890` 端口入站）。</li>
        <li>打开 Switch / PS5 / 电视的网络设置 → 当前 Wi-Fi 详细设置 → 代理服务器（Proxy）设为“使用”。</li>
        <li>服务器地址填入电脑内网 IP（如 `192.168.1.105`），端口填入 `7890`，保存后即可连接网络。</li>
      </ol>

      <h2>二、关键注意事项与优化建议</h2>
      <ul>
        <li>电脑端建议保持固定的路由器 DHCP 静态 IP 绑定，避免下次重启电脑内网 IP 变化导致游戏机连不上。</li>
        <li>若需直接处理游戏 UDP NAT 转发（不仅限 HTTP 商店下载），更推荐使用桌面 TUN + 虚拟热点或 OpenWrt 软路由。</li>
      </ul>

      <h2>三、常见问题解答</h2>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>电视提示无法连接代理服务器，通常是哪一步卡住了？</summary>
          <div class="faq-answer">Windows 防火墙在“公用网络”配置下会拦截局域网其他设备连入 7890 端口。请把电脑当前 Wi-Fi 属性设为“专用网络”，或去 Windows 防火墙允许 Clash Verge Rev 通过。</div>
        </details>
      </div>

      <h2>四、延伸学习与机场搭配参考</h2>
      <p>尚未购买订阅链接可先浏览 <a href="/recommend/beginner/">新手入门梯子推荐</a> 或 <a href="/ranking/overall/">14 家机场综合排行榜</a>；继续阅读相邻教程：<a href="/guides/ios-apple-id-safety/">美区/港区 Apple ID 安全使用与外区客户端下载指南</a> · <a href="/guides/apple-tv-proxy/">Apple TV (tvOS) 安装配置代理客户端观看 4K 流媒体教程</a>。</p>
