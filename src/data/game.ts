/**
 * Contenu du jeu MYRHAL, repris du mod officiel « MMORPG Core » (OrroDator).
 * Volontairement SANS chiffres d'équilibrage (PV, dégâts, probabilités),
 * qui évoluent souvent. Mettre à jour ce fichier quand le mod change.
 */

export const weapons = [
  {
    id: 'epee', name: 'Épée', icon: 'sword', role: 'Corps à corps',
    special: 'Coup tournoyant',
    spells: [
      { name: 'Taille du rempart', text: 'Coup puissant qui touche tous les ennemis en face.' },
      { name: 'Bond du héraut', text: 'Bondit jusqu’à la cible et la ralentit à l’atterrissage.' },
      { name: 'Cri de bannière', text: 'Cri de guerre qui augmente ses dégâts et sa vitesse.' },
      { name: 'Brise-garde', text: 'Frappe qui brise l’armure de la cible.' },
      { name: 'Jugement d’acier', text: 'Saut puis impact au sol : dégâts de zone et étourdissement.' },
    ],
  },
  {
    id: 'dagues', name: 'Dagues', icon: 'dagger', role: 'Corps à corps rapide',
    special: 'Ruée',
    spells: [
      { name: 'Entaille venimeuse', text: 'Entaille qui empoisonne la cible.' },
      { name: 'Pas de l’ombre', text: 'Apparaît derrière la cible ; le coup suivant est renforcé.' },
      { name: 'Voile de cendres', text: 'Devient invisible et plus rapide, jusqu’à la prochaine attaque.' },
      { name: 'Danse des lames', text: 'Cinq coups rapides en une seconde.' },
      { name: 'Exécution', text: 'Frappe mortelle, redoutable sur une cible affaiblie.' },
    ],
  },
  {
    id: 'arc', name: 'Arc', icon: 'bow', role: 'Distance',
    special: 'Tir perçant',
    spells: [
      { name: 'Flèche de plomb', text: 'Flèche lourde qui repousse la cible.' },
      { name: 'Averse de flèches', text: 'Pluie de flèches sur la zone visée.' },
      { name: 'Roulade du rôdeur', text: 'Roulade en arrière, puis gain de vitesse.' },
      { name: 'Flèche-lierre', text: 'Flèche qui immobilise la cible.' },
      { name: 'Tempête de traits', text: 'Rafale de flèches en éventail.' },
    ],
  },
  {
    id: 'feu', name: 'Bâton de feu', icon: 'flame', role: 'Magie offensive',
    special: 'Explosion ardente',
    spells: [
      { name: 'Trait de braise', text: 'Projectile de feu qui brûle la cible.' },
      { name: 'Mur de flammes', text: 'Ligne de feu qui brûle les ennemis qui la traversent.' },
      { name: 'Combustion', text: 'Embrase la cible visée.' },
      { name: 'Égide de cendres', text: 'Bouclier de flammes qui absorbe les dégâts et brûle les assaillants.' },
      { name: 'Chute de météores', text: 'Trois météores s’abattent sur la zone visée.' },
    ],
  },
  {
    id: 'soin', name: 'Bâton de soin', icon: 'leaf', role: 'Soutien',
    special: 'Onde de soin',
    spells: [
      { name: 'Sève vivifiante', text: 'Soigne aussitôt un allié ou soi-même.' },
      { name: 'Graine de vie', text: 'Soin progressif sur un allié ou soi-même.' },
      { name: 'Racines enserrantes', text: 'Des racines immobilisent les ennemis de la zone.' },
      { name: 'Souffle purificateur', text: 'Retire les effets négatifs et soigne les alliés proches.' },
      { name: 'Sanctuaire sylvestre', text: 'Zone sacrée qui soigne les alliés et réduit leurs dégâts reçus.' },
    ],
  },
];

export const armorFamilies = [
  { family: 'Tissu', sets: ['Arcaniste', 'Mystique'], text: 'Pour les lanceurs de sorts : mana, puissance des sorts et des soins.' },
  { family: 'Cuir', sets: ['Chasseur', 'Ombrelame'], text: 'Pour les combattants agiles : vitesse, esquive et dégâts physiques.' },
  { family: 'Plaques', sets: ['Chevalier', 'Gardien'], text: 'Pour la ligne de front : défense, vie et résistance.' },
];

export const progression = {
  tiers: ['Novice', 'Apprenti', 'Artisan', 'Expert'],
  qualities: ['Médiocre', 'Moyenne', 'Bonne', 'Excellente', 'Exceptionnelle'],
  points: [
    'Le Panneau du Destin fait progresser chaque arme, pièce d’armure, outil et métier à force de pratique, du tier I jusqu’au rang Spécialiste.',
    'Maîtriser une arme débloque des titres comme « Maître d’épée » ou « Chevalier émérite ».',
    'Chaque objet a un tier (I à IV) et une qualité, qui fixent sa puissance d’objet.',
    'Plus le tier de l’arme est élevé, plus elle débloque d’emplacements de sorts.',
    'L’inventaire est limité par le poids porté plutôt que par le nombre de cases.',
    'Les sorts consomment de la mana ; vie et mana se régénèrent hors combat.',
  ],
};

