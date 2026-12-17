// SVT – Chapitre 1 : le vivant et sa diversité (vivant / non vivant, la cellule, classer en groupes emboîtés, biodiversité).
// Hand-written question bank. Explanations are what Loupio says after an answer.
import { classification } from '../classify.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });

// ---------- 1. Vivant, non vivant, d'origine vivante ----------

const VIVANT_BINS = [
  { id: 'vivant', label: 'Être vivant', icon: '🐞', desc: 'organisme formé de cellules' },
  { id: 'origine', label: 'Non vivant d\'origine vivante', icon: '🍂', desc: 'par exemple une feuille morte ou du bois' },
  { id: 'mineral', label: 'Non vivant sans origine vivante', icon: '🪨', desc: 'par exemple l\'eau ou une roche' },
];

const VIVANT_ITEMS = [
  { label: 'Un chat', icon: '🐈', bin: 'vivant', explain: "Le chat se nourrit, respire, grandit et peut se reproduire : c'est un <b>être vivant</b>." },
  { label: 'Un chêne', icon: '🌳', bin: 'vivant', explain: "Un arbre ne bouge pas de place, mais il se nourrit, respire, grandit et fait des glands : c'est un <b>être vivant</b>." },
  { label: 'Un champignon', icon: '🍄', bin: 'vivant', explain: "Le champignon se nourrit, respire, grandit et se reproduit (spores) : <b>être vivant</b>." },
  { label: 'Une bactérie', icon: '🦠', bin: 'vivant', explain: "Même invisible à l'œil nu, une bactérie se nourrit et se reproduit : c'est un <b>être vivant</b> formé d'une seule cellule." },
  { label: 'Une graine de haricot', icon: '🫘', bin: 'vivant', explain: "La graine contient une petite plante en <b>vie ralentie</b> : semée dans la terre humide, elle germe. Elle est <b>vivante</b>." },
  { label: 'De la mousse sur un mur', icon: '🌿', bin: 'vivant', explain: "La mousse est une petite plante : elle grandit et se reproduit. <b>Être vivant</b>." },
  { label: 'Une moisissure sur du pain', icon: '🍞', bin: 'vivant', explain: "La moisissure est un champignon microscopique qui se nourrit du pain et se multiplie : <b>être vivant</b>." },
  { label: 'Une feuille morte', icon: '🍂', bin: 'origine', explain: "Elle vient d'un arbre mais elle ne grandit plus : elle est <b>d'origine vivante</b>." },
  { label: 'Une table en bois', icon: '🪑', bin: 'origine', explain: "Le bois vient d'un arbre : la table est <b>d'origine vivante</b>, mais elle n'est pas vivante." },
  { label: 'Une coquille d\'escargot vide', icon: '🐚', bin: 'origine', explain: "La coquille a été fabriquée par un escargot : elle est <b>d'origine vivante</b>." },
  { label: 'Une plume tombée', icon: '🪶', bin: 'origine', explain: "La plume a été produite par un oiseau : <b>d'origine vivante</b>." },
  { label: 'Du miel', icon: '🍯', bin: 'origine', explain: "Le miel est fabriqué par les abeilles à partir du nectar des fleurs : <b>d'origine vivante</b>." },
  { label: 'Une feuille de papier', icon: '📄', bin: 'origine', explain: "Le papier est fabriqué avec du bois, qui vient des arbres : <b>d'origine vivante</b>." },
  { label: 'Un pull en laine', icon: '🧶', bin: 'origine', explain: "La laine, ce sont les poils du mouton : <b>d'origine vivante</b>." },
  { label: 'Un caillou', icon: '🪨', bin: 'mineral', explain: "Un caillou ne se nourrit pas et ne se reproduit pas : il est <b>non vivant</b> (minéral)." },
  { label: 'De l\'eau', icon: '💧', bin: 'mineral', explain: "L'eau est indispensable aux êtres vivants, mais elle-même est <b>non vivante</b>." },
  { label: 'Du sable', icon: '🏖️', bin: 'mineral', explain: "Le sable vient de roches broyées : il est <b>non vivant</b>." },
  { label: 'La flamme d\'une gazinière', icon: '🔥', bin: 'mineral', explain: "La flamme est le résultat de la combustion du gaz. Elle ne contient pas de cellules : ce n'est pas un être vivant ni une partie d'organisme." },
  { label: 'Un clou en fer', icon: '🔩', bin: 'mineral', explain: "Le fer est un métal extrait des roches : <b>non vivant</b>." },
  { label: 'Un nuage', icon: '☁️', bin: 'mineral', explain: "Un nuage bouge et grossit, mais ce n'est que de l'eau : <b>non vivant</b>." },
];

