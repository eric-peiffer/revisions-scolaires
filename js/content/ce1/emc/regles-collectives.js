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
  q('Ton ami est au milieu de la file de la cantine et te fait signe de venir. Où te placer pour respecter ceux qui attendent ?', 'Derrière la dernière personne de la file', ['Juste derrière ton ami', 'À côté de la file, près du comptoir'],
    'Tu attends après les personnes arrivées avant toi, même quand un ami te fait signe.'),
  q('Tu as besoin de la colle d’une camarade. Que lui dire ?', 'Peux-tu me prêter ta colle, s’il te plaît ?', ['Donne ta colle !', 'Je l’ai déjà prise.'],
    'Demande poliment. Ta camarade peut accepter ou te dire non.'),
  q('Une élève arrive en classe et personne ne la connaît. Quel accueil l’aide à trouver sa place ?', 'Bonjour ! Viens, je te montre les places libres.', ['Bonjour ! On se parlera à la sortie.', 'Bonjour ! Pose ton sac à ma place et attends.'],
    'Salue-la, puis montre-lui où elle peut s’installer. Elle pourra rejoindre le groupe.'),
  q('Tu dois demander un livre à une amie sans gêner le groupe qui lit. Comment faire ?', 'M’approcher et parler doucement', ['L’appeler depuis l’autre bout de la salle', 'Faire taper les autres dans leurs mains pour qu’elle se retourne'],
    'De près, ton amie t’entend sans que les autres doivent s’arrêter de lire.'),
  q('Les élèves derrière toi ne voient plus le bas du tableau à cause de ton sac. Quelle solution laisse le tableau et le passage libres ?', 'Mettre ton sac à sa place sous ta table', ['Poser ton sac dans l’allée', 'Poser ton sac sur la table de devant'],
    'Ranger ton sac permet aux autres de bien voir.'),
  q('Tu bouscules quelqu’un sans le vouloir. Que peux-tu faire ?', 'T’excuser et demander si ça va', ['Rire de la personne', 'Lui dire que tout est de sa faute'],
    'S’excuser et prendre de ses nouvelles montre que ce qui lui arrive compte.'),
  q('La classe veut un coin lecture calme et un endroit où discuter des livres. Comment utiliser les deux espaces ?', 'Lire au coin lecture et discuter à une table éloignée', ['Discuter au coin lecture et placer les lecteurs juste à côté', 'Garder le coin lecture pour le groupe qui discute'],
    'Séparer la lecture calme et la discussion aide les deux groupes à travailler.'),
  q('Il manque des feutres pour un groupe. Quelle idée proposer ?', 'Faire circuler les pots de feutres', ['Garder tous les pots à sa table', 'Cacher les feutres qui restent'],
    'Partager le matériel aide chaque groupe à terminer son travail.'),
  q('Le robinet goutte encore longtemps après que tu l’as fermé. Quel geste aide à économiser l’eau ?', 'Signaler la fuite à un adulte de l’école', ['Mettre une serviette sous le robinet', 'Essuyer le lavabo à chaque récréation'],
    'Essuyer l’eau cache les traces sans arrêter la fuite. En prévenant un adulte, on pourra faire réparer le robinet.'),
  q('Dans ta classe, le bac à papier sert au recyclage et la poubelle grise aux autres déchets. Où jeter une vieille feuille de brouillon propre ?', 'Dans le bac à papier', ['Dans la poubelle grise', 'Dans le bac à papier seulement si la feuille est blanche'],
    'Une feuille propre va au recyclage du papier, même si on a écrit dessus.'),
  q('Il reste des feuilles utilisées d’un seul côté. Quelle idée proposer ?', 'Les garder pour les brouillons', ['Découper le côté blanc pour le jeter', 'Les jeter et prendre des feuilles neuves'],
    'Réutiliser le côté blanc évite de gaspiller du papier.'),
  q('Les livres de classe traînent après la lecture. Que proposer ?', 'Les ranger ensemble à leur place', ['Les emporter tous chez toi', 'Les empiler devant la porte'],
    'Avec chaque livre à sa place, la classe les retrouvera facilement.'),
  q('Vous pouvez déplacer une poubelle pour réduire les déchets dans la cour. Que regarder avant de choisir sa place ?', 'Où les déchets s’accumulent après la récréation', ['Où la cour est la plus grande', 'Où les bancs sont les plus près des classes'],
    'Repère les endroits où les déchets s’accumulent : tu auras un indice pour proposer une place utile.'),
  q('Deux groupes arrosent la même plante sans savoir si l’autre l’a déjà fait. Quelle règle aide ?', 'Noter le jour de chaque arrosage sur un calendrier commun', ['Arroser chaque fois qu’un groupe arrive', 'Donner un arrosoir à chaque groupe'],
    'Avec le calendrier, chaque groupe sait si la plante a déjà été arrosée. On évite de l’arroser deux fois.'),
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
].map(([label, bin, explain]) => {
  const askOwner = 'Demander l’accord de la personne à qui ça appartient';
  const sharedRule = 'Suivre la règle d’utilisation prévue pour tous';
  return {
    label, bin, explain,
    review: q(`Tu veux te servir de ceci : <b>${label}</b>. Que dois-tu faire ?`,
      bin === 'personal' ? askOwner : sharedRule,
      [bin === 'personal' ? 'L’utiliser dès que c’est ton tour, sans demander' : 'Demander à un élève comme si l’objet lui appartenait'],
      explain),
  };
});

