---
title: "Clash Verge Rev 安装与订阅配置教程"
seoTitle: "Clash Verge Rev 新手使用教程：安装、订阅更新与规则分流"
description: "Clash Verge Rev（Mihomo 内核）完整安装与使用指南：涵盖订阅自动更新设置、代理组节点测速切换、Rule 与 Global 模式差异及安全下载提醒。"
keywords: []
platform: "Windows / macOS / Linux"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/windows/","title":"Windows 安装步骤"},{"href":"/guides/macos/","title":"macOS 安装步骤"},{"href":"/glossary/airport-subscription/","title":"什么是订阅链接"},{"href":"/recommend/ai/","title":"AI 节点分流建议"}]
---
<h2>一、为什么主流教程推荐 Clash Verge Rev？</h2>
      <p>Clash Verge Rev 是目前桌面端广泛使用的开源代理图形客户端，底层搭载持续维护的 <strong>Mihomo（Clash.Meta）</strong> 内核，完整支持 Shadowsocks、Trojan、VMess、VLESS Reality 以及 Hysteria2 等现代协议。详情可对照 <a href="/glossary/proxy-protocols/">代理协议百科</a>。</p>

      <h2>二、核心设置清单</h2>
      <ul>
        <li><strong>订阅定时更新：</strong>右键已导入的订阅卡片 → 设置 → 可设定每 24 小时自动更新一次节点列表，避免机场更换后端域名后旧配置失效。</li>
        <li><strong>Rule vs Global：</strong>日常务必选用 <code>Rule（规则）</code> 模式，国内淘宝/微信/网银直连；仅在排查某个极特殊海外网站分流遗漏时临时切 <code>Global</code> 测试。</li>
        <li><strong>AI 单独分流组：</strong>大多数现代机场订阅自带 OpenAI / ChatGPT 策略组，记得把该组节点从“香港”切到“美国/日本/新加坡”。</li>
      </ul>