const VIVANT_QUIZ = [
  Q('Quel phénomène caractérise les êtres vivants plutôt qu\'une machine ?', ['Développer de nouvelles cellules en grandissant', 'Bouger', 'Faire du bruit', 'Être coloré'],
    "Un être vivant est constitué de <b>cellules</b>. Bouger ou faire du bruit ne suffit pas : une voiture peut faire les deux."),
  Q('Un arbre ne se déplace pas. Est-il vivant ?', ['Oui : il se nourrit, respire, grandit et se reproduit', 'Non : il ne bouge pas', 'Seulement en été', 'Seulement s\'il a des fleurs'],
    "Ne pas se déplacer ne veut pas dire ne pas vivre : l'arbre a toutes les <b>caractéristiques du vivant</b>."),
  Q('Une voiture consomme de l\'essence, rejette des gaz et se déplace. Est-elle vivante ?', ['Non : elle ne grandit pas et ne se reproduit pas', 'Oui : elle se nourrit', 'Oui : elle respire', 'Oui : elle bouge'],
    "Une voiture ne grandit pas, ne se reproduit pas et a été fabriquée par l'humain : elle est <b>non vivante</b>."),
  Q('Une bûche de bois dans la cheminée est…', ['d\'origine vivante', 'un être vivant', 'un minéral', 'une roche'],
    "Le bois vient d'un arbre, mais la bûche ne grandit plus : elle est <b>d'origine vivante</b>."),
  Q('Que veut dire « d\'origine vivante » ?', ['Produit par un être vivant ou morceau d\'un être vivant', 'Qui est encore vivant', 'Qui n\'a jamais été vivant', 'Qui vient d\'une roche'],
    "Une plume, du lait, du bois, une feuille morte : tout ça a été produit par un être vivant. On dit <b>d'origine vivante</b>."),
  Q('Quelle est la dernière étape de la vie de tout être vivant ?', ['La mort', 'La naissance', 'La croissance', 'La reproduction'],
    "Tout être vivant naît, grandit, peut se reproduire puis finit par <b>mourir</b>."),
  Q('Un ours qui hiberne ne mange pas et bouge très peu. Il est…', ['vivant, en vie ralentie', 'mort', 'non vivant', 'devenu un minéral'],
    "Il respire toujours, très lentement, et vit sur ses réserves : il est en <b>vie ralentie</b>."),
  Q('De quoi tous les êtres vivants sont-ils faits ?', ['De cellules', 'De bois', 'De poils', 'De sable'],
    "Animaux, plantes, champignons, bactéries : tous sont formés d'au moins une <b>cellule</b>."),
];

// ---------- 2. La cellule ----------

const CELL_SVG = `
  <path d="M40 110 C30 60 90 35 130 50 C175 65 175 120 160 160 C140 200 70 195 50 165 C42 150 44 130 40 110 Z" fill="#ffeaa7" stroke="#e17055" stroke-width="4"/>
  <ellipse cx="102" cy="108" rx="20" ry="16" fill="#a29bfe" stroke="#6c5ce7" stroke-width="2"/>
  <rect x="230" y="45" width="140" height="140" rx="10" fill="none" stroke="#27ae60" stroke-width="9"/>
  <rect x="238" y="53" width="124" height="124" rx="6" fill="#eafaf1" stroke="#2d3436" stroke-width="2"/>
  <g fill="#2ecc71" stroke="#1e8449" stroke-width="1.5">
    <ellipse cx="255" cy="70" rx="9" ry="5"/><ellipse cx="252" cy="110" rx="9" ry="5"/><ellipse cx="260" cy="155" rx="9" ry="5"/>
    <ellipse cx="300" cy="165" rx="9" ry="5"/><ellipse cx="345" cy="160" rx="9" ry="5"/><ellipse cx="348" cy="120" rx="9" ry="5"/><ellipse cx="295" cy="65" rx="9" ry="5"/>
  </g>
  <ellipse cx="325" cy="85" rx="15" ry="13" fill="#a29bfe" stroke="#6c5ce7" stroke-width="2"/>
  <path d="M36 70 L84 100 M36 198 L54 172 M216 120 L243 110 M364 30 L362 46" stroke="#2d3436" stroke-width="2"/>
  <text x="44" y="222" font-size="14" text-anchor="start" fill="#2d3436">Cellule animale (joue)</text>
  <text x="300" y="222" font-size="14" text-anchor="middle" fill="#2d3436">Cellule végétale (élodée)</text>`;

