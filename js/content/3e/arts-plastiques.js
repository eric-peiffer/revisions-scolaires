import { chapter, document, order, pairs, question, quiz, words } from './outils.js';

const subject = 'arts-plastiques';

// Original drawings; the same scene is reused so that cropping really removes part of the image.
const sky = `<rect width="180" height="120" fill="#d9edfb"/>
  <circle cx="142" cy="24" r="13" fill="#f2bc4c"/>
  <path d="M0 85Q60 64 115 83T180 78V120H0Z" fill="#91b482"/>`;
const house = `<rect x="37" y="62" width="50" height="35" fill="#f9e4b7" stroke="#483625" stroke-width="2"/>
  <path d="m31 62 31-23 31 23Z" fill="#b34f3b" stroke="#483625" stroke-width="2"/>
  <rect x="56" y="77" width="12" height="20" fill="#765343"/>`;
const tree = `<path d="M126 94V67" stroke="#765343" stroke-width="6"/>
  <circle cx="126" cy="57" r="19" fill="#327156"/>`;
const landscape = sky + house + tree;

const picture = (viewBox, description, drawing) => `<svg viewBox="${viewBox}" role="img" aria-label="${description}" xmlns="http://www.w3.org/2000/svg">${drawing}</svg>`;

const imageWorkshop = pairs('arts-representation-atelier', 'Retrouver les gestes de transformation',
  `Voici l’image de départ : une maison, un arbre et le soleil. Associe chaque variante au geste qui l’a produite.
   <div style="max-width:9rem;margin:.5rem auto">${picture('0 0 180 120', 'Image de départ : une maison et un arbre dans un paysage ensoleillé.', landscape)}</div>`, [
    ['La maison seule, avec son toit et sa porte', 'Recadrage', 'On découpe une portion de l’image de départ ; le dessin de la maison reste le même.',
      picture('25 33 73 73', 'La maison seule, avec son toit et sa porte.', landscape)],
    ['Maison, arbre et soleil réduits à des contours simples', 'Stylisation', 'La scène reste reconnaissable malgré la suppression des détails et des couleurs.',
      picture('0 0 180 120', 'Maison, arbre et soleil réduits à des contours simples.', `
        <rect width="180" height="120" fill="#fff"/>
        <g fill="none" stroke="#26364a" stroke-width="4">
          <path d="M37 97V62l25-21 25 21v35Zm89 0V73"/>
          <circle cx="126" cy="58" r="15"/><circle cx="142" cy="24" r="9"/>
        </g>`)],
    ['La même maison flotte au-dessus du paysage', 'Fiction', 'Le déplacement de la maison fait surgir un événement impossible dans cette scène réaliste.',
      picture('0 0 180 120', 'La même maison flotte au-dessus du paysage.', `${sky}<g transform="translate(0 -32)">${house}</g>${tree}`)],
  ]);

