// Géographie 2 – Habiter un espace de faible densité (cycle 3, programme 2020 : espaces à fortes contraintes naturelles
// ou de grande biodiversité ; espace de faible densité à vocation agricole).
// Hand-written banks. Explanations are what Loupio says after an answer.
import { WORLD_SVG, WORLD_VIEWBOX, worldXY } from './cartes.js';
import { classification } from '../classify.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const W = (name, lon, lat, explain) => ({ name, ...worldXY(lon, lat), explain });

// ---------- 1. Montagnes, déserts, forêts, pôles (repères) ----------

const MILIEUX_MAP = {
  title: '🗺️ Montagnes, déserts, forêts et pôles',
  svg: WORLD_SVG, viewBox: WORLD_VIEWBOX, r: 9, count: 6,
  places: [
    W('Himalaya', 84, 28.5, "la plus haute chaîne de montagnes du monde, en Asie : l'<b>Everest</b> y culmine à 8 849 m."),
    W('Andes', -69, -20, "la cordillère des <b>Andes</b> longe toute la côte ouest de l'Amérique du Sud."),
    W('Rocheuses', -112, 45, "les montagnes <b>Rocheuses</b> traversent l'ouest de l'Amérique du Nord (États-Unis, Canada)."),
    W('Alpes', 10, 46.3, "les <b>Alpes</b> sont la grande chaîne de montagnes d'Europe ; le mont Blanc est en France."),
    W('Sahara', 5, 23, "le <b>Sahara</b>, au nord de l'Afrique, est le plus grand désert chaud du monde."),
    W('Désert de Gobi', 105, 43, "le <b>Gobi</b> est un désert d'Asie centrale (Mongolie, Chine), très froid en hiver."),
    W('Déserts d\'Australie', 128, -25, "le centre de l'<b>Australie</b> est occupé par de grands déserts presque vides d'habitants."),
    W('Amazonie', -62, -4, "l'<b>Amazonie</b>, en Amérique du Sud, est la plus grande forêt équatoriale du monde."),
    W('Forêt du bassin du Congo', 22, 0, "la deuxième grande forêt équatoriale du monde, en <b>Afrique centrale</b>, sur l'équateur."),
    W('Antarctique', 40, -74, "le continent glacé du pôle Sud : aucun habitant permanent, mais des équipes <b>scientifiques</b> et techniques s'y relaient dans des bases."),
    W('Groenland', -40, 74, "une immense île couverte de glace, près du pôle Nord : une <b>région polaire</b> où vivent des Inuits."),
  ],
};

const ZONES_QUIZ = [
  Q('Quelle zone climatique se trouve autour de l\'équateur ?', ['La zone chaude', 'La zone froide', 'La zone tempérée', 'La zone polaire'],
    "Autour de l'<b>équateur</b>, le soleil chauffe fort toute l'année : c'est la <b>zone chaude</b>."),
  Q('Dans quelle zone climatique se trouve la France métropolitaine ?', ['La zone tempérée', 'La zone chaude', 'La zone froide', 'La zone polaire'],
    "La France métropolitaine se situe dans la <b>zone tempérée</b>, entre la zone chaude et la zone froide : ses saisons sont marquées, ni trop chaudes ni trop froides."),
  Q('Où se trouvent les zones froides de la Terre ?', ['Autour des deux pôles', 'Autour de l\'équateur', 'Au milieu des océans', 'Seulement en Europe'],
    "Près des <b>pôles</b>, le soleil chauffe très peu : ce sont les zones froides (Arctique, Antarctique)."),
  Q('Qu\'est-ce qu\'un <b>désert</b> ?', ['Un espace où il ne pleut presque jamais', 'Un espace couvert de forêts', 'Une très grande ville', 'Une région toujours enneigée'],
    "Un <b>désert</b> reçoit très peu de pluie (moins de 250 mm par an) : la vie y est difficile. Il peut être chaud ou froid."),
  Q('Quel est le plus grand désert chaud du monde ?', ['Le Sahara', 'Le Gobi', 'L\'Amazonie', 'L\'Himalaya'],
    "Le <b>Sahara</b> couvre une grande partie du nord de l'Afrique : c'est le plus grand désert chaud."),
  Q('Dans quelle chaîne de montagnes se trouve l\'Everest ?', ['L\'Himalaya', 'Les Alpes', 'Les Andes', 'Les Rocheuses'],
    "L'Everest (8 849 m), le plus haut sommet du monde, est dans l'<b>Himalaya</b>, entre le Népal et la Chine."),
  Q('Quel climat règne dans une forêt équatoriale ?', ['Chaud et humide toute l\'année', 'Froid et sec', 'Très froid l\'hiver', 'Sec presque toute l\'année'],
    "Près de l'équateur, il fait <b>chaud</b> et il pleut presque tous les jours : la forêt est très dense."),
  Q('Qui vit en Antarctique ?', ['Des scientifiques et du personnel des bases', 'Des millions d\'habitants', 'Des agriculteurs', 'Des Touaregs'],
    "L'Antarctique n'a pas de population permanente, mais des équipes <b>scientifiques</b>, techniques et logistiques se relaient dans des bases, parfois occupées toute l'année."),
];

