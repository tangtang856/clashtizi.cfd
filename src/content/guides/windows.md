---
title: "Windows 机场客户端下载与配置教程"
seoTitle: "Windows 电脑机场客户端配置教程：从订阅导入到分流检查"
description: "Windows 10/11 机场节点配置图文步骤：推荐开源客户端 Clash Verge Rev 下载渠道核验、订阅链接导入、系统代理开启与常见断网排查。"
keywords: []
platform: "Windows 10 / 11 (x64)"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/clash-verge-rev/","title":"Clash Verge Rev 进阶设置"},{"href":"/guides/macos/","title":"macOS 配置教程"},{"href":"/guides/android/","title":"Android 手机配置教程"},{"href":"/glossary/airport-subscription/","title":"什么是机场订阅链接"},{"href":"/recommend/beginner/","title":"新手如何挑第一个机场"}]
---
<div class="callout">
        <div class="callout-title">直接配置步骤概览</div>
        <p style="margin:0;">Windows 电脑优先使用开源维护的 <strong>Clash Verge Rev</strong>（基于 Mihomo 内核）或 <strong>v2rayN</strong>：下载安装 → 复制机场 <a href="/glossary/airport-subscription/">订阅链接</a> → 在“订阅/Profiles”导入 → 开启“系统代理（System Proxy）”并选择“规则模式（Rule）”。</p>
      </div>

      <h2>一、第一步：确认安全的客户端来源</h2>
      <p>切勿在未知百度/必应推广网站下载所谓“破解版/中文官网 Clash”，极大概率捆绑恶意木马。请始终认准 GitHub 官方开源仓库或所购机场后台提供的核验镜像。关于软件详细参数，可进一步阅读 <a href="/guides/clash-verge-rev/">Clash Verge Rev 专题教程</a>。</p>

      <h2>二、第二步：导入机场订阅链接</h2>
      <ol>
        <li>登录你购买的机场后台（如微风网络 Breezenet、飞猫云或隐形人），点击“一键导入 Clash”或手动复制“Clash 订阅链接”。</li>
        <li>打开 Clash Verge Rev，在左侧栏进入 <strong>订阅（Profiles）</strong>，将链接粘贴到顶部输入框并点击 <strong>导入（Import）</strong>。</li>
        <li>导入成功后，左键点击该配置文件卡片使其处于激活高亮状态。</li>
      </ol>

      <h2>三、第三步：挑选节点并开启系统代理</h2>
      <ol>
        <li>进入左侧 <strong>代理（Proxies）</strong> 页面，确保顶部模式处于 <strong>规则（Rule）</strong>，点击右侧测速图标（Wi-Fi 符号）查看可用节点延迟。</li>
        <li>选择 1x 倍率且延迟较低的节点（需要用 ChatGPT 请避开香港节点）。</li>
        <li>进入左侧 <strong>设置（Settings）</strong>，打开 <strong>系统代理（System Proxy）</strong> 开关，即可开始浏览器访问。</li>
      </ol>

      <h2>四、常见问题排查</h2>
      <ul>
        <li><strong>浏览器打不开网页：</strong>检查本地系统时间是否准确（误差超过 60 秒会导致 TLS/Trojan/VMess 握手失败），并确认没有同时开启其他浏览器代理插件冲突。</li>
        <li><strong>终端命令行（Git/npm/Docker）不走代理：</strong>需开启客户端的 <strong>TUN 模式（虚拟网卡）</strong> 或在终端设置代理端口。</li>
      </ul>
