import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '@data/site';

export async function GET(context: { site?: URL }) {
  const articles = (await getCollection('articles')).sort(
    (a, b) => new Date(b.data.updatedAt).getTime() - new Date(a.data.updatedAt).getTime()
  );

  return rss({
    title: `${SITE.name} (${SITE.englishName}) — 2026–2027 梯子推荐与网络技术博客`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: articles.map((article) => ({
      title: article.data.title,
      pubDate: new Date(article.data.updatedAt),
      description: article.data.description,
      link: `/articles/${article.id}/`,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