// ---------- 2. Habiter des milieux à fortes contraintes ----------

const MILIEUX_BINS = [
  { id: 'montagne', label: 'Montagne', icon: '🏔️' },
  { id: 'desert', label: 'Désert chaud', icon: '🏜️' },
  { id: 'polaire', label: 'Région polaire', icon: '🧊' },
  { id: 'foret', label: 'Forêt équatoriale', icon: '🌴' },
];
const MILIEUX_ITEMS = [
  { label: 'Pentes très raides', icon: '⛰️', bin: 'montagne', explain: "Les fortes <b>pentes</b> rendent la construction et les cultures difficiles en montagne." },
  { label: 'Avalanches', icon: '❄️', bin: 'montagne', explain: "La neige peut dévaler les pentes : les <b>avalanches</b> sont un danger de la montagne." },
  { label: 'Routes en lacets et tunnels', icon: '🛣️', bin: 'montagne', explain: "Pour franchir la <b>montagne</b>, on trace des routes en zigzag et on creuse des tunnels." },
  { label: 'Cultures en terrasses', icon: '🌾', bin: 'montagne', explain: "On aménage la pente en marches (<b>terrasses</b>) pour cultiver, par exemple le riz dans l'Himalaya." },
  { label: 'Station de ski', icon: '⛷️', bin: 'montagne', explain: "Le tourisme d'hiver fait vivre beaucoup de villages de <b>montagne</b> comme dans les Alpes." },
  { label: 'Sahara : très peu de pluie et fortes chaleurs', icon: '☀️', bin: 'desert', explain: "Le Sahara est un <b>désert chaud</b> : il reçoit moins de 250 mm de pluie par an : l'eau est la grande contrainte." },
  { label: 'Oasis avec palmiers', icon: '🌴', bin: 'desert', explain: "Une <b>oasis</b> est un lieu du désert où l'eau souterraine permet de cultiver et de s'installer." },
  { label: 'Dunes loin de la mer : il pleut rarement, et il fait plus de 40 °C l’été', icon: '🏜️', bin: 'desert', explain: "Le sable seul ne permet pas de trancher. La faible pluie et la chaleur estivale désignent ici un <b>désert chaud</b>." },
  { label: 'Des groupes se déplacent entre des points d’eau très éloignés dans le nord aride du Niger', icon: '🐪', bin: 'desert', explain: "Ici, l’aridité du Sahara oblige à organiser les déplacements autour des points d’eau. Le nomadisme seul ne suffit pas à reconnaître un désert chaud." },
  { label: 'Nuit pendant des mois', icon: '🌑', bin: 'polaire', explain: "Près des pôles, le soleil ne se lève pas pendant une partie de l'hiver : c'est la <b>nuit polaire</b>." },
  { label: 'Banquise', icon: '🧊', bin: 'polaire', explain: "La <b>banquise</b> est l'eau de mer gelée des régions polaires ; elle fond avec le réchauffement climatique." },
  { label: 'Dans une plaine proche de l’océan Arctique, le sol reste gelé en profondeur', icon: '🥶', bin: 'polaire', explain: "Le sol gelé existe aussi en haute montagne. Ici, l’océan Arctique indique le milieu <b>polaire</b>." },
  { label: 'Chasse au phoque', icon: '🦭', bin: 'polaire', explain: "Les Inuits des <b>régions polaires</b> pratiquent la chasse et la pêche, car le froid rend les cultures très difficiles." },
  { label: 'Chaleur humide toute l\'année', icon: '💦', bin: 'foret', explain: "Près de l'équateur, il fait chaud et il pleut presque chaque jour : c'est le climat de la <b>forêt équatoriale</b>." },
  { label: 'Près de l’équateur, des arbres serrés profitent des pluies régulières toute l’année', icon: '🌳', bin: 'foret', explain: "La position près de l’équateur, l’humidité régulière et la végétation dense indiquent ici une <b>forêt équatoriale</b>." },
  { label: 'Pirogue sur un fleuve bordé d’une forêt dense qui reste chaude et humide toute l’année', icon: '🛶', bin: 'foret', explain: "C’est le climat, autant que la végétation, qui indique la <b>forêt équatoriale</b>. Le fleuve y sert ici de voie de déplacement." },
];

