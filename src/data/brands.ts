import { BRANDS_PART1 } from './brands-part1';
import { BRANDS_PART2 } from './brands-part2';
import type { Brand, DataStatus, LineFilterCategory } from './brands-types';

export * from './brands-types';

/**
 * 梯子Pro (TiziPro) 12 家机场品牌统一数据源
 * 严格遵循用户指定的固定展示顺序（01–12）：
 * 01 边缘节点 EdgeNova（第一主推）
 * 02 极连云 JiLianYun（第二推荐）
 * 03 光年梯 Lightyear（第三推荐）
 * 04 速界 SpeedWorld
 * 05 快狸 KuaiLi
 * 06 可信云 Kosing Cloud
 * 07 云界线 YunJieXian
 * 08 大佬云 DaLaoYun
 * 09 环球梯 HuanQiuTi
 * 10 闪电鼠 ShanDianShu
 * 11 榴莲云 LiuLianYun
 * 12 神行加速 ShenXing
 */
export const BRANDS: Brand[] = [...BRANDS_PART1, ...BRANDS_PART2];

export function getAllBrandsInFixedOrder(): Brand[] {
  return [...BRANDS].sort((a, b) => a.order - b.order);
}

export function getTopThreeBrands(): Brand[] {
  return getAllBrandsInFixedOrder().slice(0, 3);
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getRelatedBrands(currentSlug: string, limit = 3): Brand[] {
  const all = getAllBrandsInFixedOrder();
  const idx = all.findIndex((b) => b.slug === currentSlug);
  const others = all.filter((b) => b.slug !== currentSlug);
  if (idx === -1) return others.slice(0, limit);
  // Pick neighbors + top pick for strong internal linking
  const picks: Brand[] = [];
  if (currentSlug !== 'edgenova') {
    const first = all[0];
    if (first) picks.push(first);
  }
  for (const b of others) {
    if (picks.length >= limit) break;
    if (!picks.some((p) => p.slug === b.slug)) picks.push(b);
  }
  return picks.slice(0, limit);
}

export const DATA_STATUS_META: Record<DataStatus, { label: string; badgeClass: string }> = {
  confirmed: { label: '已核对', badgeClass: 'badge-brand' },
  reference: { label: '参考资料', badgeClass: 'badge-accent' },
  pending: { label: '部分参数待核实', badgeClass: 'badge-neutral' },
  conflict: { label: '含价格冲突项(以官网为准)', badgeClass: 'badge-amber' },
};

export const LINE_FILTER_CATEGORIES: LineFilterCategory[] = [
  'IPLC',
  'IEPL',
  'BGP',
  'IPLC + BGP',
  'IPLC / IEPL',
  '双入口线路',
  '智能选路线路',
];

/** 解析标称流量字符串为 GB 数值（无法解析或待核验则返回 null，绝不估算） */
export function parseTrafficGb(trafficStr: string): number | null {
  const tbMatch = trafficStr.match(/(\d+(?:\.\d+)?)\s*TB/i);
  if (tbMatch) return Number(tbMatch[1]) * 1024;
  const gbMatch = trafficStr.match(/(\d+(?:\.\d+)?)\s*GB/i);
  if (gbMatch) return Number(gbMatch[1]);
  return null;
}

export interface PlanCostMetrics {
  /** 折合月价 = 套餐总价 ÷ 购买周期月数（一次性套餐不计算折合月价） */
  monthlyEquivalent: number | null;
  /** 周期套餐每GB成本 = 折合月价 ÷ 每月流量；一次性套餐每GB成本 = 一次性价格 ÷ 总流量 */
  costPerGb: number | null;
  /** 明确区分周期型与一次性流量，防止混为一谈 */
  costBasis: '周期月付折算' | '一次性总流量' | '数据待核验';
  trafficGb: number | null;
}

export function computePlanMetrics(plan: Brand['plans'][number]): PlanCostMetrics {
  const trafficGb = parseTrafficGb(plan.traffic);

  // 一次性套餐：每GB成本 = 一次性价格 ÷ 总流量；不计算折合月价
  if (plan.oneTime !== null) {
    return {
      monthlyEquivalent: null,
      costPerGb: trafficGb && trafficGb > 0 ? Number((plan.oneTime / trafficGb).toFixed(3)) : null,
      costBasis: trafficGb ? '一次性总流量' : '数据待核验',
      trafficGb,
    };
  }

  // 周期套餐：优先按月付，其次按季付/3、半年付/6、年付/12 计算折合月价
  let monthlyEq: number | null = null;
  if (plan.monthly !== null) monthlyEq = plan.monthly;
  else if (plan.quarterly !== null) monthlyEq = plan.quarterly / 3;
  else if (plan.halfYearly !== null) monthlyEq = plan.halfYearly / 6;
  else if (plan.yearly !== null) monthlyEq = plan.yearly / 12;

  return {
    monthlyEquivalent: monthlyEq !== null ? Number(monthlyEq.toFixed(2)) : null,
    costPerGb:
      monthlyEq !== null && trafficGb && trafficGb > 0
        ? Number((monthlyEq / trafficGb).toFixed(3))
        : null,
    costBasis: monthlyEq !== null && trafficGb ? '周期月付折算' : '数据待核验',
    trafficGb,
  };
}

/**
 * 透明的资料完整度指标（0–100%），绝非主观评分或测速分数。
 * 计算规则（8 项公开资料字段，每项 12.5 分）：
 * 1. 注册入口连通 2. 品牌Logo归档 3. 线路架构明确 4. 协议明确
 * 5. 月付起步价明确 6. 完整月流量档位明确 7. 流量倍率明确 8. 设备限制明确
 */
export function computeDataCompleteness(brand: Brand): { score: number; filled: number; total: number } {
  const checks = [
    Boolean(brand.registerUrl),
    Boolean(brand.logo),
    Boolean(brand.lineType),
    brand.protocols.length > 0,
    brand.startingMonthlyRef !== null,
    brand.plans.some((p) => parseTrafficGb(p.traffic) !== null),
    !brand.trafficMultiplier.includes('待核验'),
    !brand.deviceLimit.includes('待核验'),
  ];
  const filled = checks.filter(Boolean).length;
  return {
    score: Math.round((filled / checks.length) * 100),
    filled,
    total: checks.length,
  };
}

/** 计算年付折合月价（仅在存在明确年付数字且非冲突状态时计算） */
export function getAnnualMonthlyEquivalent(brand: Brand): number | null {
  const annualPlan = brand.plans.find((p) => p.yearly !== null && p.status !== 'conflict');
  if (!annualPlan || annualPlan.yearly === null) return null;
  return Number((annualPlan.yearly / 12).toFixed(2));
}

export const BRAND_SCHEMA_FIELDS: { field: string; label: string; requirement: string }[] = [
  { field: 'id / slug / order', label: '唯一标识与固定顺序', requirement: '按固定展示顺序 01–12 统一映射，生成 /brands/[slug]/ 独立详情页' },
  { field: 'name / englishName', label: '中英文品牌名称', requirement: '完整对应品牌中英文名称与核心定位' },
  { field: 'logo / cover / diagram', label: '品牌专属视觉包', requirement: '每家独立 Logo（WebP）、封面图与线路架构示意图，禁止混用' },
  { field: 'lineType / protocols', label: '线路架构与协议', requirement: '明确标注 IPLC / IEPL / BGP / 双入口 / 智能选路及支持协议栈' },
  { field: 'plans / coupon', label: '套餐矩阵与优惠码', requirement: '价格字段支持空值（null），未核实档位不编造数字，冲突项如实标注' },
  { field: 'registerUrl', label: '官方注册入口', requirement: '完整保留品牌原始注册链接与邀请参数，严格一一对应' },
  { field: 'dataStatus / lastVerified', label: '数据核验状态', requirement: '区分 confirmed / reference / pending / conflict 并记录核验日期' },
];
