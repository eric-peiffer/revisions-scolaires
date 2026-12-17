// Géographie 3 – Habiter les littoraux (cycle 3, programme 2020 : littoral industrialo-portuaire, littoral touristique ;
// aménagements, conflits d'usage, érosion et montée du niveau de la mer).
// Hand-written banks. Explanations are what Loupio says after an answer.
import { WORLD_SVG, WORLD_VIEWBOX, worldXY, FRANCE_SVG, FRANCE_VIEWBOX, franceXY } from './cartes.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const W = (name, lon, lat, explain) => ({ name, ...worldXY(lon, lat), explain });
const F = (name, lon, lat, explain) => ({ name, ...franceXY(lon, lat), explain });

// ---------- 1. Ports et façades maritimes du monde (repères) ----------

const PORTS_MAP = {
  title: '⚓ Grands ports et passages maritimes',
  svg: WORLD_SVG, viewBox: WORLD_VIEWBOX, r: 9, count: 5,
  places: [
    W('Shanghai', 121.5, 31.2, "en <b>Chine</b>, sur le delta du Yangzi : un grand port à conteneurs."),
    W('Singapour', 103.8, 1.3, "petit État d'Asie du Sud-Est, au carrefour des routes maritimes : un des plus grands ports du monde."),
    W('Rotterdam', 4.3, 51.9, "aux <b>Pays-Bas</b>, sur la mer du Nord : un grand port relié au Rhin."),
    W('Los Angeles', -118.2, 33.7, "sur la côte <b>pacifique</b> des États-Unis : le grand port de commerce avec l'Asie."),
    W('New York', -74.0, 40.7, "sur la côte <b>atlantique</b> des États-Unis : un grand port tourné vers l'Europe."),
    W('Dubaï', 55.3, 25.2, "aux Émirats arabes unis, sur le <b>golfe Persique</b> : un immense port entre l'Asie, l'Europe et l'Afrique."),
    W('Santos', -46.3, -24.0, "le port de São Paulo, au <b>Brésil</b> : l’un des principaux ports d’Amérique du Sud."),
    W('Canal de Suez', 32.5, 30.5, "en <b>Égypte</b> : il relie la Méditerranée à la mer Rouge et évite aux navires le tour de l'Afrique."),
    W('Canal de Panama', -79.7, 9.0, "en Amérique centrale : il relie l'<b>Atlantique</b> au <b>Pacifique</b>."),
  ],
};

const FACADES_MAP = {
  title: '🌊 Les grandes façades maritimes',
  svg: WORLD_SVG, viewBox: WORLD_VIEWBOX, r: 9, count: 3,
  places: [
    W('Northern Range', 3, 53.5, "la façade de la <b>mer du Nord et de la Manche</b>, du Havre à Hambourg, avec Rotterdam et Anvers."),
    W('Façade est-asiatique', 126, 28, "de Singapour au Japon en passant par la <b>Chine</b> : la façade la plus active du monde."),
    W('Façade atlantique nord-américaine', -70, 38, "la côte est des <b>États-Unis</b>, avec New York."),
    W('Façade pacifique nord-américaine', -125, 34, "la côte ouest des <b>États-Unis</b> (Los Angeles), tournée vers l'Asie."),
    W('Façade méditerranéenne', 18, 35.5, "les ports du pourtour de la <b>Méditerranée</b>, comme Marseille-Fos, Gênes ou Barcelone."),
  ],
};

