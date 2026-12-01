# Bing Webmaster Tools 操作指南 (`clashtizi.cfd`)

> [!IMPORTANT]
> 以下步骤涉及登录微软账号与 DNS/站点权限，需要您手动登录 [Bing Webmaster Tools](https://www.bing.com/webmasters) 完成授权。

## 1. 网站添加与所有权验证（人工登录步骤）

1. 使用微软账号登录 **Bing Webmaster Tools**。
2. 点击 **Add a site**，输入正式域名 `https://clashtizi.cfd/`。
3. 推荐验证方式（任选其一）：
   - **Cloudflare DNS TXT 验证（推荐）**：按 Bing 提示在 Cloudflare 域名 DNS 解析中添加一条 `TXT` 记录即可完成验证。
   - **从 Google Search Console 导入**：若您已在 GSC 验证过 `clashtizi.cfd`，可直接一键授权导入。

## 2. 提交 Sitemap

1. 验证通过后，在左侧菜单进入 **Sitemaps** -> **Submit sitemap**。
2. 提交：`https://clashtizi.cfd/sitemap-index.xml`。
3. 确认状态变更为 `Success`，核对识别到的 URL 数量（当前共 48 个可索引 URL，已自动排除 `404.html`）。

## 3. IndexNow 验证与日常使用

本项目已在网站根目录配置 IndexNow 验证密钥文件：

- 密钥文件 URL：`https://clashtizi.cfd/c8a4e9b2f1d740a6b3e5c912d8f4a701.txt`
- 密钥内容：`c8a4e9b2f1d740a6b3e5c912d8f4a701`

**上线后执行命令：**

- 首次上线后验证脚本格式（不发送网络请求）：
  `npm run indexnow -- --dry-run`
- 首次上线后主动推送全站 URL：
  `npm run indexnow -- --all`
- 日常更新某几篇文章后，**仅推送变更页面**（避免每次构建无差别全量轰炸）：
  `npm run indexnow`
- 手动推送单个 URL：
  `npm run indexnow -- --url https://clashtizi.cfd/review/flyingbird/`

> [!NOTE]
> IndexNow 返回 `HTTP 200` 或 `HTTP 202` 仅表示接口已接收推送请求，**不代表 Bing 已经保证收录或排名**。实际收录状态请以 Bing Webmaster Tools 为准。

## 4. URL Inspection（URL 检查）

在左侧菜单 **URL Inspection** 中输入重点页面（如 `https://clashtizi.cfd/`、`https://clashtizi.cfd/recommend/budget/`、`https://clashtizi.cfd/ranking/overall/`），点击 **Test Live URL** 检查：
- 是否返回 `HTTP 200`
- Canonical 是否正确指向 `https://clashtizi.cfd/...`
- 页面主要正文、H1 与表格是否在无 JS 或基础渲染下完整可见。

## 5. Search Performance（搜索表现）

上线 2–4 周后，在 **Search Performance** 监控以下主攻关键词的曝光（Impressions）、点击（Clicks）和平均排名：
- `机场推荐` / `机场节点` / `性价比机场` / `梯子推荐`
- `vpn` / `vpn机场` / `vpn节点` / `vpn推荐`

## 6. Index Coverage & Crawl Issues（索引覆盖与抓取问题）

定期检查 **Site Explorer** 与 **Crawl Control / Crawl Issues**：
- 确认 `robots.txt` 未误封锁 `css/style.css`、`js/` 或 `favicon.svg`
- 排查是否存在 4xx/5xx 错误或意外重复索引。
