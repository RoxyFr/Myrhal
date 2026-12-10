// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Adresse publique du site. Si tu passes sur un nom de domaine perso :
//   SITE_URL = 'https://www.ton-domaine.fr' et BASE_PATH = '/'
const SITE = process.env.SITE_URL ?? 'https://roxyfr.github.io';
const BASE = process.env.BASE_PATH ?? '/Myrhal';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !/\/(maintenance|404)\/?$/.test(page) && !/\/apercu\//.test(page) })],
});
