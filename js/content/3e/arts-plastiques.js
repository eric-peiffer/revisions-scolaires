import { chapter, document, order, pairs, question, quiz } from './outils.js';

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
  question('Un peintre donne des couleurs froides à un arbre qu’il a observé. Que peut apporter ce choix à son image ?',
    'Faire sentir une ambiance différente de celle du modèle', ['Montrer une autre face de l’arbre sans changer de point de vue', 'Modifier l’échelle de l’arbre par rapport aux autres objets'],
    'Les choix de couleur, de touche ou de forme traduisent un regard. On parle d’<b>interprétation</b> plutôt que d’imitation.'),
  question('Tu veux que le collage d’une rue familière paraisse étrangement démesuré. Quelle combinaison de fragments sert cette intention ?',
    'Une silhouette humaine plus haute que les immeubles', ['Une silhouette dont la taille correspond aux portes', 'La même rue vue de deux côtés, à la même échelle'],
    'En changeant les proportions des fragments, le <b>collage</b> transforme une rue reconnaissable en scène impossible.'),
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
      'Picasso transforme l’événement par des déformations et des symboles', ['La toile cherche surtout à reconstituer les lieux', 'Le tableau cherche surtout à montrer les étapes de l’attaque'],
      'Picasso part d’un fait réel mais le <b>transpose</b> : déformations, symboles et absence d’avions font de la toile un cri plutôt qu’un constat.'),
    question('Quel effet produit le choix d’une gamme limitée au noir, au blanc et aux gris ?',
      'Il évoque le deuil et rappelle les photographies de presse', ['Il rend surtout reconnaissables les couleurs des uniformes', 'Il sert surtout à séparer par leur teinte les différents lieux du bombardement'],
      'La palette restreinte crée une atmosphère grave et fait écho aux images en noir et blanc des journaux de l’époque.'),
    question('Qu’est-ce que la présentation au pavillon espagnol à Paris change pour la portée de la toile ?',
      'Elle rend visible une violence locale auprès d’un public international', ['Elle réserve le témoignage aux habitants qui ont vécu l’événement', 'Elle transforme l’œuvre en preuve permettant d’identifier les avions'],
      'Le lieu de présentation compte : les visiteurs de l’Exposition internationale n’ont pas besoin d’être allés à Guernica pour être confrontés à ce récit du bombardement.'),
  ],
};

const materialite = [
  question('Marcel Duchamp présente en 1917 un urinoir signé « R. Mutt » sous le titre Fontaine. Comment nomme-t-on un objet manufacturé choisi et exposé comme œuvre ?',
    'Un ready-made', ['Une nature morte', 'Un trompe-l’œil'],
    'Le <b>ready-made</b> est un objet déjà fabriqué. Le geste de l’artiste consiste à le choisir, le déplacer et le nommer.'),
  question('Un élève peint avec un mélange de café et de sable qui laisse des grains en relief. Quel aspect de l’œuvre est mis en avant ?',
    'La matérialité et la texture', ['La perspective', 'La fidélité au modèle'],
    'La <b>matière</b> n’est pas seulement un moyen : son relief et ses grains deviennent visibles et participent au sens.'),
  question('Tu veux conserver sur du papier les irrégularités d’une écorce sans arracher celle-ci et sans y déposer de peinture. Quel geste choisis-tu ?',
    'Poser une feuille sur l’écorce et passer le crayon à plat sur la feuille', ['Tracer le contour de l’arbre à main levée', 'Peindre au travers d’un pochoir découpé en forme de tronc'],
    'Le <b>frottage</b> enregistre la texture d’une surface. Il fait apparaître des formes que l’on n’a pas dessinées directement.'),
  question('Un artiste conserve les étiquettes des bouteilles qu’il assemble en sculpture. Qu’apportent ces étiquettes à l’œuvre ?',
    'Elles permettent de reconnaître l’ancien usage des objets', ['Elles effacent l’origine industrielle du matériau', 'Elles donnent l’illusion d’une sculpture taillée dans un seul bloc'],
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
    title: 'Une sculpture en matériaux récupérés doit tenir sans support. Le groupe retient un assemblage seulement après l’avoir testé sur maquette.',
    steps: ['Collecter et trier les matériaux selon leur aspect', 'Tester des assemblages sur de petites maquettes', 'Choisir un assemblage et le construire', 'Présenter l’œuvre en expliquant ses choix'],
    explain: 'Les essais avant la réalisation font partie de la démarche. La présentation explicite les intentions et les choix de matériaux.',
  },
  {
    title: 'Réaliser une empreinte puis l’exploiter',
    steps: ['Choisir une surface en relief', 'Encrer ou frotter pour obtenir une empreinte', 'Observer les formes inattendues obtenues', 'Intégrer l’empreinte dans une composition'],
    explain: 'L’empreinte garde la trace d’un objet. L’observation des formes obtenues relance la création.',
  },
  {
    title: 'Utiliser un carnet pour choisir entre plusieurs essais de matière : le choix final devra s’appuyer sur les observations consignées.',
    steps: ['Noter une intention de départ', 'Faire des croquis et des essais de matières', 'Annoter ce qui fonctionne ou non', 'Retenir une piste pour la réalisation finale'],
    explain: 'Le carnet garde la mémoire du processus : il montre comment une idée se transforme par les essais.',
  },
];

