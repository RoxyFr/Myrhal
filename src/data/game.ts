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
    variant: {
      name: 'Épée de duel', special: 'Estoc',
      spells: [
        { name: 'Parade', text: 'Garde haute : bloque le prochain coup reçu et riposte.' },
        { name: 'Marque du duel', text: 'Désigne la cible, qui prend plus de dégâts de ta part.' },
        { name: 'Défi du champion', text: 'Trois estocs ; le dernier, en grande fente, étourdit.' },
      ],
    },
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
    variant: {
      name: 'Dagues crochues', special: 'Crochet',
      spells: [
        { name: 'Lacération', text: 'Deux entailles, puis la cible saigne.' },
        { name: 'Tendons tranchés', text: 'Fente basse : la cible est immobilisée et saigne.' },
        { name: 'Hémorragie', text: 'Fait éclater les saignements de la cible et l’immobilise.' },
      ],
    },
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
    variant: {
      name: 'Arc long', special: 'Tir chargé',
      spells: [
        { name: 'Visée', text: 'La prochaine flèche frappe plus fort.' },
        { name: 'Flèche sifflante', text: 'La cible touchée inflige moins de dégâts.' },
        { name: 'Trait du chasseur', text: 'Longue charge, puis un trait qui traverse toutes les créatures alignées.' },
      ],
    },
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
    variant: {
      name: 'Bâton de braise', special: 'Dard ardent',
      spells: [
        { name: 'Attisement', text: 'Ravive les brûlures, ou enflamme la cible.' },
        { name: 'Recul incandescent', text: 'Une onde brûlante repousse les ennemis proches.' },
        { name: 'Pilier de flammes', text: 'Une colonne de flammes jaillit sous la cible.' },
      ],
    },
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
    variant: {
      name: 'Bâton d’épines', special: 'Ronce vampirique',
      spells: [
        { name: 'Sève épineuse', text: 'Soigne un allié ; ceux qui le frappent se piquent.' },
        { name: 'Floraison toxique', text: 'Nuage toxique pour les ennemis, soin pour les alliés.' },
        { name: 'Cœur de la forêt', text: 'Mur de ronces : soigne les alliés, empoisonne et ralentit les ennemis.' },
      ],
    },
  },
  {
    id: 'gantelets', name: 'Gantelets de fer', icon: 'shield', role: 'Corps à corps, aux poings',
    special: 'Enchaînement',
    spells: [
      { name: 'Direct éclair', text: 'Petit bond en avant, puis un direct à l’arrivée.' },
      { name: 'Uppercut', text: 'Soulève la cible et l’étourdit.' },
      { name: 'Garde de fer', text: 'Une aura d’acier réduit les dégâts reçus.' },
      { name: 'Ruée', text: 'Bondit sur la cible ; le poing s’abat et étourdit autour.' },
      { name: 'Pluie de poings', text: 'Huit coups en deux secondes, puis un uppercut qui étourdit.' },
    ],
    variant: {
      name: 'Gantelets de siège', special: 'Coup chargé',
      spells: [
        { name: 'Coup d’épaule', text: 'Course épaule en avant qui projette la première cible.' },
        { name: 'Onde de choc', text: 'Les poings frappent le sol : une onde repousse tout autour.' },
        { name: 'Poing du titan', text: 'Longue charge, puis un coup qui projette la cible très loin.' },
      ],
    },
  },
  {
    id: 'totem', name: 'Bâton totémique', icon: 'paw', role: 'Change-forme',
    special: 'Trait d’esprit',
    spells: [
      { name: 'Esprit sauvage', text: 'Un esprit sauvage file vers la cible.' },
      { name: 'Marque sauvage', text: 'La cible subit des dégâts sur la durée.' },
      { name: 'Écorce', text: 'Une écorce couvre le corps et absorbe des dégâts.' },
      { name: 'Totem de vigueur', text: 'Un totem qui soigne ceux qui l’entourent.' },
      { name: 'Forme d’ours', text: 'Devient un ours, plus résistant mais plus lent, avec quatre sorts d’ours.' },
    ],
    variant: {
      name: 'Bâton de la meute', special: 'Croc d’esprit',
      spells: [
        { name: 'Lune pâle', text: 'Soi et les alliés proches courent plus vite.' },
        { name: 'Hurlement de la meute', text: 'Blesse et ralentit les ennemis proches.' },
        { name: 'Forme de loup', text: 'Devient un loup, plus rapide mais plus fragile, avec quatre sorts de loup.' },
      ],
    },
  },
];

