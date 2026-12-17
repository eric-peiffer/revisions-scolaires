import { chapter, document, order, question, quiz, sort } from './outils.js';

const subject = 'eps';

// Original schematic, not to scale. The bridge is the only authorised crossing.
const courseMap = `<svg viewBox="0 0 360 200" role="img"
    aria-label="Le chemin plein relie les repères deux à deux : lisière et balise 4 ; pont et carrefour ; départ et carrefour ; pont et lisière. Un chemin pointillé relie le carrefour et la balise 4 en traversant la rivière sans pont."
    style="display:block;width:100%;max-width:28rem;height:auto;margin:.5rem auto">
  <rect width="360" height="200" rx="10" fill="#ecf1df"/>
  <path d="M235 6v186h119V6Z" fill="#c0d8a4"/>
  <path d="M181 0q-20 54 0 103t0 97" fill="none" stroke="#487ca4" stroke-width="20"/>
  <path d="M30 133h83V58h122v75h88" fill="none" stroke="#43321e" stroke-width="6" stroke-linejoin="round"/>
  <path d="M113 133h210" stroke="#43321e" stroke-width="3" stroke-dasharray="7 7"/>
  <path d="M153 54h40v8h-40Z" fill="#e1c592" stroke="#43321e" stroke-width="2"/>
  <g fill="#263323" font-size="16" text-anchor="middle">
    <text x="35" y="156">Départ</text><text x="112" y="156">Carrefour</text><text x="173" y="42">Pont</text>
    <text x="240" y="117">Lisière</text><text x="322" y="156">Balise 4</text>
  </g>
  <circle cx="30" cy="133" r="7" fill="#fff" stroke="#43321e" stroke-width="2"/>
  <circle cx="323" cy="133" r="7" fill="#fff" stroke="#43321e" stroke-width="2"/>
</svg>`;

const route = [
  {
    title: `Départ → balise 4. Recompose l’itinéraire en restant sur le chemin plein : la rivière se franchit uniquement sur le pont.${courseMap}`,
    steps: ['Départ', 'Carrefour', 'Pont', 'Lisière', 'Balise 4'],
    explain: 'Au carrefour, remonte vers le pont. Sur l’autre rive, redescends vers la lisière avant de rejoindre la balise. Le pointillé franchit la rivière hors du passage autorisé.',
  },
  {
    title: `Balise 4 → départ. Reprends le chemin plein dans le sens du retour, toujours par le pont.${courseMap}`,
    steps: ['Balise 4', 'Lisière', 'Pont', 'Carrefour', 'Départ'],
    explain: 'Au retour tu rencontres la lisière avant le pont, puis le carrefour sur l’autre rive. Le trajet est le même, les repères se succèdent dans l’ordre inverse.',
  },
];

const performance = [
  question('En relais, ton camarade arrive vite et la transmission échoue souvent. Quel repère peut aider le receveur ?',
    'Une marque à partir de laquelle le passage du donneur déclenche le départ du receveur', ['Une marque qui impose au receveur d’attendre la sortie de la zone de transmission', 'Une marque indiquant au donneur de s’arrêter pour passer le témoin'],
    'Une <b>marque de départ</b> permet au receveur de prendre de la vitesse avant de recevoir le témoin, dans la zone prévue.'),
  question('Au saut en longueur, un camarade cherche à être plus régulier au moment de l’appel. Quelle observation permet de voir s’il progresse sur ce point ?',
    'L’écart entre le pied d’appel et la planche, à chaque essai', ['La distance totale de saut à son meilleur essai', 'La vitesse au départ de la course d’élan'],
    'Noter l’écart à chaque essai renseigne directement sur la <b>régularité de l’appel</b>. Un seul bon saut ne suffit pas.'),
  question('Avant un lancer, quelle règle de sécurité s’applique dans l’aire de lancer ?',
    'Personne ne se trouve dans la zone de chute et on attend le signal', ['On lance dès que l’on est prêt', 'On récupère l’engin pendant que d’autres lancent'],
    'Les lancers se font <b>au signal</b>, zone dégagée ; on récupère les engins tous ensemble, quand tout le monde a lancé.'),
  question('Tu veux comparer tes deux temps sur 50 m. Lors du second essai, le chronomètre est parti en retard et tu ignores de combien. Comment comparer correctement ?',
    'Recommencer un essai en déclenchant le chronomètre au même signal qu’au premier', ['Comparer les deux temps tels quels puisque la distance est la même', 'Ajouter deux secondes au premier temps avant de comparer'],
    'Une <b>performance mesurable</b> se compare dans des conditions identiques : même distance, même départ, même chronométrage.'),
  question('Tu vises des tours de 2 minutes. Tes deux premiers tours prennent 1 min 35 s puis 2 min 25 s et tu es déjà essoufflé. Quel ajustement tester au prochain départ ?',
    'Viser 2 minutes dès le premier tour et contrôler chaque passage', ['Garder le même départ : la moyenne des deux tours suffit', 'Accélérer encore au premier tour pour pouvoir ralentir davantage ensuite'],
    'La moyenne vaut 2 minutes mais masque une forte variation. Des passages proches de la cible dès le début répartissent mieux l’effort.'),
];