const espace = [
  question('Christo et Jeanne-Claude emballent le Pont-Neuf en 1985 avec une toile couleur sable. Si la même toile était tendue sur les murs d’une galerie, quel effet du projet perdrait-on ?',
    'La transformation temporaire d’un pont que les passants connaissent déjà', ['La possibilité d’exposer la toile à un public', 'Le contraste entre la toile et ce qui l’entoure, quel que soit le lieu'],
    'Le projet est <b>in situ</b> : il dépend du lieu réel et modifie temporairement le regard des passants sur un monument familier.'),
  question('Dans une installation, le visiteur doit traverser des rideaux de fils pour avancer. Quel est son rôle ?',
    'Son corps et son parcours font partie de l’expérience de l’œuvre', ['Il regarde l’œuvre de loin, sans bouger', 'Il ne fait que lire le cartel'],
    'Une <b>installation</b> organise un espace que le spectateur parcourt. Son déplacement change ce qu’il perçoit.'),
  question('Une sculpture de métal poli passe d’un socle blanc dans un musée à un jardin. Quel effet peux-tu attribuer précisément à la nouvelle mise en espace ?',
    'Des reflets de feuilles apparaissent et changent avec la lumière', ['Le polissage devient une technique de moulage', 'La sculpture semble plus haute dans toutes les directions, quel que soit le point de vue'],
    'La <b>présentation</b> (socle, éclairage, lieu) influe sur la façon dont on regarde et comprend l’œuvre.'),
  question('Niki de Saint Phalle tire à la carabine sur des assemblages contenant des poches de peinture (Tirs, 1961). Qu’est-ce qui est mis en valeur ?',
    'Le geste et la performance de l’artiste devant un public', ['La copie exacte d’un modèle vivant', 'Le respect d’un cadre fixé à l’avance'],
    'Le résultat dépend d’une <b>action</b>. L’œuvre garde la trace d’un événement auquel le public assistait.'),
  question('Un élève expose son travail dans le couloir du collège avec un cartel. Quelle information le cartel apporte-t-il au spectateur ?',
    'Le titre, l’auteur, la date et les matériaux de l’œuvre', ['Les impressions des visiteurs après l’exposition', 'Le plan du couloir et le calendrier des prochaines expositions'],
    'Le <b>cartel</b> accompagne l’œuvre exposée : il situe l’auteur, le titre, la date et la technique.'),
];

const vocabulaire = [
  ['Une fresque prolonge exactement les lignes d’une façade.', 'Le lieu fait partie de l’œuvre.', 'Déplacée ailleurs, une œuvre <b>in situ</b> perd une partie de son sens : ici elle répond aux formes du bâtiment.'],
  ['Une artiste plie et déplie une étoffe devant des visiteurs qui suivent ses gestes.', 'L’action de l’artiste constitue l’œuvre.', 'Une <b>performance</b> se déroule dans le temps : l’œuvre ne se réduit pas à l’étoffe exposée après l’action.'],
  ['Dans un labyrinthe de miroirs, le visiteur avance de trois pas.', 'Le déplacement transforme ce que voit le spectateur.', 'Dans une <b>installation</b>, le point de vue change avec le parcours du visiteur.'],
  ['La même sculpture est éclairée de côté plutôt que de face ; ses reliefs deviennent visibles.', 'La présentation oriente le regard.', 'Un éclairage rasant projette des ombres qui révèlent des détails du relief.'],
  ['Les traces d’un dessin à la craie se lavent progressivement sous la pluie.', 'La disparition fait partie de l’œuvre.', 'Une œuvre <b>éphémère</b> dure peu ; ici, le choix du matériau permet au dessin de se transformer puis de disparaître.'],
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
      pairs('arts-espace-vocabulaire', 'Relier chaque choix plastique à son effet', 'Associe chaque situation à l’effet qu’elle met en évidence.', vocabulaire),
    ]),
];