const CELL_QUIZ = [
  Q('Quelle est la plus petite unité qui forme les êtres vivants ?', ['La cellule', 'L\'organe', 'Le poil', 'La goutte d\'eau'],
    "La <b>cellule</b> est l'unité du vivant : tout être vivant est fait d'une ou de plusieurs cellules."),
  Q('Quel instrument permet d\'observer des cellules ?', ['Le microscope', 'Le télescope', 'Le thermomètre', 'Les jumelles'],
    "Les cellules sont trop petites pour l'œil nu : on les observe au <b>microscope</b>, qui grossit jusqu'à plusieurs centaines de fois."),
  Q('Un être vivant formé d\'une seule cellule est…', ['unicellulaire', 'pluricellulaire', 'non vivant', 'un minéral'],
    "« Uni » veut dire un : <b>unicellulaire</b> = une seule cellule, comme une bactérie ou une paramécie."),
  Q('L\'être humain est formé de milliards de cellules. Il est…', ['pluricellulaire', 'unicellulaire', 'acellulaire', 'microscopique'],
    "« Pluri » veut dire plusieurs : l'humain est <b>pluricellulaire</b>."),
  Q('Quelle partie de la cellule contient les informations qui la commandent ?', ['Le noyau', 'La membrane', 'Le cytoplasme', 'La paroi'],
    "Le <b>noyau</b> contient les informations (le programme) qui dirigent la cellule."),
  Q('Quelle fine enveloppe entoure toutes les cellules ?', ['La membrane', 'La coquille', 'La paroi', 'Le noyau'],
    "Toute cellule est entourée d'une <b>membrane</b>, qui la sépare de l'extérieur."),
  Q('Dans une cellule avec un noyau, comment s\'appelle le contenu entre la membrane et le noyau ?', ['Le cytoplasme', 'Le pollen', 'La sève', 'Le sang'],
    "Entre la membrane et le noyau se trouve le <b>cytoplasme</b>, où la cellule fabrique et transforme des substances."),
  Q('Qu\'ont en plus les cellules de feuille d\'une plante verte ?', ['Une paroi et des chloroplastes', 'Un cerveau', 'Des poils', 'Un squelette'],
    "Les cellules végétales ont une <b>paroi</b> rigide autour de la membrane, et les cellules vertes ont des <b>chloroplastes</b> (petits grains verts)."),
  Q('Les chloroplastes donnent à la feuille sa couleur…', ['verte', 'rouge', 'jaune', 'bleue'],
    "Les <b>chloroplastes</b> contiennent un pigment vert, la chlorophylle : c'est pour ça que les feuilles sont vertes."),
  Q('Lequel de ces êtres vivants est unicellulaire ?', ['La bactérie', 'Le chêne', 'Le chat', 'Le champignon de Paris'],
    "La <b>bactérie</b> n'a qu'une seule cellule. Le chêne, le chat et le champignon de Paris en ont des millions."),
  Q('Une cellule de la joue mesure environ…', ['quelques centièmes de millimètre', 'un centimètre', 'un mètre', 'un millimètre'],
    "Une cellule de la joue mesure environ <b>0,05 mm</b> (cinq centièmes de millimètre) : il en faudrait une vingtaine côte à côte pour faire 1 mm ! On ne la voit qu'au microscope."),
  Q('Pour mieux voir les cellules d\'oignon au microscope, on ajoute…', ['une goutte de colorant', 'du sel', 'du sucre', 'de l\'huile'],
    "Un <b>colorant</b> (comme le bleu de méthylène ou l'eau iodée) rend le noyau et la membrane plus visibles."),
  Q('Qu\'ont en commun une bactérie, un champignon, une plante et un animal ?', ['Ils sont tous faits de cellules', 'Ils ont tous des racines', 'Ils ont tous un squelette', 'Ils sont tous verts'],
    "Le point commun de tout le vivant : être fait de <b>cellules</b>."),
  Q('Une cellule de peau peut…', ['se diviser pour donner deux cellules', 'devenir un caillou', 'vivre sans membrane', 'voir les couleurs'],
    "Une cellule se multiplie en se <b>divisant</b> en deux : c'est ainsi que l'on grandit et que la peau se répare."),
  Q('Où trouve-t-on des cellules dans ton corps ?', ['Partout : peau, muscles, os, sang…', 'Seulement dans le cerveau', 'Seulement dans le sang', 'Nulle part, elles sont dans les plantes'],
    "Tous tes organes sont faits de <b>cellules</b> : tu en as des milliards."),
];

