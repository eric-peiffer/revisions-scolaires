// SVT – Chapitre 3 : nutrition des végétaux, producteurs / consommateurs / décomposeurs,
// chaînes alimentaires et réseaux trophiques. Hand-written question bank.
// Convention: in a food chain the arrow means « est mangé par » and goes from the eaten to the eater.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });

// ---------- 1. Besoins des plantes vertes ----------

const PLANT_LAB = [
  { title: 'une plante à l\'obscurité', add: '🌱', into: 'On compare deux pots identiques de jeunes haricots, à la même température et avec le même arrosage. Seul un des pots est éclairé.', liquid: '#b8e994', anim: 'none', action: 'Attendre 2 semaines',
    observe: 'Sans lumière, les plants jaunissent et s\'affaiblissent. Avec la lumière, ils sont verts et ont grandi.',
    question: 'Que montre cette expérience ?',
    choices: ['La plante verte a besoin de lumière pour produire sa matière', 'La plante a besoin d\'obscurité', 'La plante n\'a pas besoin d\'eau', 'La couleur ne dépend de rien'], answer: 0,
    explain: "Seule la <b>lumière</b> change entre les deux pots : sans lumière, la plante verte ne peut pas fabriquer sa propre matière." },
  { title: 'une plante sans eau', add: '🪴', into: 'Deux pots de géranium à la lumière : l\'un est arrosé, l\'autre jamais.', liquid: '#f6e58d', anim: 'none', action: 'Attendre 2 semaines',
    observe: 'Le géranium non arrosé a les feuilles flétries et sèches.',
    question: 'Que montre cette expérience ?',
    choices: ['La plante a besoin d\'eau', 'La plante a besoin d\'obscurité', 'La plante a besoin de sucre', 'Le pot était trop petit'], answer: 0,
    explain: "Seule l'<b>eau</b> change : la plante prélève l'eau du sol par ses racines." },
  { title: 'eau pure ou eau avec sels minéraux', add: '🧂', into: 'Deux jeunes plants de maïs poussent les racines dans l\'eau, à la lumière : l\'un dans de l\'eau distillée, l\'autre dans de l\'eau avec des sels minéraux.', liquid: '#74b9ff', anim: 'dissolve', action: 'Attendre 3 semaines',
    observe: 'Le plant dans l\'eau distillée reste petit et pâle ; l\'autre est grand et vert.',
    question: 'Que montre cette expérience ?',
    choices: ['La plante a besoin de sels minéraux', 'La plante a besoin de sucre', 'L\'eau distillée est toxique', 'Les racines ne servent à rien'], answer: 0,
    explain: "Les <b>sels minéraux</b> dissous dans l'eau du sol sont indispensables à la plante (c'est ce qu'apportent les engrais)." },
  { title: 'une plante privée de dioxyde de carbone', add: '🫙', into: 'Deux plantes à la lumière sous deux cloches : sous l\'une, un produit absorbe tout le dioxyde de carbone de l\'air.', liquid: '#dff9fb', anim: 'none', action: 'Attendre 2 semaines',
    observe: 'La plante privée de dioxyde de carbone ne grossit pas ; l\'autre a grandi.',
    question: 'Que montre cette expérience ?',
    choices: ['La plante a besoin du dioxyde de carbone de l\'air', 'La plante a besoin d\'une cloche', 'Le dioxyde de carbone est un poison pour les plantes', 'La plante se nourrit de terre'], answer: 0,
    explain: "La plante prélève le <b>dioxyde de carbone</b> de l'air par ses feuilles pour fabriquer sa matière." },
  { title: 'l\'élodée à la lumière', add: '🌿', into: 'On place une plante aquatique (l\'élodée) dans l\'eau, sous une lampe.', liquid: '#81ecec', anim: 'bubbles', action: 'Allumer la lampe',
    observe: 'Des petites bulles de gaz se dégagent des feuilles.',
    question: 'Que montrent les bulles à elles seules ?',
    choices: ['Un gaz est libéré, mais les bulles ne suffisent pas à l\'identifier', 'Le gaz est forcément du dioxygène', 'Le gaz est forcément du dioxyde de carbone', 'L\'eau est en train de bouillir'], answer: 0,
    explain: "Les bulles montrent qu'un gaz est libéré. À la lumière, la photosynthèse produit du <b>dioxygène</b> ; pour identifier le gaz ici, il faudrait un autre test." },
  { title: 'l\'élodée dans le noir', add: '🌑', into: 'La même élodée est placée dans le noir complet.', liquid: '#2d3436', anim: 'none', action: 'Éteindre la lumière',
    observe: 'Plus aucune bulle ne se dégage.',
    question: 'Comment interpréter cette observation ?',
    choices: ['Elle est compatible avec l\'arrêt de la photosynthèse dans le noir', 'L\'élodée est morte instantanément', 'L\'eau est devenue solide', 'L\'élodée libère plus de bulles dans le noir'], answer: 0,
    explain: "La photosynthèse a besoin de <b>lumière</b>. Ne plus voir de bulles est compatible avec son arrêt, mais cela ne mesure pas tous les échanges de gaz de la plante." },
];

