// Géographie 4 – Le monde habité (cycle 3, programme 2020 : répartition de la population mondiale, foyers et vides,
// densité, littoralisation, urbanisation, croissance démographique). Repères : continents, océans, France.
// Hand-written banks. Explanations are what Loupio says after an answer.
import { WORLD_SVG, WORLD_VIEWBOX, worldXY, FRANCE_SVG, FRANCE_VIEWBOX, franceXY } from './cartes.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const N = (prompt, answer, explain) => ({ kind: 'num', prompt, answer, unit: 'hab./km²', explain });
const W = (name, lon, lat, explain) => ({ name, ...worldXY(lon, lat), explain });
const F = (name, lon, lat, explain) => ({ name, ...franceXY(lon, lat), explain });

// ---------- 1. Continents et océans (repères) ----------

const CONTINENTS_MAP = {
  title: '🌍 Continents et océans',
  svg: WORLD_SVG, viewBox: WORLD_VIEWBOX, r: 9, count: 6,
  places: [
    W('Afrique', 20, 5, "continent traversé par l'équateur, au sud de l'Europe ; sa population augmente très vite."),
    W('Amérique du Nord', -100, 48, "continent du Canada, des États-Unis et du Mexique, entre l'Atlantique et le Pacifique."),
    W('Amérique du Sud', -58, -12, "continent du Brésil et de l'Argentine, relié à l'Amérique du Nord par l'Amérique centrale."),
    W('Asie', 95, 50, "le plus grand continent et le plus peuplé : près de 6 humains sur 10 y vivent."),
    W('Europe', 15, 50, "petit continent très peuplé, à l'ouest de l'Asie ; la France s'y trouve."),
    W('Océanie', 134, -25, "continent de l'Australie, de la Nouvelle-Zélande et de milliers d'îles du Pacifique, le moins peuplé (hors Antarctique)."),
    W('Antarctique', 60, -75, "continent glacé autour du pôle Sud, sans habitants permanents."),
    W('Océan Atlantique', -35, 20, "océan entre l'Europe et l'Afrique d'un côté, les Amériques de l'autre."),
    W('Océan Pacifique', -140, 5, "le plus grand océan, entre l'Asie, l'Océanie et les Amériques."),
    W('Océan Indien', 75, -20, "océan au sud de l'Asie, entre l'Afrique et l'Australie."),
    W('Océan Arctique', 0, 73, "l'océan glacé autour du pôle Nord."),
    W('Océan Austral', -100, -62, "l'océan froid qui entoure l'Antarctique."),
  ],
};

const WORLD_QUIZ = [
  Q('Combien d\'humains vivent sur Terre aujourd\'hui ?', ['Environ 8 milliards', 'Environ 8 millions', 'Environ 800 millions', 'Environ 80 milliards'],
    "La population mondiale a dépassé <b>8 milliards</b> d'habitants en 2022."),
  Q('Quel est le continent le plus peuplé ?', ['L\'Asie', 'L\'Afrique', 'L\'Europe', 'L\'Amérique du Nord'],
    "Près de 6 humains sur 10 vivent en <b>Asie</b>, notamment en Chine et en Inde."),
  Q('Quels sont les deux pays les plus peuplés du monde ?', ['L\'Inde et la Chine', 'La France et l\'Allemagne', 'Le Brésil et le Canada', 'La Russie et l\'Australie'],
    "L'<b>Inde</b> et la <b>Chine</b> comptent chacune plus de 1,4 milliard d'habitants : à elles deux, plus d'un tiers de l'humanité."),
  Q('Quel est le plus grand océan ?', ['Le Pacifique', 'L\'Atlantique', 'L\'Indien', 'L\'Arctique'],
    "Le <b>Pacifique</b> est si grand qu'on pourrait y mettre tous les continents réunis."),
  Q('Quel océan faut-il traverser pour aller de France aux États-Unis ?', ['L\'Atlantique', 'Le Pacifique', 'L\'Indien', 'L\'Austral'],
    "L'océan <b>Atlantique</b> sépare l'Europe de l'Amérique du Nord."),
  Q('Sur quel continent se trouve la France métropolitaine ?', ['L\'Europe', 'L\'Afrique', 'L\'Asie', 'L\'Amérique du Nord'],
    "La France métropolitaine est en <b>Europe</b> de l'Ouest ; certains territoires d'outre-mer sont sur d'autres continents."),
  Q('En distinguant l\'Amérique du Nord et l\'Amérique du Sud, combien compte-t-on de continents, Antarctique compris ?', ['7', '5', '3', '12'],
    "Afrique, Amérique du Nord, Amérique du Sud, Asie, Europe, Océanie, Antarctique : <b>7</b> continents."),
  Q('Quel continent n\'a aucun habitant permanent ?', ['L\'Antarctique', 'L\'Océanie', 'L\'Afrique', 'L\'Europe'],
    "Le froid extrême de l'<b>Antarctique</b> empêche toute population permanente ; des équipes scientifiques et techniques se relaient dans des bases."),
];