const echauffement = [
  {
    title: 'S’échauffer avant une activité de course',
    steps: ['Se mettre en mouvement à faible intensité et mobiliser les articulations', 'Réaliser les gammes athlétiques demandées', 'Finir par les accélérations progressives prévues'],
    explain: 'L’échauffement va du général au spécifique et d’une faible à une plus forte intensité, comme l’indique l’enseignant.',
  },
  {
    title: 'Organiser un relevé de performances en binôme',
    steps: ['Se mettre d’accord sur ce qui est mesuré', 'Préparer la fiche et le matériel de mesure', 'Relever chaque essai sans commenter pendant l’action', 'Échanger sur les résultats avec le pratiquant'],
    explain: 'Le rôle d’observateur se prépare : critère commun, outil prêt, relevé objectif puis échange.',
  },
];

const environnement = [
  question('En course d’orientation, tu arrives à un carrefour de chemins. Quelle première action te permet de choisir ta direction ?',
    'Orienter la carte avec la boussole ou les repères du terrain', ['Suivre le groupe le plus proche', 'Courir au hasard pour gagner du temps'],
    'Une carte <b>orientée</b> correspond au terrain : ce qui est devant toi sur la carte est devant toi en réalité.'),
  question('En escalade, avant que ton camarade grimpe, que vérifiez-vous ensemble ?',
    'Le nœud d’encordement, le baudrier et le système d’assurage', ['La couleur des prises seulement', 'Le temps qu’il mettra'],
    'La <b>vérification croisée</b> entre grimpeur et assureur se fait avant chaque montée.'),
  question('En sauvetage aquatique ou natation, un camarade montre des signes de fatigue loin du bord. Quel est le bon réflexe ?',
    'Alerter immédiatement l’adulte responsable', ['Plonger seul pour le ramener', 'Attendre la fin de la séance'],
    '<b>Alerter</b> l’adulte est la première conduite à tenir : il dispose des moyens de secours.'),
  question('En course d’orientation, tu hésites entre un chemin plus long et une traversée de forêt plus courte. Quel critère t’aide à choisir ?',
    'La lisibilité du terrain et le risque de te perdre', ['Uniquement la distance la plus courte', 'Le choix fait par un autre groupe'],
    'Un <b>choix d’itinéraire</b> combine distance, difficulté et sécurité. Le plus court n’est pas toujours le plus rapide.'),
];

const balise = {
  title: 'Situation : choisir un itinéraire',
  source: 'Situation éducative fictive.',
  text: 'Équipe de deux en course d’orientation. Pour aller de la balise 3 à la balise 4, deux itinéraires sont possibles. Itinéraire A : 400 m par un chemin large, puis 50 m dans la forêt à partir d’un carrefour bien visible. Itinéraire B : 250 m tout droit dans une forêt dense, sans repère sur la carte. L’enseignant a rappelé : on reste ensemble et on revient au point de rassemblement au signal.',
  questions: [
    question('Quel itinéraire limite le risque de se perdre ?',
      'L’itinéraire A, qui suit un chemin jusqu’à un repère visible', ['L’itinéraire B, parce qu’il est plus court', 'Aucun, il faut attendre une autre carte'],
      'Une <b>ligne directrice</b> (chemin) puis un point d’attaque visible sécurisent la navigation.'),
    question('Pendant la course, ton binôme veut partir seul vers une autre balise. Que faites-vous ?',
      'Rester ensemble comme la consigne le demande', ['Se séparer pour aller plus vite', 'Laisser la carte à celui qui part'],
      'Les <b>règles de sécurité</b> fixées par l’enseignant priment sur la recherche de vitesse.'),
    question('Votre groupe a pris l’itinéraire A, mais a quitté le chemin trop tôt et a dû revenir. Quelle observation noter pour améliorer le prochain passage ?',
      'Le carrefour visible devait servir de signal pour quitter le chemin', ['La distance totale du parcours explique la sortie trop précoce du chemin', 'Les derniers mètres en forêt auraient dû être courus plus vite'],
      'Le <b>point d’attaque</b> est le dernier repère évident avant la balise : vérifie que tu l’as atteint avant de quitter le chemin.'),
  ],
};

