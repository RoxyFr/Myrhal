/**
 * Règlement. Source : salon #règlement du Discord officiel (25/11/2026).
 * Pour ajouter une section (ex. règlement en jeu), ajoute un objet dans `sections`.
 */

export const rulesIntro =
  "En rejoignant la communauté MYRHAL, tu acceptes le présent règlement ainsi que les Conditions d'utilisation et les Lignes directrices de la communauté de Discord.";

export const rulesUpdated = '2026-11-25';

export const sections = [
  {
    id: 'communaute',
    title: 'Règlement de la communauté',
    note: 'S’applique au Discord et, sauf mention contraire, au serveur de jeu.',
    rules: [
      { title: 'Respect', text: 'Sois courtois envers tous les membres. Insultes, harcèlement, discriminations et propos haineux sont interdits.' },
      { title: 'Contenu approprié', text: 'Aucun contenu NSFW, choquant, violent ou illégal, y compris dans les pseudos, avatars et statuts.' },
      { title: 'Spam et publicité', text: 'Pas de spam, de flood, de mentions abusives ni de publicité (y compris en messages privés) sans accord du staff.' },
      { title: 'Utilisation des salons', text: 'Respecte le thème de chaque salon et évite le hors-sujet.' },
      { title: 'Vie privée', text: 'Ne partage jamais tes informations personnelles ni celles d’autrui.' },
      { title: 'Triche et exploitation de bugs', text: 'Toute forme de triche est interdite. Un bug doit être signalé dans le salon de signalement des bugs, et une faille sensible par ticket.' },
      { title: 'Identité', text: 'L’usurpation d’identité d’un membre ou du staff est interdite. Les doubles comptes utilisés pour contourner une sanction le sont également.' },
      { title: 'Décisions du staff', text: 'Les décisions de l’équipe s’appliquent. Pour contester une sanction, ouvre un ticket plutôt que d’en débattre publiquement.' },
      { title: 'Langue', text: 'Le français est la langue principale du serveur.' },
    ],
  },
  {
    id: 'en-jeu',
    title: 'Règlement en jeu',
    note: 'Sera publié avant l’ouverture du serveur Minecraft.',
    rules: [] as { title: string; text: string }[],
  },
];

export const sanctions = {
  text: 'Selon la gravité et la récidive : avertissement, exclusion temporaire, expulsion ou bannissement. Le staff peut agir sur tout comportement nuisible non listé ici.',
  scale: ['Avertissement', 'Exclusion temporaire', 'Expulsion', 'Bannissement'],
  footer: 'Ce règlement peut évoluer ; toute modification importante sera annoncée.',
};