// ---------- 2. Foyers de peuplement et vides humains ----------

const FOYERS_MAP = {
  title: '👥 Foyers de peuplement et vides humains',
  svg: WORLD_SVG, viewBox: WORLD_VIEWBOX, r: 9, count: 6,
  places: [
    W('Foyer d\'Asie de l\'Est', 113, 32, "un des <b>trois grands foyers</b> : l'est de la Chine, la Corée et le Japon, plus de 1,5 milliard d'habitants."),
    W('Foyer d\'Asie du Sud', 80, 23, "un des <b>trois grands foyers</b> : l'Inde, le Pakistan et le Bangladesh, autour du Gange et de l'Indus."),
    W('Foyer européen', 10, 49, "un des <b>trois grands foyers</b> : un peuplement ancien et dense, de l'Angleterre à l'Italie."),
    W('Nord-Est des États-Unis', -78, 40, "un foyer secondaire autour de New York, Boston et Washington."),
    W('Golfe de Guinée', 3, 8, "un foyer secondaire d'Afrique de l'Ouest (Nigeria, Ghana…), en forte croissance."),
    W('Vallée du Nil', 31, 26, "un ruban de peuplement très dense en Égypte, le long du fleuve, au milieu du désert."),
    W('Île de Java', 110, -7.5, "une île d'Indonésie très densément peuplée, un foyer secondaire d'Asie du Sud-Est."),
    W('Sahara', 5, 23, "un <b>vide humain</b> : le désert chaud est trop sec pour beaucoup d'habitants."),
    W('Sibérie', 110, 65, "un <b>vide humain</b> : un froid extrême et un sol gelé une grande partie de l'année."),
    W('Amazonie', -62, -5, "un <b>vide humain</b> : la forêt équatoriale très dense rend l'installation difficile."),
    W('Grand Nord canadien', -100, 63, "un <b>vide humain</b> : un milieu froid, presque sans habitants."),
    W('Centre de l\'Australie', 128, -25, "un <b>vide humain</b> : des déserts chauds où presque personne ne vit."),
    W('Antarctique', 60, -75, "un <b>vide humain</b> total : le continent le plus froid, sans habitants permanents."),
  ],
};