const representation = [
  question('Une photographie de rue est recadrée pour ne garder qu’un passant sous un parapluie. Qu’est-ce que ce cadrage modifie ?',
    'Ce que le spectateur voit et ce qu’il imagine hors du cadre', ['La scène réelle qui a été photographiée', 'Uniquement le format du fichier'],
    'Le <b>cadrage</b> sélectionne une partie du réel. Ce qui est exclu, le <b>hors-champ</b>, reste à imaginer.'),
  question('Un élève dessine sa chambre avec une table qui flotte au plafond et une fenêtre ouverte sur la mer. Quel rapport entre image et réalité explore-t-il ?',
    'Il mêle des éléments réels à une fiction', ['Il copie fidèlement ce qu’il voit', 'Il réalise un relevé technique à l’échelle'],
    'Une image peut partir du réel pour construire une <b>fiction</b>. Le décalage crée un effet de surprise ou d’étrangeté.'),
  question('René Magritte peint une pipe et écrit dessous « Ceci n’est pas une pipe » (La Trahison des images, 1929). Que fait-il comprendre ?',
    'Une image représente un objet sans être cet objet', ['La pipe peinte est mal dessinée', 'Le titre a été ajouté par erreur'],
    'On ne peut ni fumer ni toucher la pipe peinte : c’est une <b>représentation</b>. Magritte interroge le lien entre image, mot et chose.'),
  question('Deux images montrent le même arbre : l’une est une photographie nette, l’autre une peinture aux couleurs inventées. Quel mot qualifie l’écart de la seconde avec l’apparence réelle ?',
    'Une interprétation', ['Une reproduction', 'Une copie conforme'],
    'Les choix de couleur, de touche ou de forme traduisent un regard. On parle d’<b>interprétation</b> plutôt que d’imitation.'),
  question('Pour une affiche fictive, tu juxtaposes des fragments de magazines découpés. Quel procédé utilises-tu ?',
    'Le collage', ['Le modelage', 'La gravure'],
    'Le <b>collage</b> assemble des images ou matériaux existants pour produire une nouvelle image et un nouveau sens.'),
  question('Une série de trois images montre un même objet de plus en plus simplifié jusqu’à quelques lignes. Quel processus est observé ?',
    'Une stylisation progressive vers l’abstraction', ['Un agrandissement à l’identique', 'Une mise en couleurs réaliste'],
    'En retirant des détails, on <b>stylise</b>. Poussée loin, la simplification mène vers une image <b>abstraite</b>.'),
];

const guernica = {
  title: 'Guernica : représenter une violence réelle',
  source: 'Pablo Picasso, Guernica (1937), huile sur toile, Museo Reina Sofía, Madrid. Fiche pédagogique.',
  text: 'En avril 1937, pendant la guerre d’Espagne, la ville basque de Guernica est bombardée. Picasso peint une grande toile pour le pavillon espagnol de l’Exposition internationale de Paris. Il n’utilise que du noir, du blanc et des gris. On y voit des corps déformés, un cheval qui hurle, une femme portant un enfant, une lampe. Aucun avion n’est représenté.',
  questions: [
    question('Pourquoi peut-on dire que Guernica n’est pas un reportage sur le bombardement ?',
      'Picasso transforme l’événement par des formes déformées et des symboles', ['La toile reproduit des photographies de la ville', 'Le tableau montre les avions et l’heure de l’attaque'],
      'Picasso part d’un fait réel mais le <b>transpose</b> : déformations, symboles et absence d’avions font de la toile un cri plutôt qu’un constat.'),
    question('Quel effet produit le choix d’une gamme limitée au noir, au blanc et aux gris ?',
      'Il évoque le deuil et rappelle les photographies de presse', ['Il rend la scène joyeuse et colorée', 'Il permet de montrer l’heure exacte de la scène'],
      'La palette restreinte crée une atmosphère grave et fait écho aux images en noir et blanc des journaux de l’époque.'),
    question('Pour quel lieu Picasso réalise-t-il cette toile ?',
      'Le pavillon espagnol de l’Exposition internationale de Paris', ['Une église de Guernica', 'Un musée de New York'],
      'Le lieu de présentation compte : exposée à Paris en 1937, la toile alerte un large public international.'),
  ],
};