const PLANT_QUIZ = [
  Q('De quoi une plante verte a-t-elle besoin pour fabriquer sa matière ?', ['Lumière, eau, sels minéraux et dioxyde de carbone', 'Viande et sucre', 'Seulement de terre', 'Seulement d\'obscurité'],
    "Avec la <b>lumière</b>, l'<b>eau</b>, les <b>sels minéraux</b> et le <b>dioxyde de carbone</b>, la plante verte fabrique sa propre matière."),
  Q('Par où la plante prélève-t-elle l\'eau et les sels minéraux ?', ['Par les racines', 'Par les fleurs', 'Par les fruits', 'Par les pétales'],
    "Les <b>racines</b> (et leurs poils absorbants) puisent l'eau et les sels minéraux du sol."),
  Q('Par où la plante prélève-t-elle le dioxyde de carbone ?', ['Par les feuilles', 'Par les racines', 'Par les graines', 'Par la tige souterraine'],
    "Le dioxyde de carbone de l'air entre par de minuscules orifices des <b>feuilles</b>."),
  Q('Pourquoi dit-on que les plantes vertes sont des « producteurs primaires » ?', ['Elles fabriquent leur matière à partir de matière minérale', 'Elles mangent d\'autres êtres vivants', 'Elles sont les plus grandes', 'Elles vivent longtemps'],
    "Elles n'ont pas besoin de manger : elles <b>produisent</b> leur matière à partir d'eau, de sels minéraux et de dioxyde de carbone, grâce à la lumière."),
  Q('Une plante verte grandit dans un pot. D\'où vient surtout sa nouvelle matière ?', ['De l\'eau et du dioxyde de carbone de l\'air', 'De la terre du pot, qui diminue beaucoup', 'Des insectes qu\'elle mange', 'De la lumière seulement'],
    "La terre du pot diminue à peine ! La matière vient surtout de l'<b>eau</b> et du <b>dioxyde de carbone</b>, avec un peu de sels minéraux."),
  Q('Dans une expérience, pour savoir si la lumière est nécessaire, on doit…', ['changer seulement la lumière, tout le reste identique', 'changer la lumière et l\'eau en même temps', 'prendre deux plantes différentes', 'ne pas arroser'],
    "Pour tester un facteur, on ne fait varier qu'<b>un seul paramètre</b> à la fois : sinon on ne sait pas lequel est responsable."),
  Q('Que contiennent les engrais ?', ['Des sels minéraux', 'Du sucre', 'Du dioxygène', 'De la lumière'],
    "Les <b>engrais</b> apportent des sels minéraux pour que les cultures poussent mieux."),
  Q('Qu\'est-ce qui donne leur couleur verte aux feuilles ?', ['La chlorophylle', 'Le sel', 'L\'eau', 'La sève brute'],
    "La <b>chlorophylle</b>, dans les chloroplastes, capte la lumière."),
  Q('Les champignons ne sont pas verts. Peuvent-ils fabriquer leur matière à partir de la lumière ?', ['Non, ils se nourrissent de matière déjà fabriquée', 'Oui, comme les plantes vertes', 'Oui, la nuit', 'Seulement en été'],
    "Sans chlorophylle, les <b>champignons</b> prennent leur matière à d'autres êtres vivants ou à des restes : ce ne sont pas des producteurs."),
  Q('Une algue verte de l\'océan est…', ['un producteur primaire', 'un consommateur', 'un décomposeur', 'un minéral'],
    "Comme les plantes vertes, les <b>algues</b> fabriquent leur matière grâce à la lumière."),
];

