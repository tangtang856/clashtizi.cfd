# Cloudflare Pages 部署指南 (`clashtizi.cfd`)

本项目采用纯静态 HTML + 原生 CSS + 轻量原生 JS 构建，无需复杂框架编译，可直接本地双击 `index.html`（`file://` 协议）浏览，也可一键部署到 Cloudflare Pages。

## 1. GitHub 仓库关联配置（人工登录步骤）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 左侧菜单进入 **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**。
3. 授权连接 GitHub 账号 `tangtang856`，选择仓库 `tangtang856/clashtizi.cfd`。

## 2. 构建与输出设置

- **Production branch（生产分支）**：`main`
- **Framework preset（框架预设）**：`None`
- **Build command（构建命令）**：`npm run build`
- **Build output directory（输出目录）**：`dist`

> [!TIP]
> 本项目根目录本身即为完整纯静态站点，`npm run build` 会把所有纯净静态资源（HTML/CSS/JS/Sitemap/Robots/IndexNow key）校验并输出到 `dist/` 目录，保持标准部署目录规范。

## 3. 绑定正式域名 `clashtizi.cfd`

1. 部署完成后，进入项目的 **Custom domains** -> **Set up a custom domain**。
2. 输入 `clashtizi.cfd` 并按提示完成 DNS 解析（CNAME 自动指向 `*.pages.dev`）。
3. 建议同时将 `www.clashtizi.cfd` 添加或通过 Redirect Rules **301 重定向至主域名 `https://clashtizi.cfd/`**，避免双域名分散权重。
4. 在 Cloudflare SSL/TLS 设置中开启 **Always Use HTTPS**（强制 HTTPS），确保 Canonical 与线上协议完全一致。

## 4. 部署后验证清单

上线后建议访问以下地址确认返回 `HTTP 200`：
- `https://clashtizi.cfd/`
- `https://clashtizi.cfd/robots.txt`
- `https://clashtizi.cfd/sitemap-index.xml`
- `https://clashtizi.cfd/sitemap.xml`
- `https://clashtizi.cfd/c8a4e9b2f1d740a6b3e5c912d8f4a701.txt`
- `https://clashtizi.cfd/compare/`
