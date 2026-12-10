import type { APIContext } from 'astro';
export const GET = ({ site }: APIContext) =>
  new Response(`User-agent: *\nAllow: /\nDisallow: ${import.meta.env.BASE_URL.replace(/\/?$/, "/")}apercu/\n\nSitemap: ${new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}sitemap-index.xml`, site).href}\n`);
