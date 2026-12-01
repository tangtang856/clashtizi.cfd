---
title: "Clash TUN 虚拟网卡模式开启教程（Windows / macOS）"
seoTitle: "Clash TUN 虚拟网卡模式开启教程：让终端与游戏走代理"
description: "为什么浏览器能翻墙但命令行 Git/npm、桌面 App 或外服游戏依然连不上？手把手教你安装服务模式并开启 Clash Verge Rev 的 TUN 虚拟网卡。"
keywords: ["Clash TUN模式","TUN虚拟网卡教程","Clash服务模式","终端走代理"]
platform: "Windows / macOS"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/git-npm-proxy/","title":"Git/npm/Docker 代理配置"},{"href":"/blog/macos-battery-drain-fix/","title":"Mac 开启 TUN 耗电优化"},{"href":"/guides/steam-epic-accelerator/","title":"Steam 与游戏加速分流"},{"href":"/guides/","title":"返回 30 篇教程总目录"}]
---
<div class="callout">
        <div class="callout-title">系统代理 vs TUN 虚拟网卡的区别</div>
        <p style="margin:0;">普通“系统代理（System Proxy）”只对遵循系统 HTTP/SOCKS 设置的浏览器生效；而 **TUN 模式** 会在系统底层创建一张虚拟网卡接管三层 IP/UDP 流量，让忽略系统代理的命令行工具、桌面客户端、甚至联机游戏都能顺利分流。</p>
      </div>

      <h2>一、标准配置操作步骤</h2>
      <ol>
        <li>打开 Clash Verge Rev，进入左侧“设置（Settings）”页面。</li>
        <li>找到“服务模式（Service Mode）”右侧的小盾牌或安装图标，点击安装系统服务并输入电脑管理员/开机密码授权（如提示需要重启软件则点确认）。</li>
        <li>待服务模式显示绿色已激活状态后，再将下方“TUN 模式（Tun Mode）”开关拨至开启。</li>
        <li>在“TUN 设置”中保持默认的 `system` 或 `gvisor` 堆栈，开启“严格路由（Strict Route）”与“自动设置系统 DNS”，无需额外在终端手动 `export` 变量即可测试 `curl https://api.github.com`。</li>
      </ol>

      <h2>二、关键注意事项与优化建议</h2>
      <ul>
        <li>Windows 用户若同时使用企业内网 VPN（如公司 SSL VPN / Cisco AnyConnect），建议先关闭 TUN 模式避免路由表互相覆盖冲突。</li>
        <li>Mac 笔记本外出仅用电池浏览网页时，日常使用系统代理更省电；仅在需要终端或应用全局接管时开启 TUN。</li>
      </ul>

      <h2>三、常见问题解答</h2>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>Windows 点击开启 TUN 模式后开关自己又弹回关闭状态怎么办？</summary>
          <div class="faq-answer">90% 是因为尚未先安装“服务模式（Service Mode）”，或杀毒软件（如 360/火绒）拦截了虚拟网卡驱动安装，请以管理员身份运行安装服务后再开 TUN。</div>
        </details>
      </div>

      <h2>四、延伸学习与机场搭配参考</h2>
      <p>尚未购买订阅链接可先浏览 <a href="/recommend/beginner/">新手入门梯子推荐</a> 或 <a href="/ranking/overall/">14 家机场综合排行榜</a>；继续阅读相邻教程：<a href="/guides/openwrt-openclash/">OpenWrt OpenClash 基础配置与 Fake-IP 模式教程</a> · <a href="/guides/git-npm-proxy/">开发者终端（Git / npm / pip / Docker）走代理端口设置教程</a>。</p>