const FOYERS_BINS = [
  { id: 'foyer', label: 'Foyer de peuplement', icon: '👥', desc: 'beaucoup d\'habitants' },
  { id: 'vide', label: 'Vide humain', icon: '🏜️', desc: 'presque personne' },
];
const FOYERS_ITEMS = [
  { label: 'Plaine du Gange (Inde)', icon: '🌾', bin: 'foyer', explain: "Plaine fertile arrosée par le fleuve : c'est le cœur du <b>foyer d'Asie du Sud</b>." },
  { label: 'Côte est de la Chine', icon: '🏙️', bin: 'foyer', explain: "Grandes villes et plaines rizicoles : c'est le <b>foyer d'Asie de l'Est</b>." },
  { label: 'Japon', icon: '🗾', bin: 'foyer', explain: "Le Japon, très urbanisé, fait partie du <b>foyer d'Asie de l'Est</b>." },
  { label: 'Europe de l\'Ouest', icon: '🇪🇺', bin: 'foyer', explain: "Peuplée depuis longtemps, couverte de villes : c'est le <b>foyer européen</b>." },
  { label: 'Delta du Nil (Égypte)', icon: '🌴', bin: 'foyer', explain: "Grâce à l'eau du Nil, presque tous les Égyptiens vivent le long du fleuve : un <b>foyer</b> très dense." },
  { label: 'Île de Java (Indonésie)', icon: '🏝️', bin: 'foyer', explain: "Java est l'une des îles les plus peuplées du monde : un <b>foyer</b> d'Asie du Sud-Est." },
  { label: 'Nord-Est des États-Unis', icon: '🗽', bin: 'foyer', explain: "De Boston à Washington, les métropoles se suivent : c'est un <b>foyer secondaire</b>." },
  { label: 'Désert du Sahara', icon: '🏜️', bin: 'vide', explain: "Trop chaud et trop sec : le Sahara est un <b>vide humain</b>, sauf dans les oasis." },
  { label: 'Sibérie', icon: '🥶', bin: 'vide', explain: "Froid extrême et sol gelé : la Sibérie est un <b>vide humain</b>." },
  { label: 'Forêt amazonienne', icon: '🌳', bin: 'vide', explain: "La forêt dense et humide limite l'installation : l'Amazonie est un <b>vide humain</b>." },
  { label: 'Antarctique', icon: '🐧', bin: 'vide', explain: "Aucun habitant permanent sur ce continent glacé : un <b>vide humain</b> total." },
  { label: 'Sommets de l\'Himalaya', icon: '🏔️', bin: 'vide', explain: "Altitude, froid et pentes : les hautes montagnes sont des <b>vides humains</b>." },
  { label: 'Centre de l\'Australie', icon: '🦘', bin: 'vide', explain: "Les Australiens vivent surtout sur les côtes : le centre désertique est un <b>vide humain</b>." },
  { label: 'Groenland (intérieur)', icon: '🧊', bin: 'vide', explain: "L'intérieur du Groenland est couvert d'une épaisse calotte de glace : un <b>vide humain</b>." },
];

const FOYERS_QUIZ = [
  Q('Quels sont les trois grands foyers de peuplement du monde ?', ['Asie de l\'Est, Asie du Sud, Europe', 'Sahara, Sibérie, Amazonie', 'Afrique, Océanie, Antarctique', 'Canada, Australie, Russie'],
    "Les trois grands foyers sont l'<b>Asie de l'Est</b>, l'<b>Asie du Sud</b> et l'<b>Europe</b>."),
  Q('Qu\'est-ce qu\'un <b>foyer de peuplement</b> ?', ['Une région où vivent beaucoup d\'habitants', 'Une maison avec une cheminée', 'Une région sans habitants', 'Un désert'],
    "Un <b>foyer de peuplement</b> est une grande région où la population est nombreuse et dense."),
  Q('Qu\'est-ce qu\'un <b>vide humain</b> ?', ['Une région presque sans habitants', 'Une ville abandonnée', 'Un océan', 'Une région très peuplée'],
    "Un <b>vide humain</b> est une région où presque personne ne vit, souvent à cause de conditions naturelles difficiles."),
  Q('Pourquoi les déserts, les pôles et les hautes montagnes sont-ils presque vides ?', ['Les conditions naturelles y sont très difficiles', 'Il est interdit d\'y aller', 'Ils sont trop petits', 'Personne ne les connaît'],
    "Trop sec, trop froid ou trop haut : ces milieux à <b>fortes contraintes</b> sont difficiles à habiter."),
  Q('Pourquoi l\'Asie du Sud et de l\'Est est-elle si peuplée ?', ['Grandes plaines fertiles et peuplement ancien', 'Il y fait toujours froid', 'C\'est un désert', 'Il n\'y a pas de fleuves'],
    "Les grandes plaines arrosées par des fleuves (Gange, Yangzi…) permettent de cultiver le riz depuis des milliers d'années : un <b>peuplement ancien</b> et dense."),
  Q('La population mondiale est-elle répartie de façon égale ?', ['Non, très inégalement', 'Oui, partout pareil', 'Oui, sauf en Europe', 'On ne le sait pas'],
    "Les humains se concentrent dans quelques grandes régions et laissent de vastes espaces presque vides : la répartition est très <b>inégale</b>."),
];

// ---------- 3. Densité : en France et dans le monde ----------