const MILIEUX_DOCS = [
  {
    title: 'Une oasis dans le Sahara',
    source: 'Description d\'un paysage (sud de l\'Algérie).',
    text: "Au milieu des dunes, une tache verte : des milliers de palmiers dattiers. À leur ombre, les habitants cultivent des légumes et des fruits, arrosés grâce à des puits et à des canaux qui amènent l'eau cachée sous le sable. Autour, il ne pleut presque jamais et la température dépasse souvent 45 °C en été.",
    questions: [
      Q('Qu\'est-ce qui permet de vivre dans cette oasis ?', ['L\'eau souterraine', 'La pluie tous les jours', 'La neige', 'Le métro'],
        "Dans le désert, c'est l'<b>eau souterraine</b>, tirée de puits, qui permet de cultiver et de vivre."),
      Q('Quelle est la grande contrainte de ce milieu ?', ['Le manque d\'eau (aridité)', 'Le froid', 'Les fortes pentes', 'Les inondations'],
        "Il ne pleut presque jamais : l'<b>aridité</b> est la contrainte principale du désert."),
      Q('Pourquoi plante-t-on des palmiers dans l\'oasis ?', ['Pour les dattes et l\'ombre', 'Pour faire du ski', 'Pour arrêter la neige', 'Pour construire des bateaux'],
        "Les palmiers donnent des <b>dattes</b> et font de l'<b>ombre</b>, ce qui protège les autres cultures du soleil brûlant."),
    ],
  },
  {
    title: 'Vivre au Groenland',
    source: 'Témoignage imaginé à partir de situations réelles.',
    text: "« Je m'appelle Aputsiaq, je vis dans un petit village de la côte du Groenland. L'hiver, le soleil ne se lève pas pendant des semaines et il fait -30 °C. Mon grand-père chassait le phoque sur la banquise avec ses chiens de traîneau. Aujourd'hui, la banquise fond plus tôt chaque année et il devient dangereux de s'y aventurer. »",
    questions: [
      Q('Dans quel type de milieu vit Aputsiaq ?', ['Une région polaire', 'Une forêt équatoriale', 'Un désert chaud', 'Une métropole'],
        "Froid extrême, nuit d'hiver, banquise : le Groenland est une <b>région polaire</b>."),
      Q('D\'après le témoignage, quel changement inquiète les habitants du Groenland ?', ['La banquise fond plus tôt', 'Il pleut du sable', 'Les arbres poussent trop', 'La mer gèle en été'],
        "Avec le <b>réchauffement climatique</b>, la banquise fond plus tôt : la chasse traditionnelle devient dangereuse."),
      Q('Pourquoi les Inuits vivaient-ils surtout de la chasse et de la pêche ?', ['Le froid rend les cultures très difficiles', 'Ils n\'aimaient pas les légumes', 'Les champs étaient trop grands', 'Il pleuvait trop'],
        "Le froid et le sol gelé rendent l'agriculture très difficile : on se nourrit surtout de ce que donnent la <b>mer</b> et la <b>chasse</b>."),
    ],
  },
];

// ---------- 3. L'Amazonie, un trésor de biodiversité menacé ----------

