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
  title: cms.title,
  description: cms.description,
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
export const mainNav = cms.mainNav;

export const footerNav = cms.footerNav;

/**
 * Accès au launcher (Pages CMS › Réglages) :
 *  - 'open'   : téléchargement pour tous
 *  - 'beta'   : réservé aux bêta-testeurs (aucun lien sur le site ; le launcher demande le mot de passe bêta)
 *  - 'closed' : bloqué pour tous (aucun lien, versions GitHub masquées, le launcher se ferme)
 * Le launcher lit cet état sur /launcher-status.json (et launcher.enabled dans site.json pour la 0.8.2).
 */
const launcherMode: 'open' | 'beta' | 'closed' = ['open', 'beta', 'closed'].includes(cms.launcher?.mode)
  ? cms.launcher.mode
  : cms.launcher?.enabled === false ? 'closed' : 'open';
export const launcherAccess = {
  mode: launcherMode,
  enabled: launcherMode === 'open',
  offMessage: launcherMode === 'beta'
    ? str(cms.launcher?.betaMessage) ?? 'Le launcher est réservé aux bêta-testeurs pendant la bêta fermée.'
    : str(cms.launcher?.offMessage) ?? 'Le téléchargement du launcher est momentanément indisponible.',
};

/** Convertit « 2026-12-16T18:00 » (heure de Paris) en date absolue. */
const parisToDate = (v: string): Date | null => {
  const m = v.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);
  if (!m) return null;
  const [y, mo, d, h = '0', mi = '0'] = m.slice(1);
  const guess = Date.UTC(+y, +mo - 1, +d, +h, +mi);
  const asParis = new Date(new Date(guess).toLocaleString('en-US', { timeZone: 'Europe/Paris' })).getTime();
  const asUtc = new Date(new Date(guess).toLocaleString('en-US', { timeZone: 'UTC' })).getTime();
  return new Date(guess - (asParis - asUtc));
};

/** Compte à rebours de l'accueil (Pages CMS › Réglages). */
export const countdown = (() => {
  const c = cms.countdown ?? { enabled: false, title: '', date: '', endText: '' };
  const target = c.enabled ? parisToDate(String(c.date ?? '')) : null;
  return { enabled: !!target, title: str(c.title) ?? 'Compte à rebours', target, endText: str(c.endText) };
})();

/** Code GoatCounter (statistiques sans cookies) ; null = désactivé. */
export const goatcounter = (str(cms.stats?.goatcounter) ?? '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '') || null;