// ---------- 3. Groupes emboîtés ----------

const NEST_VERTEBRES = {
  id: 'cell', label: 'Êtres vivants : cellules', icon: '🦠',
  children: [{
    id: 'squel', label: 'Squelette interne', icon: '🦴',
    children: [
      { id: 'nag', label: 'Nageoires rayonnées', icon: '🐟' },
      { id: 'membres', label: '4 membres chez les ancêtres (tétrapodes)', icon: '🦵', children: [
        { id: 'poils', label: 'Poils', icon: '🐻' },
        { id: 'plumes', label: 'Plumes', icon: '🪶' },
      ] },
    ],
  }],
};

const NEST_VERTEBRES_ITEMS = [
  { label: 'Chat', icon: '🐈', group: 'poils', explain: "Squelette interne, 4 membres et des <b>poils</b>." },
  { label: 'Chauve-souris', icon: '🦇', group: 'poils', explain: "Elle vole, mais elle a des <b>poils</b>, pas de plumes ! Ses ailes sont ses membres avant." },
  { label: 'Phoque', icon: '🦭', group: 'poils', explain: "Il vit surtout dans l'eau, mais il a <b>4 membres</b> (des nageoires avec les mêmes os que ton bras) et des <b>poils</b>. On classe par attributs, pas par milieu de vie !" },
  { label: 'Pigeon', icon: '🕊️', group: 'plumes', explain: "Squelette interne, 4 membres (2 ailes + 2 pattes) et des <b>plumes</b>." },
  { label: 'Manchot', icon: '🐧', group: 'plumes', explain: "Il ne vole pas et nage très bien, mais il a des <b>plumes</b>." },
  { label: 'Autruche', group: 'plumes', explain: "Elle ne vole pas, mais son corps est couvert de <b>plumes</b>." },
  { label: 'Grenouille', icon: '🐸', group: 'membres', explain: "Squelette interne et <b>4 membres</b>, mais ni poils ni plumes : sa peau est nue." },
  { label: 'Lézard', icon: '🦎', group: 'membres', explain: "Squelette interne, <b>4 membres</b> et des écailles (ni poils, ni plumes)." },
  { label: 'Tortue', icon: '🐢', group: 'membres', explain: "Sa carapace est soudée à son squelette interne ; elle a <b>4 membres</b>, sans poils ni plumes." },
  { label: 'Couleuvre', icon: '🐍', group: 'membres', explain: "Elle n'a plus de pattes, mais ses ancêtres avaient quatre membres. Elle appartient donc aux <b>tétrapodes</b>, comme le lézard." },
  { label: 'Truite', icon: '🐟', group: 'nag', explain: "Squelette interne et des <b>nageoires rayonnées</b> (soutenues par de fins rayons osseux)." },
  { label: 'Hippocampe', group: 'nag', explain: "Malgré sa tête de cheval, il a un squelette interne et des <b>nageoires rayonnées</b>." },
  { label: 'Sardine', icon: '🐠', group: 'nag', explain: "Squelette interne et <b>nageoires rayonnées</b>." },
  { label: 'Escargot', icon: '🐌', group: 'cell', explain: "Pas de squelette interne : dans cet arbre, il reste dans « Êtres vivants : <b>cellules</b> »." },
  { label: 'Champignon', icon: '🍄', group: 'cell', explain: "Il est fait de <b>cellules</b>, mais n'a aucun des autres attributs de cet arbre." },
  { label: 'Pâquerette', icon: '🌼', group: 'cell', explain: "Une plante est faite de <b>cellules</b> mais n'a pas de squelette." },
];

const NEST_ARTICULES = {
  id: 'cell2', label: 'Êtres vivants : cellules', icon: '🦠',
  children: [
    { id: 'squel2', label: 'Squelette interne', icon: '🦴' },
    { id: 'pattes', label: 'Pattes articulées', icon: '🦀', children: [
      { id: 'six', label: '6 pattes', icon: '🐜' },
      { id: 'huit', label: '8 pattes', icon: '🕷️' },
    ] },
    { id: 'coq', label: 'Coquille', icon: '🐚' },
  ],
};