const WORLD_PORT_QUIZ = [
  Q('Qu\'est-ce qu\'une <b>façade maritime</b> ?', ['Une côte avec plusieurs grands ports proches', 'Le devant d\'un immeuble', 'Une plage touristique', 'Un phare'],
    "Une <b>façade maritime</b> est un littoral où se suivent de grands ports reliés au monde entier."),
  Q('Pour comparer les ports d’après leur trafic de conteneurs en une année, quelle donnée faut-il relever ?', ['Le nombre de conteneurs traités, dans la même unité pour chaque port', 'Le poids de toutes les marchandises, même transportées sans conteneur', 'Le nombre de navires qui font escale, quelle que soit leur cargaison'],
    "Un classement de conteneurs ne se lit pas en tonnes de toutes marchandises : il faut comparer le même indicateur sur la même période."),
  Q('Des marchandises arrivent par mer à Rotterdam puis remontent le Rhin. Quel rôle joue le port ?', ['Il permet de transférer des marchandises de la mer vers l’intérieur de l’Europe', 'Il sert surtout à faire passer des marchandises entre deux navires de haute mer', 'Il éloigne les marchandises des voies fluviales pour les distribuer par avion'],
    "Le port relie les routes maritimes aux routes fluviales. Le Rhin permet de poursuivre vers des villes à l’intérieur de l’Europe."),
  Q('Comment voyage la grande majorité des marchandises échangées dans le monde ?', ['Par bateau', 'Par avion', 'Par camion', 'Par la poste'],
    "Plus de 80 % du <b>volume du commerce international de marchandises</b> est transporté par la mer, selon la CNUCED."),
  Q('Quelle façade maritime est la plus active du monde ?', ['La façade est-asiatique', 'La façade arctique', 'La façade de l\'Antarctique', 'La façade africaine'],
    "Chine, Corée, Japon, Singapour : la <b>façade est-asiatique</b> concentre la plupart des plus grands ports."),
  Q('Le canal de Suez relie…', ['la Méditerranée à la mer Rouge', 'l\'Atlantique au Pacifique', 'la Manche à la mer du Nord', 'deux lacs suisses'],
    "Le canal de <b>Suez</b>, en Égypte, permet d'aller d'Asie en Europe sans faire le tour de l'Afrique."),
];

// ---------- 2. Un littoral industrialo-portuaire ----------

const PORT_SVG = `
  <rect x="0" y="0" width="340" height="200" fill="#dff1ff"/>
  <rect x="0" y="130" width="225" height="70" fill="#b2bec3"/><rect x="0" y="130" width="225" height="4" fill="#636e72"/>
  <rect x="225" y="138" width="115" height="62" fill="#4aa3df"/>
  <path d="M232 128 L335 128 L326 152 L240 152 Z" fill="#2d3436"/>
  ${[[244, '#e17055'], [262, '#0984e3'], [280, '#00b894'], [298, '#fdcb6e'], [316, '#6c5ce7']].map(([x, c]) => `<rect x="${x - 8}" y="114" width="16" height="13" fill="${c}" stroke="#2d3436" stroke-width=".8"/>`).join('')}
  ${[[253, '#fdcb6e'], [271, '#e17055'], [289, '#0984e3'], [307, '#00b894']].map(([x, c]) => `<rect x="${x - 8}" y="101" width="16" height="13" fill="${c}" stroke="#2d3436" stroke-width=".8"/>`).join('')}
  <path d="M200 130 V48 M222 130 V48 M170 48 H300 M200 60 L222 48 M222 60 L200 48" stroke="#d63031" stroke-width="4" fill="none"/>
  <rect x="244" y="46" width="12" height="8" fill="#636e72"/><path d="M250 54 V96" stroke="#636e72" stroke-width="1.5"/>
  ${[[128, 117, '#0984e3'], [146, 117, '#e17055'], [164, 117, '#00b894'], [137, 104, '#fdcb6e'], [155, 104, '#6c5ce7'], [146, 91, '#e17055']].map(([x, y, c]) => `<rect x="${x - 8}" y="${y}" width="16" height="13" fill="${c}" stroke="#2d3436" stroke-width=".8"/>`).join('')}
  <path d="M55 158 H120" stroke="#2d3436" stroke-width="2"/>
  ${[64, 88, 112].map((x) => `<rect x="${x - 10}" y="144" width="20" height="10" fill="#e17055" stroke="#2d3436" stroke-width=".8"/><circle cx="${x - 6}" cy="156" r="2.5" fill="#2d3436"/><circle cx="${x + 6}" cy="156" r="2.5" fill="#2d3436"/>`).join('')}
  <rect x="6" y="96" width="22" height="34" rx="10" fill="#dfe6e9" stroke="#636e72"/><rect x="32" y="104" width="20" height="26" rx="9" fill="#dfe6e9" stroke="#636e72"/>
  <rect x="56" y="70" width="8" height="60" fill="#636e72"/><circle cx="66" cy="62" r="7" fill="#b2bec3"/><circle cx="76" cy="54" r="9" fill="#dfe6e9"/>`;

