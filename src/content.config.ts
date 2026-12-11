import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Actualités : un fichier .md par article dans src/content/news/.
 * Le nom du fichier devient l'adresse de l'article.
 */
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['annonce', 'developpement', 'evenement', 'communaute', 'mise-a-jour', 'recrutement']),
    excerpt: z.string(),
    /** Chemin dans public/, ex. 'images/news/mon-image.webp'. Vide = illustration auto. */
    image: z.preprocess((v) => (v === '' || v === null ? undefined : v), z.string().optional()),
    imageScene: z.string().default('world'),
    author: z.string().default('Équipe MYRHAL'),
    pinned: z.boolean().default(false),
    /** true = n'apparaît pas sur le site (brouillon). */
    draft: z.boolean().default(false),
    /** Textes prêts à copier pour Discord / TikTok / YouTube (non affichés sur le site). */
    social: z.string().optional(),
    /** Titres proposés par l'IA (non affichés sur le site). */
    titres: z.string().optional(),
  }),
});

export const collections = { news };