export const dungeons = [
  {
    id: 'forteresse', name: 'Forteresse ensevelie', tiers: 'Tiers I à IV', imageKey: 'dungeon',
    text: 'Une forteresse engloutie où se terrent les bandits. Couloirs, poste de garde, crypte et salle du trésor, jusqu’au repaire du boss.',
    bosses: ['Capitaine des bandits', 'Sorcier de braise'],
    foes: ['Sbires à la dague', 'Sbires au bâton de feu', 'Bandits d’élite'],
  },
  {
    id: 'caverne', name: 'Cavernes des géants', tiers: 'Tiers III et IV', imageKey: 'dungeon2',
    text: 'Des cavernes immenses peuplées de géants : boyaux, campements et ossuaires mènent au Doyen.',
    bosses: ['Doyen des géants'],
    foes: ['Jeunes géants et géantes', 'Géants d’élite'],
  },
];

export const dungeonRules = [
  'Chaque donjon est généré aléatoirement : salles et disposition changent à chaque fois.',
  'Les élites ne s’engagent qu’une fois leurs sbires tombés, ou si on les attaque.',
  'Jouable seul ou en groupe : la difficulté et le butin s’adaptent au nombre de joueurs.',
  'Certains donjons sont des zones PvP où un autre camp peut venir vous envahir.',
  'Butin : pièces d’or, ressources, armes, armures, capes et sacs, et parfois une monture.',
];

export const bosses = [
  { name: 'Capitaine des bandits', where: 'Forteresse ensevelie', text: 'Chef des bandits, redoutable au corps à corps.', imageKey: 'boss' },
  { name: 'Sorcier de braise', where: 'Forteresse ensevelie', text: 'Mage de feu qui garde ses distances et frappe à coups de traits enflammés.', imageKey: 'boss2' },
  { name: 'Doyen des géants', where: 'Cavernes des géants', text: 'Le plus ancien des géants, gardien des cavernes et de leurs cristaux.', imageKey: 'boss3' },
];

export const creatures = [
  { name: 'Bandits', text: 'Armés de dagues ou de bâtons de feu. Ils ne s’en prennent qu’à ceux qui les attaquent.', imageKey: 'monster1' },
  { name: 'Géants des cavernes', text: 'Colosses qui hantent les profondeurs, des jeunes aux élites.', imageKey: 'monster2' },
  { name: 'Faune sauvage', text: 'Ours, sangliers, cerfs, loups des neiges, tigres à dents de sabre, chauves-souris géantes…', imageKey: 'monster3' },
];

export const mounts = ['Cerf de selle', 'Sanglier de selle', 'Ours de selle', 'Chauve-souris de selle'];

export const professions = {
  artisans: ['Menuisier', 'Fondeur', 'Tanneur', 'Tisserande', 'Forgeron', 'Artisane du cuir', 'Couturier-mage', 'Outilleur', 'Éleveur', 'Cuisinière'],
  gathering: ['Bois (chêne, épicéa, chêne noir, cerisier)', 'Minerais (cuivre, fer, argent, mithril)', 'Coton', 'Pêche aux bancs de poissons'],
};

export const economy = [
  'Monnaie unique : les pièces d’or.',
  'Marché commun entre joueurs : ce sont eux qui fixent les prix.',
  'Banque, coffres aléatoires de Commun à Épique.',
  'Amis et groupes pour partir à l’aventure ensemble.',
  'Titres affichés au-dessus du pseudo (Maître d’épée, Chevalier émérite…) et apparences cosmétiques.',
];

export const places = [
  { group: 'Châteaux', items: ['Château du spawn', 'Château rouge', 'Château violet', 'Château de Prisma'] },
  { group: 'Temples et merveilles', items: ['Temple Blossom', 'Temple des Cerisiers', 'Temple grec', 'Pyramide maya', 'Volcan'] },
  { group: 'Villages', items: ['Village d’hiver', 'Village rouge', 'Village de la forêt', 'Village du marais', 'Village du désert', 'Village des mangroves', 'Village des bouleaux', 'Village des bois sombres', 'Village de la jungle'] },
  { group: 'Lieux sauvages', items: ['Île du marais', 'Île aux champignons', 'Ruines des sapins', 'Ruines du désert', 'Plage', 'Fermes sauvages'] },
  { group: 'Donjons du monde', items: ['Donjon de lave', 'Donjon des sapins', 'Donjon grec'] },
];
