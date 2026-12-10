import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    category: z.enum([
      '年度梯子推荐',
      '价格与套餐',
      '线路与技术',
      'VPN与客户端',
      'AI与地区节点',
      '安全与排障',
    ]),
    categorySlug: z.string(),
    primaryKeyword: z.string(),
    keywords: z.array(z.string()),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number(),
    featured: z.boolean().default(false),
    isPillar: z.boolean().default(false),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    summary: z.string(),
    relatedSlugs: z.array(z.string()).default([]),
    faq: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { articles };
