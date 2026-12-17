import { chapter, lesson, question } from '../outils.js';

const repere = `<svg class="fig" viewBox="0 0 220 220" role="img"
    aria-label="Repère : à partir de O, A est à deux carreaux à gauche et un vers le haut ; B est à un carreau à droite et deux vers le bas."
    xmlns="http://www.w3.org/2000/svg">
  <rect width="220" height="220" fill="white"/>
  <path d="M20 30V190 M40 30V190 M60 30V190 M80 30V190 M120 30V190 M140 30V190 M160 30V190 M180 30V190
    M20 30H180 M20 50H180 M20 70H180 M20 90H180 M20 130H180 M20 150H180 M20 170H180 M20 190H180"
    stroke="#b2bec3" fill="none"/>
  <path d="M20 110H195 l-6 -4 m6 4 l-6 4 M100 190V15 l-4 6 m4 -6 l4 6" stroke="#262238" stroke-width="1.5" fill="none"/>
  <g fill="#262238" font-size="12">
    <text x="88" y="124">O</text><text x="117" y="124">1</text><text x="104" y="86">1</text>
    <text x="198" y="114">x</text><text x="109" y="20">y</text>
  </g>
  <g fill="#075985" font-size="13" font-weight="bold">
    <circle cx="60" cy="90" r="4"/><text x="48" y="83">A</text>
    <circle cx="120" cy="150" r="4"/><text x="128" y="154">B</text>
  </g>
</svg>`;

const questions = [
  question('Quelles sont les coordonnées de B ?', '(1 ; −2)', ['(−2 ; 1)', '(1 ; 2)', '(−1 ; −2)'],
    'On lit d’abord l’abscisse, sur l’horizontale : 1 vers la droite. Puis l’ordonnée : 2 vers le bas, donc −2.', repere),
  question('Quelles sont les coordonnées du symétrique de A par rapport à O ?', '(2 ; −1)', ['(2 ; 1)', '(−2 ; −1)', '(1 ; −2)'],
    'Le point A a pour coordonnées (−2 ; 1). Par un demi-tour autour de l’origine O, les deux coordonnées deviennent opposées.', repere),
  question('M′ est le symétrique de M par rapport à I. Si MI = 4 cm et M est distinct de I, combien mesure MM′ ?', '8 cm', ['4 cm', '2 cm', '16 cm'],
    'I est le milieu de [MM′]. Les longueurs MI et IM′ valent chacune 4 cm, donc MM′ = 8 cm.'),
  question('La symétrie de centre O transforme un triangle en un autre triangle. Que deviennent les mesures de ses angles ?', 'Elles sont conservées.', ['Elles doublent.', 'Elles sont divisées par 2.', 'Elles augmentent toutes de 180°.'],
    'La symétrie centrale est un demi-tour de la figure. Tourner une figure ne change ni les longueurs ni les ouvertures de ses angles.'),
  question('Les angles A et B d’un triangle ABC mesurent 38° et 72°. Combien mesure l’angle C ?', '70°', ['110°', '34°', '20°'],
    'La somme des angles du triangle vaut 180°. Il reste 180° − 38° − 72° = 70°.'),
  question('ABC est isocèle en A. Son angle au sommet A mesure 40°. Combien mesure l’angle B ?', '70°', ['40°', '50°', '140°'],
    'Les angles à la base B et C sont égaux. Ils se partagent les 140° qui restent : chacun mesure 70°.'),
  question('Un triangle de côtés 3 cm, 4 cm et 8 cm est-il constructible ?', 'Non, car 3 + 4 &lt; 8.', ['Oui, car 3 + 8 &gt; 4.', 'Oui, car les trois longueurs sont positives.', 'Non, car les trois longueurs sont différentes.'],
    'Pour un triangle non aplati, le plus grand côté doit être plus court que la somme des deux autres. Ici, 8 dépasse 7.'),
  question('Deux droites parallèles sont coupées par une sécante. Entre les parallèles, un angle mesure 65°. Combien mesure l’angle alterne-interne qui lui correspond ?', '65°', ['115°', '25°', '130°'],
    'Avec deux droites parallèles, les angles alternes-internes sont égaux : ils sont entre les parallèles, de part et d’autre de la sécante.'),
  question('Dans le parallélogramme ABCD, l’angle en A mesure 115°. Combien mesure l’angle en B ?', '65°', ['115°', '75°', '25°'],
    'Dans un parallélogramme, deux angles consécutifs sont supplémentaires. 180° − 115° = 65°.'),
  question('Une boîte est un prisme droit à base triangulaire. Combien de faces a-t-elle ?', '5', ['3', '4', '6'],
    'Il y a deux bases triangulaires et trois faces latérales rectangulaires, une pour chaque côté du triangle.'),
  question('Un cylindre droit a une base d’aire 15 cm² et une hauteur de 4 cm. Quel est son volume ?', '60 cm³', ['19 cm³', '30 cm³', '120 cm³'],
    'Le volume d’un cylindre se calcule par aire de base × hauteur, soit 15 × 4 = 60 cm³.'),
  question('Tu déroules la paroi d’un cylindre droit de 8 cm de haut. Le tour du disque de base mesure 15 cm. Quel rectangle faut-il découper pour refaire la paroi, sans chevauchement ?', '8 cm × 15 cm', ['8 cm × 8 cm', '8 cm × 30 cm', '15 cm × 15 cm'],
    'Un côté du rectangle suit la hauteur du cylindre (8 cm). L’autre fait exactement un tour de la base (15 cm).'),
];