// ---------- 2. Producteurs, consommateurs, décomposeurs ----------

const ROLE_BINS = [
  { id: 'prod', label: 'Producteurs primaires', icon: '🌿', desc: 'fabriquent leur matière grâce à la lumière' },
  { id: 'cons', label: 'Consommateurs', icon: '🦊', desc: 'mangent d\'autres êtres vivants' },
  { id: 'dec', label: 'Décomposeurs', icon: '🍄', desc: 'se nourrissent de restes et de cadavres' },
];

const ROLE_ITEMS = [
  { label: 'Herbe', icon: '🌱', bin: 'prod', explain: "Plante verte : <b>producteur primaire</b>." },
  { label: 'Chêne', icon: '🌳', bin: 'prod', explain: "Plante verte : <b>producteur primaire</b>." },
  { label: 'Algue verte', icon: '🌊', bin: 'prod', explain: "Elle fabrique sa matière grâce à la lumière : <b>producteur primaire</b>." },
  { label: 'Blé', icon: '🌾', bin: 'prod', explain: "Plante verte : <b>producteur primaire</b>." },
  { label: 'Pommier', icon: '🍎', bin: 'prod', explain: "Plante verte : <b>producteur primaire</b>." },
  { label: 'Salade', icon: '🥬', bin: 'prod', explain: "Plante verte : <b>producteur primaire</b>." },
  { label: 'Lapin', icon: '🐇', bin: 'cons', explain: "Il mange de l'herbe : <b>consommateur</b> (herbivore)." },
  { label: 'Renard', icon: '🦊', bin: 'cons', explain: "Il mange des lapins et des mulots : <b>consommateur</b>." },
  { label: 'Chenille', icon: '🐛', bin: 'cons', explain: "Elle mange des feuilles vivantes : <b>consommateur</b>." },
  { label: 'Vache', icon: '🐄', bin: 'cons', explain: "Elle broute l'herbe : <b>consommateur</b>." },
  { label: 'Mésange', icon: '🐦', bin: 'cons', explain: "Elle mange des chenilles et des graines : <b>consommateur</b>." },
  { label: 'Être humain', icon: '🧒', bin: 'cons', explain: "Nous mangeons plantes et animaux : <b>consommateurs</b>." },
  { label: 'Coccinelle', icon: '🐞', bin: 'cons', explain: "Elle mange des pucerons : <b>consommateur</b>." },
  { label: 'Champignon sur une souche morte', icon: '🍄', bin: 'dec', explain: "Il se nourrit du bois mort et le décompose : <b>décomposeur</b>." },
  { label: 'Bactéries qui se nourrissent de feuilles mortes dans le sol', icon: '🦠', bin: 'dec', explain: "Ces bactéries dégradent des restes organiques et participent à leur transformation en matière minérale." },
  { label: 'Ver de terre', icon: '🪱', bin: 'dec', explain: "Il avale et fragmente les feuilles mortes, ce qui aide les bactéries et champignons à finir le travail : il participe à la <b>décomposition</b> (on le range avec les décomposeurs au collège)." },
  { label: 'Cloporte', bin: 'dec', explain: "Ce petit animal grignote les feuilles mortes : <b>décomposeur</b>." },
  { label: 'Moisissure sur une pomme pourrie', icon: '🍏', bin: 'dec', explain: "Champignon microscopique qui décompose le fruit mort : <b>décomposeur</b>." },
];

