/**
 * FAQ. Les réponses reprennent les informations officielles publiées sur Discord.
 * Ajoute une question : { q: '…', a: '…' } dans la bonne catégorie.
 * Le texte de `a` accepte du HTML simple (<a>, <strong>).
 */

export const faq = [
  {
    id: 'general',
    title: 'Le projet',
    items: [
      { q: 'Qu’est-ce que MYRHAL ?', a: 'Un futur serveur Minecraft orienté jeu de rôle, dans un univers médiéval-fantastique inspiré des RPG et des MMORPG. Il repose sur un mod personnalisé développé spécialement pour le projet.' },
      { q: 'Le serveur est-il ouvert ?', a: 'Le serveur est en bêta fermée : seuls les bêta-testeurs sélectionnés peuvent jouer, uniquement depuis le launcher. Aucune date d’ouverture publique n’est fixée pour le moment.' },
      { q: 'Quels systèmes de jeu y a-t-il ?', a: 'Sept familles d’armes en deux versions avec leurs sorts, six spécialisations d’armure et quatre tenues de récolte, une progression par la pratique (le Panneau du Destin), dix métiers d’artisan, la récolte et la pêche, des donjons aléatoires avec leurs boss, des montures, un journal de progression, un marché entre joueurs et une carte du monde à explorer. Les quêtes sont encore en conception. Tout est jouable en bêta fermée et peut encore évoluer. Le détail est sur la <a href="{base}serveur/">page Le serveur</a>.' },
      { q: 'Y a-t-il un secret caché sur le site ?', a: 'Oui : un message vidéo de l’équipe, réservé aux curieux. Depuis un ordinateur, tape <strong>R I C K</strong> au clavier sur n’importe quelle page pour le découvrir.' },
      { q: 'Où suivre l’avancement ?', a: 'Sur le <a href="{discord}">Discord officiel</a> (salons actualités-développement, roadmap et changelog) et dans les <a href="{base}actualites/">actualités du site</a>.' },
    ],
  },
  {
    id: 'jouer',
    title: 'Jouer',
    items: [
      { q: 'Comment rejoindre le serveur ?', a: 'Via le launcher officiel MYRHAL, qui installe automatiquement le mod. Il est disponible pour Windows, macOS et Linux sur la <a href="{base}telechargement/">page Téléchargement</a>.' },
      { q: 'Quelle version de Minecraft faut-il ?', a: 'MYRHAL tourne en Minecraft 26.3 avec Fabric. Le launcher officiel installe tout automatiquement : rien à configurer. On rejoint le serveur uniquement depuis le launcher : aucune adresse à saisir.' },
      { q: 'Le launcher est-il disponible sur Mac ?', a: 'Oui. Un seul fichier .dmg fonctionne sur tous les Mac, Intel comme Apple Silicon (M1, M2, M3…). Ouvre le .dmg et glisse MYRHAL Launcher dans Applications. Au premier lancement, va dans Réglages Système › Confidentialité et sécurité, puis clique sur « Ouvrir quand même ».' },
      { q: 'Faut-il un compte Minecraft officiel ?', a: 'Oui : connecte-toi dans le launcher avec le compte Microsoft qui possède Minecraft Java Edition. Le launcher installe ensuite Minecraft, Java et les mods tout seul.' },
      { q: 'Windows affiche « Windows a protégé votre ordinateur », que faire ?', a: 'C’est normal pour un nouveau logiciel. Clique sur « Informations complémentaires », puis sur « Exécuter quand même ».' },
      { q: 'Comment mettre à jour le launcher ?', a: 'Sur Windows et Linux, le launcher se met à jour tout seul. Sur Mac, il te propose la nouvelle version quand elle sort : télécharge-la depuis la <a href="{base}telechargement/">page Téléchargement</a>.' },
    ],
  },
  {
    id: 'beta',
    title: 'Bêta-test',
    items: [
      { q: 'Comment devenir bêta-testeur ?', a: 'Les modalités d’inscription seront annoncées sur Discord. Les bêta-testeurs sélectionnés recevront le rôle Bêta-testeur et l’accès à un salon dédié avec l’équipe de développement.' },
      { q: 'Qu’attend-on des bêta-testeurs ?', a: 'Du sérieux, des retours détaillés et le respect de la confidentialité des contenus testés.' },
    ],
  },
  {
    id: 'communaute',
    title: 'Communauté et support',
    items: [
      { q: 'Comment contacter le staff ?', a: 'Ouvre un ticket sur Discord : un salon privé est créé, visible uniquement par toi et le staff. Voir le <a href="{base}aide/">centre d’aide</a>.' },
      { q: 'Comment rejoindre l’équipe ?', a: 'Ouvre un ticket « Candidature au staff » sur Discord avec ton profil, ton expérience et tes disponibilités. Postes recherchés : Helpers et Modérateurs, Développeurs, Créateurs de contenu.' },
      { q: 'J’ai trouvé un bug, que faire ?', a: 'Signale-le dans le forum de signalement des bugs sur Discord. Pour une faille sensible, passe par un ticket.' },
    ],
  },
];
