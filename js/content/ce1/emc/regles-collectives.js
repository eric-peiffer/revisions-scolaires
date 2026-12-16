import { challenge, question as q, quiz } from './outils.js';

const redPedestrian = `<svg width="160" height="90" viewBox="0 0 160 90" role="img" aria-label="Feu piéton : le bonhomme rouge est allumé, le vert est éteint">
  <rect x="57" y="4" width="46" height="82" rx="8" fill="#222b35"/>
  <circle cx="80" cy="27" r="17" fill="#481b24"/>
  <circle cx="80" cy="19" r="4" fill="#ff606e"/>
  <path d="M80 25v9m-6-4 6-5 6 5m-6 4-4 6m4-6 4 6" fill="none" stroke="#ff606e" stroke-width="3" stroke-linecap="round"/>
  <circle cx="80" cy="64" r="17" fill="#34404d"/>
</svg>`;

const rules = [
  q('Deux élèves veulent parler en même temps. Quelle règle aide ?', 'Parler chacun son tour', ['Parler de plus en plus fort', 'Couper la parole'],
    'Quand on parle chacun son tour, on entend les idées de chaque élève.'),
  q('Il y a une file à la cantine. Où te placer ?', 'À la fin de la file', ['Juste devant le premier', 'Au milieu sans demander'],
    'Attendre son tour permet de passer dans l’ordre sans bousculer.'),
  q('Tu as besoin de la colle d’une camarade. Que lui dire ?', 'Peux-tu me prêter ta colle, s’il te plaît ?', ['Donne ta colle !', 'Je l’ai déjà prise.'],
    'Demande poliment. Ta camarade peut accepter ou te dire non.'),
  q('Que peux-tu dire en entrant dans la classe le matin ?', 'Bonjour !', ['Au revoir !', 'Poussez-vous !'],
    'Dire bonjour, c’est accueillir ceux qu’on rencontre.'),
  q('Des enfants lisent à la bibliothèque. Comment leur parler ?', 'À voix basse', ['En criant', 'En chantant très fort'],
    'Parler doucement permet aux autres de continuer leur lecture.'),
  q('Le tableau est caché par ton sac. Que faire ?', 'Mettre ton sac à sa place', ['Poser un deuxième sac sur la table', 'Dire aux autres de ne pas regarder'],
    'Ranger ton sac permet aux autres de bien voir.'),
  q('Tu bouscules quelqu’un sans le vouloir. Que peux-tu faire ?', 'T’excuser et demander si ça va', ['Rire de la personne', 'Lui dire que tout est de sa faute'],
    'S’excuser et prendre de ses nouvelles montre que ce qui lui arrive compte.'),
  q('La classe veut un coin lecture calme. Quelle règle peut aider ?', 'Lire sans gêner les autres', ['Déplacer les chaises pour faire du bruit', 'Réserver le coin à ses amis'],
    'Parler doucement aide les autres à lire. À toi : propose à voix haute une règle pour ce coin et dis à quoi elle sert.'),
  q('Il manque des feutres pour un groupe. Quelle idée proposer ?', 'Faire circuler les pots de feutres', ['Garder tous les pots à sa table', 'Cacher les feutres qui restent'],
    'Partager le matériel aide chaque groupe à terminer son travail.'),
  q('Le robinet coule encore après le lavage des mains. Que faire ?', 'Fermer le robinet', ['Le laisser ouvert', 'Ouvrir les autres robinets'],
    'Fermer l’eau quand on n’en a plus besoin évite de la gaspiller.'),
  q('Tu vois un papier par terre près d’une corbeille. Que faire ?', 'Le mettre dans la corbeille prévue', ['Le pousser sous un banc', 'Le jeter dans le jardin'],
    'Jeter le papier au bon endroit aide à garder l’espace commun propre.'),
  q('Il reste des feuilles utilisées d’un seul côté. Quelle idée proposer ?', 'Les garder pour les brouillons', ['Découper le côté blanc pour le jeter', 'Les jeter et prendre des feuilles neuves'],
    'Réutiliser le côté blanc évite de gaspiller du papier.'),
  q('Les livres de classe traînent après la lecture. Que proposer ?', 'Les ranger ensemble à leur place', ['Les emporter tous chez toi', 'Les empiler devant la porte'],
    'Avec chaque livre à sa place, la classe les retrouvera facilement.'),
  q('Tu voudrais moins de déchets dans la cour. Quelle idée partager en classe ?', 'Repérer les endroits où il manque une poubelle', ['Cacher les déchets sous les feuilles', 'Ramasser seulement quand la cour est fermée'],
    'Observer la cour permet de proposer un changement utile à tout le monde.'),
  q('Une plante pousse dans le jardin de l’école. Comment en prendre soin ?', 'Suivre les règles du jardin', ['Arracher ses feuilles', 'Marcher dessus'],
    'Les règles du jardin aident la classe à prendre soin des plantes ensemble.'),
  q('Vous n’êtes pas d’accord sur un jeu de cour. Que faire ?', 'Écouter les idées et choisir une règle ensemble', ['Laisser parler le plus bruyant', 'Changer les règles en cachette'],
    'À toi : propose à voix haute une règle pour un jeu de cour. Explique pourquoi elle aide les joueurs.'),
  q('Sami prête son ballon à la classe pour jouer. À qui appartient-il toujours ?', 'À Sami', ['À la classe', 'Au dernier enfant qui joue avec'],
    'La classe utilise le ballon, mais Sami en reste le propriétaire. On le lui rend après le jeu.'),
];

