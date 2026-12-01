---
title: "开发者终端（Git / npm / pip / Docker）走代理端口设置教程"
seoTitle: "开发者终端（Git、npm、pip、Docker）走本地代理端口设置教程"
description: "不开启全局 TUN 模式也能让命令行飞快拉取代码与依赖：整理 Git、npm、pnpm、pip 与 Docker Daemon 配置本地 Clash 7890 端口的标准命令。"
keywords: ["Git代理设置","npm走代理","Docker代理配置","终端Clash端口"]
platform: "Windows / macOS / Linux"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/tun-mode-setup/","title":"Clash TUN 虚拟网卡开启教程"},{"href":"/blog/docker-github-clone-speed/","title":"GitHub 与 Docker 拉包避坑"},{"href":"/guides/linux-clash/","title":"Linux 命令行代理教程"},{"href":"/guides/","title":"返回 30 篇教程总目录"}]
---
<div class="callout">
        <div class="callout-title">查看你客户端的真实混合端口</div>
        <p style="margin:0;">Clash Verge Rev 与 FlClash 默认混合代理端口（Mixed Port）通常为 `7890`（v2rayN 默认 HTTP 端口常为 `10809`、SOCKS 为 `10808`），执行以下命令前请先在客户端设置中核实端口号。</p>
      </div>

      <h2>一、标准配置操作步骤</h2>
      <ol>
        <li>Git 配置（仅对 GitHub/HTTPS 域名或全局）：执行 `git config --global http.https://github.com.proxy http://127.0.0.1:7890`（如需全局 `git config --global http.proxy http://127.0.0.1:7890`；取消用 `--unset`）。</li>
        <li>PowerShell 临时终端环境变量：执行 `$env:HTTP_PROXY=&quot;http://127.0.0.1:7890&quot;; $env:HTTPS_PROXY=&quot;http://127.0.0.1:7890&quot;`。</li>
        <li>macOS / Linux Bash/Zsh 临时环境变量：`export http_proxy=http://127.0.0.1:7890 https_proxy=http://127.0.0.1:7890`（可写为 alias `proxyon`/`proxyoff` 方便按需开关）。</li>
        <li>npm / pip 与 Docker：npm 一般直接继承环境变量或用 `npm config set proxy http://127.0.0.1:7890`；Docker Desktop 可直接在图形界面 Settings → Resources → Proxies 填入 `http://127.0.0.1:7890`。</li>
      </ol>

      <h2>二、关键注意事项与优化建议</h2>
      <ul>
        <li>拉取完国外包如果切换回国内公司内网仓库，记得及时清除全局代理环境变量，以免内网私有包请求超时。</li>
        <li>下载大型 HuggingFace 或 Docker 镜像层前，先查看当前机场月度剩余流量。</li>
      </ul>

      <h2>三、常见问题解答</h2>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>Git 配置了 HTTP 代理为什么 `git@github.com:...` SSH 协议还是超时？</summary>
          <div class="faq-answer">`http.proxy` 只对 `https://` 克隆地址有效；SSH 方式需要改用 GitHub 的 443 端口 SSH（`ssh.github.com`）或在 `~/.ssh/config` 中配置 `ProxyCommand` 走本地代理，或直接开启客户端 TUN 模式。</div>
        </details>
      </div>

      <h2>四、延伸学习与机场搭配参考</h2>
      <p>尚未购买订阅链接可先浏览 <a href="/recommend/beginner/">新手入门梯子推荐</a> 或 <a href="/ranking/overall/">14 家机场综合排行榜</a>；继续阅读相邻教程：<a href="/guides/tun-mode-setup/">Clash TUN 虚拟网卡模式开启教程（Windows / macOS）</a> · <a href="/guides/dns-leak-check/">DNS 泄露检测方法与 Clash DNS 模式配置教程</a>。</p>
