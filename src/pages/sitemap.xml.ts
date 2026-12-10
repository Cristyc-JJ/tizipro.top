import { getCollection } from 'astro:content';
import { getAllBrandsInFixedOrder } from '@data/brands';
import { SITE } from '@data/site';

interface SitemapEntry {
  path: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

const STATIC_ROUTES: Omit<SitemapEntry, 'lastmod'>[] = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/ladder/', changefreq: 'weekly', priority: '0.9' },
  { path: '/ladder/ranking/', changefreq: 'daily', priority: '0.95' },
  { path: '/ladder/ranking/best-2026-2027/', changefreq: 'weekly', priority: '0.95' },
  { path: '/ladder/recommend/', changefreq: 'weekly', priority: '0.9' },
  { path: '/ladder/stable/', changefreq: 'weekly', priority: '0.85' },
  { path: '/ladder/high-speed/', changefreq: 'weekly', priority: '0.85' },
  { path: '/ladder/value/', changefreq: 'weekly', priority: '0.85' },
  { path: '/ladder/cheap/', changefreq: 'weekly', priority: '0.85' },
  { path: '/ladder/monthly/', changefreq: 'weekly', priority: '0.8' },
  { path: '/ladder/annual/', changefreq: 'weekly', priority: '0.8' },
  { path: '/ladder/pay-as-you-go/', changefreq: 'weekly', priority: '0.8' },
  { path: '/ladder/free-trial/', changefreq: 'weekly', priority: '0.8' },
  { path: '/ladder/dedicated-line/', changefreq: 'weekly', priority: '0.85' },
  { path: '/ladder/premium/', changefreq: 'weekly', priority: '0.8' },
  { path: '/ladder/ai/', changefreq: 'weekly', priority: '0.85' },
  { path: '/ladder/streaming/', changefreq: 'weekly', priority: '0.85' },
  { path: '/brands/', changefreq: 'daily', priority: '0.95' },
  { path: '/vpn/', changefreq: 'weekly', priority: '0.85' },
  { path: '/vpn/nodes/', changefreq: 'weekly', priority: '0.85' },
  { path: '/clash/', changefreq: 'weekly', priority: '0.85' },
  { path: '/nodes/', changefreq: 'weekly', priority: '0.85' },
  { path: '/nodes/latency/', changefreq: 'weekly', priority: '0.8' },
  { path: '/nodes/loss/', changefreq: 'weekly', priority: '0.8' },
  { path: '/tutorial/', changefreq: 'weekly', priority: '0.85' },
  { path: '/knowledge/', changefreq: 'weekly', priority: '0.85' },
  { path: '/troubleshooting/', changefreq: 'weekly', priority: '0.8' },
  { path: '/help/', changefreq: 'weekly', priority: '0.8' },
  { path: '/faq/', changefreq: 'weekly', priority: '0.85' },
  { path: '/articles/', changefreq: 'daily', priority: '0.9' },
  { path: '/search/', changefreq: 'weekly', priority: '0.6' },
  { path: '/about/', changefreq: 'monthly', priority: '0.7' },
  { path: '/editorial-policy/', changefreq: 'monthly', priority: '0.6' },
  { path: '/data-methodology/', changefreq: 'monthly', priority: '0.6' },
  { path: '/update-log/', changefreq: 'weekly', priority: '0.6' },
  { path: '/correction/', changefreq: 'monthly', priority: '0.5' },
  { path: '/corrections/', changefreq: 'monthly', priority: '0.5' },
  { path: '/changelog/', changefreq: 'weekly', priority: '0.5' },
  { path: '/privacy/', changefreq: 'monthly', priority: '0.4' },
  { path: '/terms/', changefreq: 'monthly', priority: '0.4' },
  { path: '/disclaimer/', changefreq: 'monthly', priority: '0.4' },
];

export async function GET() {
  const brands = getAllBrandsInFixedOrder();
  const articles = (await getCollection('articles')).sort((a, b) => a.id.localeCompare(b.id));

  const entries: SitemapEntry[] = [
    ...STATIC_ROUTES.map((r) => ({ ...r, lastmod: SITE.lastUpdated })),
    ...brands.map((b) => ({
      path: `/brands/${b.slug}/`,
      lastmod: b.lastVerified,
      changefreq: 'weekly' as const,
      priority: b.order <= 3 ? '0.9' : '0.85',
    })),
    ...articles.map((a) => ({
      path: `/articles/${a.id}/`,
      lastmod: a.data.updatedAt,
      changefreq: 'weekly' as const,
      priority: a.data.isPillar ? '0.9' : '0.8',
    })),
  ];

  const urlsXml = entries
    .map(
      (e) => `  <url>
    <loc>${SITE.url}${e.path}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
