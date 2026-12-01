---
title: "iOS Quantumult X（圈X）基础订阅导入与分流教程"
seoTitle: "iOS Quantumult X 基础教程：订阅导入与节点测速分流"
description: "Quantumult X 苹果手机配置入门：手把手演示服务器订阅添加、节点延时测速、策略组切换及常见协议兼容注意事项。"
keywords: ["Quantumult X教程","圈X配置机场","iOS圈X订阅导入"]
platform: "iOS / iPadOS"
updatedAt: "2026-12-01"
relatedLinks: [{"href":"/guides/shadowrocket-rules/","title":"iOS Shadowrocket 规则配置"},{"href":"/guides/stash-ios/","title":"iOS Stash 配置教程"},{"href":"/airport/kuajie/","title":"跨界云资料档案"},{"href":"/guides/","title":"返回 30 篇教程总目录"}]
---
<div class="callout">
        <div class="callout-title">使用 Quantumult X 前的协议兼容核查</div>
        <p style="margin:0;">Quantumult X 擅长自定义脚本与分流重写，但对部分较新的实验性协议（如部分早期 VLESS Reality/Hysteria2 变体）支持节奏慢于 Mihomo/Shadowrocket；购买机场前请先对照协议兼容性。</p>
      </div>

      <h2>一、标准配置操作步骤</h2>
      <ol>
        <li>使用外区 Apple ID 在 App Store 安装 Quantumult X。</li>
        <li>打开机场官网后台，查找“Quantumult X 订阅链接”或兼容节点订阅地址并复制。</li>
        <li>进入圈X右下角风车设置 → 节点 → 引用（订阅）→ 右上角新增，粘贴 URL 并开启自动更新。</li>
        <li>返回主界面右上角打开代理开关，长按策略图标或进入节点列表执行测速并固定常用地区节点。</li>
      </ol>

      <h2>二、关键注意事项与优化建议</h2>
      <ul>
        <li>初次使用不建议一次性导入过多陌生来源的“去广告/重写脚本”，以免误杀正常网页请求或导致图片加载异常。</li>
        <li>务必在顶部切换模式中选用“规则分流”而非“全部代理”。</li>
      </ul>

      <h2>三、常见问题解答</h2>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>Quantumult X 导入后提示节点为空怎么办？</summary>
          <div class="faq-answer">通常是因为复制了 Clash YAML 格式链接而非圈X节点订阅链接，或机场节点全部采用了圈X暂未支持的协议类型，可切换机场通用/QX 专用订阅链接或改用 Shadowrocket/Stash。</div>
        </details>
      </div>

      <h2>四、延伸学习与机场搭配参考</h2>
      <p>尚未购买订阅链接可先浏览 <a href="/recommend/beginner/">新手入门梯子推荐</a> 或 <a href="/ranking/overall/">14 家机场综合排行榜</a>；继续阅读相邻教程：<a href="/guides/stash-ios/">iOS Stash 客户端配置教程：订阅导入与规则覆写入门</a> · <a href="/guides/shadowrocket-rules/">Shadowrocket（小火箭）分流规则配置与流量节省教程</a>。</p>
