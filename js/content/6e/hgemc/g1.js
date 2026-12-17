// Géographie 1 – Habiter une métropole (cycle 3, programme 2020 : les métropoles et leurs habitants ; la ville de demain).
// Hand-written banks. Explanations are what Loupio says after an answer.
import { WORLD_SVG, WORLD_VIEWBOX, worldXY } from './cartes.js';
import { classification } from '../classify.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const W = (name, lon, lat, explain) => ({ name, ...worldXY(lon, lat), explain });

// ---------- 1. Les métropoles du monde (repères) ----------

const METRO_MAP = {
  title: '🌍 Les grandes métropoles du monde',
  svg: WORLD_SVG, viewBox: WORLD_VIEWBOX, r: 8, count: 6,
  places: [
    W('Tokyo', 139.7, 35.7, "capitale du <b>Japon</b>, en Asie de l'Est : environ 33 millions d'habitants dans la ville au sens de l'ONU en 2025."),
    W('Delhi', 77.2, 28.6, "grande métropole du nord de l'<b>Inde</b>, en Asie du Sud ; elle grandit très vite."),
    W('Shanghai', 121.5, 31.2, "métropole de <b>Chine</b>, au bord de la mer de Chine : un immense port et un quartier de gratte-ciel."),
    W('São Paulo', -46.6, -23.5, "la plus grande métropole du <b>Brésil</b>, en Amérique du Sud, près de l'océan Atlantique."),
    W('Mexico', -99.1, 19.4, "capitale du <b>Mexique</b>, en Amérique du Nord, construite en altitude."),
    W('Le Caire', 31.2, 30.0, "capitale de l'<b>Égypte</b>, au bord du Nil, au nord-est de l'Afrique."),
    W('New York', -74.0, 40.7, "métropole des <b>États-Unis</b>, au bord de l'Atlantique ; ses gratte-ciel de Manhattan sont célèbres."),
    W('Lagos', 3.4, 6.5, "plus grande métropole du <b>Nigeria</b>, au bord du golfe de Guinée, en Afrique de l'Ouest."),
    W('Paris', 2.35, 48.85, "capitale de la <b>France</b>, la plus grande métropole de l'Union européenne."),
    W('Los Angeles', -118.2, 34.0, "métropole de la côte ouest des <b>États-Unis</b>, au bord de l'océan Pacifique."),
  ],
};

const METRO_QUIZ = [
  Q('Qu\'est-ce qu\'une <b>métropole</b> ?', ['Une très grande ville qui a du pouvoir', 'Un village de montagne', 'Une ville au bord de la mer', 'Un quartier de maisons'],
    "Une <b>métropole</b> est une très grande ville qui concentre beaucoup d'habitants, d'emplois, d'entreprises et de pouvoirs (politique, économique)."),
  Q('Sur quel continent trouve-t-on le plus de très grandes métropoles ?', ['L\'Asie', 'L\'Europe', 'L\'Océanie', 'L\'Afrique'],
    "Tokyo, Delhi, Shanghai, Mumbai, Pékin… La majorité des plus grandes métropoles se trouvent en <b>Asie</b>, le continent le plus peuplé."),
  Q('Dans quel pays se trouve la métropole de <b>Lagos</b> ?', ['Le Nigeria', 'L\'Égypte', 'Le Brésil', 'L\'Inde'],
    "<b>Lagos</b> est la plus grande ville du <b>Nigeria</b>, le pays le plus peuplé d'Afrique."),
  Q('Dans quel pays se trouve <b>São Paulo</b> ?', ['Le Brésil', 'Le Mexique', 'L\'Argentine', 'Le Portugal'],
    "<b>São Paulo</b> est la plus grande métropole du <b>Brésil</b> (on y parle portugais)."),
  Q('Pourquoi beaucoup de gens s\'installent-ils dans les métropoles ?', ['Pour trouver du travail et des services', 'Parce que les logements y sont gratuits', 'Pour être au calme', 'Parce qu\'il y a moins de monde'],
    "Les métropoles attirent car on y trouve des <b>emplois</b>, des universités, des hôpitaux, des loisirs…"),
  Q('Quel fleuve traverse la métropole du <b>Caire</b> ?', ['Le Nil', 'La Seine', 'L\'Amazone', 'Le Mississippi'],
    "Le Caire, capitale de l'Égypte, est construite au bord du <b>Nil</b>, comme presque toutes les villes du pays."),
  Q('Les métropoles des pays pauvres ou émergents (Lagos, Delhi…) grandissent…', ['très vite', 'très lentement', 'pas du tout', 'seulement en hiver'],
    "Beaucoup de ruraux viennent y chercher du travail (l'<b>exode rural</b>) et il y naît beaucoup d'enfants : ces villes grandissent <b>très vite</b>."),
  Q('En 2025, selon l\'ONU, quelle part de l\'humanité vit dans des villes, sans compter les bourgs ?', ['Environ 45 %', 'Moins de 10 %', 'Environ 25 %', '100 %'],
    "Selon la définition harmonisée de l'ONU en 2025, <b>45 %</b> vivent dans des villes, 36 % dans des bourgs et 19 % dans des espaces ruraux."),
];

