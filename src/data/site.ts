export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export const SITE = {
  domain: 'tizipro.top',
  url: 'https://tizipro.top',
  name: '梯子Pro',
  englishName: 'TiziPro',
  fullTitle: '2026–2027梯子推荐排行榜：稳定高速、高性价比机场与VPN节点指南｜梯子Pro',
  tagline: '选对梯子，连接更稳定。',
  subtitle: '2026–2027 梯子推荐、12家机场品牌数据库、套餐价格与每GB成本比较、线路知识与 Clash 客户端教程门户。',
  description:
    '梯子Pro整理2026–2027最新梯子推荐、机场品牌评测、VPN节点指南、IPLC与IEPL线路知识、套餐价格对比及Clash使用教程，帮助用户从预算、流量、线路和使用需求多个维度选择适合的网络服务。',
  locale: 'zh-CN',
  /** 正式内容页已就绪（仅 404 与站内搜索页保留 noindex；本站仅本地预览，未部署及未提交搜索引擎） */
  isDevNoIndex: false,
  lastUpdated: '2026-12-10',
  ogImage: '/images/brand/og-default.svg',
  logoLight: '/images/brand/logo-horizontal.svg',
  logoDark: '/images/brand/logo-horizontal-dark.svg',
  logoMark: '/images/brand/logo-mark.svg',
};

/** V3.0 八大一级导航 + 完整可点击二级下拉菜单 */
export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '2026–2027梯子推荐',
    href: '/ladder/',
    children: [
      { label: '最新梯子推荐', href: '/ladder/recommend/', description: '2026–2027 场景与需求快速匹配入口' },
      { label: '稳定梯子推荐', href: '/ladder/stable/', description: '晚高峰稳定性、丢包与多入口容灾标准' },
      { label: '高速梯子推荐', href: '/ladder/high-speed/', description: '单线程持续吞吐与 4K 承载能力' },
      { label: '高性价比梯子', href: '/ladder/value/', description: '10–25元主力预算与每GB成本核算' },
      { label: '便宜梯子推荐', href: '/ladder/cheap/', description: '低预算与学生党避坑指南' },
      { label: '月付梯子推荐', href: '/ladder/monthly/', description: '灵活试错，降低年付沉没风险' },
      { label: '年付梯子推荐', href: '/ladder/annual/', description: '年付折合月价与长期稳定性核查' },
      { label: '专线梯子推荐', href: '/ladder/dedicated-line/', description: 'IPLC / IEPL 专线与独享线路指南' },
    ],
  },
  {
    label: '梯子排行榜',
    href: '/ladder/ranking/',
    children: [
      { label: '2026–2027 综合排行榜', href: '/ladder/ranking/', description: '12 家品牌总览、多维分类榜与资料完整度' },
      { label: '年度排行榜支柱指南', href: '/ladder/ranking/best-2026-2027/', description: '10 章节完整评测方法论与选购避坑' },
      { label: '稳定性与专线对比', href: '/ladder/ranking/#stability-tier', description: '按 IPLC / IEPL / 双入口线路分类查看' },
      { label: '性价比与价格对比', href: '/ladder/ranking/#price-matrix', description: '折合月价与每GB成本实时排序比较' },
      { label: '不限时与大流量对比', href: '/ladder/pay-as-you-go/', description: '按量计费与 500GB–1200GB 大流量梯度' },
    ],
  },
  {
    label: '机场品牌库',
    href: '/brands/',
    children: [
      { label: '全部 12 家品牌', href: '/brands/', description: '按名称、线路、协议、价位与周期筛选' },
      { label: '01 边缘节点 EdgeNova', href: '/brands/edgenova/', description: '第一主推 · 全线 IPLC 专线 · 1x 倍率' },
      { label: '02 极连云 JiLianYun', href: '/brands/jilianyun/', description: 'IPLC + 多站 BGP · 100GB–1TB 梯度' },
      { label: '03 光年梯 Lightyear', href: '/brands/lightyear/', description: 'IPLC 物理专线 · VLESS / Hysteria 2' },
      { label: '套餐横向对比表', href: '/brands/#plan-matrix', description: '月付 / 年付 / 一次性全周期每GB成本比较' },
    ],
  },
  {
    label: 'VPN与节点',
    href: '/vpn/',
    children: [
      { label: 'VPN 梯子选型', href: '/vpn/', description: '传统商业 VPN 与代理机场深度对比' },
      { label: 'VPN 与地区节点推荐', href: '/vpn/nodes/', description: '香港、日本、新加坡、台湾、美国节点对比' },
      { label: '节点测速中心', href: '/nodes/', description: 'TTFB、带宽吞吐与终端实测命令' },
      { label: '节点延迟详解', href: '/nodes/latency/', description: 'RTT 与 TTFB 差异及低延迟选区方法' },
      { label: '丢包率与抖动解析', href: '/nodes/loss/', description: '晚高峰丢包、TCP重传与抖动排查' },
    ],
  },
  { label: '套餐对比', href: '/#plan-comparison' },
  {
    label: 'Clash客户端',
    href: '/clash/',
    children: [
      { label: '客户端专区总览', href: '/clash/', description: '桌面端与移动端全平台客户端矩阵' },
      { label: 'Clash Verge Rev 教程', href: '/articles/clash-verge-rev-guide/', description: 'Windows / macOS 主流 Mihomo 客户端' },
      { label: 'Mihomo 配置指南', href: '/articles/mihomo-config-guide/', description: '规则分流、Fake-IP DNS 与 TUN 模式' },
      { label: 'Shadowrocket 小火箭', href: '/articles/shadowrocket-guide/', description: 'iOS 正版获取、扫码导入与配置分流' },
      { label: 'sing-box 订阅指南', href: '/articles/sing-box-subscription-guide/', description: '新一代高性能统一内核配置实战' },
    ],
  },
  {
    label: '使用教程',
    href: '/tutorial/',
    children: [
      { label: '新手 8 步入门教程', href: '/tutorial/', description: '从注册、买套餐、导入订阅到分流安全' },
      { label: '订阅导入与更新失败', href: '/articles/subscription-update-failed/', description: '解决代理回环、DNS与格式报错' },
      { label: '全站 25 篇深度文章', href: '/articles/', description: '按五大专题浏览全部原创技术与选购文章' },
    ],
  },
  {
    label: '知识与帮助',
    href: '/knowledge/',
    children: [
      { label: '线路与协议知识库', href: '/knowledge/', description: 'IPLC / IEPL / BGP、协议栈与倍率算法' },
      { label: 'AI 工具梯子专题', href: '/ladder/ai/', description: 'ChatGPT / Gemini / Claude 地区与防风控' },
      { label: '流媒体梯子专题', href: '/ladder/streaming/', description: 'Netflix / Disney+ / YouTube 节点选型' },
      { label: '常见问题 FAQ (40问)', href: '/faq/', description: '8 大分类 40 个高频问题完整解答' },
      { label: '故障排查中心', href: '/troubleshooting/', description: '超时、断流、DNS 与 AI 异常逐步诊断' },
      { label: '免费梯子与安全边界', href: '/ladder/free-trial/', description: '识别跑路盘与免费节点隐私风险' },
    ],
  },
];

