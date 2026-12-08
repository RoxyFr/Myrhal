import cms from '../data/cms/site.json';
import { str } from '../data/cms/clean';

/**
 * ============================================================
 *  CONFIGURATION PRINCIPALE DU SITE MYRHAL
 *  Tout ce qui se modifie souvent est ici.
 * ============================================================
 */

export const site = {
  name: 'MYRHAL',
  /** Titre affiché dans l'onglet et sur Google. */
  title: 'MYRHAL — Serveur Minecraft MMORPG',
  description:
    "Site officiel de MYRHAL, serveur Minecraft MMORPG médiéval-fantastique bâti sur un mod original, en bêta fermée.",
  locale: 'fr_FR',

  /**
   * État du serveur Minecraft.
   *  - 'development' : en développement (pas encore ouvert)
   *  - 'beta'        : bêta fermée (bêta-testeurs sélectionnés)
   *  - 'open'        : ouvert
   *  - 'maintenance' : maintenance en cours
   */
  status: cms.status as 'development' | 'beta' | 'open' | 'maintenance',

  /**
   * Adresse du serveur Minecraft. Laisse `null` tant qu'elle n'existe pas :
   * le bouton « Copier l'adresse » sera masqué automatiquement.
   */
  serverAddress: null as string | null,

  /** Version de Minecraft (affichée sur la page Téléchargement / FAQ). */
  minecraftVersion: '26.3 (Fabric)' as string | null,
};

/**
 * Liens officiels. `null` = pas encore disponible :
 * l'icône reste affichée mais marquée « bientôt » et ne mène nulle part.
 */
export const links = {
  discord: str(cms.links.discord),
  /** Code de l'invitation Discord (sert au compteur de membres en direct). */
  discordInviteCode: str(cms.links.discordInviteCode),
  youtube: str(cms.links.youtube),
  tiktok: str(cms.links.tiktok),
  github: str(cms.links.github),
};

/**
 * Bandeau d'annonce en haut de toutes les pages.
 * Change `id` à chaque nouvelle annonce : les visiteurs qui avaient
 * fermé l'ancienne verront la nouvelle.
 */
export const announcement = {
  ...cms.announcement,
  linkHref: str(cms.announcement.linkHref) ?? '',
  tone: cms.announcement.tone as 'info' | 'important',
};

/**
 * Mode maintenance du SITE (pas du serveur Minecraft).
 * Si `true`, toutes les pages affichent l'écran de maintenance.
 */
export const maintenance = cms.maintenance;

/** Menu principal (court). Le reste est dans le pied de page. */
export const mainNav = [
  { label: 'Le serveur', href: '/serveur/' },
  { label: 'Actualités', href: '/actualites/' },
  { label: 'Galerie', href: '/galerie/' },
  { label: 'Équipe', href: '/equipe/' },
  { label: 'FAQ', href: '/faq/' },
];

export const footerNav = [
  {
    title: 'Découvrir',
    items: [
      { label: 'Accueil', href: '/' },
      { label: 'Le serveur', href: '/serveur/' },
      { label: 'Galerie', href: '/galerie/' },
      { label: 'Actualités', href: '/actualites/' },
    ],
  },
  {
    title: 'Jouer',
    items: [
      { label: 'Launcher', href: '/telechargement/' },
      { label: 'Règlement', href: '/reglement/' },
      { label: "Conditions d'utilisation", href: '/conditions/' },
      { label: 'Mentions légales', href: '/mentions-legales/' },
      { label: 'FAQ', href: '/faq/' },
    ],
  },
  {
    title: 'Communauté',
    items: [
      { label: "L'équipe", href: '/equipe/' },
      { label: "Centre d'aide", href: '/aide/' },
    ],
  },
];