const PORT_DIAGRAM = {
  title: '🏗️ Schéma d\'un port de commerce',
  svg: PORT_SVG, viewBox: '0 0 340 200',
  spots: [
    { x: 283, y: 142, answer: 'Porte-conteneurs' },
    { x: 211, y: 82, answer: 'Portique' },
    { x: 146, y: 112, answer: 'Conteneurs' },
    { x: 88, y: 178, answer: 'Train de marchandises' },
    { x: 30, y: 80, answer: 'Raffinerie (ZIP)' },
    { x: 190, y: 166, answer: 'Quai' },
  ],
  extraLabels: ['Plage', 'Port de plaisance'],
  explain: "Le <b>porte-conteneurs</b> accoste au <b>quai</b> ; le <b>portique</b> soulève les <b>conteneurs</b>, qui repartent par train ou camion. À côté, la zone industrialo-portuaire (<b>ZIP</b>) accueille raffineries et usines.",
};

const PORT_DOCS = [
  {
    title: 'Rotterdam, premier port d\'Europe',
    source: 'D\'après le site du port de Rotterdam.',
    text: "Le port de Rotterdam (Pays-Bas) s'étend sur plus de 40 km, de la ville jusqu'à la mer du Nord. Des dizaines de milliers de navires y accostent chaque année. Autour des quais se serrent raffineries de pétrole, usines chimiques et entrepôts. Les marchandises repartent vers toute l'Europe par camion, par train, par péniche sur le Rhin ou par oléoduc.",
    questions: [
      Q('D\'après le texte, que trouve-t-on autour des quais de Rotterdam ?', ['Raffineries, usines et entrepôts', 'Plages et hôtels', 'Champs de blé', 'Pistes de ski'],
        "Les usines s'installent près des quais : c'est la <b>zone industrialo-portuaire</b> (ZIP)."),
      Q('Comment les marchandises quittent-elles le port de Rotterdam vers l\'Europe ?', ['Camion, train, péniche, oléoduc', 'Uniquement par avion', 'À dos de chameau', 'Elles ne repartent pas'],
        "Un grand port est relié à son <b>arrière-pays</b> par tous les moyens de transport."),
      Q('Sur quelle mer s\'ouvre le port de Rotterdam ?', ['La mer du Nord', 'La mer Méditerranée', 'La mer Rouge', 'La mer de Chine'],
        "Rotterdam est sur la <b>mer du Nord</b> : il fait partie du Northern Range, la grande façade maritime de l'Europe."),
    ],
  },
  {
    title: 'Le Havre et Port 2000',
    source: 'D\'après HAROPA Port (ports du Havre, de Rouen et de Paris).',
    text: "Le Havre, à l'embouchure de la Seine, est le premier port français pour les conteneurs. Pour accueillir des porte-conteneurs géants, longs de près de 400 m, de nouveaux quais ont été construits sur la mer : c'est Port 2000, ouvert en 2006. Les conteneurs remontent ensuite vers Paris par la Seine, le train ou l'autoroute.",
    questions: [
      Q('Pourquoi a-t-on construit Port 2000 au Havre ?', ['Pour accueillir des navires géants', 'Pour créer une plage', 'Pour attirer des surfeurs', 'Pour pêcher la baleine'],
        "Les porte-conteneurs sont de plus en plus grands : il faut des <b>quais plus longs et plus profonds</b>."),
      Q('À l\'embouchure de quel fleuve se trouve Le Havre ?', ['La Seine', 'La Loire', 'Le Rhône', 'La Garonne'],
        "Le Havre est à l'embouchure de la <b>Seine</b>, le fleuve qui mène à Paris."),
      Q('Pour quelles marchandises Le Havre est-il le premier port français ?', ['Les conteneurs', 'Les bananes uniquement', 'Les voiliers', 'Les touristes'],
        "Le Havre est le premier port français pour les <b>conteneurs</b> ; Marseille-Fos est le premier pour l'ensemble des marchandises."),
    ],
  },
];

