import { chapter, lesson, question } from '../outils.js';
import { cadrages, traces, galerie } from './ateliers.js';

const subject = 'arts-plastiques';

const representation = [
  question('Tu photographies une figurine tout près de l’objectif et une chaise plus loin. La figurine paraît aussi grande que la chaise. Quel effet as-tu créé ?',
    'Une illusion d’échelle par le point de vue', ['Une déformation du matériau de la figurine', 'Une accélération du récit'],
    'Un objet proche occupe plus de place dans le cadre. Le point de vue change la taille apparente sans changer les objets.'),
  question('Un dessin montre une trace boueuse qui se poursuit au-delà du bord. Que peut inventer le lecteur à partir de cet indice ?',
    'Ce qui a laissé la trace, en dehors du cadre', ['La texture du papier de dessin', 'Le format du cadre d’exposition'],
    'Le dessin suggère un élément <b>hors champ</b> : on ne le voit pas, mais la trace permet de l’imaginer.'),
  question('Une bande dessinée montre une maison intacte, puis la même maison en ruines. Aucun événement intermédiaire n’est dessiné. Quel procédé est utilisé ?',
    'Une ellipse', ['Un gros plan', 'Un agrandissement'],
    'L’<b>ellipse</b> saute un moment du récit. On observe les conséquences et on imagine ce qui s’est produit entre les deux cases.'),
  question('Tu dessines une rue réelle, puis tu transformes les fenêtres en yeux pour qu’elle semble te regarder. Que fais-tu ?',
    'Tu pars de l’observation pour inventer une image', ['Tu copies fidèlement tous les détails visibles', 'Tu modifies la rue elle-même'],
    'Les fenêtres reconnaissables relient l’image au réel. Leur transformation introduit la fiction.'),
];

const portrait = {
  title: 'Un portrait fait de plantes : Vertumne',
  source: 'Giuseppe Arcimboldo, Vertumne, vers 1590–1591, château de Skokloster. Description pédagogique.',
  text: 'Giuseppe Arcimboldo peint l’empereur Rodolphe II sous les traits de Vertumne, divinité romaine liée aux saisons. Des fruits, des légumes et des fleurs composent le visage : une poire forme le nez. De loin, l’ensemble se lit comme un portrait ; de près, on peut détailler les plantes.',
  questions: [
    question('Quel choix rend possible la double lecture du tableau ?',
      'Placer les plantes de façon à former les traits du visage', ['Cacher les plantes derrière le visage', 'Reproduire séparément un portrait et un panier'],
      'Une même forme se lit comme un fruit et comme une partie du visage. La <b>composition</b> permet de reconnaître le portrait.'),
    question('Qu’est-ce qui tient de la fiction dans ce portrait de Rodolphe II ?',
      'Le visage est imaginé à partir de plantes', ['L’empereur a réellement existé', 'Les fruits et les fleurs ont des formes reconnaissables'],
      'Une personne réelle est représentée sous des traits inventés, liés à ceux d’une divinité. Une image peut mêler observation et invention.'),
    question('Que change le passage d’une vue d’ensemble à une observation de près ?',
      'On distingue mieux les éléments végétaux qui forment le visage', ['Le portrait devient un autre tableau', 'Le visage peint se détache du support'],
      'La distance change ce qui attire le regard : de loin, l’organisation d’ensemble ; de près, les détails.'),
  ],
};