// ---------- 3. Chaînes alimentaires ----------

const CHAINS = [
  { title: '🌿 Une chaîne de la prairie', steps: ['🌱 Herbe', '🦗 Criquet', '🦎 Lézard', '🦅 Faucon crécerelle'], explain: "L'herbe est mangée par le criquet, mangé par le lézard, mangé par le faucon." },
  { title: '🌳 Une chaîne de la forêt', steps: ['🍃 Feuille de chêne', '🐛 Chenille', '🐦 Mésange', '🦅 Épervier'], explain: "Dans cette chaîne, la chenille mange une feuille du chêne, le <b>producteur primaire</b>." },
  { title: '🌊 Une chaîne de l\'étang', steps: ['🟢 Algues microscopiques', '🦐 Petits crustacés', '🐟 Gardon', 'Brochet'], explain: "Dans l'eau aussi, les <b>algues</b> sont les producteurs." },
  { title: '🌾 Une chaîne du champ', steps: ['🌾 Blé', '🐭 Mulot', '🐍 Couleuvre', '🦅 Circaète (aigle)'], explain: "Le blé est mangé par le mulot, mangé par la couleuvre, mangée par le circaète." },
  { title: '🥬 Une chaîne du jardin', steps: ['🥬 Salade', '🐌 Escargot', '🦔 Hérisson', '🦉 Grand-duc'], explain: "Le hérisson se régale d'escargots… et peut être mangé par le hibou grand-duc." },
  { title: '🌹 Une chaîne du rosier', steps: ['🌹 Rosier', '🟩 Puceron', '🐞 Coccinelle', '🕷️ Araignée'], explain: "Le puceron aspire la sève du rosier ; la coccinelle mange les pucerons." },
  { title: '🌰 Une chaîne du sous-bois', steps: ['🌰 Gland', '🐿️ Écureuil', '🦦 Martre', '🦉 Grand-duc'], explain: "L'écureuil mange des glands et des noisettes ; la martre le chasse." },
  { title: '🧒 Une chaîne avec l\'humain', steps: ['🟢 Algues microscopiques', '🦐 Petits crustacés', '🐟 Maquereau', '🧒 Être humain'], explain: "Quand on mange du poisson, on est le dernier maillon de la chaîne." },
  { title: '🌍 Une chaîne de la haie', steps: ['🌱 Herbe', '🦗 Criquet', '🐭 Musaraigne', '🦉 Chouette effraie'], explain: "La musaraigne chasse les insectes ; la chouette chasse la musaraigne la nuit." },
  { title: '🐋 Une chaîne de l\'océan', steps: ['🟢 Plancton végétal', '🦐 Krill', '🐟 Hareng', '🦭 Phoque'], explain: "Le <b>plancton végétal</b> est le producteur des océans." },
  { title: '🍂 Une chaîne du sol', steps: ['🍂 Feuilles mortes', '🪱 Ver de terre', '🐦 Merle', '🐈 Chat'], explain: "Les feuilles mortes, produites par l'arbre, nourrissent le ver de terre." },
  { title: '🌸 Une chaîne du pré fleuri', steps: ['🌸 Fleur (nectar)', '🦋 Papillon', '🐸 Grenouille', '🐍 Couleuvre'], explain: "La grenouille attrape les insectes ; la couleuvre mange des grenouilles." },
];

