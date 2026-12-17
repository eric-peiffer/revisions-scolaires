import { chapter, lesson, question } from '../outils.js';
import { conduiteDanse, couloirs } from './ateliers.js';

const subject = 'eps';

const performance = [
  question('Pour une course de 8 minutes, Sam passe de 1 400 m à 1 520 m dans les mêmes conditions. Quel progrès mesure-t-il ?',
    '120 m de plus', ['20 m de plus', '120 secondes de moins'],
    'La durée reste identique ; on compare les distances : 1 520 − 1 400 = 120 m.'),
  question('En course, Noa fait son premier tour en 52 s, puis ses deux suivants en 75 s chacun. Son objectif est de courir à allure régulière. Sur quoi peut-il agir ?',
    'Partir moins vite pour rapprocher les temps au tour', ['Partir encore plus vite pour augmenter l’écart', 'Ignorer les temps intermédiaires et regarder seulement le classement'],
    'À distance égale, un temps plus court correspond à une allure plus rapide. Les temps au tour permettent de repérer un départ trop rapide pour l’objectif fixé.'),
  question('Deux élèves comparent leurs chronos sur 50 m. Le premier part arrêté ; le second débute déjà lancé. Pourquoi recommencer avec le même type de départ ?',
    'Pour comparer les temps dans des conditions similaires', ['Pour que le chronomètre mesure une distance', 'Pour que les deux courent nécessairement à la même vitesse'],
    'L’élan peut influencer le temps indépendamment des progrès. Un départ identique rend la comparaison plus pertinente.'),
  question('Au saut en longueur, on mesure de la ligne d’appel à la trace la plus proche. Les talons laissent une trace à 2,35 m ; une main touche le sable à 2,10 m. Quelle distance noter ?',
    '2,10 m', ['2,35 m', '0,25 m'],
    'La main a laissé la trace la plus proche de la ligne. Ce n’est pas toujours la trace des pieds qui compte.'),
];

const mesure = {
  prompt: 'Classe les actions : préparer l’essai, relever une donnée ou analyser le résultat.',
  recallPrompt: 'Cette action sert-elle à préparer l’essai, à relever une donnée ou à analyser le résultat ?',
  bins: [
    { id: 'preparer', label: 'Préparer l’essai' },
    { id: 'mesurer', label: 'Relever une donnée' },
    { id: 'analyser', label: 'Analyser le résultat' },
  ],
  items: [
    { label: 'En relais, convenir du signal de départ avec le chronométreur avant l’essai.', bin: 'preparer', explain: 'Un signal commun fixe le moment où démarre la mesure.' },
    { label: 'À l’arrivée du relais, lire le chronomètre et inscrire le temps obtenu.', bin: 'mesurer', explain: 'Lire puis noter le temps conserve la mesure brute pour la comparaison.' },
    { label: 'Comparer deux temps de relais et calculer le nombre de secondes gagnées.', bin: 'analyser', explain: 'Calculer un écart transforme deux mesures en information sur l’évolution du résultat.' },
    { label: 'Compter et noter les tours terminés à la fin d’une course de durée fixe.', bin: 'mesurer', explain: 'Le nombre de tours terminés est une donnée brute. Il peut ensuite servir à estimer une distance.' },
  ],
  perRound: 4,
};