/** 顶部第二层：专题快捷导航 */
export const SECONDARY_QUICK_NAV: { label: string; href: string }[] = [
  { label: '最新梯子推荐', href: '/ladder/recommend/' },
  { label: '稳定梯子', href: '/ladder/stable/' },
  { label: '高速梯子', href: '/ladder/high-speed/' },
  { label: '高性价比梯子', href: '/ladder/value/' },
  { label: '便宜梯子', href: '/ladder/cheap/' },
  { label: 'IPLC专线', href: '/ladder/dedicated-line/' },
  { label: 'IEPL专线', href: '/ladder/dedicated-line/' },
  { label: 'VPN节点推荐', href: '/vpn/nodes/' },
];

export const HOT_KEYWORDS: { label: string; href: string }[] = [
  { label: '2026–2027梯子排行榜', href: '/ladder/ranking/' },
  { label: '边缘节点 EdgeNova', href: '/brands/edgenova/' },
  { label: '极连云 JiLianYun', href: '/brands/jilianyun/' },
  { label: '光年梯 Lightyear', href: '/brands/lightyear/' },
  { label: '稳定梯子推荐', href: '/ladder/stable/' },
  { label: '高性价比梯子', href: '/ladder/value/' },
  { label: 'IPLC与IEPL专线', href: '/ladder/dedicated-line/' },
  { label: 'ChatGPT梯子节点', href: '/ladder/ai/' },
  { label: 'Clash Verge Rev', href: '/articles/clash-verge-rev-guide/' },
  { label: '40问 FAQ', href: '/faq/' },
];

export const FOOTER_COLUMNS = {
  topics: [
    { label: '2026–2027梯子排行榜', href: '/ladder/ranking/' },
    { label: '最新梯子推荐', href: '/ladder/recommend/' },
    { label: '稳定梯子推荐', href: '/ladder/stable/' },
    { label: '高性价比梯子', href: '/ladder/value/' },
    { label: '专线梯子推荐', href: '/ladder/dedicated-line/' },
    { label: '12家机场品牌库', href: '/brands/' },
    { label: 'VPN与节点选型', href: '/vpn/' },
  ],
  resources: [
    { label: 'Clash / Mihomo 客户端专区', href: '/clash/' },
    { label: '节点测速与延迟丢包', href: '/nodes/' },
    { label: 'AI 与流媒体节点专题', href: '/ladder/ai/' },
    { label: '梯子使用教程知识库', href: '/tutorial/' },
    { label: '故障排查中心', href: '/troubleshooting/' },
    { label: '常见问题 FAQ (40问)', href: '/faq/' },
    { label: '站内全文搜索', href: '/search/' },
  ],
  compliance: [
    { label: '关于梯子Pro', href: '/about/' },
    { label: '编辑与审核政策', href: '/editorial-policy/' },
    { label: '数据核验方法论', href: '/data-methodology/' },
    { label: '内容纠错与反馈', href: '/correction/' },
    { label: '更新记录', href: '/update-log/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '免责声明', href: '/disclaimer/' },
    { label: 'Sitemap 站点地图', href: '/sitemap-index.xml' },
  ],
};