const NEST_ARTICULES_ITEMS = [
  { label: 'Fourmi', icon: '🐜', group: 'six', explain: "Pattes articulées : <b>6 pattes</b> (c'est un insecte)." },
  { label: 'Papillon', icon: '🦋', group: 'six', explain: "Pattes articulées : <b>6 pattes</b>." },
  { label: 'Coccinelle', icon: '🐞', group: 'six', explain: "Compte ses pattes : <b>6</b>, articulées." },
  { label: 'Abeille', icon: '🐝', group: 'six', explain: "Pattes articulées : <b>6 pattes</b>." },
  { label: 'Araignée', icon: '🕷️', group: 'huit', explain: "Pattes articulées : <b>8 pattes</b>. Ce n'est pas un insecte !" },
  { label: 'Scorpion', icon: '🦂', group: 'huit', explain: "Ses pinces ne sont pas des pattes : il a <b>8 pattes</b> articulées." },
  { label: 'Tique adulte', group: 'huit', explain: "La tique adulte a <b>8 pattes</b> articulées, comme l'araignée." },
  { label: 'Crabe', icon: '🦀', group: 'pattes', explain: "Il a des <b>pattes articulées</b>, mais 10 (pinces comprises) : ni 6, ni 8." },
  { label: 'Mille-pattes', group: 'pattes', explain: "Beaucoup de <b>pattes articulées</b> : bien plus que 6 ou 8." },
  { label: 'Escargot', icon: '🐌', group: 'coq', explain: "Pas de pattes : il a une <b>coquille</b>." },
  { label: 'Moule', icon: '🦪', group: 'coq', explain: "Elle vit dans la mer, entre deux <b>coquilles</b>." },
  { label: 'Lapin', icon: '🐇', group: 'squel2', explain: "Le lapin a un <b>squelette interne</b>." },
  { label: 'Truite', icon: '🐟', group: 'squel2', explain: "Les arêtes forment son <b>squelette interne</b>." },
  { label: 'Ver de terre', icon: '🪱', group: 'cell2', explain: "Ni squelette, ni pattes, ni coquille : seulement des <b>cellules</b>." },
  { label: 'Fougère', icon: '🌿', group: 'cell2', explain: "Une plante est faite de <b>cellules</b> ; elle n'a aucun autre attribut de cet arbre." },
];

const KINSHIP_TREE = `<svg class="fig" viewBox="0 0 300 130" role="img" aria-label="Arbre de parenté. En remontant les branches : Chat vers le nœud B ; Chauve-souris vers B ; Pigeon vers A. B est relié à A, et A est relié à la base de l’arbre.">
  <path d="M22 65 H75 V102 H215 M75 65 V39 H145 V17 H215 M145 39 V60 H215" fill="none" stroke="#636e72" stroke-width="3"/>
  <circle cx="75" cy="65" r="5" fill="#6c5ce7"/><circle cx="145" cy="39" r="5" fill="#6c5ce7"/>
  <g fill="#2d3436" font-size="12"><text x="60" y="59">A</text><text x="130" y="33">B</text></g>
  <g fill="#2d3436" font-size="12"><text x="220" y="21">Chat</text><text x="220" y="64">Chauve-souris</text><text x="220" y="106">Pigeon</text></g>
</svg>`;

