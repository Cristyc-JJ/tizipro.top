---
title: "Shadowrocket小火箭订阅配置与节点切换教程"
seoTitle: "Shadowrocket小火箭订阅配置与节点切换教程（iOS / iPadOS）｜梯子Pro"
description: "手把手讲解 iPhone / iPad 正版 Shadowrocket 小火箭订阅链接导入、全局路由“配置”模式分流、自动更新订阅与按场景切换节点技巧。"
category: "VPN与客户端"
categorySlug: "vpn-clients"
primaryKeyword: "Shadowrocket订阅"
keywords: ["Shadowrocket订阅", "Shadowrocket节点", "小火箭订阅", "iPhone梯子"]
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
readingMinutes: 7
featured: false
isPillar: false
summary: "iPhone 使用小火箭只需掌握“正版获取 → Subscribe 导入 → 全局路由选配置 → 定时自动更新”四步，即可省电又稳定。"
relatedSlugs: ["shadowrocket-guide", "clash-verge-rev-import-update-tutorial", "all-nodes-timeout-full-checklist"]
faq:
  - q: "Shadowrocket 首页的“全局路由”选代理、直连还是配置？"
    a: "日常一律选“配置（Config）”。选“代理”会让微信、抖音、国内网银全部绕道海外既慢又费流量；选“配置”才能按规则实现国内直连、海外代理。"
---

## 一、核心结论：小火箭高效稳定使用的 4 个关键设置

1. **仅通过非国区 App Store 正版安装**（用自己注册的非国区 Apple ID 仅登录 App Store，绝不登录系统 iCloud）；
2. **添加 `Subscribe` 订阅类型**而非单条粘贴节点；
3. **全局路由设为“配置（Config）”**实现国内外智能分流；
4. **开启“打开时更新”订阅**，防止服务端更换端口后本地节点失联。

## 二、分步配置流程

1. 登录你的品牌官网用户中心，复制通用订阅链接或 Shadowrocket 专用订阅链接；
2. 打开 Shadowrocket → 点击右上角 **`+`** → 将第一行“类型”改为 **`Subscribe`** → 粘贴 `URL` 并填写备注 → 点击右上角 **完成**；
3. 返回首页下拉刷新，点击 **连通性测试** 查看延迟；
4. 在首页中间点击 **全局路由** → 选择 **配置（Config）**；
5. 点选合适地区节点（日常查资料选港/台/日，用 ChatGPT/Claude 选日/新/美），打开顶部总开关并在弹窗中允许添加 VPN 配置。

## 三、移动端通勤切换与省电技巧

- 在 **设置 → 订阅** 中勾选 **打开时更新**，每次切换网络环境可顺手更新最新节点；
- 遇到地铁 5G 与公司 Wi-Fi 切换后短暂无网络时，关闭再重新打开顶部开关（或切换至支持智能选路的节点如 [神行加速](/brands/shenxing/)）即可快速重连。
