/**
 * Équipe MYRHAL.
 * Hiérarchie officielle (Discord) : Fondateur › Co-Fondateur › Administrateur ›
 * Responsable › Modérateur › Helper › Développeur.
 *
 * Pour ajouter un membre : remplis un objet dans `members`.
 *  - avatar : 'images/staff/pseudo.png'  OU  null → tête Minecraft auto
 *    si `minecraftName` est renseigné, sinon avatar de remplacement.
 *  - placeholder: true → la carte est marquée « Emplacement temporaire ».
 */

export const roles = [
  { id: 'fondateur', label: 'Fondateur', color: '#E9C77B' },
  { id: 'co-fondateur', label: 'Co-Fondateur', color: '#E3B866' },
  { id: 'administrateur', label: 'Administrateur', color: '#D98B6A' },
  { id: 'responsable', label: 'Responsable', color: '#C9A15A' },
  { id: 'moderateur', label: 'Modérateur', color: '#8FB8C9' },
  { id: 'helper', label: 'Helper', color: '#9FC7A4' },
  { id: 'developpeur', label: 'Développeur', color: '#B7A2D8' },
  { id: 'assistant-ia', label: 'Assistant IA', color: '#E0A07E' },
] as const;

export type RoleId = (typeof roles)[number]['id'];

export interface StaffMember {
  name: string;
  role: RoleId;
  description: string;
  avatar: string | null;
  minecraftName?: string;
  placeholder?: boolean;
}

export const members: StaffMember[] = [
  { name: 'OrroDator', role: 'fondateur', description: 'À l’origine de MYRHAL. Fixe le cap du projet et veille à ce que l’univers reste cohérent, du mod jusqu’au serveur.', avatar: 'images/staff/orrodator.png', minecraftName: 'OrroDator' },
  { name: 'RoxyFr', role: 'co-fondateur', description: 'Bâtit les outils du projet : le Discord et ses bots, le site officiel et le launcher. Le premier contact de la communauté.', avatar: 'images/staff/roxyfr.png', minecraftName: 'RoxyFr' },
  { name: 'Claude', role: 'assistant-ia', description: 'Assistant IA d’Anthropic. A aidé à concevoir et développer le site officiel et le launcher de MYRHAL.', avatar: 'images/staff/claude-skin.png' },
];

/** Recrutement (source : annonce officielle du 25/11/2026). */
export const recruitment = {
  open: true,
  positions: [
    { title: 'Helpers et Modérateurs', text: 'Accueil des membres, entraide et respect du règlement.' },
    { title: 'Développeurs', text: 'Contribution au mod (Java, modding Minecraft).' },
    { title: 'Créateurs de contenu', text: 'Vidéos, streams et réseaux sociaux.' },
  ],
  profile: 'Maturité, disponibilité régulière, sens du travail en équipe et bonne connaissance de Discord et de Minecraft.',
  howTo: 'Ouvre un ticket « Candidature au staff » sur le Discord en présentant ton profil, ton expérience et tes disponibilités. Toute candidature reçoit une réponse.',
};
