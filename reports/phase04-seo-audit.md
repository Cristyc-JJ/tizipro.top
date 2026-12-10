# Phase 04-A 全站 SEO 现状审计报告（改造前基线）

> 审计时间：2026-12-10 · 站点：https://tizipro.top/

## 一、核心量化指标基线

| 审计维度 | 改造前现状 | 评估与 Phase 04 优化方向 |
| --- | --- | --- |
| 静态 HTML 页面总数 | **75** 页 | 结构完整，需补充 E-E-A-T 页面与 20 篇新增文章 |
| 独立文章数量 (`src/content/articles/`) | **25** 篇 | 需新增 20 篇达到 **45 篇**，并提升单篇深度与字数 |
| 缺少 / 异常 H1 页面 | **0** | 正常（全部页面严格唯一 H1） |
| 缺少 Title / Description 页面 | **0 / 0** | 正常，首页需按 Phase 04 规范更新主 Title/H1 |
| 重复 Title 页面 | **0** | 正常（零重复 Meta） |
| 内容过短页面（正文 < 200 汉字） | **3** | 需关注治理页与部分文章字数深度 |
| 当前带 `noindex` 页面数 | **75** | 开发期全站开启了 `noindex`，上线前需对正式内容页放开索引，仅保留 `404` 与 `search` 为 `noindex` |
| `robots.txt` 状态 | 当前为 `Disallow: /` | 需调整为上线就绪规则（`Allow: /` + `Sitemap` 声明），同时不擅自提交搜索引擎 |
| Sitemap 状态 | 已生成 `sitemap-index.xml` | 需通过过滤规则排除 `/404` 与 `/search/` 等功能页 |
| JSON-LD 结构化数据 | **300** 块（错误 **0**） | 合法有效；文章页可补充审核信息与 TL;DR 结构 |

## 二、既有 25 篇文章字数审计（正文汉字数）

| 序号 | 文章 Slug | 分类 | 主关键词 | 正文汉字数 |
| --- | --- | --- | --- | ---: |
| 01 | `2026-2027-ladder-complete-guide` | 年度梯子推荐 | 2026–2027梯子推荐 | 583 |
| 02 | `airport-rugpull-warning-signs` | 安全与排障 | 机场跑路如何识别 | 658 |
| 03 | `bgp-relay-ladder-explained` | 线路与技术 | BGP中转梯子 | 454 |
| 04 | `budget-15-25-ladder-guide` | 价格与套餐 | 15元梯子推荐 | 552 |
| 05 | `budget-20-50-ladder-guide` | 价格与套餐 | 20–50元梯子推荐 | 315 |
| 06 | `chatgpt-ladder-node-guide` | AI与地区节点 | ChatGPT梯子推荐 | 610 |
| 07 | `clash-verge-rev-guide` | VPN与客户端 | Clash Verge Rev梯子 | 502 |
| 08 | `gemini-claude-network-guide` | AI与地区节点 | Gemini梯子推荐 | 351 |
| 09 | `high-speed-ladder-line-quality` | 年度梯子推荐 | 高速梯子推荐 | 309 |
| 10 | `hk-jp-sg-us-nodes-compare` | AI与地区节点 | 香港日本新加坡美国节点对比 | 357 |
| 11 | `iplc-vs-iepl-difference` | 线路与技术 | IPLC与IEPL区别 | 1098 |
| 12 | `is-free-ladder-safe` | 安全与排障 | 免费梯子安全吗 | 454 |
| 13 | `large-traffic-ladder-guide` | 价格与套餐 | 大流量梯子推荐 | 298 |
| 14 | `mihomo-config-guide` | VPN与客户端 | Mihomo订阅教程 | 363 |
| 15 | `monthly-vs-annual-ladder` | 价格与套餐 | 月付梯子与年付梯子怎么选 | 449 |
| 16 | `netflix-youtube-ladder-guide` | AI与地区节点 | Netflix梯子推荐 | 241 |
| 17 | `node-latency-loss-jitter-guide` | 线路与技术 | 节点测速 | 694 |
| 18 | `nodes-timeout-troubleshooting` | 安全与排障 | 节点全部超时 | 563 |
| 19 | `pay-as-you-go-vs-monthly-ladder` | 价格与套餐 | 不限时流量梯子 | 350 |
| 20 | `peak-hour-congestion-analysis` | 线路与技术 | 梯子晚高峰卡顿 | 649 |
| 21 | `shadowrocket-guide` | VPN与客户端 | Shadowrocket梯子 | 412 |
| 22 | `sing-box-subscription-guide` | VPN与客户端 | sing-box梯子 | 272 |
| 23 | `stable-ladder-selection-standard` | 年度梯子推荐 | 稳定梯子推荐 | 404 |
| 24 | `subscription-update-failed` | 安全与排障 | 订阅更新失败 | 391 |
| 25 | `vpn-vs-airport-guide` | VPN与客户端 | VPN和机场有什么区别 | 476 |

## 三、待补齐的关键缺口（Phase 04 执行清单）

1. **文章总量与搜索意图补齐**：新增 20 篇高价值独立深度文章（覆盖梯子推荐选购、10–20元/20–50元预算、流量倍率与每GB成本计算、IPLC/IEPL/BGP、延迟丢包抖动、晚高峰、地区节点、Clash Verge Rev / Mihomo / Shadowrocket / Windows 故障、ChatGPT/Gemini、节点超时），使文章总数达到 **45 篇**。
2. **E-E-A-T 信任页面补齐**：新增 `/editorial-policy/`、`/data-methodology/`、`/update-log/`、`/correction/` 独立规范页，并在文章页底部展示审核与核验信息。
3. **技术 SEO 上线就绪**：优化 `astro.config.mjs` Sitemap 过滤排除 `/404` 与 `/search/`；更新 `public/robots.txt` 允许正式页面抓取并声明 Sitemap；仅在 `404` 与 `search` 页面保留 `noindex`。
4. **首页 SEO 精准对齐**：保持当前居中 Hero + 唯一边缘节点重点展示布局不变，将首页 Title、Description 与 H1 更新为 Phase 04 指定版本。