// ---------- 2. Centre, banlieue, périurbain ----------

const CITY_SVG = `
  <rect x="0" y="0" width="320" height="240" fill="#b8e0a0"/>
  <path d="M0 40 H320 M0 90 H40 M280 150 H320 M60 0 V30 M250 210 V240" stroke="#a3cf88" stroke-width="2"/>
  <circle cx="160" cy="120" r="110" fill="#dcefc4" stroke="#9fc58a" stroke-width="2" stroke-dasharray="6 4"/>
  ${[[80, 60], [96, 46], [232, 52], [250, 80], [262, 120], [70, 120], [66, 150], [100, 200], [214, 200], [240, 170], [130, 22], [190, 24]].map(([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="#e17055" stroke="#fff" stroke-width="1"/>`).join('')}
  <circle cx="160" cy="120" r="72" fill="#d6cfc2" stroke="#a89f8c" stroke-width="2"/>
  ${[[112, 98], [122, 78], [140, 64], [182, 64], [200, 80], [208, 104], [204, 140], [190, 162], [166, 172], [140, 168], [118, 140], [196, 122], [126, 120]].map(([x, y]) => `<rect x="${x - 6}" y="${y - 4}" width="12" height="8" fill="#a5a5a5" stroke="#7f7f7f" stroke-width="1"/>`).join('')}
  <circle cx="160" cy="120" r="30" fill="#8395a7" stroke="#576574" stroke-width="2"/>
  ${[[148, 106], [164, 102], [176, 114], [150, 124], [166, 128], [158, 138]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#dfe6e9" stroke="#2e86de" stroke-width="1.5"/>`).join('')}
  <path d="M0 200 L160 120" stroke="#636e72" stroke-width="8"/><path d="M0 200 L160 120" stroke="#fdcb6e" stroke-width="1.5" stroke-dasharray="6 6"/>
  <rect x="246" y="198" width="60" height="9" fill="#636e72" transform="rotate(-20 276 202)"/><rect x="250" y="214" width="16" height="10" fill="#b2bec3" stroke="#636e72"/>`;

const CITY_DIAGRAM = {
  title: '🏙️ Plan schématique d\'une métropole',
  svg: CITY_SVG, viewBox: '0 0 320 240',
  spots: [
    { x: 160, y: 120, answer: 'Centre (quartier des affaires)' },
    { x: 112, y: 160, answer: 'Banlieue' },
    { x: 240, y: 96, answer: 'Espace périurbain' },
    { x: 26, y: 24, answer: 'Campagne' },
    { x: 46, y: 177, answer: 'Autoroute' },
    { x: 290, y: 222, answer: 'Aéroport' },
  ],
  extraLabels: ['Littoral', 'Montagne'],
  explain: "Du centre vers l'extérieur : le <b>centre</b> et ses gratte-ciel, la <b>banlieue</b> (communes collées à la ville-centre), puis l'<b>espace périurbain</b> où maisons et champs se mélangent. Autoroutes et aéroports relient la métropole au reste du monde.",
};

const CITY_BINS = [
  { id: 'centre', label: 'Centre', icon: '🏙️' },
  { id: 'banlieue', label: 'Banlieue', icon: '🏢' },
  { id: 'peri', label: 'Périurbain', icon: '🏡' },
];
const CITY_ITEMS = [
  { label: 'À Manhattan, des tours de bureaux autour d’un grand nœud de métro', icon: '🏙️', bin: 'centre', explain: "Dans cet exemple, les bureaux et les transports se concentrent dans le quartier des affaires de Manhattan." },
  { label: 'L’île de la Cité, où se dresse la cathédrale Notre-Dame de Paris', icon: '⛪', bin: 'centre', explain: "Notre-Dame est sur l'île de la Cité, la partie la plus ancienne de Paris : c'est le <b>centre</b> historique." },
  { label: 'Le Louvre et les rues anciennes autour du palais, sur les bords de la Seine', icon: '🏛️', bin: 'centre', explain: "Le Louvre, ancien palais des rois, se trouve dans le <b>centre</b> historique de Paris." },
  { label: 'Les plus anciennes rues partent de la place principale de la métropole.', icon: '🏰', bin: 'centre', explain: "Le réseau des rues anciennes autour de la place est un indice du <b>centre</b> historique." },
  { label: 'Stade de France à Saint-Denis', icon: '🏟️', bin: 'banlieue', explain: "Saint-Denis est une commune collée à Paris, au nord : le Stade de France est en <b>banlieue</b>." },
  { label: 'Commune urbanisée collée à la ville-centre, sans champs entre elles', icon: '🧩', bin: 'banlieue', explain: "La <b>banlieue</b>, ce sont les communes urbanisées qui touchent la ville-centre : la ville est continue." },
  { label: 'Grand ensemble de tours construit dans une commune voisine de Paris dans les années 1960', icon: '🏢', bin: 'banlieue', explain: "Les grands ensembles des années 1960 ont été construits dans les communes collées à la ville-centre : la <b>banlieue</b>." },
  { label: 'Village entouré de champs dont beaucoup d\'habitants travaillent dans la métropole', icon: '🌾', bin: 'peri', explain: "On vit à la campagne mais on travaille en ville : c'est l'espace <b>périurbain</b>." },
  { label: 'Lotissement séparé de la ville par des champs mais relié par un train très utilisé pour aller y travailler.', icon: '🏡', bin: 'peri', explain: "La coupure dans le bâti distingue ce lotissement de la banlieue contiguë. Les trajets réguliers le rattachent à la ville : il est <b>périurbain</b>." },
  { label: 'Bourg rural d\'où l\'on part chaque matin en voiture travailler en ville', icon: '🚗', bin: 'peri', explain: "Un bourg à la campagne dont les habitants travaillent en ville : c'est le <b>périurbain</b>, où la voiture est indispensable." },
];

const CITY_QUIZ = [
  Q('Le <b>CBD</b> d\'une métropole, c\'est…', ['le quartier central des affaires', 'la zone des usines', 'un quartier de pavillons', 'le parc de la ville'],
    "CBD veut dire <i>Central Business District</i> : le <b>quartier des affaires</b>, avec ses gratte-ciel de bureaux."),
  Q('Pourquoi construit-on des gratte-ciel au centre des métropoles ?', ['Le terrain y est rare et très cher', 'Pour mieux voir la mer', 'Pour se protéger du froid', 'La loi l\'oblige partout'],
    "Au centre, chaque mètre carré coûte très cher : on construit donc <b>en hauteur</b> pour loger plus de bureaux sur peu de terrain."),
  Q('L\'espace <b>périurbain</b>, c\'est…', ['un mélange de maisons et de champs autour de la ville', 'le cœur historique de la ville', 'la zone du port', 'un quartier de gratte-ciel'],
    "Le <b>périurbain</b> entoure la ville : on y trouve des villages et des lotissements au milieu des champs, dont les habitants travaillent en ville."),
  Q('Comment appelle-t-on les communes urbanisées qui entourent la ville-centre ?', ['La banlieue', 'Le CBD', 'Le littoral', 'L\'arrière-pays'],
    "La <b>banlieue</b> est formée des communes collées à la ville-centre ; ensemble, elles forment l'agglomération."),
  Q('L\'<b>étalement urbain</b>, c\'est…', ['la ville qui s\'étend sur la campagne', 'la ville qui rétrécit', 'la construction de gratte-ciel', 'le nettoyage des rues'],
    "Quand on construit de plus en plus loin du centre, sur des champs ou des forêts, la ville s'<b>étale</b>."),
  Q('Plus on s\'éloigne du centre d\'une métropole, plus les logements sont souvent…', ['grands et moins chers', 'petits et plus chers', 'hauts et serrés', 'tous des gratte-ciel'],
    "Loin du centre, le terrain coûte moins cher : on peut avoir une <b>maison avec jardin</b> pour le même prix qu'un petit appartement au centre."),
];

// ---------- 3. Vivre et se déplacer dans une métropole ----------

const METRO_MAP_2 = {
  title: '🌍 D\'autres grandes métropoles',
  svg: WORLD_SVG, viewBox: WORLD_VIEWBOX, r: 8, count: 4,
  places: [
    W('Londres', -0.1, 51.5, "capitale du <b>Royaume-Uni</b>, au bord de la Tamise : une métropole mondiale de la finance."),
    W('Mumbai', 72.8, 19.1, "grande métropole portuaire de l'<b>Inde</b>, au bord de l'océan Indien ; elle compte d'immenses bidonvilles."),
    W('Pékin', 116.4, 39.9, "capitale de la <b>Chine</b>, en Asie de l'Est."),
    W('Jakarta', 106.8, -6.2, "capitale de l'<b>Indonésie</b>, sur l'île de Java : une des métropoles les plus peuplées du monde."),
    W('Buenos Aires', -58.4, -34.6, "capitale de l'<b>Argentine</b>, au bord du Río de la Plata, en Amérique du Sud."),
    W('Kinshasa', 15.3, -4.3, "capitale de la <b>République démocratique du Congo</b>, au bord du fleuve Congo, en Afrique centrale."),
    W('Moscou', 37.6, 55.8, "capitale de la <b>Russie</b>, la plus grande métropole d'Europe de l'Est."),
    W('Istanbul', 29.0, 41.0, "plus grande ville de <b>Turquie</b>, à cheval entre l'Europe et l'Asie."),
  ],
};

const LIFE_DOCS = [
  {
    title: 'Le témoignage de Léa, 12 ans',
    source: 'Témoignage imaginé à partir de situations réelles, Seine-et-Marne (Île-de-France).',
    text: "« J'habite une maison avec jardin dans un village à 50 km de Paris. Elle coûtait moins cher qu'une maison à Paris. Mes parents travaillent à Paris. Chaque matin, mon père part à 6 h 30 pour prendre le train à la gare voisine ; il rentre vers 19 h 30. Ma mère y va en voiture et reste souvent coincée dans les bouchons. »",
    questions: [
      Q('Comment appelle-t-on les trajets quotidiens domicile → travail → domicile ?', ['Des mobilités pendulaires', 'Des migrations d\'été', 'Des voyages touristiques', 'Un exode rural'],
        "Comme le balancier d'une pendule, on fait l'aller le matin et le retour le soir : ce sont des <b>mobilités pendulaires</b>."),
      Q('Dans quel type d\'espace vit la famille de Léa ?', ['L\'espace périurbain', 'Le centre de Paris', 'Le quartier des affaires', 'Un bidonville'],
        "Un village à la campagne dont les habitants travaillent dans la métropole : c'est l'espace <b>périurbain</b>."),
      Q('Pourquoi la famille de Léa habite-t-elle si loin de Paris ?', ['Une maison y coûte moins cher', 'Il n\'y a pas de logements à Paris', 'Pour être près du travail', 'Parce que le train est gratuit'],
        "Loin du centre, le terrain est moins cher : on peut s'offrir une <b>maison avec jardin</b>, mais il faut faire de longs trajets."),
    ],
  },
  {
    title: 'Dharavi, un bidonville au cœur de Mumbai (Inde)',
    source: 'Description d\'après des reportages.',
    text: "Dharavi est l'un des plus grands bidonvilles d'Asie. Des centaines de milliers de personnes y vivent, serrées dans des abris de tôle, de briques et de bâches, souvent sans eau courante ni toilettes. Beaucoup sont venues des campagnes pour trouver du travail. On y trouve des milliers de petits ateliers : recyclage du plastique, poterie, travail du cuir…",
    questions: [
      Q('Qu\'est-ce qu\'un <b>bidonville</b> ?', ['Un quartier d\'habitations très pauvres et fragiles', 'Un quartier de gratte-ciel', 'Un lotissement de villas', 'Une zone de champs'],
        "Un <b>bidonville</b> est un quartier d'abris construits avec des matériaux de récupération, souvent sans eau, ni électricité, ni égouts."),
      Q('D\'après le texte, d\'où viennent beaucoup d\'habitants de Dharavi ?', ['Des campagnes indiennes', 'D\'Europe', 'Du centre de Mumbai', 'D\'autres planètes'],
        "Ils ont quitté les campagnes pour chercher du travail en ville : c'est l'<b>exode rural</b>."),
      Q('Quel problème du bidonville de Dharavi le texte signale-t-il ?', ['Le manque d\'eau courante', 'Trop de parcs', 'Trop de piscines', 'Le froid polaire'],
        "Le texte dit que les abris sont souvent <b>sans eau courante ni toilettes</b> : les conditions de vie sont très difficiles."),
    ],
  },
  {
    title: 'Se déplacer à Lagos (Nigeria)',
    source: 'Description d\'après des reportages.',
    text: "Lagos est une grande métropole du Nigeria. Chaque jour, les habitants se déplacent en voiture, en moto-taxi ou dans les minibus jaunes appelés <i>danfos</i>. Les embouteillages peuvent durer longtemps. Depuis 2023, une première ligne de train urbain fonctionne et le réseau se développe.",
    questions: [
      Q('Quel est le grand problème de déplacement à Lagos ?', ['Les embouteillages', 'Le manque de voitures', 'La neige', 'Les routes vides'],
        "Avec des millions d'habitants et peu de transports en commun, les <b>embouteillages</b> durent des heures."),
      Q('Quelle solution la ville de Lagos développe-t-elle ?', ['Des lignes de train urbain', 'Plus de chevaux', 'La fermeture des écoles', 'L\'interdiction de marcher'],
        "Un train urbain transporte beaucoup de monde sans bouchons : les <b>transports en commun</b> sont la meilleure solution pour une métropole."),
    ],
  },
  {
    title: 'Manhattan, le quartier des affaires de New York',
    source: 'Description d\'une photographie.',
    text: "Sur la photo, des dizaines de gratte-ciel de verre et d'acier se serrent les uns contre les autres. Au pied des tours, les rues sont pleines de taxis jaunes et de piétons pressés. Le matin, des centaines de milliers de salariés arrivent par le métro, les trains et les ferries ; le soir, la plupart rentrent dormir en banlieue.",
    questions: [
      Q('Quel type de quartier montre la photo ?', ['Un quartier des affaires (CBD)', 'Un espace périurbain', 'Un village agricole', 'Une zone de vacances'],
        "Des gratte-ciel de bureaux serrés au centre : c'est le <b>CBD</b>, le quartier des affaires de la métropole."),
      Q('Pourquoi Manhattan se vide-t-il en partie le soir ?', ['Les salariés rentrent chez eux en banlieue', 'Les tours ferment à midi', 'Il fait trop froid la nuit', 'Les habitants partent en vacances'],
        "Beaucoup travaillent au centre mais habitent plus loin : le soir, ils font le trajet retour, c'est une <b>mobilité pendulaire</b>."),
      Q('Quels transports amènent les salariés à Manhattan le matin ?', ['Métro, trains et ferries', 'Avions et fusées', 'Uniquement des vélos', 'Des chameaux'],
        "D'après le texte, les salariés arrivent par le <b>métro, les trains et les ferries</b> : les transports en commun font vivre la métropole."),
    ],
  },
];

// ---------- 4. La ville de demain ----------

const GREEN_ITEMS = [
  { label: 'Piste cyclable', good: true, explain: "Le vélo ne pollue pas et ne fait pas de bruit : c'est un <b>transport doux</b>." },
  { label: 'Tramway', good: true, explain: "Un tramway électrique transporte beaucoup de monde en polluant peu : il remplace des centaines de voitures." },
  { label: 'Toit végétalisé', good: true, explain: "Les plantes sur le toit rafraîchissent l'immeuble et accueillent insectes et oiseaux : c'est bon pour la <b>biodiversité</b>." },
  { label: 'Arbres le long des rues', good: true, explain: "Les arbres font de l'ombre, rafraîchissent l'air et luttent contre les <b>îlots de chaleur</b>." },
  { label: 'Panneaux solaires', good: true, explain: "Ils produisent de l'électricité avec le soleil, une <b>énergie renouvelable</b>." },
  { label: 'Tri des déchets', good: true, explain: "Trier permet de <b>recycler</b> : moins de déchets brûlés ou enterrés." },
  { label: 'Récupérer l\'eau de pluie', good: true, explain: "L'eau de pluie peut arroser les jardins : on <b>économise</b> l'eau potable." },
  { label: 'Immeuble bien isolé', good: true, explain: "Bien isolé, un bâtiment a besoin de moins de chauffage : il consomme moins d'<b>énergie</b>." },
  { label: 'Jardin partagé', good: true, explain: "Un jardin partagé apporte de la nature en ville et crée des liens entre voisins : c'est aussi le côté <b>social</b> du développement durable." },
  { label: 'Covoiturage', good: true, explain: "À plusieurs dans la même voiture, on fait moins de trajets : moins de pollution et de bouchons." },
  { label: 'Bouchons de voitures', good: false, explain: "Les embouteillages font perdre du temps et rejettent beaucoup de <b>pollution</b>." },
  { label: 'Immense parking goudronné', good: false, explain: "Le goudron chauffe au soleil et empêche la pluie de s'infiltrer : <b>pas durable</b>." },
  { label: 'Abattre les arbres d\'une avenue', good: false, explain: "Sans arbres, la rue devient plus chaude et perd des abris pour les oiseaux : <b>pas durable</b>." },
  { label: 'Lotissement sur des champs', good: false, explain: "Construire toujours plus loin sur les terres agricoles, c'est l'<b>étalement urbain</b> : on perd des champs et on dépend de la voiture." },
  { label: 'Déchets jetés dans la rue', good: false, explain: "Les déchets salissent la ville et finissent souvent dans les rivières et la mer : <b>pas durable</b>." },
  { label: 'Gaspiller l\'eau potable', good: false, explain: "L'eau potable est précieuse, surtout avec le <b>changement climatique</b> et les sécheresses." },
];

const FUTURE_DOCS = [
  {
    title: 'Un écoquartier à Paris : Clichy-Batignolles',
    source: 'Description d\'après le site de la Ville de Paris.',
    text: "Sur d'anciens terrains de la SNCF, un nouveau quartier a été construit autour d'un grand parc d'environ 10 hectares. Des panneaux solaires couvrent de nombreux toits et la chaleur du sous-sol (géothermie) chauffe les logements. On y trouve des logements, des écoles, des commerces et des bureaux, le tout desservi par le métro, le RER, le bus et le tramway.",
    questions: [
      Q('Qu\'est-ce qu\'un <b>écoquartier</b> ?', ['Un quartier conçu pour respecter l\'environnement', 'Un quartier sans habitants', 'Un quartier réservé aux voitures', 'Un quartier d\'usines'],
        "Un <b>écoquartier</b> est pensé pour polluer moins : énergies renouvelables, nature, transports en commun, mélange des activités."),
      Q('Dans ce quartier, qu\'est-ce qui produit de l\'énergie renouvelable ?', ['Les panneaux solaires', 'Les embouteillages', 'Les parkings', 'Les boutiques'],
        "Les <b>panneaux solaires</b> (et la géothermie) utilisent des énergies qui ne s'épuisent pas."),
      Q('Pourquoi mélanger logements, écoles, commerces et bureaux dans un même quartier ?', ['Pour faire moins de longs trajets', 'Pour avoir plus de bruit', 'Pour remplir les parkings', 'Pour couper les arbres'],
        "Quand tout est proche, on peut aller à l'école ou au travail <b>à pied, à vélo</b> ou en transports en commun."),
    ],
  },
  {
    title: 'Les îlots de chaleur urbains',
    source: 'D\'après Météo-France et la Ville de Paris.',
    text: "Pendant une canicule, la nuit, il peut faire plusieurs degrés de plus au centre de Paris que dans la campagne voisine. Le béton et le goudron accumulent la chaleur du soleil la journée et la rendent la nuit. Pour rafraîchir la ville, on plante des arbres, on crée des fontaines et on transforme des cours d'école goudronnées en « cours Oasis » plantées.",
    questions: [
      Q('Qu\'est-ce qu\'un <b>îlot de chaleur urbain</b> ?', ['Une zone de la ville plus chaude que la campagne', 'Une île au milieu d\'un fleuve', 'Un radiateur public', 'Un volcan en ville'],
        "Un <b>îlot de chaleur</b> est une zone urbaine où il fait nettement plus chaud qu'aux alentours, surtout la nuit."),
      Q('D\'après le texte, pourquoi fait-il plus chaud en ville ?', ['Le béton et le goudron stockent la chaleur', 'Il y a trop d\'arbres', 'La ville est plus près du soleil', 'Les fontaines chauffent l\'eau'],
        "Le <b>béton et le goudron</b> accumulent la chaleur le jour et la relâchent la nuit."),
      Q('Quelle solution aide à rafraîchir une ville ?', ['Planter des arbres', 'Goudronner les cours d\'école', 'Construire des parkings', 'Couper les fontaines'],
        "Les arbres font de l'ombre et rafraîchissent l'air : <b>végétaliser</b> la ville, c'est lutter contre la chaleur."),
    ],
  },
];

const FUTURE_QUIZ = [
  Q('Une ville <b>durable</b>, c\'est une ville qui…', ['pense aux habitants de demain', 'construit le plus possible', 'interdit les parcs', 'grandit sans règles'],
    "Le <b>développement durable</b> répond aux besoins d'aujourd'hui sans abîmer la planète pour les générations futures."),
  Q('Lequel est un <b>transport doux</b> ?', ['Le vélo', 'Le camion', 'L\'avion', 'La moto'],
    "Les <b>transports doux</b> (marche, vélo, trottinette) n'utilisent que la force humaine : ni pollution, ni bruit."),
  Q('Pourquoi <b>végétaliser</b> la ville (parcs, toits verts, arbres) ?', ['Pour la rafraîchir et accueillir la biodiversité', 'Pour qu\'il fasse plus chaud', 'Pour remplacer les écoles', 'Pour ralentir les piétons'],
    "Les plantes rafraîchissent l'air, absorbent l'eau de pluie et abritent oiseaux et insectes : bon pour la <b>biodiversité</b>."),
  Q('Avec le <b>changement climatique</b>, les villes doivent surtout se préparer à…', ['des canicules plus fréquentes', 'la disparition du soleil', 'des hivers de -50 °C', 'la fin des pluies partout'],
    "Le réchauffement rend les <b>canicules</b> plus fréquentes et plus fortes : les villes, déjà plus chaudes, doivent s'adapter."),
  Q('Pourquoi limiter l\'étalement urbain ?', ['Pour protéger les champs et la nature', 'Pour avoir plus de bouchons', 'Pour construire plus de routes', 'Pour vider le centre-ville'],
    "Quand la ville s'étale, elle grignote les <b>terres agricoles et les forêts</b>, et les habitants dépendent davantage de la voiture."),
  Q('Quel moyen de transport rejette le moins de pollution par voyageur en ville ?', ['Le métro', 'La voiture avec une personne', 'Le taxi', 'Le scooter à essence'],
    "Un <b>métro</b> électrique transporte des centaines de personnes à la fois : par voyageur, il pollue très peu."),
];

const COMPARE_METROS = [{
  title: 'Habiter et se déplacer : Paris et Mumbai',
  source: 'Situations fictives ; les villes et réseaux cités sont réels.',
  text: `<p><b>Paris, France.</b> Samia vit en banlieue et prend le RER puis le métro pour rejoindre son travail. Près de chez elle, le logement est moins cher que dans le quartier où elle travaille.</p>
    <p><b>Mumbai, Inde.</b> Arun vit à Thane et prend le train de banlieue, puis marche jusqu’à son travail à Mumbai. Sa cousine habite au-dessus de son atelier à Dharavi et n’a pas besoin de prendre de transport.</p>`,
  questions: [
    Q('Quel point commun les trajets de Samia et d’Arun montrent-ils ?', ['On peut habiter en périphérie et travailler plus loin grâce au train', 'Les deux personnes travaillent chez elles', 'Les deux personnes utilisent le RER'], 'Les réseaux ferrés relient des lieux de résidence et de travail dans les deux métropoles.'),
    Q('Quelle différence oppose les trajets de Samia à Paris et d’Arun à Mumbai ?', ['Après le train, Samia prend le métro tandis qu’Arun continue à pied', 'Arun prend le métro à Paris et Samia va à pied à Mumbai', 'Samia n’utilise aucun transport'], 'On compare deux trajets particuliers. Même à Mumbai, la cousine d’Arun vit à côté de son travail tandis qu’Arun voyage en train.'),
    Q('Que peut-on affirmer en comparant ces récits ?', ['Les transports et la localisation du logement influencent les trajets', 'Tout le monde à Mumbai travaille dans son quartier', 'Chaque logement en banlieue coûte moins cher que chaque logement à Paris'], 'Deux témoignages illustrent des situations. Il faudrait davantage de données pour établir une règle générale.'),
  ],
}];

export default {
  id: 'hgemc-g1', subject: 'hgemc', title: 'Géographie 1 – Habiter une métropole', short: 'Géo. 1',
  detail: 'Compare les deux métropoles du dossier Paris–Mumbai : où habitent les personnes, où travaillent-elles et comment s’y rendent-elles ? Cite un point commun et une différence en t’appuyant sur le texte.',
  lessons: [
    {
      id: '6e-g1-carte', title: 'Les métropoles du monde', icon: 'globe', engine: 'mix', topic: 'Les grandes métropoles du monde',
      params: { parts: [
        { engine: 'map', params: METRO_MAP },
        { engine: 'quiz', params: { questions: METRO_QUIZ, count: 4 } },
      ] },
    },
    {
      id: '6e-g1-ville', title: 'Centre, banlieue, périurbain', icon: 'chart', engine: 'mix', topic: 'Les espaces d\'une métropole',
      params: { parts: [
        { engine: 'diagram', params: CITY_DIAGRAM },
        { engine: 'sort', params: { bins: CITY_BINS, items: CITY_ITEMS, perRound: 6, prompt: 'Où trouve-t-on cela dans une métropole ?' } },
        { engine: 'quiz', params: { questions: CITY_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-g1-vivre', title: 'Vivre dans une métropole', icon: 'grid', engine: 'mix', topic: 'Vivre et se déplacer dans une métropole',
      params: { parts: [
        { engine: 'map', params: METRO_MAP_2 },
        { engine: 'doc', params: { docs: COMPARE_METROS, count: 1 } },
        { engine: 'doc', params: { docs: LIFE_DOCS, count: 2 } },
      ] },
    },
    {
      id: '6e-g1-demain', title: 'La ville de demain', icon: 'leaf', engine: 'mix', topic: 'La ville durable',
      params: { parts: [
        { engine: 'sort', params: classification('Classe les projets selon leur effet sur la ville.', GREEN_ITEMS, 10, 'Rend la ville plus durable', 'Rend la ville moins durable') },
        { engine: 'doc', params: { docs: FUTURE_DOCS, count: 1 } },
        { engine: 'quiz', params: { questions: FUTURE_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-g1-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Habiter une métropole (révision)',
      params: { parts: [
        { engine: 'map', params: { ...METRO_MAP, count: 4 } },
        { engine: 'sort', params: { bins: CITY_BINS, items: CITY_ITEMS, perRound: 4, prompt: 'Où trouve-t-on cela dans une métropole ?' } },
        { engine: 'quiz', params: { questions: [...METRO_QUIZ, ...CITY_QUIZ, ...FUTURE_QUIZ], count: 5 } },
      ] },
    },
  ],
};