const CLASS_QUIZ = [
  Q('Pour classer les êtres vivants, les scientifiques utilisent…', ['les attributs qu\'ils partagent', 'ce qu\'ils mangent', 'l\'endroit où ils vivent', 'leur taille'],
    "On classe d'après les <b>attributs</b> partagés (squelette, poils, plumes…), pas d'après le régime alimentaire ou le milieu de vie."),
  Q('Le dauphin et le requin vivent tous deux dans la mer. Lequel est plus proche du chien ?', ['Le dauphin (il a des poils et allaite)', 'Le requin', 'Aucun des deux', 'Les deux autant'],
    "Le dauphin partage avec le chien les <b>poils</b> et les mamelles. Vivre au même endroit n'est pas un critère de classification."),
  Q('Mettre tous les animaux mangeurs de viande dans le même groupe suffit-il à montrer leur parenté ?', ['Non : ce classement renseigne sur le régime, pas sur leur parenté', 'Oui : les carnivores sont tous des cousins proches', 'Oui : tous les carnivores sont des mammifères', 'Non : aucun animal ne mange de viande'],
    "Un classement par régime alimentaire répond à une autre question. Pour chercher des <b>liens de parenté</b>, on compare par exemple les poils, les plumes et le squelette."),
  Q('Qu\'est-ce qu\'un attribut ?', ['Un caractère que l\'on peut observer chez l\'être vivant (poils, plumes…)', 'Ce que l\'animal mange', 'Le pays où il vit', 'Son nom'],
    "Un <b>attribut</b> est un caractère observable : « a des plumes », « a 6 pattes », « a une coquille »…"),
  Q('Dans les groupes emboîtés, le groupe « Plumes » est placé dans…', ['le groupe « 4 membres »', 'le groupe « Nageoires rayonnées »', 'le groupe « 6 pattes »', 'le groupe « Coquille »'],
    "Tous les animaux à plumes ont aussi <b>4 membres</b> (2 ailes + 2 pattes) et un squelette interne : le groupe « Plumes » est emboîté dedans."),
  Q('Dans un classement, la boîte « Plumes » est dans « 4 membres », elle-même dans « Squelette interne ». Que peut-on affirmer d’un animal de la boîte « Plumes » ?', ['Il a les trois attributs', 'Il a seulement des plumes et quatre membres', 'Il a des plumes mais peut ne pas avoir de squelette interne'],
    "Un animal dans une petite boîte appartient aussi aux boîtes qui l’entourent. Il a donc des plumes, quatre membres et un squelette interne."),
  Q('La chauve-souris vole. Avec qui est-elle classée ?', ['Avec les animaux à poils', 'Avec les animaux à plumes', 'Avec les insectes', 'Avec les animaux à coquille'],
    "Voler n'est pas un critère : la chauve-souris a des <b>poils</b>, elle est classée avec le chat et la souris."),
  Q('Pourquoi ne fait-on pas de groupe « animaux qui vivent dans l\'eau » ?', ['Car le milieu de vie n\'est pas un attribut', 'Car il n\'y a pas d\'animaux dans l\'eau', 'Car ils sont trop nombreux', 'Car l\'eau est non vivante'],
    "Le milieu de vie n'est pas un <b>attribut</b> : la baleine, la truite et la moule vivent dans l'eau mais sont très différentes."),
  Q('Quel attribut partagent l\'araignée et la fourmi ?', ['Des pattes articulées', 'Des poils', 'Un squelette interne', 'Une coquille'],
    "Toutes deux ont des <b>pattes articulées</b>. Mais l'araignée en a 8 et la fourmi 6."),
  Q('Quel attribut partagent la grenouille, le pigeon et le chat ?', ['4 membres (et un squelette interne)', 'Des plumes', 'Des poils', 'Des nageoires rayonnées'],
    "Tous trois ont un squelette interne et <b>4 membres</b>."),
  Q('Quel attribut partagent TOUS les êtres vivants ?', ['Ils sont faits de cellules', 'Ils ont un squelette', 'Ils ont des feuilles', 'Ils ont des pattes'],
    "La <b>cellule</b> est l'attribut commun à tout le vivant : c'est la plus grande boîte."),
  { ...Q('D\'après cet arbre, lequel partage avec le chat l\'ancêtre commun le plus récent ?', ['La chauve-souris', 'Le pigeon', 'Les deux au même nœud'], "Les branches du chat et de la chauve-souris se rejoignent au même <b>nœud</b>, avant de rejoindre celle du pigeon quand on remonte l'arbre."), visual: KINSHIP_TREE },
];

// ---------- 4. Biodiversité ----------