const PORT_QUIZ = [
  Q('Qu\'est-ce qu\'un <b>conteneur</b> ?', ['Une grande boîte en métal de taille standard', 'Un petit bateau de pêche', 'Une grue', 'Un entrepôt'],
    "Le <b>conteneur</b> est une boîte en acier de taille standard : on le passe facilement du bateau au train ou au camion."),
  Q('Que signifie <b>ZIP</b> ?', ['Zone industrialo-portuaire', 'Zone interdite aux piétons', 'Zone internationale de plage', 'Zone isolée et protégée'],
    "La <b>zone industrialo-portuaire</b> regroupe les usines installées au bord du port."),
  Q('Pourquoi des usines s\'installent-elles au bord des ports ?', ['Les matières premières arrivent par bateau', 'Pour la vue sur la mer', 'Parce qu\'il y a des plages', 'Pour éviter les trains'],
    "Pétrole, minerai, charbon arrivent <b>par la mer</b> : en s'installant au port, l'usine évite des transports coûteux."),
  Q('À quoi sert un <b>portique</b> dans un port ?', ['À charger et décharger les conteneurs', 'À guider les avions', 'À abriter les touristes', 'À pêcher'],
    "Le <b>portique</b> est une grue géante qui soulève les conteneurs entre le navire et le quai."),
  Q('Dans un exemple de trafic, Marseille-Fos dépasse Le Havre en tonnes, mais Le Havre traite plus de conteneurs. Les deux classements sont-ils compatibles ?', ['Oui, ils mesurent deux choses différentes', 'Non, un port doit avoir le même rang pour toutes les mesures', 'Non, un conteneur compte toujours comme une tonne'],
    "Le tonnage inclut aussi du pétrole, des céréales ou du minerai hors conteneurs. Un port peut être mieux classé selon le tonnage et moins bien selon les conteneurs."),
  Q('Avec la mondialisation, les ports sont…', ['de plus en plus grands', 'abandonnés', 'transformés en plages', 'interdits'],
    "Le commerce mondial augmente et les navires grandissent : les ports s'<b>agrandissent</b> en gagnant sur la mer."),
];

// ---------- 3. Un littoral touristique ----------

