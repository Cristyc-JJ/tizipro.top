---
title: "Mihomo规则模式、全局模式与TUN模式有什么区别"
seoTitle: "Mihomo规则模式、全局模式与TUN模式区别详解｜Clash配置教程｜梯子Pro"
description: "清晰区分 Mihomo（Clash Verge Rev 内核）中的 Rule 规则模式、Global 全局模式、系统代理与 TUN 虚拟网卡模式的工作层级及适用场景。"
category: "VPN与客户端"
categorySlug: "vpn-clients"
primaryKeyword: "Mihomo配置教程"
keywords: ["Mihomo配置教程", "规则模式和全局模式区别", "TUN模式用途", "Clash分流"]
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
readingMinutes: 7
featured: false
isPillar: false
coverImage: "/images/diagrams/client-architecture.svg"
coverAlt: "Mihomo 规则模式、全局模式与 TUN 虚拟网卡分流示意图"
summary: "很多新手把“规则/全局”和“系统代理/TUN”混为一谈。本文一张表讲透这两个不同维度的开关如何正确搭配。"
relatedSlugs: ["clash-verge-rev-import-update-tutorial", "mihomo-config-guide", "windows-ladder-connection-troubleshooting"]
faq:
  - q: "开了 TUN 模式以后，还需要再开“系统代理”吗？"
    a: "通常开启 TUN 模式后即可接管系统绝大多数流量，不再强制需要同时开启系统代理；但在某些特定企业内网或仅支持 HTTP 代理的旧软件场景下，同时开启系统代理可提供额外兼容。"
---

## 一、核心结论：先分清两个完全独立的维度

在 Mihomo / Clash Verge Rev 中，很多用户容易混淆两组概念：
1. **分流决策维度（走不走代理）**：`Rule（规则模式）` vs `Global（全局模式）` vs `Direct（直连模式）`；
2. **流量接管维度（怎么把电脑流量送进 Mihomo）**：`系统代理（System Proxy）` vs `TUN 虚拟网卡模式`。

## 二、核心模式横向对比表

| 概念 | 所属维度 | 工作原理 | 最佳使用场景 |
| --- | --- | --- | --- |
| **Rule（规则模式）** | 分流决策 | 匹配域名/IP 规则：国内直连、海外走代理 | **99% 日常使用默认首选** |
| **Global（全局模式）** | 分流决策 | 忽略分流规则，所有流量强制走同一代理节点 | 仅用于排查冷门海外站点是否漏规则 |
| **系统代理** | 流量接管 | 修改操作系统 HTTP/SOCKS 代理配置，接管浏览器 | 日常网页浏览，占用极低无需管理员权限 |
| **TUN 模式** | 流量接管 | 创建虚拟网卡在网络层接管整机 TCP/UDP 流量 | 终端命令行（git/curl）、AI IDE、游戏与桌面软件 |

## 三、最推荐的日常组合

- **普通上网与影音用户**：`Rule（规则模式）` + `系统代理`；
- **开发者、跨境办公与重度 AI 工具用户**：`Rule（规则模式）` + `TUN 模式`（既能让终端和 IDE 顺畅连接海外接口，又保持国内软件直连全速）。