const matiere = [
  question('Tu grattes une couche de peinture bleue avant qu’elle sèche et le jaune du dessous réapparaît. D’où vient la ligne jaune ?',
    'D’un retrait de matière', ['D’un ajout de peinture jaune par-dessus le bleu', 'D’un changement de format'],
    'En retirant du bleu, le geste fait réapparaître la couche jaune. Une trace peut venir d’un retrait autant que d’un ajout.'),
  question('Tu peins un même trait sur du carton brut puis sur du plastique lisse. Le trait s’étale différemment. Qu’as-tu mis à l’épreuve ?',
    'L’effet du support sur la trace', ['L’effet du titre sur la lecture', 'L’effet du cadre sur le hors-champ'],
    'Carton et plastique n’absorbent pas le liquide de la même façon. Le support participe à l’aspect du trait.'),
  question('Un groupe colle du papier de verre autour d’une forme douce et arrondie. Qu’est-il le plus pertinent de comparer ?',
    'La forme arrondie et l’aspect rugueux de sa surface', ['La durée de fabrication et la taille de la salle', 'Le prix du papier et celui de la colle'],
    'La surface peut suggérer une sensation contraire à la forme. Ici, l’aspect rugueux contraste avec les contours arrondis.'),
  question('Tu veux qu’une feuille laisse passer la lumière tout en brouillant les contours d’un objet derrière elle. Quel matériau convient le mieux ?',
    'Du papier calque', ['Du carton épais', 'Une plaque de verre transparent'],
    'Le calque est <b>translucide</b> : il transmet de la lumière mais ne laisse pas voir les détails aussi nettement que le verre transparent.'),
];

const assemblage = {
  title: 'Deux pièces de vélo : Tête de taureau',
  source: 'Pablo Picasso, Tête de taureau, 1942, Musée national Picasso-Paris. Description pédagogique.',
  text: 'Picasso assemble une selle et un guidon de vélo. La selle évoque le museau d’un taureau et le guidon ses cornes. Les deux pièces restent reconnaissables : on peut voir à la fois un ensemble de pièces de vélo et une tête animale.',
  questions: [
    question('Quel élément devient les cornes dans Tête de taureau ?',
      'Le guidon', ['La selle', 'Un dessin ajouté derrière la selle'],
      'La courbure du guidon joue le rôle des cornes : une forme existante prend un nouveau sens.'),
    question('Quel choix caractérise le travail de Picasso dans cet exemple ?',
      'Associer des objets usuels en les détournant de leur fonction', ['Sculpter une tête dans un bloc de bois', 'Peindre un vélo sur une toile'],
      'L’<b>assemblage</b> réunit des éléments déjà fabriqués. Leur usage habituel cède la place à une lecture nouvelle.'),
    question('Quel essai reprend le principe de cet assemblage ?',
      'Disposer deux bouchons et une pince à linge pour évoquer un insecte', ['Mouler un insecte entier dans du plâtre', 'Reproduire au crayon le dessin d’un insecte'],
      'Associer des objets reconnaissables dont les formes suggèrent un autre sujet reprend le principe du détournement.'),
  ],
};

const espace = [
  question('Une suite de dessins longe un mur puis tourne au coin. Le public doit marcher pour découvrir la fin. Quel choix organise la découverte ?',
    'Le parcours de visite', ['La technique de fabrication du papier', 'Le format identique des dessins'],
    'Le lieu et l’ordre des dessins imposent un déplacement au spectateur : l’accrochage règle le moment des découvertes.'),
  question('Une sculpture faite de fils projette une ombre très lisible quand la lampe vient de côté. Tu veux garder cette ombre à l’exposition. Que faut-il tester ?',
    'La position de la lampe et du mur par rapport à la sculpture', ['L’ordre alphabétique des noms des auteurs', 'Le nombre de dessins accrochés ailleurs'],
    'L’ombre dépend de la source lumineuse et de la surface qui la reçoit. Un réglage de la présentation préserve l’effet voulu.'),
  question('Une installation reprend les dimensions d’une ancienne fenêtre de la salle ; ailleurs, les formes ne coïncideraient plus. Quel lien avec le lieu est mis en évidence ?',
    'L’œuvre est conçue pour ce lieu précis', ['L’œuvre se présente de la même façon partout', 'Le lieu n’intervient que dans le titre'],
    'On parle d’une œuvre <b>in situ</b> lorsque sa conception est liée à son site : ici, aux dimensions de la fenêtre.'),
  question('Une œuvre invite chacun à réorganiser des formes aimantées selon une règle donnée par l’artiste. Que change cette invitation ?',
    'Le public participe à la forme visible de l’œuvre', ['Le public devient propriétaire des formes', 'La règle cesse de faire partie de l’œuvre'],
    'L’artiste propose un dispositif et le spectateur agit à l’intérieur de ce cadre. L’œuvre peut changer d’un passage à l’autre.'),
];