const COAST_BINS = [
  { id: 'tourisme', label: 'Loisirs et tourisme', icon: '🏖️' },
  { id: 'port', label: 'Commerce maritime et industrie', icon: '🏗️' },
];
const coastQuestion = 'De quelle activité du littoral cet exemple est-il surtout un indice ?';
const COAST_ITEMS = [
  { label: 'Plage et parasols', icon: '⛱️', bin: 'tourisme', explain: "Les plages attirent les vacanciers : c'est le cœur du <b>littoral touristique</b>." },
  { label: 'Hôtels en front de mer', icon: '🏨', bin: 'tourisme', explain: "Les <b>hôtels</b> se construisent au plus près de la plage pour accueillir les touristes." },
  { label: 'Port de plaisance', icon: '⛵', bin: 'tourisme', explain: "Le port de plaisance (marina) accueille les voiliers et bateaux de loisir : c'est du <b>tourisme</b>." },
  { label: 'Promenade du bord de mer', icon: '🚶', bin: 'tourisme', explain: "La promenade, comme celle des Anglais à Nice, est un aménagement <b>touristique</b>." },
  { label: 'Camping', icon: '🏕️', bin: 'tourisme', explain: "Les campings du bord de mer accueillent des vacanciers l'été : <b>littoral touristique</b>." },
  { label: 'Location de pédalos', icon: '🚤', bin: 'tourisme', explain: "Pédalos, kayaks, planches : les loisirs nautiques font vivre le <b>littoral touristique</b>." },
  { label: 'Portiques géants', icon: '🏗️', bin: 'port', explain: "Les portiques chargent les conteneurs : on est sur un <b>littoral industrialo-portuaire</b>." },
  { label: 'Conteneurs empilés', icon: '📦', bin: 'port', explain: "Les piles de conteneurs montrent un port de commerce : <b>littoral industrialo-portuaire</b>." },
  { label: 'Raffinerie de pétrole', icon: '🛢️', bin: 'port', explain: "La raffinerie transforme le pétrole arrivé par bateau : c'est une usine de la <b>ZIP</b>." },
  { label: 'Pétrolier', icon: '🚢', bin: 'port', explain: "Le pétrolier transporte du pétrole brut vers les ports industriels : <b>littoral industrialo-portuaire</b>." },
  { label: 'Entrepôts logistiques', icon: '🏭', bin: 'port', explain: "Les marchandises sont stockées dans des entrepôts près des quais : <b>littoral industrialo-portuaire</b>." },
  { label: 'Usine sidérurgique', icon: '⚙️', bin: 'port', explain: "À Fos-sur-Mer ou Dunkerque, l'acier est produit avec du minerai venu par la mer : <b>ZIP</b>." },
];

const TOURISM_DOCS = [
  {
    title: 'Majorque, une île très touristique (Baléares, Espagne)',
    source: 'D\'après des articles de presse.',
    text: "Majorque, la plus grande des îles Baléares, accueille de nombreux touristes, surtout l'été. Hôtels, résidences et restaurants bordent les plages. Certains habitants dénoncent le prix des logements, la pression sur les ressources en eau et la circulation. En 2024, des manifestations ont eu lieu contre le tourisme de masse.",
    questions: [
      Q('Quelle est l\'activité principale du littoral de Majorque ?', ['Le tourisme', 'L\'industrie lourde', 'La culture du blé', 'La finance'],
        "Plages, hôtels, restaurants : Majorque vit surtout du <b>tourisme</b>."),
      Q('D\'après le texte, quel problème le tourisme crée-t-il pour les habitants de Majorque ?', ['Des logements trop chers', 'Trop de neige', 'Pas assez de touristes', 'La fermeture des plages'],
        "Les logements sont loués aux touristes, les prix montent : c'est un effet du <b>tourisme de masse</b>."),
      Q('Pourquoi les touristes viennent-ils surtout l\'été à Majorque ?', ['Pour le soleil et la mer', 'Pour faire du ski', 'Pour la rentrée scolaire', 'Pour la pêche à la baleine'],
        "En été, la Méditerranée offre <b>soleil et mer chaude</b> : c'est la saison du tourisme balnéaire."),
    ],
  },
  {
    title: 'La Côte d\'Azur, un littoral très construit',
    source: 'Description d\'une photographie de Nice.',
    text: "La photo montre une longue plage de galets bordée par la Promenade des Anglais. Derrière, des immeubles et des hôtels se suivent sans interruption. À gauche, on aperçoit les pistes de l'aéroport, construit en partie sur la mer. De Menton à Cannes, la côte est presque entièrement urbanisée.",
    questions: [
      Q('D\'après la photo, que trouve-t-on derrière la plage de Nice ?', ['Des immeubles et des hôtels', 'Une forêt vierge', 'Des champs de maïs', 'Un désert'],
        "Les constructions se serrent au bord de l'eau : le littoral est très <b>urbanisé</b>."),
      Q('Où l\'aéroport de Nice a-t-il été construit en partie ?', ['Sur la mer', 'Dans la montagne', 'Sous terre', 'Sur la plage de sable'],
        "Faute de place sur la côte, on a <b>gagné du terrain sur la mer</b> pour construire les pistes."),
      Q('Comment appelle-t-on la concentration des habitants et des activités au bord de la mer ?', ['La littoralisation', 'L\'exode rural', 'La déforestation', 'Le périurbain'],
        "Hommes et activités se rassemblent sur les côtes : c'est la <b>littoralisation</b>."),
    ],
  },
];