const BIODIV_QUIZ = [
  Q('Que désigne la biodiversité ?', ['La diversité des êtres vivants et des milieux', 'Le nombre d\'humains sur Terre', 'La diversité des roches', 'Les produits « bio »'],
    "La <b>biodiversité</b>, c'est toute la variété du vivant : les espèces, les individus d'une même espèce et les milieux."),
  Q('Pour deux populations d\'animaux, quel indice peut aider à reconnaître qu\'elles appartiennent à la même espèce ?', ['Leurs individus peuvent avoir ensemble des petits fertiles', 'Elles habitent toujours au même endroit', 'Elles mangent toujours la même chose', 'Leurs individus ont tous exactement la même couleur'],
    "Chez de nombreux animaux, la possibilité d'avoir des descendants capables de se reproduire est un indice utile. La ressemblance seule ne suffit pas et ce critère ne convient pas à tous les êtres vivants."),
  Q('Un caniche et un labrador appartiennent…', ['à la même espèce (le chien)', 'à deux espèces différentes', 'à la même espèce que le chat', 'à aucune espèce'],
    "Ce sont deux races de <b>la même espèce</b> : ils peuvent avoir des chiots ensemble. Les individus d'une espèce sont variés."),
  Q('Environ combien d\'espèces les scientifiques ont-ils déjà décrites ?', ['Environ 2 millions', 'Environ 2 000', 'Environ 200', 'Environ 20'],
    "Environ <b>2 millions</b> d'espèces sont décrites… et il en reste beaucoup à découvrir !"),
  Q('Quel changement est une menace pour la biodiversité locale ?', ['La destruction des milieux de vie', 'Le retour du printemps', 'L’alternance du jour et de la nuit', 'Les marées ordinaires'],
    "Quand on rase une forêt ou qu'on assèche une zone humide, les espèces perdent leur <b>milieu de vie</b>."),
  Q('Une espèce introduite par l\'humain dans un milieu où elle n\'existait pas, qui s\'y répand et menace les espèces locales, est dite…', ['envahissante', 'endémique', 'disparue', 'protégée'],
    "Une espèce <b>envahissante</b> (comme le frelon asiatique en France) peut prendre la place des espèces locales."),
  Q('Les abeilles disparaissent dans certaines régions. Une cause est…', ['l\'usage de certains pesticides', 'le chant des oiseaux', 'les fleurs', 'la lune'],
    "Certains <b>pesticides</b> tuent ou affaiblissent les abeilles et d'autres insectes pollinisateurs."),
  Q('Pêcher plus de poissons qu\'il n\'en naît, c\'est…', ['la surpêche', 'la pollinisation', 'l\'élevage', 'la germination'],
    "La <b>surpêche</b> vide les mers plus vite que les poissons ne se reproduisent."),
  Q('Quelle action protège la biodiversité ?', ['Créer des réserves naturelles', 'Couper les haies', 'Jeter ses déchets dans la rivière', 'Cueillir les fleurs rares'],
    "Les <b>réserves naturelles</b> et parcs protègent les milieux et les espèces qui y vivent."),
  Q('Une espèce dont il ne reste plus aucun individu vivant est…', ['éteinte (disparue)', 'menacée', 'envahissante', 'protégée'],
    "Comme le dodo de l'île Maurice : une espèce <b>éteinte</b> ne reviendra jamais."),
  Q('Pourquoi une haie est-elle utile à la biodiversité ?', ['Elle abrite et nourrit oiseaux, insectes et petits mammifères', 'Elle empêche la pluie', 'Elle pollue le sol', 'Elle chasse tous les animaux'],
    "La <b>haie</b> est un refuge : nids, abris, baies, fleurs pour les pollinisateurs."),
  Q('Le réchauffement climatique menace la biodiversité car…', ['certaines espèces ne supportent pas le changement de température', 'il fait pousser trop de fleurs', 'il fait disparaître la nuit', 'il n\'a aucun effet'],
    "Le <b>changement climatique</b> modifie les milieux plus vite que certaines espèces ne peuvent s'adapter (ex. coraux)."),
  Q('Dans un champ, des roches contiennent des coquilles d’animaux marins fossilisées. Quel ancien milieu ces fossiles suggèrent-ils ?', ['Une mer', 'Une forêt', 'Un désert de sable', 'Un glacier'], "Les coquilles sont des traces d'<b>êtres vivants marins</b> : elles indiquent qu'une mer occupait probablement ce lieu avant le champ actuel."),
  Q('On ne retrouve plus d’ammonites dans les couches de roche postérieures à la crise d’il y a environ 66 millions d’années. Quel changement cela illustre-t-il ?', ['La disparition d’un groupe d’animaux marins', 'L’apparition des premières plantes', 'Le retour des ammonites après la crise', 'La formation des premières mers'], "Les fossiles montrent que certains groupes, comme les <b>ammonites</b>, disparaissent lors d'une crise biologique."),
];

const BIODIVERSITY_CARDS = [
  { label: '🌳 Couper une forêt pour construire', good: true, explain: "La <b>déforestation</b> détruit le milieu de vie de nombreuses espèces." },
  { label: '🧪 Verser des pesticides partout', good: true, explain: "Les <b>pesticides</b> tuent aussi des insectes utiles comme les abeilles." },
  { label: '🎣 Pêcher toujours plus de poissons', good: true, explain: "La <b>surpêche</b> fait disparaître des espèces de poissons." },
  { label: '🛢️ Une marée noire', good: true, explain: "Le pétrole <b>pollue</b> l'eau et tue oiseaux et poissons." },
  { label: '🐝 Introduire le frelon asiatique', good: true, explain: "Une <b>espèce envahissante</b> attaque les abeilles locales." },
  { label: '🏗️ Assécher une zone humide', good: true, explain: "Les marais abritent beaucoup d'espèces : les assécher détruit leur <b>milieu</b>." },
  { label: '🛍️ Sacs plastiques dans la mer', good: true, explain: "Les tortues les confondent avec des méduses : la <b>pollution plastique</b> tue." },
  { label: '🌡️ Le réchauffement climatique', good: true, explain: "Il modifie les milieux : coraux qui blanchissent, espèces qui doivent se déplacer." },
  { label: '🦏 Le braconnage', good: true, explain: "Chasser illégalement des espèces rares (rhinocéros, éléphants) les menace d'<b>extinction</b>." },
  { label: '🌸 Planter une haie fleurie', good: false, explain: "Une haie <b>abrite et nourrit</b> insectes et oiseaux : elle protège la biodiversité." },
  { label: '🏞️ Créer une réserve naturelle', good: false, explain: "Une réserve <b>protège</b> les espèces et leurs milieux." },
  { label: '🐞 Remplacer un pesticide par des coccinelles', good: false, explain: "Les coccinelles mangent les pucerons : c'est une <b>lutte biologique</b> qui protège la biodiversité." },
  { label: '🪺 Installer un nichoir', good: false, explain: "Un nichoir offre un <b>abri</b> aux oiseaux." },
  { label: '🐸 Aider les crapauds à traverser la route', good: false, explain: "Les crapaudromes <b>protègent</b> les amphibiens pendant leur migration." },
  { label: '🌼 Laisser une zone d\'herbe non tondue', good: false, explain: "Les fleurs sauvages nourrissent les <b>pollinisateurs</b>." },
  { label: '🐟 Respecter la taille minimale des poissons pêchés', good: false, explain: "Les jeunes poissons peuvent grandir et se <b>reproduire</b>." },
];