const FRANCE_MAP = {
  title: '🇫🇷 Repères en France',
  svg: FRANCE_SVG, viewBox: FRANCE_VIEWBOX, r: 9, count: 5,
  places: [
    F('Paris', 2.35, 48.85, "la capitale, au bord de la <b>Seine</b> : son agglomération compte plus de 10 millions d'habitants."),
    F('Lyon', 4.83, 45.76, "deuxième métropole française, au confluent du <b>Rhône</b> et de la Saône."),
    F('Marseille', 5.37, 43.3, "grande métropole portuaire au bord de la <b>Méditerranée</b>."),
    F('Bordeaux', -0.58, 44.84, "métropole du sud-ouest, au bord de la <b>Garonne</b>."),
    F('Seine', 1.2, 49.25, "le fleuve qui traverse <b>Paris</b> puis Rouen, et se jette dans la Manche au Havre."),
    F('Loire', 1.0, 47.4, "le plus long fleuve de France, qui se jette dans l'<b>Atlantique</b> près de Nantes."),
    F('Garonne', 0.6, 44.2, "le fleuve du sud-ouest, né dans les <b>Pyrénées</b>, qui traverse Toulouse et Bordeaux."),
    F('Rhône', 4.8, 44.4, "le fleuve qui descend des Alpes suisses, passe à Lyon et se jette dans la <b>Méditerranée</b>."),
    F('Alpes', 6.6, 45.2, "les plus hautes montagnes de France, avec le <b>mont Blanc</b> (environ 4 800 m)."),
    F('Pyrénées', 0.6, 42.8, "la chaîne de montagnes qui sépare la France de l'<b>Espagne</b>."),
    F('Massif central', 3.0, 45.2, "de vieilles montagnes au centre de la France, aux <b>faibles densités</b>."),
  ],
};

const DENSITY_DOCS = [
  {
    title: 'Quelques densités de population',
    source: 'Banque mondiale, indicateur EN.POP.DNST, 2023 : population par km² de terres, chiffres arrondis.',
    text: `<table style="width:100%;border-collapse:collapse">
      <tr><th style="text-align:left">Pays</th><th style="text-align:right">Densité (hab./km²)</th></tr>
      <tr><td>🇧🇩 Bangladesh</td><td style="text-align:right">environ 1 320</td></tr>
      <tr><td>🇮🇳 Inde</td><td style="text-align:right">environ 480</td></tr>
      <tr><td>🇯🇵 Japon</td><td style="text-align:right">environ 340</td></tr>
      <tr><td>🇨🇦 Canada</td><td style="text-align:right">environ 5</td></tr>
      <tr><td>🇦🇺 Australie</td><td style="text-align:right">environ 3</td></tr>
    </table>`,
    questions: [
      Q('Parmi les pays du tableau, lequel est le plus densément peuplé ?', ['Le Bangladesh', 'Le Canada', 'L\'Inde', 'L\'Australie'],
        "Avec environ 1 320 hab./km², le <b>Bangladesh</b> a la densité la plus élevée du tableau."),
      Q('D\'après le tableau, la densité du Japon est…', ['supérieure à celle du Canada', 'égale à celle du Bangladesh', 'inférieure à celle de l\'Australie', 'égale à celle de l\'Inde'],
        "Environ <b>340 hab./km²</b> au Japon contre environ <b>5 hab./km²</b> au Canada."),
      Q('D\'après le tableau, que sait-on du Canada et de l\'Australie ?', ['Leur densité moyenne est faible', 'Ils n\'ont aucune ville', 'Leur densité est la même partout', 'Leur climat est le même'],
        "Le tableau donne la densité <b>moyenne</b> de chaque pays. Il ne dit pas comment les habitants se répartissent à l'intérieur du pays."),
    ],
  },
  {
    title: 'Où vivent les Français ?',
    source: 'D\'après l\'INSEE.',
    text: "La France métropolitaine compte environ 66 millions d'habitants. Environ un Français sur six vit dans l'agglomération parisienne. Les habitants se concentrent dans les grandes villes, dans les vallées (Seine, Rhône) et sur les littoraux. Au contraire, une large bande qui va des Pyrénées aux Ardennes, en passant par le Massif central, est peu peuplée : on parle de « diagonale des faibles densités ».",
    questions: [
      Q('D\'après le texte, où se concentrent les habitants en France ?', ['Villes, vallées et littoraux', 'Dans les montagnes', 'Au centre du pays', 'Dans les forêts'],
        "Les Français vivent surtout dans les <b>grandes villes</b>, les <b>vallées</b> et sur les <b>littoraux</b>."),
      Q('Quelle région française fait partie de la diagonale des faibles densités ?', ['Le Massif central', 'L\'agglomération parisienne', 'La vallée du Rhône', 'La Côte d\'Azur'],
        "Le <b>Massif central</b>, montagneux et rural, est au cœur de cette bande peu peuplée."),
    ],
  },
];