const TOURISM_QUIZ = [
  Q('Qu\'est-ce qu\'une <b>station balnéaire</b> ?', ['Une ville de vacances au bord de la mer', 'Une station de métro', 'Une station de ski', 'Une station-service'],
    "Une <b>station balnéaire</b> est une ville aménagée pour les vacanciers, au bord de la mer (bains de mer)."),
  Q('Pourquoi la Floride attire-t-elle tant de touristes et de retraités ?', ['Son climat chaud et ses plages', 'Ses montagnes enneigées', 'Ses forêts polaires', 'Son froid sec'],
    "Au sud-est des États-Unis, la <b>Floride</b> offre soleil et plages toute l'année."),
  Q('Quel est un inconvénient du tourisme de masse sur le littoral ?', ['Le bétonnage de la côte', 'Plus de forêts', 'Moins de déchets', 'Des plages vides'],
    "Hôtels, routes, parkings : le littoral se couvre de <b>béton</b> et la nature recule."),
  Q('Quel est un avantage du tourisme pour un littoral ?', ['Il crée des emplois', 'Il fait baisser les prix', 'Il vide les plages', 'Il supprime les routes'],
    "Hôtels, restaurants, magasins : le tourisme crée beaucoup d'<b>emplois</b>, surtout en été."),
  Q('La Côte d\'Azur se trouve au bord de…', ['la mer Méditerranée', 'la Manche', 'l\'océan Atlantique', 'la mer du Nord'],
    "Nice, Cannes, Menton : la <b>Côte d'Azur</b> borde la Méditerranée, au sud-est de la France."),
];

// ---------- 4. Littoraux de France, littoraux menacés ----------

const FRANCE_COAST_MAP = {
  title: '🇫🇷 Mers et ports de France',
  svg: FRANCE_SVG, viewBox: FRANCE_VIEWBOX, r: 9, count: 5,
  places: [
    F('Le Havre', 0.1, 49.5, "à l'embouchure de la <b>Seine</b> : le premier port français pour les conteneurs."),
    F('Marseille-Fos', 5.0, 43.4, "sur la <b>Méditerranée</b> : le premier port de France, avec une grande zone industrielle."),
    F('Dunkerque', 2.37, 51.03, "grand port industriel au bord de la <b>mer du Nord</b>, avec une usine sidérurgique."),
    F('Nantes-Saint-Nazaire', -2.2, 47.27, "port de l'estuaire de la <b>Loire</b>, sur l'océan Atlantique : on y construit des paquebots."),
    F('Côte d\'Azur', 7.1, 43.6, "le littoral <b>touristique</b> du sud-est, avec Nice et Cannes."),
    F('Manche', -2.8, 49.9, "la mer étroite entre la France et l'<b>Angleterre</b>, une des plus fréquentées du monde."),
    F('Mer du Nord', 2.9, 52.3, "la mer au nord de la France, bordée par les grands ports du <b>Northern Range</b>."),
    F('Océan Atlantique', -2.7, 45.0, "l'océan qui borde l'ouest de la France, de la Bretagne au <b>Pays basque</b>."),
    F('Mer Méditerranée', 5, 42.3, "la mer chaude du sud de la France, très <b>touristique</b>."),
  ],
};

