export type FaqCategory =
  | '梯子选购'
  | '机场品牌'
  | '套餐价格'
  | '线路协议'
  | '节点测速'
  | 'VPN与AI'
  | '客户端'
  | '故障排查';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  '梯子选购',
  '机场品牌',
  '套餐价格',
  '线路协议',
  '节点测速',
  'VPN与AI',
  '客户端',
  '故障排查',
];

/** 梯子Pro V3.0 完整 40 问 FAQ（8 大类 × 5 问），与页面可见内容及 FAQPage JSON-LD 100% 一致 */
export const GLOBAL_FAQS: FaqItem[] = [
  // 1. 梯子选购 (5)
  {
    id: 'choose-2026-2027-first-step',
    category: '梯子选购',
    question: '2026–2027 新手第一次选梯子，最核心的三个决策步骤是什么？',
    answer:
      '第一步是明确用途（纯文字查阅/AI、4K 视频流媒体、还是跨境办公）；第二步是锁定合理预算（主力通常 15–25 元/月，低频备用选不限时按量）；第三步是一律先买 1 个月短周期，用自己家里的电信/联通/移动宽带在晚高峰 20:00–23:30 连续实测一周后再决定是否续费。',
  },
  {
    id: 'choose-ladder-vs-vpn',
    category: '梯子选购',
    question: '选代理机场（梯子）和选传统商业 VPN 有什么本质区别？',
    answer:
      '商业 VPN（如 WireGuard/OpenVPN）主打全局虚拟网卡加密与隐私审计，适合海外公共 Wi-Fi 防护；代理机场基于 Shadowsocks、Trojan、VLESS 或 Hysteria 2，配合 Clash Verge Rev 或 Shadowrocket 实现国内外智能规则分流，在晚高峰专线可控性与多地区灵活切换上更具针对性。',
  },
  {
    id: 'choose-need-backup',
    category: '梯子选购',
    question: '跨境办公或重度 AI 用户需要同时准备两个梯子吗？',
    answer:
      '非常建议。任何单一服务商都可能遇到上游机房割接或维护窗口，采用“1 个稳定主力月付 + 1 个不同上游的不限时按量备用包”组合，可以在主力波动时 5 秒切换，避免耽误重要会议或工作交付。',
  },
  {
    id: 'choose-how-to-avoid-rugpull',
    category: '梯子选购',
    question: '选购时如何识别高风险跑路盘？',
    answer:
      '远离四大高危特征：① 远低于带宽成本的超低价年付或“终身无限流量”；② 下架月付选项强推年付大促；③ 节点长期大面积离线却无透明维护公告；④ 搜索引擎广告位上的仿冒钓鱼下载站。',
  },
  {
    id: 'choose-free-ladder-risk',
    category: '梯子选购',
    question: '网上的免费梯子或公开免费节点安全吗？',
    answer:
      '绝大多数来源不明的永久免费梯子与公开节点存在显著风险，包括闭源客户端捆绑恶意程序、非 HTTPS 流量劫持、多人共用脏 IP 导致 AI/海外账号连坐风控，以及随时断线。仅建议体验正规服务商的低价月付或按量小包。',
  },

  // 2. 机场品牌 (5)
  {
    id: 'brand-fixed-order',
    category: '机场品牌',
    question: '梯子Pro 首页与排行榜的 12 家机场顺序是如何排列的？',
    answer:
      '12 家品牌严格按照固定推荐展示顺序排列：01 边缘节点（第一主推）、02 极连云（第二推荐）、03 光年梯（第三推荐），随后依次展示速界、快狸、可信云、云界线、大佬云、环球梯、闪电鼠、榴莲云与神行加速。该顺序为固定展示序，并非自动化客观测速排名。',
  },
  {
    id: 'brand-edgenova-annual',
    category: '机场品牌',
    question: '边缘节点 EdgeNova 有哪些主要参考套餐周期？',
    answer:
      '边缘节点参考提供三类核心方案：极界·标准套餐（120GB/月，参考 ¥22/月）、限时年付套餐（参考 ¥89/年，折合约 ¥7.42/月）以及 200GB 不限时一次性流量套餐（参考 ¥168），并搭配参考优惠码 xk808，实际规则以官网结算页为准。',
  },
  {
    id: 'brand-data-completeness',
    category: '机场品牌',
    question: '梯子Pro 品牌卡片上的“资料完整度 %”代表速度评分吗？',
    answer:
      '绝不代表速度或主观评分。资料完整度仅用于衡量该品牌 8 项公开基础字段（入口连通、Logo、线路、协议、月付起步价、完整月流量档位、流量倍率、设备限制）目前是否已明确核实，帮助用户判断哪些参数下单前还需去官网确认。',
  },
  {
    id: 'brand-top3-differences',
    category: '机场品牌',
    question: '前三家重点推荐（边缘节点、极连云、光年梯）各自核心差异是什么？',
    answer:
      '三家均主打 IPLC 专线与 1x 倍率不限设备：边缘节点参考覆盖 200+ 全球节点并含 200GB 不限时包；极连云采用 IPLC + 多站 BGP 组合，月付梯度从 100GB 一路覆盖至 1TB 及 600GB 不限时；光年梯主打 IPLC 物理专线并前沿支持 VLESS / Hysteria 2，且可选独享私人专线。',
  },
  {
    id: 'brand-liulianyun-http',
    category: '机场品牌',
    question: '榴莲云原始链接是 HTTP，访问注册页面安全吗？',
    answer:
      '经技术核验，访问榴莲云原始 HTTP 入口会自动跳转至 HTTPS 加密地址并返回 HTTP 200。本站按规范保留原始链接与邀请参数，建议注册与登录时确认浏览器地址栏处于 HTTPS 加密状态并使用独立密码。',
  },

  // 3. 套餐价格 (5)
  {
    id: 'price-cost-per-gb',
    category: '套餐价格',
    question: '如何正确计算梯子套餐的“折合月价”和“每 GB 成本”？',
    answer:
      '周期套餐使用“折合月价 = 套餐总价 ÷ 周期月数”和“每GB成本 = 折合月价 ÷ 每月流量”；一次性不限时套餐使用“每GB成本 = 一次性总价 ÷ 总流量”。切勿把一次性总流量与月度重置流量混为一谈，且要结合节点倍率综合核算。',
  },
  {
    id: 'price-multiplier-explained',
    category: '套餐价格',
    question: '什么是流量倍率？1x、2x、0.5x 对实际费用影响有多大？',
    answer:
      '流量倍率指实际消耗 1GB 数据时后台扣除的套餐流量倍数。使用 2x 节点看 1GB 视频会扣除 2GB 套餐流量，相当于真实流量缩水一半、单价翻倍；优先选择常用主力节点为 1x 倍率的套餐更透明省心。',
  },
  {
    id: 'price-monthly-vs-annual',
    category: '套餐价格',
    question: '月付梯子和年付梯子怎么选更划算？',
    answer:
      '初次接触任何品牌一律优先月付，用 30 天实测本地宽带晚高峰体验；只有连续使用 1–3 个月确认稳定性、运维透明度与倍率无异常后，再考虑季付或年付以摊薄折合月价。',
  },
  {
    id: 'price-pay-as-you-go',
    category: '套餐价格',
    question: '按量计费（不限时一次性套餐）适合哪些用户？',
    answer:
      '最适合每月流量消耗低于 20–30GB 的轻度文字/AI 用户，以及需要第二条永不月度清零的应急备用线路的办公与开发用户。使用按量包时务必开启规则分流让国内大流量直连。',
  },
  {
    id: 'price-coupon-usage',
    category: '套餐价格',
    question: '优惠码怎么使用？折后价格是否永久循环生效？',
    answer:
      '在官网选择套餐进入结算页后，在优惠码输入框填入对应参考码并点击验证即可查看实时折后价。部分优惠码仅限首次下单使用，部分支持续费循环折扣，下单前务必核对结算页提示与常规续费原价。',
  },

  // 4. 线路协议 (5)
  {
    id: 'line-iplc-vs-iepl',
    category: '线路协议',
    question: 'IPLC 专线和 IEPL 专线有什么区别？',
    answer:
      '两者都是绕开公网国际出口拥堵的跨境专线。IPLC 偏向传统物理层点对点私有电路，IEPL 基于以太网二层架构更易于弹性扩容大流量。对终端用户而言，两者在未超卖前提下都能显著改善晚高峰丢包与抖动。',
  },
  {
    id: 'line-bgp-relay',
    category: '线路协议',
    question: 'BGP 中转梯子是什么意思？和纯专线差距在哪？',
    answer:
      'BGP 中转指国内机房聚合电信、联通、移动三网路由接入用户，再经公网出口转发至海外落地。其优势是三网接入均衡、性价比高；短板是跨境公网段在极端晚高峰仍可能受国际出口拥堵影响。',
  },
  {
    id: 'line-dual-entry',
    category: '线路协议',
    question: '双入口线路与智能选路分别解决什么痛点？',
    answer:
      '双入口线路在接入层提供两组独立入口机房，降低单入口维护或波动导致全线失联的风险；智能选路侧重在用户频繁切换 4G/5G 蜂窝网络与不同宽带 Wi-Fi 时自动匹配较优接入路径。',
  },
  {
    id: 'line-protocols-compare',
    category: '线路协议',
    question: 'Shadowsocks、Trojan、VLESS 与 Hysteria 2 协议该怎么选？',
    answer:
      'Shadowsocks 与 Trojan 客户端兼容性最广；VLESS 协议精简现代、适合 Mihomo/sing-box 生态；Hysteria 2 基于 QUIC (UDP)，在高丢包弱网环境下吞吐恢复能力强（但部分宽带可能对大流量 UDP 限速，需实测对比）。',
  },
  {
    id: 'line-shared-vs-dedicated',
    category: '线路协议',
    question: '普通个人用户需要买独享私人专线吗？',
    answer:
      '绝大多数个人用户不需要。独享专线单价通常在数百元/月以上，主要面向对独立出口 IP 纯净度与零共享并发有刚需的跨境电商、海外团队或企业办公场景；个人选择优质共享 IPLC/IEPL 专线即可。',
  },

  // 5. 节点测速 (5)
  {
    id: 'speed-why-low-ping-slow',
    category: '节点测速',
    question: '为什么客户端显示延迟只有 40ms，打开网页却依然很慢？',
    answer:
      '客户端单次 Ping 或 TCP 延迟无法反映持续传输中的丢包率、延迟抖动、落地机房负载以及远程 DNS 解析耗时。网页打开体感主要由首字节时间（TTFB）与单线程持续吞吐决定。',
  },
  {
    id: 'speed-rtt-vs-ttfb',
    category: '节点测速',
    question: 'RTT 延迟和 TTFB 首字节时间有什么区别？',
    answer:
      'RTT 是数据包往返节点一次的时间；TTFB 是发起 HTTPS 请求到收到目标网页第一个字节的总耗时，涵盖 DNS、TCP、TLS 握手与服务器回源处理，因此 TTFB 更贴近真实网页“秒开”体感。',
  },
  {
    id: 'speed-packet-loss',
    category: '节点测速',
    question: '丢包率多高会明显影响正常使用？',
    answer:
      '理想链路丢包率应接近 0%。一旦持续丢包超过 2%–5%，TCP 拥塞控制就会频繁触发降速与重传，导致网页加载缓慢、SSH 卡顿和 4K 视频频繁缓冲。',
  },
  {
    id: 'speed-peak-hour-test',
    category: '节点测速',
    question: '什么时候测试梯子速度最准确？',
    answer:
      '最具有参考价值的测试时段是工作日晚间 20:30–22:30 以及周五、周六晚高峰。白天带宽充裕时绝大多数线路都很快，只有晚高峰连续 3–7 天抽样才能看出真实承载力。',
  },
  {
    id: 'speed-curl-command',
    category: '节点测速',
    question: '不安装第三方测速软件，怎么用系统自带命令测试节点真实响应？',
    answer:
      '在终端执行带 `-x http://127.0.0.1:代理端口` 的 `curl -w` 命令，可直接打印 Connect、TLS、TTFB 与 Total 四个阶段的真实秒数，安全透明且零额外软件风险。',
  },

  // 6. VPN与AI (5)
  {
    id: 'ai-best-regions',
    category: 'VPN与AI',
    question: '使用 ChatGPT、Claude 和 Gemini 应该优先选哪些地区节点？',
    answer:
      '综合延迟与服务条款支持度，优先推荐日本、新加坡、台湾或美国西海岸节点。部分海外 AI 服务限制香港地区访问，日常使用 AI 时请避开受限地区并关注出口 IP 风控表现。',
  },
  {
    id: 'ai-disable-url-test',
    category: 'VPN与AI',
    question: '为什么用 AI 工具时不建议开启客户端的“自动选择最低延迟”？',
    answer:
      '自动测速组（URL-Test）可能每隔几分钟就把出口从日本切到新加坡或美国，短时间内频繁跨国变更 IP 是触发 AI 账号安全验证甚至风控封号的常见诱因。建议为 AI 规则组手动锁定单一稳定节点。',
  },
  {
    id: 'ai-permanent-unlock-myth',
    category: 'VPN与AI',
    question: '有没有保证永久解锁 ChatGPT、Netflix 和 Disney+ 的梯子？',
    answer:
      '没有。流媒体与 AI 平台会持续更新 IP 数据库与风控策略，任何声称“100% 永久解锁”的宣传都不严谨。应优先选择多地区落地冗余充足、运维响应及时的服务，并在购买后按需实测。',
  },
  {
    id: 'ai-netflix-self-made',
    category: 'VPN与AI',
    question: '为什么打开 Netflix 只能看到少量自制剧，搜不到热门剧集？',
    answer:
      '这说明当前节点的出口 IP 被 Netflix 识别为常规数据中心代理 IP，仅开放全球自制剧版权。可切换至同地区其他支持非自制剧解锁的落地节点，并确认规则未把 Netflix 流量误走直连。',
  },
  {
    id: 'ai-vpn-plus-clash',
    category: 'VPN与AI',
    question: '可以同时打开商业 VPN 软件和 Clash 客户端吗？',
    answer:
      '强烈不建议同时开启。两者同时接管系统代理或 TUN 虚拟网卡极易造成路由环路、DNS 冲突或彻底断网，切换前请先完全退出另一个软件。',
  },

  // 7. 客户端 (5)
  {
    id: 'client-desktop-choice',
    category: '客户端',
    question: '2026–2027 Windows 和 macOS 推荐用什么梯子客户端？',
    answer:
      '原版 Clash for Windows 已长期停更，当前桌面端主流推荐使用基于 Mihomo 内核的开源客户端 Clash Verge Rev；进阶与轻量化用户也可选择 sing-box、v2rayN，macOS 生态还可选 Surge 或 Stash。',
  },
  {
    id: 'client-ios-choice',
    category: '客户端',
    question: 'iPhone / iPad 用 Shadowrocket 小火箭怎么下载才安全？',
    answer:
      '请使用自己注册并开启双重认证的非国区 Apple ID 仅在 App Store 内登录购买正版 Shadowrocket（或 Stash/Surge），切勿在系统“设置 → iCloud”中登录来路不明的共享账号，谨防设备被远程锁机。',
  },
  {
    id: 'client-rule-vs-global',
    category: '客户端',
    question: '客户端里的规则模式（Rule）和全局模式（Global）该选哪个？',
    answer:
      '日常使用一律推荐“规则模式（Rule）”：国内网站、网银、微信和视频直连全速不扣套餐流量，海外与 AI 站点自动走代理。仅在排查某个罕见海外域名是否漏分流时再临时切全局验证。',
  },
  {
    id: 'client-tun-mode',
    category: '客户端',
    question: '什么时候需要开启 Clash Verge Rev 的 TUN 虚拟网卡模式？',
    answer:
      '普通浏览器网页使用“系统代理”即可；当你在终端运行 git、curl、Python/Node 脚本，或使用不遵循系统代理设置的桌面端 AI IDE、游戏与办公软件时，开启 TUN 模式才能让这些流量正确按规则分流。',
  },
  {
    id: 'client-subscription-security',
    category: '客户端',
    question: '梯子订阅链接泄露了怎么办？可以用在线订阅转换吗？',
    answer:
      '订阅链接内含个人鉴权 Token，切勿截图外泄或粘贴进来源不明的公共在线订阅转换网站。若怀疑泄露或后台流量异常飙升，应立即在服务商后台点击“重置订阅链接”并重新导入客户端。',
  },

  // 8. 故障排查 (5)
  {
    id: 'trouble-all-timeout',
    category: '故障排查',
    question: '客户端所有节点突然全红超时（Timeout）怎么最快排查？',
    answer:
      '按 5 步依次排查：① 校准系统自动同步时间（误差超 60 秒会导致 TLS 握手全部失败）；② 查套餐是否过期或流量耗尽；③ 先关闭系统代理再刷新一次订阅；④ 关闭冲突 VPN 或浏览器旧代理插件；⑤ 切手机热点验证是否本地宽带异常。',
  },
  {
    id: 'trouble-sub-update-fail',
    category: '故障排查',
    question: '点击更新订阅一直提示失败或 Fetch Error 怎么办？',
    answer:
      '最常见原因是当前开着已失效的系统代理导致“代理回环”。先关闭系统代理和 TUN 模式再点更新；若仍失败，尝试切换手机热点、更换官网备用订阅域名，或下载本地 YAML 文件离线导入。',
  },
  {
    id: 'trouble-connected-no-internet',
    category: '故障排查',
    question: '客户端显示节点有延迟也连上了，但浏览器所有网页都打不开？',
    answer:
      '优先检查两处：① 客户端的“系统代理”或“TUN 模式”开关是否真的已打开；② 浏览器是否安装了旧版 SwitchyOmega 等插件并绑定了错误的本地端口（例如旧版 7890 与 Clash Verge Rev 默认 7897 不一致）。',
  },
  {
    id: 'trouble-china-sites-slow',
    category: '故障排查',
    question: '开了梯子以后打开国内网站和淘宝/微信变慢怎么办？',
    answer:
      '首先确认客户端模式是 Rule（规则分流）而非 Global（全局代理）；其次检查本地 DNS 配置是否异常或存在 Fake-IP 缓存残留，可重启客户端并刷新本地 DNS 缓存。',
  },
  {
    id: 'trouble-peak-slow',
    category: '故障排查',
    question: '晚上 8 点以后突然变得很卡或断流，如何应急处理？',
    answer:
      '优先避开列表排在最前面的“01 号”热门拥挤节点，手动切换至同地区靠后编号或其他亚太近区节点；若支持多协议（如 Trojan 与 Hysteria 2），可切换协议对比；同时确认本地 Wi-Fi 未受 2.4GHz 信道干扰。',
  },
];
