/** Index de recherche généré au build (aucun serveur nécessaire). */
import { isPublished } from '../lib/news';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { faq } from '../data/faq';
import { sections, sanctions } from '../data/rules';
import { systems, pitch, roadmap } from '../data/project';
import { recruitment } from '../data/staff';
import { ticketReasons } from '../data/help';
import { url, newsCategories } from '../lib/url';
import { sections as legal } from '../data/legal';

const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\{[a-z]+\}/g, '').replace(/[#*_>`]/g, '').replace(/\s+/g, ' ').trim();

export const GET: APIRoute = async () => {
  const news = await getCollection('news', isPublished);
  const entries = [
    { type: 'Page', title: 'Accueil', href: url('/'), text: pitch.long },
    { type: 'Page', title: 'Le serveur', href: url('/serveur/'), text: `${pitch.long} ${systems.map((s) => `${s.name} ${s.text}`).join(' ')} ${roadmap.map((r) => r.step).join(' ')}` },
    { type: 'Page', title: 'Télécharger le launcher', href: url('/telechargement/'), text: 'Launcher officiel MYRHAL pour Windows (.exe), macOS (.dmg) et Linux (.AppImage). Installation mod téléchargement.' },
    { type: 'Page', title: 'Galerie', href: url('/galerie/'), text: 'Captures d’écran et illustrations : paysages, villes, donjons, créatures, boss, équipements, événements.' },
    { type: 'Page', title: 'L’équipe', href: url('/equipe/'), text: `Staff, fondateur, modérateurs, développeurs. Recrutement : ${recruitment.positions.map((p) => p.title).join(', ')}. ${recruitment.howTo}` },
    { type: 'Page', title: 'Centre d’aide', href: url('/aide/'), text: `Tickets, support, contact du staff. ${ticketReasons.map((r) => r.title).join(', ')}` },
    { type: 'Page', title: 'Actualités', href: url('/actualites/'), text: 'Annonces officielles, développement, événements, communauté.' },
    ...sections.flatMap((s) => s.rules.map((r, i) => ({ type: 'Règlement', title: r.title, href: url(`/reglement/#${s.id}`), text: r.text }))),
    { type: 'Règlement', title: 'Sanctions', href: url('/reglement/#sanctions'), text: sanctions.text },
    ...legal.map((l) => ({ type: 'Conditions d’utilisation', title: l.title, href: url(`/conditions/#${l.id}`), text: strip([...(l.paragraphs ?? []), ...(l.list ?? [])].join(' ')) })),
    ...faq.flatMap((c) => c.items.map((i) => ({ type: `FAQ · ${c.title}`, title: i.q, href: url(`/faq/#${c.id}`), text: strip(i.a) }))),
    ...news.map((n) => ({ type: `Actualité · ${newsCategories[n.data.category]}`, title: n.data.title, href: url(`/actualites/${n.id}/`), text: `${n.data.excerpt} ${strip(n.body ?? '')}` })),
  ];
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