const orientation = [
  question('En orientation, le trait direct vers la balise coupe une zone interdite sur la carte de la séance. Un chemin autorisé la contourne. Quel itinéraire choisir ?',
    'Le chemin autorisé qui fait le détour', ['Le trait direct si la balise est visible', 'Le bord intérieur de la zone interdite si personne ne s’y trouve'],
    'Une limite du parcours reste valable même si un raccourci paraît facile. Le meilleur trajet est choisi parmi les trajets autorisés.'),
  question('La balise est dessinée près du deuxième carrefour après le départ. Tu arrives à un premier croisement. Quel repère t’aide à poursuivre ?',
    'Repérer ce croisement sur la carte puis compter le prochain', ['Quitter aussitôt le chemin pour fouiller le terrain', 'Suivre la direction prise par un autre groupe'],
    'Les carrefours sont des points de repère : en les identifiant dans l’ordre, tu réduis le risque de chercher au mauvais endroit.'),
  question('Ton groupe vient de passer une bifurcation. Le chemin continue, mais ni la rivière ni la montée attendues n’apparaissent. Quel constat doit te faire interrompre la recherche et appliquer les consignes de la séance ?',
    'Deux repères prévus manquent : le groupe ne peut plus confirmer sa position.', ['Le groupe met un peu plus de temps que prévu sur le chemin.', 'La balise n’est pas encore visible depuis la bifurcation.'],
    'Ne pas voir immédiatement la balise peut être normal. Si plusieurs repères attendus ne correspondent plus, le groupe s’arrête, reste ensemble et suit le protocole convenu.'),
  question('Le chemin autorisé le plus court traverse une pente devenue glissante. Un second chemin est plus long et moins pentu. Que prends-tu en compte pour choisir ?',
    'L’état du terrain et la facilité de progresser, en plus de la distance', ['La distance seule, puisqu’elle ne dépend pas de la météo', 'La position du groupe qui court devant'],
    'S’adapter au milieu consiste à tenir compte des conditions réelles. Un trajet plus long peut être plus sûr et plus facile à suivre.'),
];

const parcours = [
  {
    title: 'Orienter la carte au départ à partir d’un chemin',
    steps: [
      'Repérer son point de départ sur la carte',
      'Identifier le chemin qui part de ce point et retrouver son tracé sur la carte',
      'Tourner la carte pour faire coïncider le sens du tracé avec celui du chemin',
    ],
    explain: 'Une carte orientée met les directions du terrain et celles du dessin en correspondance.',
    recall: question('Tu as repéré le départ et le chemin qui en part. Sur le terrain, ce chemin part vers ta gauche, alors que le trait monte sur ta carte. Comment orienter la carte ?',
      'La tourner jusqu’à ce que le trait parte aussi vers la gauche.', ['La garder immobile et partir droit devant.', 'La tourner pour placer le trait vers la droite.'],
      'À partir du départ, le tracé doit suivre la même direction que le chemin réel.'),
  },
  {
    title: 'Préparer un trajet autorisé jusqu’à une balise',
    steps: [
      'Repérer la balise demandée sur la carte',
      'Choisir un itinéraire autorisé et repérer ses carrefours',
      'Pendant le trajet, vérifier chaque carrefour rencontré',
    ],
    explain: 'Les repères choisis avant le départ servent à vérifier sa position pendant le déplacement.',
    recall: question('Ton trajet doit tourner au deuxième carrefour. Tu viens d’en passer un et tu vois déjà la balise derrière une zone interdite. Quel repère guide la suite ?',
      'Le deuxième carrefour sur le chemin autorisé.', ['La ligne droite vers la balise.', 'Le bord le plus proche de la zone interdite.'],
      'Voir la balise ne change pas le trajet prévu. Le deuxième carrefour donne un point précis pour changer de direction sans couper la zone.'),
  },
];

const prestation = [
  question('Dans une danse à trois, chacun répète le même geste quand le précédent finit. Quel effet cette organisation crée-t-elle ?',
    'Une succession de gestes qui se transmettent', ['Un unisson où chacun bouge en même temps', 'Une immobilité de tout le groupe'],
    'Le décalage donne l’impression que le geste passe d’une personne à l’autre. En unisson, les gestes auraient lieu en même temps.'),
  question('Le groupe veut que le public repère clairement la fin de la danse. Quel choix peut rendre la conclusion lisible ?',
    'Tenir brièvement la dernière position commune', ['Continuer à se déplacer sans repère', 'Quitter l’espace de jeu à différents moments sans transition'],
    'Une position finale tenue fait apparaître un arrêt volontaire et marque la fin de la composition.'),
  question('Dans une séance d’acrosport, la figure prévue dépasse le niveau maîtrisé par le groupe. Que faire ?',
    'Demander à l’enseignant une figure adaptée et suivre ses consignes', ['Essayer la figure plus vite pour réduire l’effort', 'La tester dans un coin libre sans prévenir'],
    'La réussite inclut la maîtrise et la sécurité. L’enseignant adapte la figure et fixe les conditions de pratique.'),
  question('Après une prestation, quel commentaire d’observateur donne au groupe un repère concret ?',
    '« La deuxième transition est hésitante : deux personnes attendent avant de repartir. »',
    ['« Je préfère les danses rapides. »', '« Le groupe a choisi la salle de sport. »'],
    'Un retour utile indique où et quoi observer. Le groupe peut ensuite répéter cette transition et vérifier si elle devient plus fluide.'),
];

