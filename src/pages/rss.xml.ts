import rss from '@astrojs/rss';
import { isPublished } from '../lib/news';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../config/site';
import { url } from '../lib/url';

export async function GET(context: APIContext) {
  const news = (await getCollection('news', isPublished)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: 'Actualités MYRHAL',
    description: site.description,
    site: context.site!,
    items: news.map((n) => ({ title: n.data.title, pubDate: n.data.date, description: n.data.excerpt, link: url(`/actualites/${n.id}/`) })),
    customData: '<language>fr-fr</language>',
  });
}