const goods = [
  ['La trousse de Sami', 'personal', 'Sami utilise sa trousse. Pour l’emprunter, demande-lui son accord.'],
  ['Le banc de la cour', 'shared', 'Le banc sert à tous les élèves. On le laisse propre.'],
  ['Le bonnet de Nora', 'personal', 'Le bonnet appartient à Nora, même si elle l’oublie en classe.'],
  ['Le ballon de la réserve de l’école', 'shared', 'Le ballon sert à plusieurs classes. On le range après le jeu.'],
  ['Le livre personnel d’Ana', 'personal', 'Le livre appartient à Ana. On lui demande avant de le prendre.'],
  ['Le dictionnaire de la classe', 'shared', 'Chacun peut s’en servir en suivant la règle de la classe.'],
  ['La gourde de Lina', 'personal', 'La gourde appartient à Lina. On ne la prend pas sans son accord.'],
  ['L’étagère de la bibliothèque scolaire', 'shared', 'L’étagère sert à toutes les classes. On y remet les livres à leur place.'],
  ['Le bracelet de Théo', 'personal', 'Le bracelet appartient à Théo, même s’il est posé sur une table de l’école.'],
  ['Le jeu de société de la classe', 'shared', 'Ce jeu sert à tout le groupe. On range toutes les pièces.'],
  ['Le vélo de Maya', 'personal', 'Maya a garé son vélo à l’école. Il lui appartient toujours.'],
  ['Le parking à vélos de l’école', 'shared', 'Le parking est prévu pour tous. On ne bloque pas l’entrée.'],
  ['Le manteau de Jules', 'personal', 'Jules utilise son manteau. Le porte-manteau, lui, sert à toute la classe.'],
  ['La table de ping-pong du parc public', 'shared', 'La table est faite pour être utilisée par tous. Chacun attend son tour.'],
  ['La peluche d’Éva', 'personal', 'La peluche est à Éva. Elle peut choisir de la prêter ou non.'],
  ['La balançoire du parc public', 'shared', 'La balançoire sert à tout le monde. On la laisse en bon état pour le suivant.'],
].map(([label, bin, explain]) => ({ label, bin, explain }));