const materialite = [
  question('Marcel Duchamp présente en 1917 un urinoir signé « R. Mutt » sous le titre Fontaine. Comment nomme-t-on un objet manufacturé choisi et exposé comme œuvre ?',
    'Un ready-made', ['Une nature morte', 'Un trompe-l’œil'],
    'Le <b>ready-made</b> est un objet déjà fabriqué. Le geste de l’artiste consiste à le choisir, le déplacer et le nommer.'),
  question('Un élève peint avec un mélange de café et de sable qui laisse des grains en relief. Quel aspect de l’œuvre est mis en avant ?',
    'La matérialité et la texture', ['La perspective', 'La fidélité au modèle'],
    'La <b>matière</b> n’est pas seulement un moyen : son relief et ses grains deviennent visibles et participent au sens.'),
  question('Tu poses une feuille sur une écorce et frottes au crayon pour en relever le relief. Quelle technique emploies-tu ?',
    'Le frottage', ['L’aquarelle', 'Le pochoir'],
    'Le <b>frottage</b> enregistre la texture d’une surface. Il fait apparaître des formes que l’on n’a pas dessinées directement.'),
  question('Une sculpture est fabriquée avec des bouteilles plastiques récupérées. Quelle question cette œuvre pose-t-elle d’abord ?',
    'Comment un matériau du quotidien change de statut dans l’œuvre', ['Comment imiter le marbre à la perfection', 'Comment représenter un paysage en perspective'],
    'Le <b>détournement</b> d’objets ou de matériaux interroge leur origine, leur usage et la valeur qu’on leur accorde.'),
  question('Une œuvre en glace fond pendant l’exposition. Que montre ce choix de matériau ?',
    'L’œuvre peut intégrer le temps et sa propre transformation', ['L’artiste a raté la conservation', 'Le matériau n’a aucun rôle dans le sens'],
    'Un matériau <b>éphémère</b> fait du changement une partie de l’œuvre : on regarde aussi ce qui disparaît.'),
  question('Quel choix de l’artiste permet de reconnaître un assemblage d’objets ?',
    'Plusieurs éléments sont combinés pour créer une nouvelle forme', ['Un seul objet est exposé tel quel', 'L’objet est entièrement peint en trompe-l’œil'],
    'L’<b>assemblage</b> crée des relations entre objets. Exposer un objet manufacturé choisi tel quel est plutôt un exemple de ready-made.'),
];

const processus = [
  {
    title: 'Conduire un projet de sculpture en matériaux de récupération',
    steps: ['Collecter et trier les matériaux selon leur aspect', 'Tester des assemblages sur de petites maquettes', 'Choisir un assemblage et le construire', 'Présenter l’œuvre en expliquant ses choix'],
    explain: 'Les essais avant la réalisation font partie de la démarche. La présentation explicite les intentions et les choix de matériaux.',
  },
  {
    title: 'Réaliser une empreinte puis l’exploiter',
    steps: ['Choisir une surface en relief', 'Encrer ou frotter pour obtenir une empreinte', 'Observer les formes inattendues obtenues', 'Intégrer l’empreinte dans une composition'],
    explain: 'L’empreinte garde la trace d’un objet. L’observation des formes obtenues relance la création.',
  },
  {
    title: 'Préparer un carnet de recherches',
    steps: ['Noter une intention de départ', 'Faire des croquis et des essais de matières', 'Annoter ce qui fonctionne ou non', 'Retenir une piste pour la réalisation finale'],
    explain: 'Le carnet garde la mémoire du processus : il montre comment une idée se transforme par les essais.',
  },
];