export const armorFamilies = [
  { family: 'Tissu', sets: ['Arcaniste', 'Mystique'], text: 'Pour les lanceurs de sorts : mana, puissance des sorts et des soins.' },
  { family: 'Cuir', sets: ['Chasseur', 'Ombrelame'], text: 'Pour les combattants agiles : vitesse, esquive et dégâts physiques.' },
  { family: 'Plaques', sets: ['Chevalier', 'Gardien'], text: 'Pour la ligne de front : défense, vie et résistance.' },
  { family: 'Récolte', sets: ['Bûcheron', 'Mineur', 'Cueilleur', 'Dépeceur'], text: 'Tenues de récolte, dès le tier II : plus de ressources, matériaux bruts plus légers et récolte plus rapide avec la tenue complète.' },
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
    'L’équipement s’use avec le temps et se répare chez l’outilleur.',
    'Le journal de progression propose des missions (combat, donjons, récolte, pêche, artisanat, exploration, PvP), récompensées en pièces, coffres, titres et apparences, ainsi qu’un défi du mois.',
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
  {
    id: 'chateau', name: 'Château des Ossements', tiers: 'Tiers I à IV', imageKey: 'dungeon3',
    text: 'Un château peuplé de squelettes : galeries, escaliers, corps de garde et chapelle, jusqu’au boss.',
    bosses: ['Le Roi déchu', 'La Liche'],
    foes: ['Squelettes soldats et archers', 'Chevaliers squelettes', 'Archers squelettes d’élite', 'Chauves-souris du château'],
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
  { name: 'Le Roi déchu', where: 'Château des Ossements', text: 'L’un des deux maîtres du Château des Ossements, à la tête de ses squelettes.', imageKey: 'boss4' },
  { name: 'La Liche', where: 'Château des Ossements', text: 'L’autre maître du Château des Ossements, qui attend les aventuriers au bout de la chapelle.', imageKey: 'boss5' },
];

export const creatures = [
  { name: 'Bandits', text: 'Armés de dagues ou de bâtons de feu. Ils ne s’en prennent qu’à ceux qui les attaquent.', imageKey: 'monster1' },
  { name: 'Géants des cavernes', text: 'Colosses qui hantent les profondeurs, des jeunes aux élites.', imageKey: 'monster2' },
  { name: 'Faune sauvage', text: 'Ours, sangliers, cerfs, loups des neiges, tigres à dents de sabre, chauves-souris géantes…', imageKey: 'monster3' },
];

export const mounts = ['Cerf de selle', 'Sanglier de selle', 'Ours de selle', 'Loup de selle', 'Chauve-souris de selle'];

export const professions = {
  artisans: ['Menuisier', 'Fondeur', 'Tanneur', 'Tisserande', 'Forgeron', 'Artisane du cuir', 'Couturier-mage', 'Outilleur', 'Éleveur', 'Cuisinière'],
  gathering: ['Bois (chêne, épicéa, chêne noir, cerisier)', 'Minerais (cuivre, fer, argent, mithril)', 'Coton', 'Pêche aux bancs de poissons'],
};

export const economy = [
  'Monnaie unique : les pièces d’or.',
  'Marché commun entre joueurs : ce sont eux qui fixent les prix.',
  'Banque, coffres aléatoires de Commun à Épique.',
  'Amis et groupes pour partir à l’aventure ensemble.',
  'Le monde est découpé en zones : villes, zones PvE et zones PvP.',
  'Titres affichés au-dessus du pseudo (Maître d’épée, Chevalier émérite…) et apparences cosmétiques.',
];

export const places = [
  { group: 'Tutoriel', items: ['Île de Havrebrume'] },
  { group: 'Châteaux', items: ['Château du spawn', 'Château rouge', 'Château violet', 'Château de Prisma'] },
  { group: 'Temples et merveilles', items: ['Temple Blossom', 'Temple des Cerisiers', 'Temple grec', 'Pyramide maya', 'Volcan'] },
  { group: 'Villages', items: ['Village d’hiver', 'Village rouge', 'Village de la forêt', 'Village du marais', 'Village du désert', 'Village des mangroves', 'Village des bouleaux', 'Village des bois sombres', 'Village de la jungle'] },
  { group: 'Lieux sauvages', items: ['Île du marais', 'Île aux champignons', 'Ruines des sapins', 'Ruines du désert', 'Plage', 'Fermes sauvages'] },
  { group: 'Donjons du monde', items: ['Donjon de lave', 'Donjon des sapins', 'Donjon grec'] },
];
