# 梯子Pro V3.0 全站技术 SEO 实施方案

## 一、索引与收录控制（严格遵守当前阶段授权）
- 开发预览期保持全站 `<meta name="robots" content="noindex, nofollow" />` 与 `public/robots.txt` (`Disallow: /`)。
- 正式上线获得站长授权后，仅需切换 `SITE.isDevNoIndex = false` 与 `robots.txt` 为 `Allow: /` + `Sitemap: https://tizipro.top/sitemap-index.xml`。

## 二、结构化数据（JSON-LD）合规准则
- 全站基础：`Organization` + `WebSite`（含站内搜索 `SearchAction`）。
- 层级导航：全站内页统一输出 `BreadcrumbList`。
- 列表页：首页与排行榜输出与可见 12 家品牌一致的 `ItemList`。
- 文章与品牌详情页：输出 `Article`（不含虚假 `AggregateRating` 或伪造 `Review` 评分）。
- 问答模块：仅在页面可见展示 FAQ 问题和答案时输出 100% 对应的 `FAQPage`。

## 三、URL 兼容与站内健康度
- 保留 Phase 01/02 全部既有路径（如 `/help/`、`/ladder/premium/`、`/ladder/ranking/best-2026-2027/`），新增 `/ladder/recommend/`、`/ladder/dedicated-line/`、`/ladder/ai/`、`/ladder/streaming/`、`/vpn/nodes/`、`/nodes/latency/`、`/nodes/loss/`、`/knowledge/`、`/troubleshooting/` 与 `404.astro`。
- 每次构建后执行自动化脚本核验：0 断链、0 图片破损、0 重复 Title、唯一 H1、合法 JSON-LD、Pagefind 索引覆盖与 RSS/Sitemap 存在性。