const THREAT_DOCS = [
  {
    title: 'L\'immeuble Le Signal à Soulac-sur-Mer (Gironde)',
    source: 'D\'après des articles de presse.',
    text: "Construit vers 1970, l'immeuble Le Signal se trouvait à environ 200 m de la mer. Mais, tempête après tempête, la dune qui le protégeait a reculé. En 2014, la mer n'était plus qu'à quelques mètres : les habitants ont dû être évacués. L'immeuble a été démoli en 2023. Avec la montée du niveau de la mer, d'autres constructions sont menacées.",
    questions: [
      Q('Comment appelle-t-on le recul du rivage grignoté par la mer ?', ['L\'érosion côtière', 'La littoralisation', 'L\'exode rural', 'La marée noire'],
        "Les vagues et les tempêtes emportent le sable et les roches : c'est l'<b>érosion côtière</b>, le trait de côte recule."),
      Q('Pourquoi les habitants du Signal ont-ils été évacués en 2014 ?', ['La mer était tout près de l\'immeuble', 'Un incendie', 'Une avalanche', 'Un tremblement de terre'],
        "La dune avait reculé et la mer n'était plus qu'à quelques mètres : l'immeuble risquait de <b>s'effondrer</b>."),
      Q('Qu\'est-ce qui menace de plus en plus les littoraux ?', ['La montée du niveau de la mer', 'La baisse du niveau de la mer', 'L\'avancée des glaciers', 'La disparition des vagues'],
        "Avec le <b>changement climatique</b>, les glaces fondent et l'eau se dilate : le niveau des mers monte."),
    ],
  },
  {
    title: 'Un projet qui divise un village du littoral',
    source: 'Situation imaginée à partir de cas réels.',
    text: "La mairie veut construire un grand port de plaisance et des résidences de vacances. Les commerçants sont pour : plus de touristes, plus de clients. Les pêcheurs et les ostréiculteurs (éleveurs d'huîtres) sont contre : ils craignent la pollution de l'eau. Une association de protection de la nature veut sauver la dune et les oiseaux qui y nichent.",
    questions: [
      Q('Quand plusieurs groupes veulent utiliser le même espace différemment, on parle de…', ['conflit d\'usage', 'mobilité pendulaire', 'exode rural', 'façade maritime'],
        "Touristes, pêcheurs, défenseurs de la nature : chacun veut utiliser le littoral à sa façon. C'est un <b>conflit d'usage</b>."),
      Q('D\'après le texte, pourquoi les ostréiculteurs refusent-ils le projet de port ?', ['Ils craignent la pollution de l\'eau', 'Ils n\'aiment pas les bateaux', 'Ils veulent plus de touristes', 'Ils veulent démolir la dune'],
        "Les huîtres ont besoin d'une <b>eau très propre</b> : plus de bateaux et de constructions risquent de la polluer."),
      Q('Dans ce projet de port de plaisance, quel est l\'argument des commerçants ?', ['Plus de touristes, plus de clients', 'Moins de bruit', 'La protection des oiseaux', 'La pêche aux huîtres'],
        "Pour les commerçants, le port attirera des <b>touristes</b> qui dépenseront de l'argent : c'est l'argument économique."),
    ],
  },
];

