import { url } from '../lib/url';
export const GET = () =>
  new Response(JSON.stringify({
    name: 'MYRHAL', short_name: 'MYRHAL', start_url: url('/'), scope: url('/'), display: 'standalone',
    background_color: '#15110e', theme_color: '#15110e', lang: 'fr',
    icons: [192, 512].map((s) => ({ src: url(`/favicon-${s}.png`), sizes: `${s}x${s}`, type: 'image/png' })),
  }), { headers: { 'Content-Type': 'application/manifest+json' } });
