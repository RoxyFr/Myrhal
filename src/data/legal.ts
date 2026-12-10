import { goatcounter } from '../config/site';
/**
 * Conditions d'utilisation de MYRHAL (site, launcher, mod, serveur).
 * Chaque section : { id, title, paragraphs[], list?[] }. Texte simple ou HTML léger.
 * Pense à changer `updated` à chaque modification.
 */

export const updated = '2026-12-02';

export const intro =
  'Les présentes conditions encadrent l’utilisation du site, du launcher, du mod et du serveur MYRHAL. En les utilisant, tu acceptes ces conditions.';

export const sections = [
  {
    id: 'objet',
    title: 'Objet',
    paragraphs: [
      'MYRHAL désigne le projet de serveur Minecraft MMORPG du même nom, ainsi que l’ensemble de ses contenus : ce site, le launcher officiel, le mod MYRHAL, ses ressources (textures, modèles, sons, interfaces), le serveur de jeu et le Discord officiel.',
      'Le règlement de la communauté s’applique en complément de ces conditions.',
    ],
  },
  {
    id: 'propriete',
    title: 'Propriété intellectuelle',
    paragraphs: [
      'Le mod MYRHAL, le launcher, leurs codes sources, les textures, modèles, sons, interfaces, le logo, la bannière et le nom MYRHAL sont des créations originales protégées par le Code de la propriété intellectuelle (notamment ses articles L111-1 et L112-2, qui couvrent aussi les logiciels). <strong>Tous droits réservés.</strong>',
      'L’accès au jeu ne transfère aucun droit de propriété : il donne seulement le droit d’utiliser ces contenus dans les conditions ci-dessous.',
    ],
  },
  {
    id: 'autorise',
    title: 'Ce qui est autorisé',
    list: [
      'Télécharger le launcher officiel depuis ce site et l’utiliser pour jouer sur le serveur officiel MYRHAL.',
      'Réaliser des captures d’écran, vidéos et streams montrant le jeu, en citant MYRHAL.',
      'Partager le lien de ce site ou du Discord officiel.',
    ],
  },
  {
    id: 'interdit',
    title: 'Ce qui est interdit sans autorisation écrite de l’équipe',
    list: [
      'Copier, extraire, redistribuer ou republier le mod, le launcher ou leurs fichiers (sur un site, un dépôt, un Discord, un modpack…).',
      'Utiliser le mod ou ses ressources sur un autre serveur que le serveur officiel MYRHAL.',
      'Modifier, décompiler ou désassembler le mod ou le launcher, sauf dans les cas strictement prévus par la loi.',
      'Réutiliser les textures, modèles, sons, le logo ou le nom MYRHAL dans un autre projet.',
      'Vendre, louer ou monétiser tout ou partie de ces contenus.',
      'Présenter un projet comme officiel ou affilié à MYRHAL.',
    ],
    paragraphs: [
      'Pour toute demande d’autorisation, contacte l’équipe par ticket sur le Discord officiel.',
    ],
  },
  {
    id: 'sanctions',
    title: 'Sanctions et poursuites',
    paragraphs: [
      'Toute reproduction, diffusion ou utilisation des contenus de MYRHAL sans autorisation constitue une <strong>contrefaçon</strong> (articles L335-2 et L335-3 du Code de la propriété intellectuelle). La loi prévoit des peines pouvant aller jusqu’à <strong>3 ans d’emprisonnement et 300 000 € d’amende</strong>, sans compter les dommages et intérêts qui peuvent être demandés devant les tribunaux.',
      'En cas d’utilisation non autorisée, l’équipe MYRHAL se réserve le droit de :',
    ],
    list: [
      'demander le retrait immédiat des contenus copiés auprès des plateformes concernées ;',
      'bannir définitivement les comptes impliqués du serveur et du Discord ;',
      'porter plainte et engager toute action en justice pour obtenir réparation.',
    ],
  },
  {
    id: 'compte',
    title: 'Accès au jeu et comportement',
    paragraphs: [
      'Pour jouer, il faut posséder un compte Minecraft officiel et respecter les conditions d’utilisation de Minecraft (Mojang Studios / Microsoft). Toute triche, exploitation de bug ou atteinte au bon fonctionnement du serveur peut entraîner une sanction, jusqu’au bannissement définitif, selon le règlement.',
    ],
  },
  {
    id: 'donnees',
    title: 'Données personnelles',
    paragraphs: [
      'Le site ne propose ni compte ni inscription et ne collecte aucune donnée personnelle. Il garde seulement quelques préférences dans ton navigateur (annonce fermée, dernière actualité vue), que tu peux effacer à tout moment.',
      'Pour afficher le nombre de membres du Discord, ton navigateur interroge directement Discord, qui peut voir ton adresse IP. Le site est hébergé par GitHub Pages, qui peut conserver des journaux techniques.',
      ...(goatcounter ? ['Le site mesure son audience avec GoatCounter, sans cookie et sans suivi d’une visite à l’autre : seules des statistiques anonymes sont gardées (pages vues, site d’origine, type d’appareil, pays).'] : []),
    ],
  },
  {
    id: 'responsabilite',
    title: 'Responsabilité',
    paragraphs: [
      'MYRHAL est un projet en bêta fermée, fourni tel quel. L’équipe fait de son mieux pour assurer son bon fonctionnement mais ne peut garantir l’absence d’interruption, de bug ou de perte de progression.',
      'MYRHAL n’est pas affilié à Mojang Studios ni à Microsoft. Minecraft est une marque de Mojang Studios.',
    ],
  },
  {
    id: 'modification',
    title: 'Modification et droit applicable',
    paragraphs: [
      'Ces conditions peuvent évoluer ; toute modification importante sera annoncée sur le Discord. Elles sont soumises au droit français.',
    ],
  },
] as { id: string; title: string; paragraphs?: string[]; list?: string[] }[];