const ambassadeurs = {
  title: 'Les Ambassadeurs : un tableau à regarder de biais',
  source: 'Hans Holbein le Jeune, Les Ambassadeurs, 1533, National Gallery, Londres. Description pédagogique.',
  text: 'Hans Holbein le Jeune peint en 1533 deux hommes liés à la diplomatie. Entre eux se trouvent des objets, dont un globe et un luth. Près du bas du tableau, une forme allongée traverse le sol peint. En regardant cette zone de biais, on reconnaît un crâne. À la Renaissance, des portraits peints contribuent à montrer le rang et les savoirs des personnes représentées.',
  questions: [
    question('Quel geste permet de reconnaître le crâne dans Les Ambassadeurs ?',
      'Regarder la forme allongée de biais', ['Suivre le bord du globe des yeux', 'Cacher le bas du tableau'],
      'L’image déformée se recompose depuis un point de vue oblique : c’est une <b>anamorphose</b>.'),
    question('Quel détail montre que les objets contribuent à présenter les savoirs ou les activités des personnages ?',
      'La présence d’un globe et d’un instrument de musique', ['La forme du cadre autour de la toile', 'L’ombre près du bord inférieur'],
      'Le globe évoque la connaissance du monde, le luth la musique. Dans un portrait, les objets peuvent donner des indices sur la manière dont on souhaite présenter les personnes.'),
    question('Quel effet de présentation permettrait au public d’explorer l’anamorphose ?',
      'Laisser de la place devant le tableau et sur le côté', ['Cacher une moitié du tableau avec un panneau', 'Imposer un seul point de vue de face'],
      'Le déplacement permet au spectateur de comparer la forme étirée et l’image reconnaissable. Le corps participe à la découverte.'),
  ],
};

export default [
  chapter(subject, 'arts-representation', 'Représentation : du réel à la fiction', 'Arts 1', [
    lesson('arts-representation-images', 'Inventer à partir du réel', 'shapes', 'quiz', { questions: representation, count: 4 }),
    lesson('arts-representation-portrait', 'Lire un portrait à double sens', 'eye', 'doc', { docs: [portrait], count: 1 }),
  ], 'En atelier, compare un dessin d’observation avec une version transformée et explique un choix de cadrage ou d’échelle. Les exercices préparent l’analyse ; l’enseignant accompagne la réalisation.', [
    lesson('arts-representation-cadrages', 'Associer une image à son cadrage', 'eye', 'memory', cadrages),
  ]),
  chapter(subject, 'arts-matiere', 'Matière, gestes et objets détournés', 'Arts 2', [
    lesson('arts-matiere-traces', 'Choisir un support et un geste', 'shapes', 'quiz', { questions: matiere, count: 4 }),
    lesson('arts-matiere-assemblage', 'Comprendre un assemblage', 'file', 'doc', { docs: [assemblage], count: 1 }),
  ], 'En atelier, compare des traces sur plusieurs supports ou assemble des objets autorisés par l’enseignant. Le jeu explique des effets : il ne montre pas la résistance réelle des matériaux.', [
    lesson('arts-matiere-echantillons', 'Trier les traces d’un atelier', 'shapes', 'sort', traces),
  ]),
  chapter(subject, 'arts-espace', 'L’œuvre, le lieu et le spectateur', 'Arts 3', [
    lesson('arts-espace-parcours', 'Choisir comment présenter une œuvre', 'eye', 'quiz', { questions: espace, count: 4 }),
    lesson('arts-espace-ambassadeurs', 'Portrait et regard à la Renaissance', 'file', 'doc', { docs: [ambassadeurs], count: 1 }),
  ], 'Repère d’histoire des arts : Le sacre de l’artiste (XIVe–début du XVIIe siècle), à partir de portraits de la Renaissance. En classe, compare les descriptions avec des reproductions et teste deux présentations d’une même production.', [
    lesson('arts-espace-galerie', 'Préparer un parcours d’exposition', 'eye', 'diagram', galerie),
  ]),
];