export default {
  id: 'svt-ch1',
  subject: 'svt',
  title: 'Chapitre 1 – Le vivant et sa diversité',
  short: 'Ch. 1',
  lessons: [
    {
      id: 'svt1-vivant', title: 'Vivant ou pas ?', icon: 'leaf', engine: 'mix', topic: 'Caractéristiques du vivant',
      params: {
        parts: [
          { engine: 'sort', params: { bins: VIVANT_BINS, items: VIVANT_ITEMS, perRound: 6, prompt: 'Être vivant, non vivant d\'origine vivante ou non vivant sans origine vivante ?' } },
          { engine: 'quiz', params: { questions: VIVANT_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: 'svt1-cellule', title: 'La cellule', icon: 'flask', engine: 'mix', topic: 'La cellule',
      params: {
        parts: [
          { engine: 'diagram', params: {
            title: 'Légende ces deux cellules vues au microscope',
            viewBox: '0 0 400 235',
            svg: CELL_SVG,
            spots: [
              { x: 22, y: 62, answer: 'Noyau' },
              { x: 130, y: 150, answer: 'Cytoplasme' },
              { x: 24, y: 210, answer: 'Membrane' },
              { x: 366, y: 18, answer: 'Paroi' },
              { x: 200, y: 126, answer: 'Chloroplaste' },
            ],
            extraLabels: ['Pollen', 'Écaille'],
            explain: '<br>Les cellules animales et végétales observées ici ont une <b>membrane</b>, du <b>cytoplasme</b> et un <b>noyau</b>. Les cellules végétales ont en plus une <b>paroi</b> rigide et, dans les parties vertes, des <b>chloroplastes</b>.',
          } },
          { engine: 'quiz', params: { questions: CELL_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: 'svt1-classer', title: 'Les groupes emboîtés', icon: 'shapes', engine: 'mix', topic: 'Classer les êtres vivants',
      params: {
        parts: [
          { engine: 'nest', params: { root: NEST_VERTEBRES, items: NEST_VERTEBRES_ITEMS, perRound: 6 } },
          { engine: 'nest', params: { root: NEST_ARTICULES, items: NEST_ARTICULES_ITEMS, perRound: 5 } },
          { engine: 'quiz', params: { questions: CLASS_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: 'svt1-biodiv', title: 'La biodiversité', icon: 'globe', engine: 'mix', topic: 'Biodiversité',
      params: {
        parts: [
          { engine: 'sort', params: classification('Classe les activités selon leur effet sur la biodiversité.', BIODIVERSITY_CARDS, 10, 'Menace la biodiversité', 'Protège la biodiversité') },
          { engine: 'quiz', params: { questions: BIODIV_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: 'svt1-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Le vivant et sa diversité (révision)', boss: true,
      params: {
        parts: [
          { engine: 'sort', params: { bins: VIVANT_BINS, items: VIVANT_ITEMS, perRound: 4 } },
          { engine: 'nest', params: { root: NEST_VERTEBRES, items: NEST_VERTEBRES_ITEMS, perRound: 4 } },
          { engine: 'quiz', params: { questions: [...CELL_QUIZ, ...CLASS_QUIZ, ...BIODIV_QUIZ], count: 5 } },
        ],
      },
    },
  ],
};