const safety = [
  q('Le feu pour les piétons est comme sur le dessin. Que fais-tu ?', 'J’attends sur le trottoir', ['Je traverse en courant', 'Je m’avance sur la route'],
    'Le bonhomme rouge demande aux piétons d’attendre sur le trottoir.', redPedestrian),
  q('Le feu piéton passe au vert, mais une voiture approche encore. Que fais-tu ?', 'J’attends qu’elle s’arrête et je vérifie des deux côtés', ['Je traverse, le feu vert suffit', 'Je commence à traverser pour faire signe à la voiture'],
    'Même au vert, regarde des deux côtés et vérifie que tu peux traverser sans danger.'),
  q('Ton ballon roule sur la route. Tu ne vois aucune voiture. Que fais-tu ?', 'Je reste sur le trottoir et je préviens un adulte', ['Je vais le chercher vite avant qu’une voiture arrive', 'Je demande à un autre enfant de le récupérer'],
    'Reste sur le trottoir. Un ballon ne vaut pas le risque de te faire renverser.'),
  q('Où traverser la rue quand il y en a un près de toi ?', 'Au passage pour piétons', ['Entre deux voitures garées', 'Dans un virage sans visibilité'],
    'Le passage pour piétons est l’endroit prévu pour traverser. Regarde toujours des deux côtés.'),
  q('Le sol du couloir est mouillé. Que fais-tu ?', 'J’évite la flaque et je préviens un adulte', ['Je cours pour sauter par-dessus', 'J’invite les autres à glisser'],
    'On peut glisser sur le sol mouillé. Prévenir un adulte aide à éviter une chute.'),
  q('Tu vois des morceaux de verre au sol. Que fais-tu ?', 'Je garde mes distances et je préviens un adulte', ['Je les ramasse à mains nues', 'Je les donne à un camarade'],
    'Le verre cassé peut couper. Laisse un adulte s’en occuper.'),
  q('Le fil de la lampe est abîmé, mais elle s’allume encore. Que fais-tu ?', 'Je n’y touche pas et je le signale à un adulte', ['Je me sers de la lampe parce qu’elle fonctionne', 'Je répare le fil avec du ruban adhésif'],
    'Un fil abîmé peut être dangereux. Reste à distance et préviens un adulte.'),
  q('Tu vois de la fumée sortir d’une pièce où tu as laissé ton sac. Que fais-tu ?', 'Je m’éloigne et je donne l’alerte', ['J’entre juste le temps de récupérer mon sac', 'J’attends devant la porte pour voir si la fumée s’arrête'],
    'Ne t’approche pas de la fumée. Éloigne-toi et avertis un adulte tout de suite.'),
  q('Une camarade est tombée et dit qu’elle a très mal. Que fais-tu ?', 'Je préviens vite un adulte', ['Je la force à se lever', 'Je déplace sa jambe pour vérifier'],
    'Une chute peut causer une blessure. Va chercher de l’aide sans forcer la personne à bouger.'),
  q('Léa est tombée près du portail. Tu dis à un adulte : « Léa est tombée. » Quelle information dois-tu ajouter ?', 'Elle est près du portail.', ['J’étais avec mon copain.', 'Ça s’est passé pendant la récréation.'],
    'Tu as dit ce qui est arrivé. En indiquant le portail, tu aides l’adulte à trouver Léa rapidement.'),
  q('Tu vois des flammes sortir d’une maison. Tu es à l’abri et aucun adulte n’est près de toi. Qui appelles-tu ?', 'Les secours au 112', ['L’aide contre le harcèlement au 3018', 'La mairie'],
    'Le feu est un danger immédiat : appelle le 112. Le 3018 aide les jeunes face au harcèlement, même en ligne.'),
  q('Tu es devant le 8 rue des Lilas, à Tours. Tu as dit « rue des Lilas » aux secours. Qu’ajoutes-tu pour qu’ils te trouvent ?', 'Le numéro 8 et la ville de Tours', ['La couleur de ta veste', 'Le numéro 8, sans dire la ville'],
    'Donne le numéro, la rue et la ville. Si tu ne connais pas l’adresse, décris un lieu que les secours pourront trouver.'),
  q('Tu parles aux secours au téléphone. Quand raccrocher ?', 'Quand les secours te le disent', ['Avant qu’ils posent une question', 'Dès que tu as dit « allô »'],
    'Reste en ligne pour écouter leurs questions et suivre leurs consignes.'),
  q('Pourquoi faut-il laisser la ligne des secours libre quand il n’y a pas d’urgence ?', 'Pour qu’une personne en danger puisse appeler', ['Pour que le numéro soit plus facile à retenir', 'Pour que les secours ne se déplacent plus la nuit'],
    'Un appel pour rire prend du temps aux secours : pendant ce temps, une personne peut avoir vraiment besoin d’eux.'),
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
