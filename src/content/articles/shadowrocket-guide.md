---
title: "Shadowrocket 小火箭 iOS 使用指南：正版下载、订阅导入与规则分流"
seoTitle: "Shadowrocket小火箭使用指南：iOS梯子订阅导入与配置教程｜梯子Pro"
description: "面向 iPhone 与 iPad 用户的 Shadowrocket（小火箭）完整教程：正版下载避坑、订阅链接导入、全局路由配置模式与自动更新设置。"
category: "VPN与客户端"
categorySlug: "vpn-clients"
primaryKeyword: "Shadowrocket梯子"
keywords: ["Shadowrocket梯子", "小火箭梯子推荐", "iPhone梯子推荐", "Shadowrocket节点失效"]
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
readingMinutes: 6
featured: false
isPillar: false
summary: "iOS 端使用 Shadowrocket（小火箭）如何正确配置订阅与分流？本文讲清非国区正版获取、扫码/URL 导入、配置模式与省电技巧。"
relatedSlugs: ["clash-verge-rev-guide", "subscription-update-failed", "nodes-timeout-troubleshooting"]
---

> **先说结论：** 在 iPhone / iPad 上配置 Shadowrocket（小火箭）只需三步：**通过非国区 App Store 正版安装 → 点击右上角 `+` 添加 Subscribe 订阅链接 → 将全局路由设为“配置（Config）”**，即可实现国内应用直连、海外与 AI 应用自动走代理。

## 一、正版下载与账号安全提醒

1. Shadowrocket 为 App Store 付费正版应用，仅上架于非中国大陆区 App Store（如美区、港区）。
2. 请务必使用**自己注册并开启双重认证的海外 Apple ID** 仅在 App Store 内登录下载，切勿在系统“设置 → iCloud”中登录来路不明的共享账号，以免设备被远程锁机。

## 二、导入订阅链接的 4 个步骤

1. 复制服务商后台的通用订阅地址或 Shadowrocket 专用订阅链接。
2. 打开 Shadowrocket，点击右上角 **`+`** 号，将“类型”改为 **`Subscribe`**。
3. 在 `URL` 栏粘贴订阅链接，在“备注”栏填写易辨识的名称，点击右上角 **完成**。
4. 返回首页下拉刷新，待节点列表加载后，点击 **连通性测试** 观察延迟，选中一个稳定节点后打开顶部连接开关（首次使用需允许添加 VPN 配置）。

## 三、核心设置：开启“配置”模式分流

- 在首页找到 **全局路由（Global Routing）**，建议选择 **配置（Config）**，这样访问微信、支付宝、国内视频网站时直连不绕路，访问海外服务自动走代理。
- 进入底部 **设置 → 订阅**，开启 **打开时更新**，可避免节点端口更新后忘记手动同步导致失联。
- 若遇到 AI 工具无法访问，请进入节点列表切换至日本、新加坡或美国节点，不要停留在受限地区。