const safety = [
  q('Le feu pour les piétons est comme sur le dessin. Que fais-tu ?', 'J’attends sur le trottoir', ['Je traverse en courant', 'Je m’avance sur la route'],
    'Le bonhomme rouge demande aux piétons d’attendre sur le trottoir.', redPedestrian),
  q('Le feu piéton passe au vert. Que fais-tu avant de traverser ?', 'Je regarde si les véhicules sont arrêtés', ['Je cours sans regarder', 'Je traverse en tournant le dos à la route'],
    'Même au vert, regarde des deux côtés et vérifie que tu peux traverser sans danger.'),
  q('Ton ballon roule sur la route. Que fais-tu ?', 'Je reste sur le trottoir et je préviens un adulte', ['Je cours tout de suite derrière lui', 'Je ferme les yeux et je traverse'],
    'Reste sur le trottoir. Un ballon ne vaut pas le risque de te faire renverser.'),
  q('Où traverser la rue quand il y en a un près de toi ?', 'Au passage pour piétons', ['Entre deux voitures garées', 'Dans un virage sans visibilité'],
    'Le passage pour piétons est l’endroit prévu pour traverser. Regarde toujours des deux côtés.'),
  q('Le sol du couloir est mouillé. Que fais-tu ?', 'J’évite la flaque et je préviens un adulte', ['Je cours pour sauter par-dessus', 'J’invite les autres à glisser'],
    'On peut glisser sur le sol mouillé. Prévenir un adulte aide à éviter une chute.'),
  q('Tu vois des morceaux de verre au sol. Que fais-tu ?', 'Je garde mes distances et je préviens un adulte', ['Je les ramasse à mains nues', 'Je les donne à un camarade'],
    'Le verre cassé peut couper. Laisse un adulte s’en occuper.'),
  q('Un fil électrique est abîmé. Que fais-tu ?', 'Je n’y touche pas et je le signale à un adulte', ['Je le touche pour essayer', 'Je verse de l’eau dessus'],
    'Un fil abîmé peut être dangereux. Reste à distance et préviens un adulte.'),
  q('Tu vois de la fumée sortir d’une pièce. Que fais-tu ?', 'Je m’éloigne et je donne l’alerte', ['J’entre pour chercher la cause', 'Je me cache dans la pièce'],
    'Ne t’approche pas de la fumée. Éloigne-toi et avertis un adulte tout de suite.'),
  q('Une camarade est tombée et dit qu’elle a très mal. Que fais-tu ?', 'Je préviens vite un adulte', ['Je la force à se lever', 'Je déplace sa jambe pour vérifier'],
    'Une chute peut causer une blessure. Va chercher de l’aide sans forcer la personne à bouger.'),
  q('Léa est tombée près du portail. Quelle phrase dit à un adulte où et ce qui s’est passé ?', 'Léa est tombée près du portail.', ['Léa est tombée à la récré.', 'Léa est près du portail.'],
    'L’adulte doit savoir où trouver Léa et comprendre ce qui lui est arrivé.'),
  q('Tu vois des flammes sortir d’une maison. Tu es à l’abri et aucun adulte n’est près de toi. Qui appelles-tu ?', 'Les secours au 112', ['L’aide contre le harcèlement au 3018', 'La mairie'],
    'Le feu est un danger immédiat : appelle le 112. Le 3018 aide les jeunes face au harcèlement, même en ligne.'),
  q('Tu es au 8 rue des Lilas, à Tours. Les secours te demandent où tu es. Que réponds-tu ?', '8 rue des Lilas, à Tours.', ['À Tours.', 'Rue des Lilas.'],
    'Donne l’adresse complète si tu la connais. Sinon, décris un lieu proche que les secours pourront trouver.'),
  q('Tu parles aux secours au téléphone. Quand raccrocher ?', 'Quand les secours te le disent', ['Avant qu’ils posent une question', 'Dès que tu as dit « allô »'],
    'Reste en ligne pour écouter leurs questions et suivre leurs consignes.'),
  q('Un ami veut appeler les secours pour rire. Qu’en penses-tu ?', 'On garde ce numéro pour les urgences', ['On peut l’appeler pour jouer', 'On appelle pour tester chaque jour'],
    'Un appel pour rire peut empêcher les secours d’aider une personne en danger.'),
  q('Un chemin est barré par un ruban de chantier. Que faire ?', 'Prendre le chemin autorisé', ['Passer sous le ruban', 'Enlever le ruban pour ouvrir le passage'],
    'Le ruban empêche d’entrer dans un endroit qui peut être dangereux.'),
];

const lessons = [
  quiz('ce1-e2-regles', 'Les règles qui nous aident', 'chat', rules),
  {
    id: 'ce1-e2-biens', title: 'À chacun, à tous', icon: 'basket', engine: 'sort', topic: 'Biens personnels et biens collectifs',
    params: {
      prompt: 'Réservé à une personne ou utilisé par le groupe ?',
      bins: [
        { id: 'personal', label: 'Pour une personne', icon: '👤' },
        { id: 'shared', label: 'Pour le groupe', icon: '👥' },
      ],
      items: goods, perRound: 5,
    },
  },
  quiz('ce1-e2-securite', 'Éviter le danger et alerter', 'shield', safety),
];

export default {
  id: 'ce1-e2', subject: 'emc', title: 'Les règles de la vie ensemble', short: 'Nos règles', icon: 'school',
  lessons: [...lessons, challenge('ce1-e2-defi', 'Règles collectives et prise d’initiative', lessons)],
};