const DENSITY_QUIZ = [
  Q('Comment calcule-t-on une <b>densité de population</b> ?', ['Habitants ÷ superficie (en km²)', 'Superficie × habitants', 'Habitants + superficie', 'Habitants − superficie'],
    "On divise le nombre d'habitants par la superficie : on obtient des <b>habitants par km²</b> (hab./km²)."),
  N('Une ville compte <b>12 000</b> habitants sur <b>4 km²</b>. Quelle est sa densité ?', 3000,
    "12 000 ÷ 4 = <b>3 000 hab./km²</b> : c'est une densité très forte, typique d'une ville."),
  N('Un village compte <b>300</b> habitants sur <b>15 km²</b>. Quelle est sa densité ?', 20,
    "300 ÷ 15 = <b>20 hab./km²</b> : c'est une faible densité, typique de la campagne."),
  N('Une île compte <b>5 000</b> habitants sur <b>50 km²</b>. Quelle est sa densité ?', 100,
    "5 000 ÷ 50 = <b>100 hab./km²</b>, un peu moins que la moyenne de la France métropolitaine."),
  N('Une commune de montagne compte <b>200</b> habitants sur <b>100 km²</b>. Quelle est sa densité ?', 2,
    "200 ÷ 100 = <b>2 hab./km²</b> : une densité très faible, comme dans beaucoup d'espaces de montagne."),
  Q('Une commune a une densité moyenne de <b>2 hab./km²</b>. Que permet de dire ce chiffre ?', ['Les habitants pourraient être regroupés dans un village', 'Chaque kilomètre carré abrite exactement deux personnes', 'La commune compte deux habitants en tout', 'La commune est inhabitée'],
    "La densité est un rapport entre population et superficie. Une moyenne faible n’empêche pas les habitants d’être regroupés sur une petite partie du territoire."),
  Q('Deux régions de même superficie ont des densités de 100 et 250 hab./km². Que peut-on affirmer ?', ['La seconde compte plus d’habitants au total', 'Toutes ses communes sont plus denses que celles de la première', 'Les deux régions ont le même nombre d’habitants'],
    "À surface égale, une densité moyenne plus élevée correspond à plus d’habitants. Cela ne permet pas de dire où ils vivent à l’intérieur de chaque région."),
];

// ---------- 4. Un monde de plus en plus peuplé et urbain ----------

const GROWTH_DOCS = [
  {
    title: 'L\'évolution de la population mondiale',
    source: 'D\'après l\'ONU (valeurs arrondies).',
    text: "Vers 1800 : 1 milliard d'humains<br>1950 : 2,5 milliards<br>2000 : 6,1 milliards<br>2022 : 8 milliards<br>2050 (prévision) : près de 10 milliards",
    questions: [
      Q('D\'après le document, en quelle année la Terre a-t-elle atteint 8 milliards d\'humains ?', ['En 2022', 'En 1800', 'En 1950', 'En 2050'],
        "Le cap des <b>8 milliards</b> a été franchi en 2022."),
      Q('D’après le document, comment évolue la population mondiale entre 1950 et 2022 ?', ['Elle a été multipliée par plus de 3', 'Elle a à peu près doublé', 'Elle a exactement triplé', 'Elle a été multipliée par plus de 4'],
        "De 2,5 à 8 milliards en 70 ans : la population a été <b>multipliée par plus de 3</b>. C'est la croissance démographique."),
      Q('Aujourd\'hui, sur quel continent la population augmente-t-elle le plus vite ?', ['L\'Afrique', 'L\'Europe', 'L\'Antarctique', 'L\'Amérique du Nord'],
        "Les familles y ont encore beaucoup d'enfants : l'<b>Afrique</b> a la croissance démographique la plus rapide."),
    ],
  },
  {
    title: 'Un monde de citadins',
    source: 'D’après l’ONU, World Urbanization Prospects 2025, selon la méthode harmonisée du degré d’urbanisation.',
    text: "En 1950, 20 % des humains vivaient dans des villes. En 2025, 45 % y vivent, sans compter les 36 % qui vivent dans des bourgs. Les autres habitent des espaces ruraux. L'ONU utilise des seuils de population et de densité pour distinguer ces trois catégories. Beaucoup de grandes villes se trouvent près d'une côte : Tokyo, Shanghai, New York, Mumbai, Lagos…",
    questions: [
      Q('Comment appelle-t-on l\'augmentation de la part des habitants qui vivent en ville ?', ['L\'urbanisation', 'La déforestation', 'L\'exode urbain', 'La littoralisation'],
        "Quand la part des citadins augmente, on parle d'<b>urbanisation</b>."),
      Q('D\'après le document, comment évolue la part de la population vivant dans les villes entre 1950 et 2025 ?', ['Elle a plus que doublé', 'Elle a diminué de moitié', 'Elle est restée à 20 %', 'Elle a atteint 100 %'],
        "Elle passe de <b>20 %</b> à <b>45 %</b> ; on ne compte pas les bourgs dans cette comparaison."),
      Q('Tokyo, Shanghai, New York, Mumbai, Lagos sont des métropoles…', ['littorales', 'de montagne', 'du désert', 'polaires'],
        "Ces métropoles sont au bord de la mer : c'est la <b>littoralisation</b>, la concentration des hommes près des côtes."),
    ],
  },
];

