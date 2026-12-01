---
title: "Linux（Ubuntu / Debian）桌面与命令行配置机场代理教程"
seoTitle: "Linux 桌面与命令行配置机场代理教程（Ubuntu/Debian）"
description: "Linux 服务器与桌面工作站使用机场节点指南：包含 Clash Verge Rev Linux 版安装、无界面服务器 Mihomo 部署及终端环境变量代理。"
keywords: ["Linux Clash教程","Ubuntu梯子配置","Linux机场代理","Mihomo Linux"]
platform: "Ubuntu / Debian / Arch Linux"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/git-npm-proxy/","title":"Git/npm/Docker 终端代理教程"},{"href":"/guides/tun-mode-setup/","title":"TUN 虚拟网卡模式开启教程"},{"href":"/blog/how-to-pick-for-ai-devs/","title":"开发者机场选型建议"},{"href":"/guides/","title":"返回 30 篇教程总目录"}]
---
<div class="callout">
        <div class="callout-title">区分 Linux 桌面环境与无界面服务器</div>
        <p style="margin:0;">带有 GNOME/KDE 桌面的 Ubuntu 可以直接安装 Clash Verge Rev 的 `.deb` 或 `.AppImage` 包；而纯 SSH 终端服务器则建议直接运行 `mihomo` 二进制文件并搭配终端环境变量。</p>
      </div>

      <h2>一、标准配置操作步骤</h2>
      <ol>
        <li>桌面端：下载 Clash Verge Rev 对应的 `amd64.deb`（或 `arm64`）包并执行 `sudo dpkg -i` 安装，导入机场 Clash 订阅即可。</li>
        <li>纯命令行环境：下载对应架构的 Mihomo 内核二进制文件，使用 `curl -L -o config.yaml &quot;你的订阅链接&quot;` 拉取配置文件（需对 URL 加引号）。</li>
        <li>运行 `./mihomo -d .` 启动核心，默认监听本地 HTTP/SOCKS5 混合端口（通常为 7890）。</li>
        <li>在当前 Shell 中配置环境变量：`export http_proxy=http://127.0.0.1:7890 https_proxy=http://127.0.0.1:7890 all_proxy=socks5://127.0.0.1:7890` 即可让 curl/apt/git 走代理。</li>
      </ol>

      <h2>二、关键注意事项与优化建议</h2>
      <ul>
        <li>若用 `sudo apt update` 需要走代理，注意 `sudo` 默认会重置环境变量，需使用 `sudo -E` 或在 `/etc/apt/apt.conf.d/` 中配置。</li>
        <li>切勿在公网云服务器上开放 7890 端口到 `0.0.0.0` 且不设密码，务必保持 `bind-address: 127.0.0.1`。</li>
      </ul>

      <h2>三、常见问题解答</h2>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>Linux 服务器拉取订阅失败提示 User-Agent 被拒怎么办？</summary>
          <div class="faq-answer">部分机场防采集会校验请求头，在 `curl` 下载订阅时加上 `-A &quot;Clash.Meta&quot;` 参数即可正常拉取 YAML。</div>
        </details>
      </div>

      <h2>四、延伸学习与机场搭配参考</h2>
      <p>尚未购买订阅链接可先浏览 <a href="/recommend/beginner/">新手入门梯子推荐</a> 或 <a href="/ranking/overall/">14 家机场综合排行榜</a>；继续阅读相邻教程：<a href="/guides/sing-box-client/">sing-box 核心客户端基础配置与订阅适配指南</a> · <a href="/guides/openwrt-passwall/">OpenWrt 软路由 PassWall 插件导入机场订阅教程</a>。</p>