const bins = [
  { id: 'always', label: 'Toujours vrai' },
  { id: 'sometimes', label: 'Vrai dans certains cas' },
  { id: 'never', label: 'Jamais vrai' },
];

const items = [
  { label: 'Les diagonales d’un parallélogramme se coupent en leur milieu.', bin: 'always', explain: 'Le point d’intersection des diagonales est le centre de symétrie du parallélogramme.' },
  { label: 'Les côtés opposés d’un parallélogramme ont la même longueur.', bin: 'always', explain: 'Le demi-tour autour du centre du parallélogramme échange chacun de ses côtés avec son côté opposé.' },
  { label: 'Les diagonales d’un parallélogramme ont la même longueur.', bin: 'sometimes', explain: 'C’est vrai pour un rectangle, donc aussi pour un carré, mais faux pour un losange non carré.' },
  { label: 'Un parallélogramme a quatre côtés de même longueur.', bin: 'sometimes', explain: 'Les losanges en ont quatre, mais un rectangle qui n’est pas un carré n’en a que deux paires de même longueur.' },
  { label: 'Un parallélogramme a exactement un angle droit.', bin: 'never', explain: 'Si un angle vaut 90°, son opposé et ses deux angles voisins valent aussi 90° : c’est un rectangle.' },
  { label: 'Un triangle a deux angles droits.', bin: 'never', explain: 'Deux angles droits totalisent déjà 180°. Il ne resterait rien pour le troisième angle.' },
  { label: 'Un triangle rectangle a deux angles de 45°.', bin: 'sometimes', explain: 'C’est vrai s’il est aussi isocèle. Un triangle d’angles 90°, 30° et 60° est un contre-exemple.' },
  { label: 'Un triangle équilatéral a trois angles de 60°.', bin: 'always', explain: 'Ses trois angles sont égaux et leur somme vaut 180° : chacun mesure donc 60°.' },
  { label: 'Un triangle non aplati a un côté plus long que la somme des deux autres.', bin: 'never', explain: 'Dans un triangle non aplati, chacun des côtés est plus court que la somme des deux autres.' },
  { label: 'Un triangle non aplati a un angle obtus.', bin: 'sometimes', explain: 'Le triangle d’angles 100°, 40°, 40° en a un, mais le triangle équilatéral n’en a aucun.' },
];

export default chapter('maths', 'maths-geometrie', 'Espace et géométrie', 'Géométrie', [
  lesson('maths-geometrie-figures', 'Se repérer et raisonner sur les figures', 'shapes', 'quiz', { questions, count: 8 }),
  lesson('maths-geometrie-proprietes', 'Toujours, parfois ou jamais ?', 'ruler', 'sort', {
    prompt: 'Pour chaque propriété, indique quand elle est vraie.',
    recallPrompt: 'Cette propriété est-elle toujours vraie, vraie dans certains cas ou jamais vraie ?',
    bins,
    items,
    perRound: 7,
  }),
], 'Lire un repère, utiliser la symétrie centrale, raisonner sur les angles, les triangles, les parallélogrammes et les solides.');