const GROWTH_QUIZ = [
  Q('Qu\'est-ce que la <b>littoralisation</b> ?', ['La concentration des hommes près des côtes', 'L\'érosion des plages', 'La construction de bateaux', 'Le départ vers la montagne'],
    "La <b>littoralisation</b> désigne la concentration des habitants et des activités près des côtes."),
  Q('Pourquoi beaucoup d\'humains vivent-ils près des côtes ?', ['Pour le commerce, la pêche et le climat doux', 'Parce qu\'il y fait très froid', 'Parce que la mer est interdite', 'Pour être loin des ports'],
    "Les littoraux offrent des ports pour le <b>commerce</b>, la pêche, le tourisme et souvent un climat plus doux."),
  Q('En 2025, selon la classification harmonisée de l\'ONU, quel type d\'espace rassemble le plus d\'habitants ?', ['Les villes', 'Les bourgs', 'Les espaces ruraux'],
    "Les <b>villes</b> rassemblent 45 % de la population mondiale, devant les bourgs (36 %) et les espaces ruraux (19 %)."),
  Q('Pourquoi les villes d\'Afrique et d\'Asie grandissent-elles très vite ?', ['Exode rural et nombreuses naissances', 'Les habitants partent à la campagne', 'Il n\'y a plus de naissances', 'Les villes rétrécissent'],
    "L'<b>exode rural</b> amène des ruraux en ville, et les naissances y sont nombreuses."),
  Q('Comment appelle-t-on un habitant de la ville ?', ['Un citadin', 'Un rural', 'Un nomade', 'Un insulaire'],
    "Un <b>citadin</b> vit en ville ; un <b>rural</b> vit à la campagne."),
  Q('La croissance démographique, c\'est…', ['l\'augmentation de la population', 'la croissance des arbres', 'la taille des enfants', 'l\'agrandissement des ports'],
    "La <b>croissance démographique</b> est l'augmentation du nombre d'habitants."),
];

const GROWTH_ORDER = [
  {
    title: 'Range les continents du plus peuplé au moins peuplé.',
    steps: ['Asie', 'Afrique', 'Europe', 'Amérique du Nord', 'Amérique du Sud', 'Océanie'],
    explain: "L'<b>Asie</b> (près de 5 milliards) devance de loin l'Afrique (environ 1,5 milliard), puis l'Europe, l'Amérique du Nord (avec l'Amérique centrale), l'Amérique du Sud et l'Océanie (environ 45 millions).",
  },
  {
    title: 'Range ces populations mondiales de la plus ancienne à la plus récente.',
    steps: ['1 milliard (vers 1800)', '2,5 milliards (1950)', '6 milliards (vers 2000)', '8 milliards (2022)'],
    explain: "La population mondiale a fortement augmenté depuis 1800. Elle continue d'<b>augmenter</b>, mais son rythme de croissance ralentit.",
  },
  {
    title: 'Range ces espaces du plus dense au moins dense.',
    steps: ['Quartier central : 20 000 hab./km²', 'Commune de banlieue : 5 000 hab./km²', 'Commune périurbaine : 300 hab./km²', 'Commune de montagne : 20 hab./km²'],
    explain: "Dans ces exemples, la <b>densité</b> diminue du quartier central à la commune de montagne.",
  },
];

