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
    "Ces systèmes sont en développement : aucun n'est encore disponible et leur contenu final peut évoluer. Seules les informations publiées officiellement par l'équipe font foi.",
};

/**
 * Systèmes en cours de conception (annoncés officiellement).
 * `status` : 'conception' | 'developpement' | 'beta' | 'disponible'
 */
export const systems = [
  { id: 'classes', name: 'Classes', icon: 'shield', status: 'conception',
    text: 'Choisir sa voie et la faire évoluer au fil de l’aventure.', provisoire: true },
  { id: 'competences', name: 'Compétences', icon: 'spark', status: 'conception',
    text: 'Des capacités à débloquer et à combiner pour forger son style de jeu.', provisoire: true },
  { id: 'equipement', name: 'Équipement', icon: 'sword', status: 'conception',
    text: 'Armes, armures et objets rares à trouver, gagner ou fabriquer.', provisoire: true },
  { id: 'artisanat', name: 'Artisanat', icon: 'anvil', status: 'conception',
    text: 'Récolter, transformer et créer ce dont les aventuriers ont besoin.', provisoire: true },
  { id: 'quetes', name: 'Quêtes', icon: 'scroll', status: 'conception',
    text: 'Des missions qui racontent le monde et font avancer les personnages.', provisoire: true },
  { id: 'donjons', name: 'Donjons et boss', icon: 'skull', status: 'conception',
    text: 'Des lieux dangereux à affronter seul ou en groupe, gardés par des boss.', provisoire: true },
  { id: 'economie', name: 'Économie', icon: 'coin', status: 'conception',
    text: 'Commerce entre joueurs et valeur des ressources au cœur du monde.', provisoire: true },
  { id: 'exploration', name: 'Exploration', icon: 'compass', status: 'conception',
    text: 'Des terres à parcourir, des secrets à découvrir.', provisoire: true },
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
  { step: 'Phase de bêta-test', state: 'a-venir', text: 'Des bêta-testeurs sélectionnés testeront le mod avant l’ouverture.' },
  { step: 'Ouverture publique du serveur', state: 'a-venir', text: 'L’adresse, la version et les modalités d’accès seront annoncées sur Discord.' },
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