const CHAIN_QUIZ = [
  Q('Dans une chaîne alimentaire, la flèche « Herbe → Lapin » signifie…', ['L\'herbe est mangée par le lapin', 'Le lapin est mangé par l\'herbe', 'Le lapin plante l\'herbe', 'L\'herbe et le lapin vivent ensemble'],
    "La flèche se lit « <b>est mangé par</b> » : elle va du mangé vers le mangeur."),
  Q('Quelle chaîne est écrite correctement ?', ['Salade → Escargot → Hérisson', 'Hérisson → Escargot → Salade', 'Escargot → Salade → Hérisson', 'Salade ← Escargot ← Hérisson'],
    "On part du <b>producteur</b> (salade), et chaque flèche pointe vers celui qui mange."),
  Q('« Herbe → Criquet → Lézard » et « Feuilles mortes → Ver de terre → Merle » : qu’est-ce qui diffère au départ ?', ['La première commence par une plante vivante ; la seconde par des restes végétaux', 'La première commence par un animal ; la seconde par une plante vivante', 'Les deux commencent par un être vivant qui produit sa matière grâce à la lumière'],
    "L’herbe est un <b>producteur primaire</b> vivant. Les feuilles mortes sont des restes de végétaux : elles nourrissent des êtres vivants sans produire de nouvelle matière."),
  Q('Dans « Herbe → Criquet → Lézard », le lézard est…', ['un consommateur qui mange le criquet', 'un producteur', 'mangé par le criquet', 'un décomposeur'],
    "Le lézard est au bout de la flèche partant du criquet : il <b>mange</b> le criquet."),
  Q('Que représente la flèche du point de vue de la matière ?', ['La matière passe du mangé au mangeur', 'La matière va du mangeur au mangé', 'Rien ne passe', 'La lumière passe'],
    "La flèche montre le <b>transfert de matière</b> : en mangeant, le consommateur récupère la matière de sa proie."),
  Q('Dans « Blé → Mulot → Chouette », si les mulots disparaissent…', ['les chouettes manquent de nourriture', 'le blé disparaît aussi', 'les chouettes mangent du blé', 'rien ne change'],
    "Les chouettes perdent leur <b>proie</b> : leur nombre risque de diminuer. Le blé, moins mangé, pourrait augmenter."),
  Q('Un animal qui mange uniquement des végétaux est…', ['herbivore (ou phytophage)', 'carnivore', 'décomposeur', 'producteur'],
    "Il mange des végétaux : <b>herbivore</b>. Il est le premier consommateur de la chaîne."),
  Q('Combien de maillons dans « Algues → Crustacés → Gardon → Brochet » ?', ['4', '3', '5', '2'],
    "Il y a <b>4</b> êtres vivants, reliés par 3 flèches."),
];

// ---------- 4. Réseaux trophiques et circulation de la matière ----------

const NET_SVG = `<svg viewBox="0 0 360 245" width="100%" style="max-width:360px;background:#fff;border-radius:12px" role="img"
  aria-label="Réseau : Herbe vers Lapin et Criquet ; Criquet vers Mésange ; Lapin vers Renard ; Mésange vers Renard et Épervier. Chaque flèche va de l’aliment à son mangeur." xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="svt3-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2d3436"/></marker></defs>
  <g stroke="#2d3436" stroke-width="2.5" marker-end="url(#svt3-arrow)">
    <line x1="150" y1="205" x2="100" y2="166"/><line x1="210" y1="205" x2="262" y2="171"/>
    <line x1="280" y1="140" x2="280" y2="106"/><line x1="80" y1="135" x2="80" y2="41"/>
    <line x1="235" y1="84" x2="126" y2="36"/><line x1="280" y1="75" x2="280" y2="41"/>
  </g>
  <g font-size="15" text-anchor="middle" dominant-baseline="central" fill="#2d3436">
    <rect x="125" y="205" width="110" height="30" rx="8" fill="#c8f7c5"/><text x="180" y="220">🌱 Herbe</text>
    <rect x="30" y="135" width="100" height="30" rx="8" fill="#ffeaa7"/><text x="80" y="150">🐇 Lapin</text>
    <rect x="230" y="140" width="100" height="30" rx="8" fill="#ffeaa7"/><text x="280" y="155">🦗 Criquet</text>
    <rect x="230" y="75" width="100" height="30" rx="8" fill="#ffeaa7"/><text x="280" y="90">🐦 Mésange</text>
    <rect x="30" y="10" width="100" height="30" rx="8" fill="#fab1a0"/><text x="80" y="25">🦊 Renard</text>
    <rect x="225" y="10" width="110" height="30" rx="8" fill="#fab1a0"/><text x="280" y="25">🦅 Épervier</text>
  </g></svg>`;

