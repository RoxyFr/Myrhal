/**
 * Centre d'aide. Motifs de tickets : source = panneau officiel du Discord.
 */

export const ticketReasons = [
  { title: 'Support général', icon: 'help' },
  { title: 'Problème en jeu', icon: 'sword' },
  { title: 'Signalement d’un joueur', icon: 'flag' },
  { title: 'Question sur le serveur', icon: 'scroll' },
  { title: 'Candidature au staff', icon: 'shield' },
  { title: 'Problème technique ou bug', icon: 'anvil' },
];

export const ticketTips = [
  'Un ticket par demande, avec une description précise et, si utile, des captures.',
  'Reste courtois et patient : un membre du staff prendra en charge ta demande dès que possible.',
  'Le ticket est fermé une fois la demande traitée. Les tickets abusifs peuvent être sanctionnés.',
];

/** Guides : à compléter quand le launcher et le serveur seront disponibles. */
export const guides = [
  { title: 'Installer le launcher', text: 'Le guide pas à pas sera publié avec le launcher.', href: '/telechargement/', ready: false },
  { title: 'Lire le règlement', text: 'Les règles de la communauté et les sanctions.', href: '/reglement/', ready: true },
  { title: 'Questions fréquentes', text: 'Les réponses aux questions les plus posées.', href: '/faq/', ready: true },
];