const AMAZON_DOCS = [
  {
    title: 'L\'Amazonie, une forêt riche en espèces',
    source: 'D\'après le WWF et des organismes scientifiques.',
    text: "La forêt amazonienne s'étend sur plusieurs pays et territoires d'Amérique du Sud, surtout au Brésil ; la Guyane française en fait partie. Elle abrite une grande variété d'animaux et de plantes. Pourtant, de grandes surfaces sont défrichées pour l'élevage, les cultures ou les mines d'or.",
    questions: [
      Q('Quelle est la grande richesse de l\'Amazonie ?', ['Sa biodiversité', 'Ses gratte-ciel', 'Ses autoroutes', 'Ses déserts'],
        "La forêt abrite une grande variété d'êtres vivants : sa <b>biodiversité</b> est exceptionnelle."),
      Q('Quelle partie de la France se trouve en Amazonie ?', ['La Guyane', 'La Bretagne', 'La Corse', 'L\'Alsace'],
        "La <b>Guyane</b>, en Amérique du Sud, est couverte de forêt amazonienne ; c'est un territoire français."),
      Q('D\'après le texte, pourquoi coupe-t-on la forêt amazonienne ?', ['Pour l\'élevage, les cultures et les mines', 'Pour faire des pistes de ski', 'Pour la protéger', 'Pour planter des sapins'],
        "La forêt est défrichée pour l'<b>élevage</b> de bovins, les champs de <b>soja</b> et les mines d'<b>or</b> : c'est la déforestation."),
    ],
  },
  {
    title: 'La parole d\'un habitant de la forêt',
    source: 'Témoignage imaginé, inspiré des paroles de chefs autochtones d\'Amazonie.',
    text: "« Mon peuple vit dans cette forêt depuis toujours. Elle nous donne la nourriture, les plantes qui soignent, le bois de nos maisons. Quand les bulldozers arrivent, les animaux fuient et les rivières sont polluées par le mercure des chercheurs d'or. Protéger la forêt, c'est nous protéger, mais c'est aussi protéger toute la planète. »",
    questions: [
      Q('Comment appelle-t-on les peuples qui vivaient en Amazonie avant l\'arrivée des Européens ?', ['Les peuples autochtones', 'Les néo-ruraux', 'Les citadins', 'Les touristes'],
        "Les <b>peuples autochtones</b> vivent dans la forêt depuis des milliers d'années et en dépendent pour vivre."),
      Q('D\'après ce témoignage, qu\'est-ce qui pollue les rivières d\'Amazonie ?', ['Le mercure des chercheurs d\'or', 'Les feuilles mortes', 'La pluie', 'Les poissons'],
        "Les chercheurs d'or illégaux (l'<b>orpaillage</b>) utilisent du <b>mercure</b>, un poison qui contamine l'eau et les poissons."),
      Q('Pourquoi protéger l\'Amazonie concerne-t-il toute la planète ?', ['Elle abrite beaucoup d\'espèces et stocke du carbone', 'Elle produit des voitures', 'Elle fabrique la neige des Alpes', 'Elle n\'a aucune importance'],
        "La forêt abrite une immense biodiversité et ses arbres stockent du carbone : la détruire aggrave le <b>changement climatique</b>."),
    ],
  },
];

const AMAZON_ITEMS = [
  { label: 'Créer un parc national', good: true, explain: "Dans un <b>parc national</b>, comme le Parc amazonien de Guyane, la forêt est protégée par la loi." },
  { label: 'Restaurer une parcelle dégradée avec plusieurs espèces d’arbres locaux', good: true, explain: "La restauration peut aider à retrouver des habitats variés. Une plantation d’une seule espèce ne remplace pas une forêt diversifiée." },
  { label: 'Protéger les terres autochtones', good: true, explain: "Là où les <b>peuples autochtones</b> gardent leurs terres, la forêt est souvent mieux conservée." },
  { label: 'Surveiller la forêt par satellite', good: true, explain: "Les <b>satellites</b> repèrent vite les coupes et les incendies illégaux." },
  { label: 'Vérifier l’origine du bois et les règles de coupe avant de choisir son fournisseur', good: true, explain: "Des informations contrôlables sur l’origine et les pratiques permettent d’éviter les filières de coupe illégale ; le mot « durable » tout seul ne suffit pas." },
  { label: 'Arrêter les chercheurs d\'or illégaux', good: true, explain: "Lutter contre l'<b>orpaillage illégal</b> protège les rivières du mercure." },
  { label: 'Brûler la forêt pour faire des prés', good: false, explain: "Les <b>incendies</b> volontaires détruisent la forêt pour l'élevage : c'est la déforestation." },
  { label: 'Élevage géant de bovins', good: false, explain: "L'<b>élevage de bovins</b> est la première cause de déforestation en Amazonie." },
  { label: 'Immenses champs de soja', good: false, explain: "On rase la forêt pour cultiver du <b>soja</b>, souvent exporté pour nourrir des animaux d'élevage." },
  { label: 'Mine d\'or illégale', good: false, explain: "L'<b>orpaillage illégal</b> creuse la forêt et empoisonne les rivières au mercure." },
  { label: 'Ouvrir une nouvelle route pour atteindre des parcelles jusque-là intactes et les défricher', good: false, explain: "La route facilite l’accès aux parcelles et les nouvelles coupes : elle ouvre un front de défrichement." },
  { label: 'Coupe illégale de bois', good: false, explain: "Les grands arbres précieux sont abattus sans autorisation : la forêt s'appauvrit." },
];

