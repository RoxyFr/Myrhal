/**
 * ============================================================
 *  LAUNCHER MYRHAL
 *  Quand un launcher est prêt :
 *   1. Mets le fichier en ligne (idéalement : une « Release » GitHub
 *      du dépôt, onglet Releases → Draft a new release → glisser le fichier).
 *   2. Colle le lien direct dans `url` et renseigne `version` / `size`.
 *  Tant que `url` vaut `null`, le bouton affiche « Bientôt disponible »
 *  et ne déclenche aucun téléchargement.
 * ============================================================
 */

export interface LauncherBuild {
  platform: 'windows' | 'linux' | 'macos';
  label: string;
  fileType: string;
  url: string | null;
  version: string | null;
  /** Taille lisible, ex. « 84 Mo ». */
  size: string | null;
  requirements: string;
}

export const launcher = {
  /** Version commune affichée en haut de la page (optionnel). */
  version: '0.6.0' as string | null,
  releaseNotesUrl: 'https://github.com/RoxyFr/myrhal-launcher/releases/tag/v0.6.0' as string | null,
  builds: [
    {
      platform: 'windows',
      label: 'Windows',
      fileType: '.exe',
      url: 'https://github.com/RoxyFr/myrhal-launcher/releases/download/v0.6.0/MYRHAL-Launcher-Setup-0.6.0.exe',
      version: '0.6.0',
      size: '120 Mo',
      requirements: 'Windows 10 ou 11, 64 bits',
    },
    {
      platform: 'linux',
      label: 'Linux',
      fileType: '.AppImage',
      url: 'https://github.com/RoxyFr/myrhal-launcher/releases/download/v0.6.0/MYRHAL-Launcher-0.6.0.AppImage',
      version: '0.6.0',
      size: '124 Mo',
      requirements: 'Distribution 64 bits récente',
    },
    {
      platform: 'macos',
      label: 'macOS',
      fileType: '.dmg',
      url: 'https://github.com/RoxyFr/myrhal-launcher/releases/download/v0.6.0/MYRHAL-Launcher-0.6.0-mac.dmg',
      version: '0.6.0',
      size: '217 Mo',
      requirements: 'Mac récent (Intel ou Apple Silicon)',
    },
  ] satisfies LauncherBuild[],
};
