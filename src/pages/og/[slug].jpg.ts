/**
 * Image de partage (Discord, réseaux, Google) propre à chaque actu : 1200×630, titre de l'actu
 * sur son image (ou le fond MYRHAL), générée au build. Utilisée par la page de l'actu (og:image).
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import satori from 'satori';
import sharp from 'sharp';
import { isPublished } from '../../lib/news';
import { formatDate, newsCategories } from '../../lib/url';
import { brand } from '../../config/images';

const W = 1200;
const H = 630;
const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => readFileSync(join(require.resolve(`${pkg}/package.json`), '..', 'files', file));
const fonts = [
  { name: 'Cinzel', data: font('@fontsource/cinzel', 'cinzel-latin-700-normal.woff'), weight: 700 as const },
  { name: 'Cinzel', data: font('@fontsource/cinzel', 'cinzel-latin-ext-700-normal.woff'), weight: 700 as const },
  { name: 'Alegreya Sans', data: font('@fontsource/alegreya-sans', 'alegreya-sans-latin-500-normal.woff'), weight: 500 as const },
  { name: 'Alegreya Sans', data: font('@fontsource/alegreya-sans', 'alegreya-sans-latin-ext-500-normal.woff'), weight: 500 as const },
];

const publicFile = (p: string) => join(process.cwd(), 'public', p.replace(/^\/+/, ''));
const dataUri = (buf: Buffer, type: string) => `data:${type};base64,${buf.toString('base64')}`;

export async function getStaticPaths() {
  const news = await getCollection('news', isPublished);
  return news.map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
}

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export async function GET({ props }: { props: { entry: CollectionEntry<'news'> } }) {
  const d = props.entry.data;
  let bgSrc = publicFile(brand.ogImage);
  if (d.image && !/^https?:/.test(d.image)) bgSrc = publicFile(d.image);
  let bg: Buffer;
  try {
    bg = await sharp(bgSrc).resize(W, H, { fit: 'cover' }).jpeg({ quality: 85 }).toBuffer();
  } catch {
    bg = await sharp(publicFile(brand.ogImage)).resize(W, H, { fit: 'cover' }).jpeg({ quality: 85 }).toBuffer();
  }
  const logo = await sharp(publicFile('brand/logo-transparent.png')).resize({ height: 84 }).png().toBuffer();
  const size = d.title.length > 70 ? 46 : d.title.length > 45 ? 54 : 64;

  const tree = h('div', { width: W, height: H, display: 'flex', position: 'relative', fontFamily: 'Alegreya Sans' }, [
    { type: 'img', props: { src: dataUri(bg, 'image/jpeg'), width: W, height: H, style: { position: 'absolute', top: 0, left: 0 } } },
    h('div', { position: 'absolute', top: 0, left: 0, width: W, height: H, display: 'flex', backgroundImage: 'linear-gradient(to top, rgba(15,11,8,0.97) 0%, rgba(15,11,8,0.8) 45%, rgba(15,11,8,0.3) 100%)' }),
    h('div', { position: 'absolute', top: 18, left: 18, width: W - 36, height: H - 36, display: 'flex', border: '2px solid rgba(233,199,123,0.45)', borderRadius: 14 }),
    { type: 'img', props: { src: dataUri(logo, 'image/png'), height: 84, style: { position: 'absolute', top: 44, left: 56 } } },
    h('div', { position: 'absolute', left: 64, right: 64, bottom: 58, display: 'flex', flexDirection: 'column' }, [
      h('div', { display: 'flex', fontSize: 24, letterSpacing: 4, textTransform: 'uppercase', color: '#e9c77b' }, `Actualité · ${newsCategories[d.category]}`),
      h('div', { display: 'flex', marginTop: 14, fontFamily: 'Cinzel', fontWeight: 700, fontSize: size, lineHeight: 1.12, color: '#efe3c8' }, d.title),
      h('div', { display: 'flex', marginTop: 18, fontSize: 24, color: '#c7b89b' }, formatDate(d.date)),
    ]),
  ]);

  const svg = await satori(tree as never, { width: W, height: H, fonts });
  const jpg = await sharp(Buffer.from(svg)).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
}