const espace = [
  question('Christo et Jeanne-Claude emballent le Pont-Neuf à Paris en 1985 avec une toile couleur sable. Quel rapport à l’espace caractérise ce projet ?',
    'L’œuvre investit un lieu public existant', ['L’œuvre est destinée à un petit cadre accroché au mur', 'L’œuvre reproduit le pont en miniature'],
    'Le projet est <b>in situ</b> : il dépend du lieu réel et modifie temporairement le regard des passants sur un monument familier.'),
  question('Dans une installation, le visiteur doit traverser des rideaux de fils pour avancer. Quel est son rôle ?',
    'Son corps et son parcours font partie de l’expérience de l’œuvre', ['Il regarde l’œuvre de loin, sans bouger', 'Il ne fait que lire le cartel'],
    'Une <b>installation</b> organise un espace que le spectateur parcourt. Son déplacement change ce qu’il perçoit.'),
  question('Une même sculpture est placée d’abord sur un socle blanc dans un musée, puis dans un jardin. Qu’est-ce qui change ?',
    'La perception de l’œuvre selon le lieu et la mise en espace', ['La matière de la sculpture', 'La date de création de l’œuvre'],
    'La <b>présentation</b> (socle, éclairage, lieu) influe sur la façon dont on regarde et comprend l’œuvre.'),
  question('Niki de Saint Phalle tire à la carabine sur des assemblages contenant des poches de peinture (Tirs, 1961). Qu’est-ce qui est mis en valeur ?',
    'Le geste et la performance de l’artiste devant un public', ['La copie exacte d’un modèle vivant', 'Le respect d’un cadre fixé à l’avance'],
    'Le résultat dépend d’une <b>action</b>. L’œuvre garde la trace d’un événement auquel le public assistait.'),
  question('Un élève expose son travail dans le couloir du collège avec un cartel. Quelle information le cartel apporte-t-il au spectateur ?',
    'Le titre, l’auteur, la date et les matériaux de l’œuvre', ['La note obtenue par l’élève', 'La liste des élèves absents'],
    'Le <b>cartel</b> accompagne l’œuvre exposée : il situe l’auteur, le titre, la date et la technique.'),
];

const vocabulaire = [
  ['Remets en ordre la phrase sur l’œuvre conçue pour un lieu précis.', 'Une œuvre in situ dépend de son lieu.', 'Déplacée ailleurs, une œuvre <b>in situ</b> perd une partie de son sens : le lieu en fait partie.'],
  ['Remets en ordre la phrase sur la performance.', 'La performance est une action devant un public.', 'Une <b>performance</b> se déroule dans le temps. Photos ou vidéos en gardent la trace.'],
  ['Remets en ordre la phrase sur le spectateur.', 'Le spectateur se déplace dans une installation.', 'Dans une <b>installation</b>, le point de vue change avec le parcours du visiteur.'],
  ['Remets en ordre la phrase sur l’exposition.', 'Le lieu d’exposition modifie notre regard.', 'Socle, éclairage et lieu orientent la perception : présenter une œuvre est déjà un choix.'],
  ['Remets en ordre la phrase sur l’œuvre éphémère.', 'Une œuvre éphémère ne dure pas longtemps.', 'Quand l’œuvre disparaît, des photographies ou des vidéos peuvent en garder la mémoire.'],
];

export default [
  chapter(subject, 'arts-representation', 'Images, réalité et fiction', 'Arts 1',
    'Questionnement « la représentation ; images, réalité et fiction » : cadrage, interprétation et transposition d’un fait réel. Les œuvres citées sont des exemples ; observe-les en classe ou dans un musée.', [
      quiz('arts-representation-images', 'Interroger le rapport de l’image au réel', representation),
      document('arts-representation-guernica', 'Analyser Guernica de Picasso', [guernica]),
    ], [
      imageWorkshop,
    ]),
  chapter(subject, 'arts-materialite', 'La matérialité de l’œuvre', 'Arts 2',
    'Questionnement « la matérialité de l’œuvre ; l’objet et l’œuvre » : matériaux, objets détournés et démarche de projet. Les étapes proposées sont des pistes, non une méthode unique.', [
      quiz('arts-materialite-objets', 'Objets, matières et techniques', materialite),
      order('arts-materialite-processus', 'Ordonner une démarche de création', processus),
    ]),
  chapter(subject, 'arts-espace', 'L’œuvre, l’espace, l’auteur, le spectateur', 'Arts 3',
    'Questionnement « l’œuvre, l’espace, l’auteur, le spectateur » : in situ, installation, performance et présentation. Prépare ainsi l’oral où tu présentes et justifies tes choix.', [
      quiz('arts-espace-lieux', 'L’œuvre dans son lieu', espace),
      words('arts-espace-vocabulaire', 'Construire des phrases de vocabulaire', vocabulaire),
    ]),
];