const AMAZON_QUIZ = [
  Q('Sur quel continent se trouve l\'Amazonie ?', ['L\'Amérique du Sud', 'L\'Afrique', 'L\'Asie', 'L\'Océanie'],
    "L'Amazonie s'étend autour du fleuve Amazone, en <b>Amérique du Sud</b> (Brésil, Pérou, Colombie, Guyane…)."),
  Q('Qu\'est-ce que la <b>biodiversité</b> ?', ['La variété des êtres vivants', 'La quantité de pluie', 'Le nombre de villes', 'La hauteur des arbres'],
    "La <b>biodiversité</b>, c'est toute la variété des espèces vivantes : plantes, animaux, champignons…"),
  Q('Qu\'est-ce que la <b>déforestation</b> ?', ['La destruction des forêts', 'La plantation d\'arbres', 'La pêche en rivière', 'La construction de ports'],
    "La <b>déforestation</b> consiste à couper ou brûler la forêt pour utiliser le terrain autrement."),
  Q('Quel est le pays qui possède la plus grande partie de l\'Amazonie ?', ['Le Brésil', 'La France', 'Le Mexique', 'Le Canada'],
    "La plus grande partie de la forêt amazonienne se trouve au <b>Brésil</b>."),
  Q('Pourquoi l\'Amazonie est-elle un espace de faible densité ?', ['La forêt dense rend l\'installation difficile', 'Il y fait trop froid', 'Il n\'y pleut jamais', 'Elle est sous la mer'],
    "La forêt très dense, la chaleur humide et le manque de routes limitent l'installation : il y a <b>peu d'habitants au km²</b>."),
  Q('Comment se déplace-t-on souvent au cœur de l\'Amazonie ?', ['En bateau sur les fleuves', 'En métro', 'En traîneau', 'En téléphérique'],
    "Il y a très peu de routes : l'Amazone et ses affluents servent de <b>voies de circulation</b>."),
];

// ---------- 4. Habiter une campagne agricole ----------

const RURAL_BINS = [
  { id: 'atout', label: 'Atout', icon: '👍', desc: 'ce qui attire à la campagne' },
  { id: 'contrainte', label: 'Difficulté', icon: '👎', desc: 'ce qui rend la vie plus dure' },
];
const RURAL_ITEMS = [
  { label: 'Le calme et la nature', icon: '🌳', bin: 'atout', explain: "Beaucoup de gens s'installent à la campagne pour le <b>calme</b> et la nature." },
  { label: 'Des maisons moins chères', icon: '🏡', bin: 'atout', explain: "À la campagne, le terrain coûte <b>moins cher</b> qu'en ville : on peut avoir une grande maison." },
  { label: 'De l\'espace et un jardin', icon: '🌻', bin: 'atout', explain: "La faible densité laisse de la <b>place</b> : jardin, potager, animaux…" },
  { label: 'Des produits de la ferme', icon: '🧀', bin: 'atout', explain: "On peut acheter directement aux agriculteurs des <b>produits locaux</b>." },
  { label: 'Le télétravail possible', icon: '💻', bin: 'atout', explain: "Avec internet, certains peuvent <b>travailler à distance</b> depuis la campagne : cela attire des néo-ruraux." },
  { label: 'Un air moins pollué', icon: '🌬️', bin: 'atout', explain: "Moins de voitures et d'usines : l'<b>air</b> est souvent plus pur qu'en ville." },
  { label: 'Le médecin est loin', icon: '🩺', bin: 'contrainte', explain: "Dans certaines campagnes, il faut faire beaucoup de kilomètres pour voir un <b>médecin</b>." },
  { label: 'Peu de bus et de trains', icon: '🚌', bin: 'contrainte', explain: "Les <b>transports en commun</b> sont rares : la voiture est presque indispensable." },
  { label: 'Le collège à 30 km', icon: '🏫', bin: 'contrainte', explain: "Les élèves font parfois de longs trajets en car pour aller au <b>collège</b>." },
  { label: 'Peu d\'emplois sur place', icon: '💼', bin: 'contrainte', explain: "Hors agriculture, il y a peu d'<b>emplois</b> : beaucoup partent travailler en ville." },
  { label: 'Des commerces qui ferment', icon: '🏪', bin: 'contrainte', explain: "Quand les habitants partent, les <b>commerces</b> et les services ferment, ce qui fait partir d'autres habitants." },
  { label: 'Internet parfois lent', icon: '📶', bin: 'contrainte', explain: "Certaines zones isolées ont encore une <b>connexion</b> internet ou téléphonique difficile." },
];

