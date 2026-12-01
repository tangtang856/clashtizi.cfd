# 最终 QA 与 SEO 验收报告 (`clashtizi.cfd`)

> 验收日期：2026-12-01  
> 主域名：`https://clashtizi.cfd`  
> 仓库：`https://github.com/tangtang856/clashtizi.cfd`  
> 品牌数据库：14 家指定机场品牌（含专属推广参数，资费提取自 `https://jiediantuijian.shop`）  
> 内容规模：100 篇独立博客文章（`blog/` + 列表页）+ 30 篇多端实操教程（`guides/` + 列表页）+ 28 个品牌档案与评测页  
> 技术形态：纯静态 HTML + 原生 CSS + 零外部框架轻量原生 JS（100% 相对路径，支持 `file://` 直接双击打开）

---

## 一、自动化脚本检查结果

| 检查项 | 执行命令 / 工具 | 状态 | 实际检查结果 |
| :--- | :--- | :--- | :--- |
| 缺失 / 重复 `<title>` | `npm run audit:seo` | **PASS** | 187 个 HTML 页面均具备唯一且非空的 `<title>` |
| 缺失 Meta Description 与品牌 TDK Keywords | `npm run audit:seo` | **PASS** | 187 个 HTML 页面均具备独立 `description`；全部 28 个品牌档案与评测页均配置完整 TDK（`title`/`description`/`keywords`） |
| 唯一 `<h1>` 检查 | `npm run audit:seo` | **PASS** | 187 个页面均有且仅有 1 个非空 `<h1>` |
| Canonical 规范校验 | `npm run audit:seo` | **PASS** | 186 个可索引页面 Canonical 均严格匹配 `https://clashtizi.cfd/...` |
| Robots Meta 校验 | `npm run audit:seo` | **PASS** | 正常页为 `index, follow`，`404.html` 为 `noindex, follow` |
| 站内相对路径检查（禁 `/` 开头） | `npm run audit:seo` & `audit:links` | **PASS** | 全站 6,344 处站内链接与静态资源引用均为标准相对路径 |
| 失效内链与锚点检查 | `npm run audit:links` | **PASS** | 187 个页面共 6,344 条相对链接/CSS/JS/SVG 全部解析存在 |
| 空白页面与重复正文检查 | `npm run audit:content` | **PASS** | 187 个页面无空白页、无重复正文哈希 |
| 未替换变量 / `localhost` 残留 | `npm run audit:seo` | **PASS** | 0 处 `{{...}}`，无 `href`/`src`/`content` 含 `localhost` 或 `127.0.0.1` |
| Sitemap 完整性与排重 | `npm run audit:seo` | **PASS** | `sitemap-index.xml` -> `sitemap.xml` 收录全部 186 个正式 URL，排除 `404.html` |
| Schema (JSON-LD) 语法校验 | `npm run audit:seo` | **PASS** | 所有页面内联 JSON-LD 均可合法解析 |
| 虚构数据与数据库同步检查 | `npm run audit:content` | **PASS** | 校验 14 家机场 DB 与 `js/data.js`（182 条全站搜索索引）一致；无虚构测速或星级评分 |
| `docs/keyword-map.csv` 映射校验 | `npm run audit:content` | **PASS** | 186 条关键词映射目标 URL 均对应实际存在的 HTML 页面 |
| TypeScript 类型检查 | `npx tsc --noEmit` | **PASS** | 0 个编译/类型错误 |
| 生产构建输出 (`dist/`) | `npm run build` | **PASS** | 成功生成 `dist/` 目录（共 196 个纯净静态文件） |
| IndexNow 本地验证与 Dry-Run | `npm run indexnow -- --dry-run` | **PASS** | 本地密钥文件核验通过，生成 186 个正式 URL 推送载荷 |

---

## 二、尚需上线后测试的项目

| 检查项 | 状态 | 说明 |
| :--- | :--- | :--- |
| Lighthouse (Performance / SEO / Accessibility / Best Practices) | **NOT TESTED** | 本环境未针对已上线域名运行无头浏览器 Lighthouse 实测，严禁虚构跑分；待部署至 Cloudflare Pages 后实测 |
| IndexNow 线上实际 HTTP 投递 | **NOT TESTED** | 需先将 `dist/` 部署至 `https://clashtizi.cfd/` 后执行 `npm run indexnow -- --all` |
| Bing Webmaster Tools 抓取与索引覆盖 | **NOT TESTED** | 需由站长人工登录 Bing Webmaster Tools 完成域名验证与 Sitemap 提交 |

---

## 三、尚未核实的数据披露清单

1. **14 家机场本站独立多省市晚高峰实测数据**：当前资费、流量、协议、地区与优惠码提取自参考站 `https://jiediantuijian.shop`，本站未开展独立实测，因此统一标记为 `尚未核实`（未直接把第三方测速图冒充本站实测）。
2. **各机场单节点流量倍率细则**：参考站未逐节点列出具体倍率（如是否存在 2x 特殊节点），当前标记为 `尚未核实`。
3. **飞猫云与萤火虫（Firefly）年付折算一次性付款总额**：参考站仅标示“年付折算约 ¥7/月”和“年付折算约 ¥8/月”，整年一次性付款总额标记为 `尚未核实`。
4. **梯子云 LadderCloud 500GB 弹性方案报价**：参考站文案提及最高可达 500GB，但资费表仅公布 125GB（¥25）与 350GB（¥48），500GB 独立报价标记为 `尚未核实`（不参与自动价格排序）。
5. **非月付周期（季付/半年付）全部档位**：参考站每品牌主要公布了 2 个主力档位，其余未公布周期标记为 `尚未核实`。
