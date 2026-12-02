/** Construit un lien interne qui fonctionne sur GitHub Pages (sous-dossier). */
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function url(path = '/'): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  return BASE + path.replace(/^\//, '');
}

/** Chemin d'un fichier de public/ (images…). */
export const asset = (path: string) => url(path);

export const isExternal = (href: string) => /^https?:/.test(href);

export const newsCategories = {
  annonce: 'Annonce',
  developpement: 'Développement',
  evenement: 'Événement',
  communaute: 'Communauté',
  'mise-a-jour': 'Mise à jour',
  recrutement: 'Recrutement',
} as const;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' });

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
