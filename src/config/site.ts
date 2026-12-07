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
    "Site officiel de MYRHAL, serveur Minecraft MMORPG médiéval-fantastique bâti sur un mod original en développement.",
  locale: 'fr_FR',

  /**
   * État du serveur Minecraft.
   *  - 'development' : en développement (pas encore ouvert)
   *  - 'beta'        : bêta fermée (bêta-testeurs sélectionnés)
   *  - 'open'        : ouvert
   *  - 'maintenance' : maintenance en cours
   */
  status: 'beta' as 'development' | 'beta' | 'open' | 'maintenance',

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
  discord: 'https://discord.gg/7UWvUwyk9R' as string | null,
  /** Code de l'invitation Discord (sert au compteur de membres en direct). */
  discordInviteCode: '7UWvUwyk9R' as string | null,
  youtube: 'https://www.youtube.com/@Myrhal' as string | null,
  tiktok: 'https://www.tiktok.com/@myrhal_' as string | null,
  github: 'https://github.com/RoxyFr/Myrhal' as string | null,
};

/**
 * Bandeau d'annonce en haut de toutes les pages.
 * Change `id` à chaque nouvelle annonce : les visiteurs qui avaient
 * fermé l'ancienne verront la nouvelle.
 */
export const announcement = {
  enabled: true,
  id: 'beta-fermee-2026-12',
  text: 'La bêta fermée de MYRHAL a commencé : les bêta-testeurs sélectionnés jouent via le launcher. Suis son avancée sur Discord.',
  linkLabel: 'Rejoindre le Discord',
  /** Lien interne ('/actualites/') ou externe ('https://…'). */
  linkHref: 'https://discord.gg/7UWvUwyk9R',
  /** 'info' | 'important' */
  tone: 'info' as 'info' | 'important',
};

/**
 * Mode maintenance du SITE (pas du serveur Minecraft).
 * Si `true`, toutes les pages affichent l'écran de maintenance.
 */
export const maintenance = {
  enabled: false,
  message: 'Le site fait peau neuve. Reviens dans quelques instants.',
};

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
