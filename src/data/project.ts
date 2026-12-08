/**
 * Informations OFFICIELLES sur le projet MYRHAL.
 * Source : messages publiés par l'équipe sur le Discord officiel (25/11/2026).
 * Modifie ce fichier quand de nouvelles infos sont officialisées.
 *
 * `provisoire: true` affiche une étiquette « Texte provisoire » sur le site :
 * à utiliser pour tout texte qui n'a pas été validé par l'équipe.
 */

export const pitch = {
  short: 'Un serveur Minecraft MMORPG médiéval-fantastique, bâti sur un mod original.',
  long:
    "MYRHAL est un futur serveur Minecraft orienté jeu de rôle, dans un univers médiéval-fantastique inspiré des RPG et des MMORPG. Il reposera sur un mod personnalisé, développé spécialement pour le projet, avec un objectif : proposer une expérience de jeu de rôle complète et cohérente.",
  disclaimer:
    "Ces systèmes sont en bêta fermée : seuls les bêta-testeurs sélectionnés peuvent y jouer et leur contenu final peut évoluer. Seules les informations publiées officiellement par l'équipe font foi.",
};

/**
 * Systèmes de jeu (repris du mod MMORPG Core, voir aussi src/data/game.ts).
 * `status` : 'conception' | 'developpement' | 'beta' | 'disponible'
 */
export const systems = [
  { id: 'armes', name: 'Armes et sorts', icon: 'sword', status: 'developpement',
    text: 'Sept familles d’armes, de l’épée au bâton totémique, chacune en deux versions avec leur attaque spéciale et leurs sorts.', provisoire: false },
  { id: 'armures', name: 'Armures', icon: 'shield', status: 'developpement',
    text: 'Six spécialisations en tissu, cuir ou plaques, de l’Arcaniste au Gardien, et quatre tenues de récolte.', provisoire: false },
  { id: 'progression', name: 'Progression', icon: 'spark', status: 'developpement',
    text: 'Le Panneau du Destin : armes, armures et métiers progressent avec la pratique, de Novice à Spécialiste, avec un journal de progression et ses récompenses.', provisoire: false },
  { id: 'artisanat', name: 'Artisanat et récolte', icon: 'anvil', status: 'developpement',
    text: 'Bois, minerais, coton et pêche, transformés par dix artisans, du forgeron à la cuisinière.', provisoire: false },
  { id: 'donjons', name: 'Donjons et boss', icon: 'skull', status: 'developpement',
    text: 'Des donjons générés aléatoirement, en solo ou en groupe, gardés par des boss.', provisoire: false },
  { id: 'economie', name: 'Économie', icon: 'coin', status: 'developpement',
    text: 'Monnaie en pièces d’or, marché entre joueurs, banque et coffres aléatoires.', provisoire: false },
  { id: 'montures', name: 'Montures et faune', icon: 'paw', status: 'developpement',
    text: 'Cerfs, sangliers, ours, loups et chauves-souris de selle, et toute une faune sauvage.', provisoire: false },
  { id: 'exploration', name: 'Exploration et quêtes', icon: 'compass', status: 'developpement',
    text: 'Châteaux, temples et villages à parcourir. Les quêtes sont encore en conception.', provisoire: false },
] as const;

export const statusLabels: Record<string, string> = {
  conception: 'En conception',
  developpement: 'En développement',
  beta: 'En bêta',
  disponible: 'Disponible',
};

/** Feuille de route officielle (étapes dans l'ordre). */
export const roadmap = [
  { step: 'Développement du mod', state: 'en-cours', text: 'Le mod personnalisé qui servira de base au serveur est en cours de création.' },
  { step: 'Bêta fermée', state: 'en-cours', text: 'Des bêta-testeurs sélectionnés testent le mod avant l’ouverture, depuis le launcher.' },
  { step: 'Ouverture publique du serveur', state: 'a-venir', text: 'La date et les modalités d’accès seront annoncées sur Discord. On rejoindra le serveur uniquement depuis le launcher.' },
] as const;

export const roadmapStateLabels = { 'en-cours': 'En cours', 'a-venir': 'À venir', termine: 'Terminé' } as const;

/** Histoire / lore : pas encore dévoilé officiellement. */
export const lore = {
  revealed: false,
  teaser: "L'univers de MYRHAL et son histoire seront dévoilés par l'équipe. Cette section les accueillera.",
  chapters: [] as { title: string; text: string }[],
};

/**
 * Classes et races : vides tant qu'elles ne sont pas officialisées.
 * Format d'une entrée : { name, role, text, image: 'images/…' | null }
 */
export const classes: { name: string; role: string; text: string; image: string | null }[] = [];
export const races: { name: string; text: string; image: string | null }[] = [];

/** Bestiaire : emplacements prêts, contenus à révéler. */
export const bestiary = {
  bosses: [
    { name: 'Boss à révéler', text: 'Illustration et description à venir.', imageKey: 'boss' },
  ],
  monsters: [
    { name: 'Créature à révéler', imageKey: 'monster1' },
    { name: 'Créature à révéler', imageKey: 'monster2' },
    { name: 'Créature à révéler', imageKey: 'monster3' },
  ],
  dungeons: [
    { name: 'Donjon à révéler', text: 'Capture et description à venir.', imageKey: 'dungeon' },
  ],
} as const;