const OCCUPATION_DOCS = [{
  title: 'Même densité, trois formes d’occupation',
  source: 'Situations fictives ; chaque territoire a la même surface et le même nombre d’habitants.',
  text: `<ul><li><b>A</b> : plusieurs villages répartis dans tout le territoire, séparés par des champs.</li>
    <li><b>B</b> : une bande d’habitations continue suit le littoral ; l’intérieur reste peu occupé.</li>
    <li><b>C</b> : presque tous les habitants sont regroupés dans une grande ville centrale.</li></ul>`,
  questions: [
    Q('Quel territoire illustre une occupation linéaire ?', ['B, le long du littoral', 'A, dans les villages espacés', 'C, autour de la ville centrale'], 'Les logements suivent une ligne : ici, le rivage.'),
    Q('Quel territoire a une occupation répartie entre plusieurs noyaux ?', ['A', 'B', 'C'], 'Le territoire A présente plusieurs villages distincts, entourés de champs.'),
    Q('Pourquoi les densités moyennes sont-elles identiques ?', ['Même nombre d’habitants et même superficie', 'Les habitations sont disposées de la même façon', 'Tous les habitants vivent sur la même surface bâtie'], 'La densité moyenne ne décrit pas la forme du peuplement à l’intérieur du territoire.'),
    Q('La ville centrale de C s’étend vers sa périphérie. Que décrit-on ?', ['Une modification de l’occupation de l’espace', 'Un changement de continent', 'Une hausse automatique de la densité moyenne'], 'La forme de la zone bâtie change. Pour calculer une nouvelle densité moyenne, il faudrait connaître la population et la superficie.'),
  ],
}];

export default {
  id: 'hgemc-g4', subject: 'hgemc', title: 'Géographie 4 – Le monde habité', short: 'Géo. 4',
  lessons: [
    {
      id: '6e-g4-carte', title: 'Continents et océans', icon: 'globe', engine: 'mix', topic: 'Continents et océans',
      params: { parts: [
        { engine: 'map', params: CONTINENTS_MAP },
        { engine: 'quiz', params: { questions: WORLD_QUIZ, count: 4 } },
      ] },
    },
    {
      id: '6e-g4-foyers', title: 'Foyers et vides', icon: 'group', engine: 'mix', topic: 'La répartition de la population mondiale',
      params: { parts: [
        { engine: 'map', params: FOYERS_MAP },
        { engine: 'sort', params: { bins: FOYERS_BINS, items: FOYERS_ITEMS, perRound: 6, prompt: 'Foyer de peuplement ou vide humain ?' } },
        { engine: 'quiz', params: { questions: FOYERS_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-g4-densite', title: 'La densité de population', icon: 'chart', engine: 'mix', topic: 'La densité de population',
      params: { parts: [
        { engine: 'map', params: FRANCE_MAP },
        { engine: 'doc', params: { docs: DENSITY_DOCS, count: 1 } },
        { engine: 'quiz', params: { questions: DENSITY_QUIZ, count: 4 } },
      ] },
    },
    {
      id: '6e-g4-urbain', title: 'Un monde peuplé et urbain', icon: 'chart', engine: 'mix', topic: 'Croissance démographique, urbanisation, littoralisation',
      params: { parts: [
        { engine: 'doc', params: { docs: OCCUPATION_DOCS, count: 1 } },
        { engine: 'doc', params: { docs: GROWTH_DOCS, count: 1 } },
        { engine: 'order', params: { sequences: GROWTH_ORDER, count: 1 } },
        { engine: 'quiz', params: { questions: GROWTH_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-g4-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Le monde habité (révision)',
      params: { parts: [
        { engine: 'map', params: { ...CONTINENTS_MAP, count: 4 } },
        { engine: 'sort', params: { bins: FOYERS_BINS, items: FOYERS_ITEMS, perRound: 4, prompt: 'Foyer de peuplement ou vide humain ?' } },
        { engine: 'quiz', params: { questions: [...WORLD_QUIZ, ...FOYERS_QUIZ, ...DENSITY_QUIZ, ...GROWTH_QUIZ], count: 5 } },
      ] },
    },
  ],
};