const RURAL_DOCS = [
  {
    title: 'Une ferme des Grandes Plaines (États-Unis)',
    source: 'Description d\'un paysage du Kansas.',
    text: "À perte de vue, des champs de blé et de maïs. Une seule ferme, entourée de silos à grain, est visible à l'horizon. L'exploitation fait plus de 1 000 hectares et une seule famille la cultive grâce à d'énormes tracteurs et moissonneuses. Le village le plus proche, avec son école et son supermarché, est à 40 km.",
    questions: [
      Q('Quelle est l\'activité principale de cet espace ?', ['L\'agriculture', 'Le tourisme de montagne', 'L\'industrie portuaire', 'La finance'],
        "Champs, silos, tracteurs : c'est un espace à vocation <b>agricole</b>."),
      Q('Pourquoi une seule famille peut-elle cultiver une si grande exploitation ?', ['Grâce aux grosses machines', 'Grâce à des milliers d\'ouvriers', 'Parce que rien ne pousse', 'Grâce aux chevaux'],
        "Les tracteurs et moissonneuses géantes remplacent les bras : l'agriculture est très <b>mécanisée</b>, il faut donc peu d'habitants."),
      Q('D\'après le texte, ce paysage des Grandes Plaines est…', ['un espace de faible densité', 'un espace très peuplé', 'une banlieue', 'un centre-ville'],
        "Une ferme par-ci, un village à 40 km : il y a très <b>peu d'habitants au km²</b>."),
    ],
  },
  {
    title: 'Le témoignage de Claire, néo-rurale en Lozère',
    source: 'Témoignage imaginé à partir de situations réelles.',
    text: "« Nous habitions Lyon. Il y a trois ans, nous avons acheté une vieille ferme en Lozère, le département le moins peuplé de France. Je travaille à distance grâce à internet et mon mari a ouvert une boulangerie bio. Les enfants vont à l'école du village, qui risquait de fermer faute d'élèves. Le plus dur ? Le médecin est à 45 minutes de route. »",
    questions: [
      Q('Comment appelle-t-on des citadins qui partent s\'installer à la campagne ?', ['Des néo-ruraux', 'Des nomades', 'Des pendulaires', 'Des exilés'],
        "<b>Néo</b> veut dire « nouveau » : les <b>néo-ruraux</b> sont de nouveaux habitants venus de la ville."),
      Q('Grâce à quoi Claire peut-elle travailler à la campagne ?', ['Internet (le télétravail)', 'Une usine voisine', 'Un port de commerce', 'Un aéroport'],
        "Le <b>télétravail</b> permet de garder un emploi de la ville tout en vivant à la campagne."),
      Q('Quelle difficulté de la vie rurale Claire cite-t-elle dans son témoignage ?', ['Le médecin est loin', 'Le bruit des voisins', 'La pollution de l\'air', 'Les embouteillages'],
        "Dans les campagnes peu peuplées, les <b>services</b> comme les médecins sont rares et éloignés."),
      Q('Pourquoi l\'arrivée de cette famille est-elle bonne pour le village ?', ['Elle sauve l\'école et crée un commerce', 'Elle ferme la mairie', 'Elle rase la forêt', 'Elle fait partir les habitants'],
        "Des enfants en plus maintiennent l'<b>école</b>, et une boulangerie crée un service : les néo-ruraux redonnent vie aux campagnes."),
    ],
  },
];

