export type DataStatus = 'confirmed' | 'reference' | 'pending' | 'conflict';

export type LineFilterCategory =
  | 'IPLC'
  | 'IEPL'
  | 'BGP'
  | 'IPLC + BGP'
  | 'IPLC / IEPL'
  | '双入口线路'
  | '智能选路线路';

export interface BrandPlan {
  name: string;
  traffic: string;
  monthly: number | null;
  quarterly: number | null;
  halfYearly: number | null;
  yearly: number | null;
  oneTime: number | null;
  planType: '月付梯度' | '年付套餐' | '不限时按量' | '独享专线';
  note?: string;
  status: DataStatus;
}

export interface BrandDeepSection {
  heading: string;
  paragraphs: string[];
}

export interface BrandFaq {
  q: string;
  a: string;
}

export interface Brand {
  id: string;
  order: number;
  featuredTier?: 'primary' | 'secondary' | 'tertiary';
  badge?: string;
  name: string;
  englishName: string;
  slug: string;
  logo: string;
  cover: string;
  diagram: string;
  seoTitle: string;
  seoDescription: string;
  positioning: string;
  introduction: string;
  lineCategory: LineFilterCategory;
  lineType: string;
  protocols: string[];
  nodeRegions: string[];
  nodeCount: string;
  trafficMultiplier: string;
  deviceLimit: string;
  supportedClients: string[];
  plans: BrandPlan[];
  /** 用于首页展示与筛选的参考月付起步价（数值，null 表示待核验） */
  startingMonthlyRef: number | null;
  /** 若有明确参考折后月付价则填写 */
  startingMonthlyDiscountedRef: number | null;
  /** 用于筛选的流量档位标识 */
  trafficTierTags: ('小流量(<100GB)' | '主流(100-300GB)' | '大流量(500GB+)' | '不限时按量' | '待核验')[];
  /** 用于套餐类型筛选 */
  planTypeTags: ('月付' | '年付' | '不限时一次性' | '独享专线')[];
  annualSummary: string | null;
  oneTimeSummary: string | null;
  coupon: string | null;
  couponNote: string | null;
  registerUrl: string;
  featureList: string[];
  limitations: string[];
  scenarios: string[];
  deepSections: BrandDeepSection[];
  faq: BrandFaq[];
  dataStatus: DataStatus;
  verificationNotes: string[];
  lastVerified: string;
}