const NET_QUIZ = [
  { ...Q('Dans ce réseau, qui mange la mésange ?', ['Le renard et l\'épervier', 'Le criquet', 'L\'herbe', 'Le lapin'],
    "Deux flèches partent de la mésange : vers le <b>renard</b> et vers l'<b>épervier</b>."), visual: NET_SVG },
  { ...Q('Combien de chaînes complètes vont de l\'herbe jusqu\'au renard ou à l\'épervier dans ce réseau ?', ['3', '2', '4', '6'],
    "Herbe → Lapin → Renard ; Herbe → Criquet → Mésange → Renard ; Herbe → Criquet → Mésange → Épervier : <b>3 chaînes</b>."), visual: NET_SVG },
  { ...Q('Dans ce réseau, quel est le producteur primaire ?', ['L\'herbe', 'Le lapin', 'Le criquet', 'Le renard'],
    "Toutes les chaînes partent de l'<b>herbe</b>, plante verte."), visual: NET_SVG },
  { ...Q('Quel animal se nourrit de criquets sans autre proie représentée pour lui ?', ['La mésange', 'Le lapin', 'Le renard', 'L\'épervier'],
    "La seule flèche qui arrive à la mésange part du criquet. Le schéma ne représente pas d’autre aliment pour elle."), visual: NET_SVG },
  Q('Qu\'est-ce qu\'un réseau trophique ?', ['Plusieurs chaînes alimentaires reliées entre elles', 'Une seule chaîne très longue', 'Un filet de pêche', 'La liste des plantes d\'un milieu'],
    "Dans la nature, un animal mange souvent plusieurs espèces : les chaînes s'entrecroisent en un <b>réseau trophique</b>."),
  Q('Que deviennent les feuilles mortes, les cadavres et les excréments ?', ['Ils sont décomposés par les décomposeurs', 'Ils restent intacts pour toujours', 'Ils deviennent des cailloux', 'Ils s\'envolent'],
    "Champignons, bactéries, vers de terre, cloportes… les <b>décomposeurs</b> les transforment peu à peu."),
  Q('Quelle substance utile aux plantes la décomposition peut-elle libérer dans le sol ?', ['Des sels minéraux', 'Du plastique', 'De l\'essence', 'Du verre'],
    "La décomposition libère notamment des <b>sels minéraux</b> que les racines peuvent prélever."),
  Q('Qui réutilise les sels minéraux libérés par les décomposeurs ?', ['Les plantes vertes', 'Les renards', 'Les cailloux', 'Personne'],
    "Les <b>plantes vertes</b> puisent ces sels minéraux par leurs racines : la matière est recyclée."),
  Q('Pourquoi dit-on que la matière circule dans un écosystème ?', ['Elle passe des producteurs aux consommateurs, puis aux décomposeurs, et revient aux producteurs', 'Elle disparaît à chaque repas', 'Elle vient uniquement du Soleil', 'Elle ne bouge jamais'],
    "Producteurs → consommateurs → décomposeurs → sels minéraux → producteurs : la matière <b>circule en boucle</b>."),
  Q('Sans décomposeurs, que se passerait-il dans une forêt ?', ['Les feuilles mortes s\'accumuleraient et le sol s\'appauvrirait en sels minéraux', 'Les arbres pousseraient plus vite', 'Il n\'y aurait plus de lumière', 'Rien du tout'],
    "Sans eux, plus de <b>recyclage</b> : les plantes manqueraient de sels minéraux."),
  Q('Dans un compost, qui transforme les épluchures en terreau ?', ['Les décomposeurs (bactéries, champignons, petits animaux)', 'Le soleil seul', 'Le plastique', 'Les oiseaux'],
    "Le <b>compost</b> est le travail des décomposeurs : on obtient un terreau riche en sels minéraux."),
  Q('Les vers de terre, les cloportes et les collemboles vivent…', ['dans la litière et le sol', 'dans les nuages', 'au sommet des arbres seulement', 'dans l\'océan'],
    "Ces petits <b>décomposeurs</b> vivent dans la litière (couche de feuilles mortes) et le sol."),
  Q('Le lapin mange de l\'herbe. Que devient une partie de la matière qu’il assimile ?', ['Elle sert à construire et à renouveler son corps', 'Elle disparaît', 'Elle devient de la lumière', 'Elle retourne aussitôt dans l\'herbe'],
    "Une partie de la matière assimilée sert à construire le corps du lapin. Il rejette aussi de la matière : par exemple du dioxyde de carbone en respirant."),
  Q('Un animal qui mange à la fois des végétaux et des animaux, comme le renard, permet de relier…', ['plusieurs chaînes dans un réseau', 'rien du tout', 'les décomposeurs à la lumière', 'les roches au soleil'],
    "Le renard mange des fruits, des lapins, des oiseaux : il relie plusieurs chaînes du <b>réseau</b>."),
  Q('Quel être vivant « ferme la boucle » de la matière ?', ['Le décomposeur', 'Le grand carnivore', 'L\'herbivore', 'Le producteur seulement'],
    "Le <b>décomposeur</b> rend la matière minérale au sol, prête à être réutilisée par les plantes."),
];