const RURAL_QUIZ = [
  Q('Qu\'est-ce que l\'<b>exode rural</b> ?', ['Le départ des habitants des campagnes vers les villes', 'L\'arrivée de touristes à la mer', 'La construction de gratte-ciel', 'Le départ en vacances'],
    "Pendant longtemps, beaucoup de ruraux ont quitté la campagne pour trouver du travail en ville : c'est l'<b>exode rural</b>."),
  Q('Un espace de <b>faible densité</b>, c\'est un espace…', ['avec peu d\'habitants au km²', 'sans aucun habitant', 'très peuplé', 'toujours au bord de la mer'],
    "La <b>densité</b> mesure le nombre d'habitants par km² : faible densité = peu d'habitants pour une grande surface."),
  Q('Pourquoi faut-il peu de monde pour cultiver de grands champs aujourd\'hui ?', ['Les machines font le travail', 'Les champs se cultivent seuls', 'On ne récolte plus rien', 'Les agriculteurs vivent en ville'],
    "Avec des tracteurs et des moissonneuses, un agriculteur cultive des surfaces immenses : l'agriculture est <b>mécanisée</b>."),
  Q('Quel moyen de transport est presque indispensable à la campagne ?', ['La voiture', 'Le métro', 'Le tramway', 'Le téléphérique'],
    "Avec peu de bus et de trains, la <b>voiture</b> est souvent le seul moyen d'aller au travail, au collège ou chez le médecin."),
  Q('Depuis quelques années, beaucoup de campagnes françaises…', ['accueillent de nouveaux habitants', 'sont totalement vides', 'deviennent des déserts de sable', 'se couvrent de gratte-ciel'],
    "Néo-ruraux, retraités, télétravailleurs : de nombreuses campagnes <b>regagnent des habitants</b>."),
  Q('Que produisent surtout les grandes plaines agricoles comme la Beauce ?', ['Des céréales (blé, maïs)', 'Des bananes', 'Du pétrole', 'Des voitures'],
    "Les grandes plaines plates et fertiles sont idéales pour les <b>céréales</b> cultivées avec de grosses machines."),
];

export default {
  id: 'hgemc-g2', subject: 'hgemc', title: 'Géographie 2 – Habiter un espace de faible densité', short: 'Géo. 2',
  lessons: [
    {
      id: '6e-g2-carte', title: 'Montagnes, déserts et forêts', icon: 'map', engine: 'mix', topic: 'Les grands milieux du monde',
      params: { parts: [
        { engine: 'map', params: MILIEUX_MAP },
        { engine: 'quiz', params: { questions: ZONES_QUIZ, count: 4 } },
      ] },
    },
    {
      id: '6e-g2-milieux', title: 'Des milieux à fortes contraintes', icon: 'mountain', engine: 'mix', topic: 'Habiter un milieu à fortes contraintes',
      params: { parts: [
        { engine: 'sort', params: { bins: MILIEUX_BINS, items: MILIEUX_ITEMS, perRound: 8, prompt: 'Dans quel milieu trouve-t-on cela ?' } },
        { engine: 'doc', params: { docs: MILIEUX_DOCS, count: 1 } },
      ] },
    },
    {
      id: '6e-g2-amazonie', title: 'L\'Amazonie menacée', icon: 'leaf', engine: 'mix', topic: 'L\'Amazonie, un espace de grande biodiversité',
      params: { parts: [
        { engine: 'doc', params: { docs: AMAZON_DOCS, count: 1 } },
        { engine: 'sort', params: classification('Classe les activités selon leur effet sur la forêt amazonienne.', AMAZON_ITEMS, 10, 'Protège la forêt', 'Menace la forêt') },
        { engine: 'quiz', params: { questions: AMAZON_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-g2-campagne', title: 'Habiter la campagne', icon: 'mountain', engine: 'mix', topic: 'Un espace agricole de faible densité',
      params: { parts: [
        { engine: 'sort', params: { bins: RURAL_BINS, items: RURAL_ITEMS, perRound: 6, prompt: 'Vivre à la campagne : atout ou difficulté ?' } },
        { engine: 'doc', params: { docs: RURAL_DOCS, count: 1 } },
        { engine: 'quiz', params: { questions: RURAL_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-g2-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Habiter un espace de faible densité (révision)',
      params: { parts: [
        { engine: 'map', params: { ...MILIEUX_MAP, count: 4 } },
        { engine: 'sort', params: { bins: MILIEUX_BINS, items: MILIEUX_ITEMS, perRound: 4, prompt: 'Dans quel milieu trouve-t-on cela ?' } },
        { engine: 'quiz', params: { questions: [...ZONES_QUIZ, ...AMAZON_QUIZ, ...RURAL_QUIZ], count: 5 } },
      ] },
    },
  ],
};