const artistique = [
  question('En acrosport, avant de monter sur un porteur, quelle règle doit être respectée ?',
    'Prendre appui sur les zones solides : bassin et épaules', ['Monter sur le bas du dos', 'Monter sans prévenir le porteur'],
    'Les <b>placements sûrs</b> protègent le dos du porteur. On communique avant chaque montée et chaque descente.'),
  question('Quel est le rôle du pareur en acrosport ?',
    'Sécuriser la montée, la tenue et la descente de la figure', ['Juger la figure pendant qu’elle se fait', 'Chronométrer la séance'],
    'Le <b>pareur</b> reste attentif et prêt à intervenir, surtout lors des descentes.'),
  question('En danse, ton groupe veut montrer une idée de « tempête ». Quel choix de composition peut l’exprimer ?',
    'Des mouvements amples et des changements brusques de vitesse', ['Rester immobiles sans intention', 'Réciter le mot « tempête »'],
    'On joue sur l’<b>espace</b>, le <b>temps</b> et l’<b>énergie</b> pour donner une intention lisible au spectateur.'),
  question('Tu es spectateur d’une prestation. Quel retour aide le groupe ?',
    'Citer un passage précis et l’effet qu’il a produit', ['Dire « c’était bien » sans plus', 'Comparer avec un autre groupe sans détail'],
    'Un <b>spectateur</b> attentif s’appuie sur des critères connus et décrit ce qu’il a vu.'),
];

const choregraphie = [
  {
    title: 'Construire un enchaînement collectif',
    steps: ['Choisir une intention ou un thème', 'Explorer des mouvements et des figures', 'Fixer l’ordre et les transitions', 'Répéter avec les repères de la musique', 'Présenter devant des spectateurs'],
    explain: 'La composition part d’une intention, puis on sélectionne, organise et répète avant de présenter.',
  },
  {
    title: 'Réaliser une figure à deux en sécurité',
    steps: ['Se placer et annoncer la montée', 'Monter en prenant appui sur les zones solides', 'Tenir la figure en restant gainé', 'Descendre en contrôlant, avec l’aide du pareur'],
    explain: 'Chaque phase se communique. La descente se prépare autant que la montée.',
  },
];

const affrontement = [
  question('Au handball, ton équipe récupère le ballon. Quel choix collectif permet d’avancer vers la cible adverse ?',
    'Se démarquer en avant pour offrir des solutions de passe', ['Se regrouper tous autour du ballon', 'Rester immobile à son poste de défense'],
    'En <b>attaque</b>, les partenaires créent des espaces et offrent des solutions à celui qui a le ballon.'),
  question('En badminton, ton adversaire est près du filet. Où viser pour le mettre en difficulté ?',
    'Au fond de son terrain', ['Directement sur sa raquette', 'Toujours au même endroit'],
    'Envoyer le volant <b>loin de l’adversaire</b> l’oblige à se déplacer et peut ouvrir des espaces.'),
  question('Au handball en classe, le ballon sort en touche après avoir été touché en dernier par un joueur de l’équipe bleue. Quelle remise en jeu annonces-tu ?',
    'Une touche pour l’autre équipe au point de sortie', ['Une touche pour l’équipe bleue au point de sortie', 'Une remise en jeu au centre pour l’autre équipe'],
    'La touche revient à l’équipe qui n’a pas touché le ballon en dernier, à l’endroit où le ballon a franchi la ligne.'),
  question('En lutte au sol, le groupe a convenu que taper deux fois sur le tapis signifie « stop ». Ton partenaire fait ce signal avant la fin. Que fais-tu ?',
    'Tu relâches immédiatement ta prise', ['Tu maintiens la prise jusqu’au signal de fin', 'Tu attends la décision de l’arbitre'],
    'Ce signal convenu veut dire « stop » : il se respecte toujours, sans délai.'),
  question('Ton équipe perd souvent le ballon sur des passes longues. Quel ajustement pouvez-vous tester ?',
    'Utiliser des passes plus courtes vers un partenaire démarqué', ['Arrêter de faire des passes', 'Tirer de très loin à chaque possession'],
    'Analyser les <b>pertes de balle</b> aide à choisir une stratégie plus adaptée au rapport de force.'),
];