const choregraphie = {
  title: 'Répéter une courte composition de danse',
  source: 'Situation de travail en EPS.',
  text: 'Quatre élèves préparent une danse sur le thème du vent. Au début, chacun fait le même geste au même moment. Ensuite, les élèves traversent l’espace en diagonale, deux par deux. Lors du premier essai, le second duo démarre trop tôt et croise le premier. Un élève observateur propose un repère pour les départs.',
  questions: [
    question('Au début, un duo arrive à faire le même geste que l’autre, mais avec un temps de retard. Quel réglage rétablit l’unisson ?',
      'Les deux duos déclenchent le geste au même signal.', ['Le duo en retard change le geste mais conserve son départ.', 'Le second duo attend la fin du premier pour commencer.'],
      'L’unisson exige le même geste au même moment. Un signal commun aide à synchroniser le départ.'),
    question('Quel repère peut aider le second duo à démarrer au bon moment ?',
      'Attendre que le premier duo ait libéré toute la diagonale',
      ['Démarrer dès que le premier duo se met en mouvement', 'Choisir chacun son moment sans regarder la trajectoire'],
      'Un repère de position en commun rend la transition reproductible et aide à éviter le croisement.'),
    question('Quel changement propose une variation lisible sur le thème du vent tout en gardant la première partie reconnaissable ?',
      'Reprendre le même geste en changeant progressivement sa vitesse', ['Remplacer chaque geste sans conserver de motif', 'Changer le titre sans modifier les gestes'],
      'Un geste repris reste identifiable. En modifiant sa vitesse, on peut par exemple passer d’un mouvement doux à une rafale.'),
  ],
};

const opposition = [
  question('En badminton, ton adversaire reste près du filet après son dernier coup. Quelle zone libre peux-tu chercher si tu maîtrises le geste ?',
    'Le fond du terrain', ['La zone où l’adversaire se tient déjà', 'L’extérieur des limites du terrain'],
    'Jouer dans l’espace libre éloigne l’adversaire de sa position actuelle. Le coup doit rester dans les limites du terrain.'),
  question('En jeu collectif, deux défenseurs bloquent l’axe central. Ta partenaire est libre sur un côté. Quel choix peut aider à progresser ?',
    'Faire une passe vers le côté libre', ['Forcer le passage dans l’axe fermé', 'Passer vers une partenaire cachée derrière un défenseur'],
    'Écarter le jeu utilise la largeur du terrain et oblige la défense à se déplacer.'),
  question('Ton équipe vient de perdre le ballon. Quel changement de rôle faut-il faire immédiatement dans le jeu ?',
    'Se replacer pour défendre ou gêner la progression adverse dans les règles',
    ['Rester en position de tir sans suivre le jeu', 'Contester la perte de balle pendant que le jeu continue'],
    'La perte de possession fait passer de l’attaque à la défense. Se replacer ferme des espaces au lieu de laisser l’adversaire avancer librement.'),
  question('L’arbitre de la séance siffle une sortie contestée. Quel comportement aide à reprendre le jeu ?',
    'Respecter la décision et demander une explication au moment prévu', ['Relancer le jeu avant le signal', 'Arrêter de jouer jusqu’à ce que sa propre équipe soit d’accord'],
    'Le rôle de l’arbitre est de faire appliquer les règles communes. Un échange posé peut ensuite aider à comprendre la décision.'),
];