const THREAT_QUIZ = [
  Q('Selon le GIEC, de combien le niveau moyen mondial de la mer est-il monté entre 1901 et 2018 ?', ['Environ 20 cm', 'Environ 20 m', 'Il a baissé', 'Environ 2 km'],
    "Le niveau moyen mondial de la mer a monté d'environ <b>20 cm entre 1901 et 2018</b>. Cette hausse s'accélère."),
  Q('Pourquoi le niveau des mers monte-t-il ?', ['Les glaces fondent et l\'eau se réchauffe', 'Il pleut plus sur les plages', 'Les poissons grossissent', 'Les bateaux sont plus nombreux'],
    "Le <b>réchauffement climatique</b> fait fondre les glaciers et dilate l'eau des océans qui se réchauffe."),
  Q('Quel aménagement protège une côte contre la mer ?', ['Une digue', 'Un parking', 'Une piscine', 'Un gratte-ciel'],
    "Une <b>digue</b> (ou des enrochements) fait barrage aux vagues ; mais ces protections coûtent cher et ne suffisent pas partout."),
  Q('Que fait le Conservatoire du littoral ?', ['Il achète des espaces naturels pour les protéger', 'Il construit des hôtels', 'Il gère les ports de commerce', 'Il organise des courses de bateaux'],
    "Le <b>Conservatoire du littoral</b> achète des dunes, marais et falaises pour les protéger des constructions."),
  Q('Face à l\'érosion, une solution est parfois de…', ['reculer les constructions loin du rivage', 'construire plus près de l\'eau', 'enlever les dunes', 'couper la végétation des dunes'],
    "Quand on ne peut plus lutter, on <b>déplace</b> routes et maisons vers l'intérieur des terres."),
  Q('Pourquoi protège-t-on la végétation des dunes ?', ['Ses racines retiennent le sable', 'Pour faire de l\'ombre aux nageurs', 'Pour nourrir les poissons', 'Pour gêner les touristes'],
    "Les plantes des dunes retiennent le sable avec leurs <b>racines</b> : la dune résiste mieux au vent et aux vagues."),
];

export default {
  id: 'hgemc-g3', subject: 'hgemc', title: 'Géographie 3 – Habiter les littoraux', short: 'Géo. 3',
  lessons: [
    {
      id: '6e-g3-carte', title: 'Ports et façades du monde', icon: 'shield', engine: 'mix', topic: 'Les grandes façades maritimes',
      params: { parts: [
        { engine: 'map', params: PORTS_MAP },
        { engine: 'map', params: FACADES_MAP },
        { engine: 'quiz', params: { questions: WORLD_PORT_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-g3-port', title: 'Un littoral industrialo-portuaire', icon: 'landmark', engine: 'mix', topic: 'Le littoral industrialo-portuaire',
      params: { parts: [
        { engine: 'diagram', params: PORT_DIAGRAM },
        { engine: 'doc', params: { docs: PORT_DOCS, count: 1 } },
        { engine: 'quiz', params: { questions: PORT_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-g3-tourisme', title: 'Un littoral touristique', icon: 'globe', engine: 'mix', topic: 'Le littoral touristique',
      params: { parts: [
        { engine: 'sort', params: { bins: COAST_BINS, items: COAST_ITEMS, perRound: 6, prompt: coastQuestion, questionPrompt: coastQuestion } },
        { engine: 'doc', params: { docs: TOURISM_DOCS, count: 1 } },
        { engine: 'quiz', params: { questions: TOURISM_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-g3-menaces', title: 'Des littoraux menacés', icon: 'globe', engine: 'mix', topic: 'Littoraux de France, conflits et menaces',
      params: { parts: [
        { engine: 'map', params: FRANCE_COAST_MAP },
        { engine: 'doc', params: { docs: THREAT_DOCS, count: 1 } },
        { engine: 'quiz', params: { questions: THREAT_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-g3-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Habiter les littoraux (révision)',
      params: { parts: [
        { engine: 'map', params: { ...PORTS_MAP, count: 4 } },
        { engine: 'sort', params: { bins: COAST_BINS, items: COAST_ITEMS, perRound: 4, prompt: coastQuestion, questionPrompt: coastQuestion } },
        { engine: 'quiz', params: { questions: [...WORLD_PORT_QUIZ, ...PORT_QUIZ, ...TOURISM_QUIZ, ...THREAT_QUIZ], count: 5 } },
      ] },
    },
  ],
};