const coach = {
  title: 'Situation : un temps mort de coach',
  source: 'Situation éducative fictive.',
  text: 'Au basket-ball, tu es coach de ton équipe lors d’une rencontre en classe. Ta fiche d’observation indique : 8 tirs tentés de loin, 1 réussi ; 3 tirs tentés près du panier, 2 réussis ; 5 ballons perdus sur des passes interceptées au milieu du terrain. L’enseignant vous accorde un temps mort d’une minute.',
  questions: [
    question('Quel conseil s’appuie le mieux sur les observations ?',
      'Chercher à tirer plus près du panier', ['Tirer encore plus souvent de loin', 'Arrêter de tirer'],
      'Les tirs proches ont un meilleur taux de réussite (2 sur 3 contre 1 sur 8). Le conseil découle des <b>données relevées</b>.'),
    question('Comment limiter les interceptions au milieu du terrain ?',
      'Proposer des appuis plus proches du porteur et des passes plus rapides', ['Faire des passes en cloche très lentes', 'Laisser le porteur seul'],
      'Réduire la distance de passe et offrir des solutions <b>rapprochées</b> diminue les interceptions.'),
    question('Le jeu reprend dans dix secondes. Quel message le coach peut-il donner pour agir à la fois sur les tirs difficiles et les passes interceptées ?',
      'Proposez un appui proche du porteur et cherchez un tir près du panier.', ['Cherchez tout de suite la passe la plus longue et tirez dès la réception.', 'Surveillez le score et augmentez le nombre de tirs, quelle que soit la distance.'],
      'Un <b>appui proche</b> réduit la distance de passe ; chercher une position proche du panier s’appuie sur les écarts de réussite observés.'),
  ],
};

export default [
  chapter(subject, 'eps-performance', 'Produire une performance mesurable', 'EPS 1',
    'Champ « produire une performance optimale, mesurable à une échéance donnée » : observation, mesure, sécurité et gestion de l’effort. Révision des rôles et des règles, hors contrôle : aucune pratique n’est évaluée ici et l’échauffement suit toujours les consignes de ton enseignant.', [
      quiz('eps-performance-roles', 'Observer, mesurer, se sécuriser', performance),
      order('eps-performance-etapes', 'Ordonner une préparation', echauffement),
    ]),
  chapter(subject, 'eps-environnement', 'Adapter ses déplacements à des environnements variés', 'EPS 2',
    'Champ « adapter ses déplacements à des environnements variés » : lecture de carte, choix d’itinéraire, vérifications et alerte. Hors contrôle, ces situations préparent les séances encadrées.', [
      quiz('eps-environnement-securite', 'Choisir et se sécuriser', environnement),
      document('eps-environnement-itineraire', 'Analyser un choix d’itinéraire', [balise]),
    ], [
      order('eps-environnement-parcours', 'Tracer un itinéraire par ses repères', route),
    ]),
  chapter(subject, 'eps-artistique', 'S’exprimer devant les autres', 'EPS 3',
    'Champ « s’exprimer devant les autres par une prestation artistique et/ou acrobatique » : sécurité, composition et regard du spectateur. Hors contrôle : les figures se pratiquent uniquement en classe, avec parade.', [
      quiz('eps-artistique-roles', 'Pareur, chorégraphe, spectateur', artistique),
      order('eps-artistique-composition', 'Ordonner une composition', choregraphie),
    ]),
  chapter(subject, 'eps-affrontement', 'Conduire et maîtriser un affrontement', 'EPS 4',
    'Champ « conduire et maîtriser un affrontement collectif ou interindividuel » : choix tactiques, arbitrage et respect des signaux. Hors contrôle : révise les rôles et la lecture du jeu.', [
      quiz('eps-affrontement-choix', 'Lire le jeu et arbitrer', affrontement),
      document('eps-affrontement-coach', 'Conseiller son équipe à partir d’observations', [coach]),
    ], [
      sort('eps-affrontement-coacher', 'Établir le diagnostic du coach', 'Au basket en classe, trie les observations du match fictif par problème à travailler.',
        [['placement', 'Se rendre disponible'], ['passe', 'Choisir une passe sûre'], ['tir', 'Choisir une position de tir']], [
          ['Deux partenaires se cachent derrière le même défenseur, sans proposer d’autre appui.', 'placement', 'Décaler les appuis crée plusieurs lignes de passe pour le porteur.'],
          ['Après avoir passé, les partenaires restent immobiles et aucun ne se démarque.', 'placement', 'Se déplacer après la passe permet de proposer un nouvel appui.'],
          ['Trois passes traversent la zone la plus encombrée alors qu’un appui proche est libre.', 'passe', 'L’appui est déjà disponible : le porteur peut choisir une passe courte vers lui.'],
          ['Le porteur passe à un partenaire tourné dos au ballon alors qu’un autre le regarde et lève les mains.', 'passe', 'Avant de transmettre, repère un partenaire prêt à recevoir.'],
          ['Quatre tirs sont pris derrière un défenseur, alors qu’un pas de côté ouvre l’angle.', 'tir', 'Se décaler avant le tir dégage la trajectoire vers le panier.'],
          ['L’équipe tire de loin sans opposition, même quand elle peut avancer jusqu’à une zone plus favorable.', 'tir', 'Si la défense laisse avancer le porteur, il peut se rapprocher avant de tenter le tir.'],
        ]),
    ]),
];