const jeuCollectif = {
  title: 'Soutenir le porteur du ballon',
  source: 'Situation aménagée : jeu collectif à trois contre trois.',
  text: 'Dans ce jeu, le porteur ne peut pas se déplacer avec le ballon. Il peut passer à un partenaire ou tirer. Près de la cible, un défenseur bloque son tir. Lina, sa partenaire sans ballon, est cachée derrière un autre défenseur. Un observateur note les passes réussies et les pertes de balle.',
  questions: [
    question('Quel déplacement de Lina peut ouvrir une solution de passe ?',
      'Sortir de l’alignement avec le défenseur pour être visible du porteur', ['Rester derrière le défenseur', 'Se placer dans la même direction que le défenseur qui bloque le tir'],
      'Se <b>démarquer</b>, c’est se rendre disponible. Un couloir de passe dégagé permet au porteur d’atteindre sa partenaire.'),
    question('Si Lina se libère sur un côté et que le tir reste bloqué, quelle décision respecte les règles de ce jeu ?',
      'Passer le ballon à Lina', ['Courir avec le ballon autour du défenseur', 'Sortir du terrain avec le ballon pour contourner la défense'],
      'Dans cette situation aménagée, la passe permet de continuer à jouer sans déplacement du porteur.'),
    question('Avant le changement de placement, 6 passes sur 10 réussissent. Après, 12 sur 20 réussissent. La part des passes réussies a-t-elle augmenté ?',
      'Non, la part reste la même.', ['Oui, elle double.', 'Non, elle diminue.'],
      '12 sur 20 se simplifie en 6 sur 10 : la part reste à 60 %. On a réussi plus de passes, mais on en a aussi tenté davantage.'),
  ],
};

export default [
  chapter(subject, 'eps-performance', 'Produire une performance mesurable', 'EPS 1', [
    lesson('eps-performance-comparaison', 'Comparer des essais et régler son allure', 'clock', 'quiz', { questions: performance, count: 4 }),
    lesson('eps-performance-observation', 'Préparer, mesurer, analyser', 'shapes', 'sort', mesure),
  ], 'Exemples : course, relais et saut. En EPS, l’enseignant fixe la durée, les conditions des essais et les règles de mesure. Le jeu ne mesure aucune performance physique.'),
  chapter(subject, 'eps-deplacements', 'Adapter ses déplacements au milieu', 'EPS 2', [
    lesson('eps-deplacements-choix', 'Choisir un itinéraire en orientation', 'eye', 'quiz', { questions: orientation, count: 4 }),
    lesson('eps-deplacements-reperes', 'Ordonner ses repères sur le parcours', 'shapes', 'order', { sequences: parcours, count: 2 }),
  ], 'Exemple : course d’orientation en zone délimitée. L’enseignant fixe les limites, les conditions de déplacement et le protocole de la séance. Les exercices sur écran ne valident pas l’autonomie en extérieur.'),
  chapter(subject, 'eps-prestation', 'Composer une prestation artistique ou acrobatique', 'EPS 3', [
    lesson('eps-prestation-composition', 'Composer, montrer, observer', 'eye', 'quiz', { questions: prestation, count: 4 }),
    lesson('eps-prestation-danse', 'Analyser une répétition de danse', 'file', 'doc', { docs: [choregraphie], count: 1 }),
  ], 'Exemples : danse et acrosport. En séance encadrée, l’enseignant choisit les figures, le matériel et les conditions de sécurité. Le jeu aide à observer et ne valide pas l’exécution des figures.', [
    lesson('eps-prestation-conduite', 'Établir la conduite d’une danse', 'music', 'order', { sequences: conduiteDanse }),
  ]),
  chapter(subject, 'eps-opposition', 'Conduire un affrontement individuel ou collectif', 'EPS 4', [
    lesson('eps-opposition-decisions', 'Saisir une occasion de gagner le point', 'eye', 'quiz', { questions: opposition, count: 4 }),
    lesson('eps-opposition-demarquage', 'Lire un jeu collectif aménagé', 'file', 'doc', { docs: [jeuCollectif], count: 1 }),
  ], 'Exemples : badminton et jeu collectif aménagé. Les règles et situations dépendent de la programmation de l’établissement. Les décisions vues ici sont à tester en séance, avec l’enseignant.', [
    lesson('eps-opposition-couloirs', 'Repérer les couloirs de passe et de tir', 'target', 'diagram', couloirs),
  ]),
];