export default {
  id: 'svt-ch3',
  subject: 'svt',
  title: 'Chapitre 3 – Nutrition des végétaux et chaînes alimentaires',
  short: 'Ch. 3',
  lessons: [
    {
      id: 'svt3-besoins', title: 'Les besoins des plantes vertes', icon: 'leaf', engine: 'mix', topic: 'Besoins des plantes vertes',
      params: {
        parts: [
          { engine: 'lab', params: { experiments: PLANT_LAB, count: 3 } },
          { engine: 'quiz', params: { questions: PLANT_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: 'svt3-roles', title: 'Producteurs, consommateurs, décomposeurs', icon: 'leaf', engine: 'sort', topic: 'Producteurs, consommateurs et décomposeurs',
      params: { bins: ROLE_BINS, items: ROLE_ITEMS, perRound: 8, prompt: 'Producteur primaire, consommateur ou décomposeur ? Range chaque carte !' },
    },
    {
      id: 'svt3-chaines', title: 'Les chaînes alimentaires', icon: 'review', engine: 'mix', topic: 'Chaînes alimentaires',
      params: {
        parts: [
          { engine: 'order', params: { sequences: CHAINS.map((c) => ({ ...c, title: `${c.title} : remets les maillons dans l'ordre (→ = « est mangé par »)` })), count: 3 } },
          { engine: 'quiz', params: { questions: CHAIN_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: 'svt3-reseaux', title: 'Réseaux et recyclage de la matière', icon: 'review', engine: 'quiz', topic: 'Réseaux trophiques et circulation de la matière',
      params: { questions: NET_QUIZ, count: 8 },
    },
    {
      id: 'svt3-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Nutrition des végétaux et chaînes alimentaires (révision)', boss: true,
      params: {
        parts: [
          { engine: 'sort', params: { bins: ROLE_BINS, items: ROLE_ITEMS, perRound: 4 } },
          { engine: 'order', params: { sequences: CHAINS, count: 1 } },
          { engine: 'lab', params: { experiments: PLANT_LAB, count: 1 } },
          { engine: 'quiz', params: { questions: [...PLANT_QUIZ, ...CHAIN_QUIZ, ...NET_QUIZ], count: 4 } },
        ],
      },
    },
  ],
};
