// Anglais – Unit 3 : Countries and landscapes (axe « Pays et paysages »).
// The UK and English-speaking countries, capitals, flags, landmarks; weather; landscapes; animals;
// there is / there are, plurals (incl. irregular); prepositions of place; directions in town.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const E = (e) => '<span class="emoji-big">' + e + '</span>';
const L = (say, choices, explain) => ({ say, choices, answer: 0, explain });
const M = (a, b, explain) => ({ a, b, explain });
const B = (prompt, answer, extra, explain, alts) => ({ prompt, answer, extra, explain, ...(alts ? { alts } : {}) });
const D = (text, hint, wrong, explain, alts) => ({ text, hint, wrong, explain, ...(alts ? { alts } : {}) });

// ---------- 1. The UK and English-speaking countries ----------

const UK_BINS = [
  { id: 'eng', label: 'England', icon: '🌹' },
  { id: 'sco', label: 'Scotland', icon: '🦄' },
  { id: 'wal', label: 'Wales', icon: '🐉' },
  { id: 'ni', label: 'Northern Ireland', icon: '☘️' },
];

const UK_ITEMS = [
  { label: 'London', icon: '🏙️', bin: 'eng', explain: "<b>London</b> est la capitale de l'Angleterre et de tout le Royaume-Uni." },
  { label: 'Big Ben', icon: '🕰️', bin: 'eng', explain: "<b>Big Ben</b> est la grosse cloche de la tour de l'horloge du Parlement, à Londres." },
  { label: 'Tower Bridge', icon: '🌉', bin: 'eng', explain: "<b>Tower Bridge</b>, le pont qui s'ouvre, enjambe la Tamise (the Thames) à Londres." },
  { label: 'Buckingham Palace', icon: '👑', bin: 'eng', explain: "<b>Buckingham Palace</b>, à Londres, est la résidence officielle du roi." },
  { label: 'Edinburgh', icon: '🏰', bin: 'sco', explain: "<b>Edinburgh</b> (Édimbourg) est la capitale de l'Écosse, avec son château sur un rocher." },
  { label: 'Loch Ness', icon: '🦕', bin: 'sco', explain: "Le <b>Loch Ness</b> est un lac d'Écosse (loch = lac), célèbre pour son monstre légendaire." },
  { label: 'Kilts and bagpipes', icon: '🎶', bin: 'sco', explain: "Le <b>kilt</b> et la cornemuse (<b>bagpipes</b>) sont des symboles de l'Écosse." },
  { label: 'Cardiff', icon: '🏟️', bin: 'wal', explain: "<b>Cardiff</b> est la capitale du pays de Galles." },
  { label: 'A red dragon on the flag', icon: '🐉', bin: 'wal', explain: "Le drapeau du <b>pays de Galles</b> porte un dragon rouge." },
  { label: 'Belfast', icon: '🚢', bin: 'ni', explain: "<b>Belfast</b> est la capitale de l'Irlande du Nord ; le Titanic y a été construit." },
  { label: "The Giant's Causeway", icon: '🪨', bin: 'ni', explain: "La <b>Chaussée des Géants</b>, des milliers de colonnes de pierre au bord de la mer, est en Irlande du Nord." },
];

const COUNTRY_QUIZ = [
  Q("Combien de nations forment le Royaume-Uni (the UK) ?", ["4", "2", "3", "5"],
    "Le <b>UK</b> = England, Scotland, Wales et Northern Ireland : <b>4</b> nations."),
  Q("Quelle est la capitale du Royaume-Uni ?", ["London", "Edinburgh", "Dublin", "Cardiff"],
    "<b>London</b> est la capitale de l'Angleterre et du Royaume-Uni."),
  Q("Quelle est la capitale de l'Irlande (la république) ?", ["Dublin", "Belfast", "London", "Cork"],
    "<b>Dublin</b> est la capitale de la république d'Irlande, qui ne fait pas partie du UK. Belfast est la capitale de l'Irlande du Nord."),
  Q("Quelle est la capitale des États-Unis ?", ["Washington, D.C.", "New York", "Los Angeles", "Chicago"],
    "Piège ! C'est <b>Washington, D.C.</b>, où se trouve la Maison-Blanche. New York est la plus grande ville."),
  Q("Le drapeau du Royaume-Uni s'appelle…", ["the Union Jack", "the Stars and Stripes", "the Maple Leaf", "the Tricolour"],
    "<b>The Union Jack</b> réunit les croix de saint Georges (Angleterre), de saint André (Écosse) et de saint Patrick (Irlande). Le pays de Galles n'y est pas représenté séparément."),
  Q("Quel pays a une feuille d'érable sur son drapeau ? " + E('🍁'), ["Canada", "Australia", "Ireland", "Scotland"],
    "Le drapeau du <b>Canada</b> porte une feuille d'érable rouge (maple leaf). On y parle anglais et français."),
  Q("Dans quel pays vivent les kangourous ? " + E('🦘'), ["Australia", "Canada", "the USA", "Wales"],
    "Le kangourou vit à l'état sauvage en <b>Australia</b>, où l'on parle anglais."),
  Q("Où se trouve la Statue de la Liberté ? " + E('🗽'), ["In New York", "In London", "In Washington", "In Sydney"],
    "La <b>Statue of Liberty</b> est un cadeau de la France, inauguré à <b>New York</b> en 1886."),
  Q("Le fleuve qui traverse Londres s'appelle…", ["the Thames", "the Seine", "Loch Ness", "the Mississippi"],
    "<b>The Thames</b> (la Tamise) traverse Londres ; Tower Bridge l'enjambe."),
  Q("« Je viens d'Écosse. Je suis écossais. »", ["I'm from Scotland. I'm Scottish.", "I'm from Scottish. I'm Scotland.", "I'm of Scotland. I'm Scotch.", "I come Scotland. I'm Scottish."],
    "<b>from</b> + pays (Scotland), puis <b>I'm</b> + nationalité avec majuscule (Scottish)."),
  Q("Le célèbre opéra en forme de voiles est à…", ["Sydney, Australia", "London, England", "Dublin, Ireland", "Toronto, Canada"],
    "Le <b>Sydney Opera House</b> est en Australie. Attention : la capitale de l'Australie est Canberra, pas Sydney."),
  Q("Quel pays a l'anglais ET le français comme langues officielles à l'échelle nationale ?", ["Canada", "Australia", "Scotland", "the USA"],
    "Le <b>Canada</b> a deux langues officielles : l'anglais et le français (surtout au Québec)."),
];

// ---------- 2. Weather and landscapes ----------

const WEATHER_LISTEN = [
  L("It's sunny.", ['☀️ Il fait soleil.', '🌧️ Il pleut.', '❄️ Il neige.', '💨 Il y a du vent.'],
    "<b>sunny</b> vient de <b>sun</b> (soleil) + y."),
  L("It's raining.", ['🌧️ Il pleut.', '☀️ Il fait soleil.', '🌫️ Il y a du brouillard.', '⛈️ Il y a de l\'orage.'],
    "<b>It's raining</b> = il pleut (en ce moment). <b>rainy</b> = pluvieux."),
  L("It's snowing.", ['❄️ Il neige.', '🌧️ Il pleut.', '☁️ C\'est nuageux.', '🔥 Il fait très chaud.'],
    "<b>snow</b> = neige. It's snowing = il neige."),
  L("It's windy today.", ['💨 Il y a du vent aujourd\'hui.', '☀️ Il fait beau aujourd\'hui.', '💨 Il y avait du vent hier.', '🌧️ Il pleut aujourd\'hui.'],
    "<b>windy</b> = venteux (wind = vent). <b>today</b> = aujourd'hui."),
  L("It's cloudy and cold.", ['☁️🥶 C\'est nuageux et il fait froid.', '☀️🥵 Il fait beau et chaud.', '☁️🥵 C\'est nuageux et il fait chaud.', '🌧️🥶 Il pleut et il fait froid.'],
    "<b>cloudy</b> = nuageux, <b>cold</b> = froid. Chaud = hot."),
  L("It's hot in summer.", ['🥵 Il fait chaud en été.', '🥶 Il fait froid en hiver.', '🥵 Il fait chaud au printemps.', '🌧️ Il pleut en été.'],
    "<b>hot</b> = chaud, <b>in summer</b> = en été."),
  L("There's a big lake in the mountains.", ['🏞️ Il y a un grand lac dans les montagnes.', '🏖️ Il y a une grande plage sur l\'île.', '🌲 Il y a une grande forêt près de la ville.', '🏞️ Il y a une petite rivière dans les montagnes.'],
    "<b>There's</b> = il y a, <b>lake</b> = lac, <b>mountains</b> = montagnes."),
  L("I live in the countryside.", ['🌾 J\'habite à la campagne.', '🏙️ J\'habite en ville.', '🏖️ J\'habite au bord de la mer.', '⛰️ J\'habite à la montagne.'],
    "<b>the countryside</b> = la campagne. La ville = <b>the city</b> (ou town)."),
  L("What's the weather like?", ['🌦️ Quel temps fait-il ?', '⏰ Quelle heure est-il ?', '📅 Quel jour sommes-nous ?', '🌍 D\'où viens-tu ?'],
    "<b>What's the weather like?</b> = quel temps fait-il ? Réponse : It's sunny / rainy…"),
];

const LANDSCAPE_PAIRS = [
  M('⛰️', 'mountain', "<b>mountain</b> = une montagne."),
  M('🏖️', 'beach', "<b>beach</b> = une plage."),
  M('🌲', 'forest', "<b>forest</b> = une forêt (un bois = a wood)."),
  M('🏝️', 'island', "<b>island</b> = une île. Le « s » ne se prononce pas : « aïlende »."),
  M('🏞️', 'lake', "<b>lake</b> = un lac (en Écosse : a loch)."),
  M('🌊', 'sea', "<b>sea</b> = la mer. L'océan = the ocean."),
  M('🏙️', 'city', "<b>city</b> = une grande ville."),
  M('🌋', 'volcano', "<b>volcano</b> = un volcan."),
  M('🏜️', 'desert', "<b>desert</b> = un désert (un seul « s » !). Dessert (deux « s ») = le dessert."),
  M('🌉', 'bridge', "<b>bridge</b> = un pont (Tower Bridge)."),
];

const WEATHER_QUIZ = [
  Q(E('🌧️') + "What's the weather like?", ["It's rainy.", "It's sunny.", "It's snowy.", "It's hot."],
    "Pluie = <b>rain</b> → <b>It's rainy</b> (ou It's raining)."),
  Q(E('🌫️') + "What's the weather like?", ["It's foggy.", "It's windy.", "It's sunny.", "It's stormy."],
    "<b>fog</b> = brouillard → <b>It's foggy</b>."),
  Q(E('⛈️') + "What's the weather like?", ["It's stormy.", "It's snowy.", "It's foggy.", "It's sunny."],
    "<b>storm</b> = orage, tempête → <b>It's stormy</b>."),
  Q("Le contraire de <b>hot</b> est…", ["cold", "warm", "sunny", "wet"],
    "<b>hot</b> (chaud) ≠ <b>cold</b> (froid). warm = doux, tiède."),
  Q("Une étendue d'eau entourée de terre, comme le Loch Ness, est…", ["a lake", "a river", "a beach", "an island"],
    "<b>a lake</b> = un lac. Une rivière qui coule = a river."),
  Q("Une terre entourée d'eau est…", ["an island", "a mountain", "a lake", "a desert"],
    "<b>an island</b> = une île. La Grande-Bretagne (Great Britain) est une île !"),
];

// ---------- 3. Animals and there is / there are ----------

const ANIMAL_QUIZ = [
  Q(E('🐘') + "What is it?", ["It's an elephant.", "It's a elephant.", "It's an horse.", "It's a mouse."],
    "<b>elephant</b> commence par une voyelle : <b>an</b> elephant."),
  Q(E('🐑') + "What is it?", ["It's a sheep.", "It's a cow.", "It's a goat.", "It's a pig."],
    "<b>sheep</b> = un mouton. Il ne change pas au pluriel : one sheep, two <b>sheep</b> !"),
  Q(E('🐭') + "Two of them are…", ["two mice", "two mouses", "two mices", "two mouse"],
    "Pluriel irrégulier : a mouse → two <b>mice</b>."),
  Q(E('🦶') + "I've got two…", ["feet", "foots", "feets", "foot"],
    "Pluriel irrégulier : a foot → two <b>feet</b> (pieds). Même logique : a tooth → teeth."),
  Q(E('👧👦') + "Pluriel de <b>child</b> :", ["children", "childs", "childrens", "childes"],
    "Pluriel irrégulier : a child → two <b>children</b>. De même, man → men, woman → women."),
  Q(E('🐎') + "What is it?", ["It's a horse.", "It's a house.", "It's a cow.", "It's a dog."],
    "<b>horse</b> = un cheval. Attention, <b>house</b> = une maison !"),
  Q(E('🦊') + "What is it?", ["It's a fox.", "It's a wolf.", "It's a dog.", "It's a cat."],
    "<b>fox</b> = un renard. Pluriel : fox<b>es</b>. Le loup = a wolf (pluriel wolves)."),
  Q(E('🦁') + "Where does it live?", ["In Africa", "In Scotland", "In the sea", "At the North Pole"],
    "Le lion (<b>lion</b>) vit dans la savane, en <b>Africa</b>."),
  Q(E('🦉') + "What is it?", ["It's an owl.", "It's a owl.", "It's an eagle.", "It's a duck."],
    "<b>owl</b> = une chouette / un hibou ; voyelle → <b>an</b> owl."),
];

const THERE_DICTEE = [
  D("There [is] a castle on the hill.", "il y a (un seul)", ["are", "be", "has"],
    "<b>a castle</b> est singulier : <b>There is</b> (There's) a castle."),
  D("There [are] two bridges in the town.", "il y a (plusieurs)", ["is", "be", "have"],
    "<b>two bridges</b> est pluriel : <b>There are</b>."),
  D("There are lots of [sheep] in Wales.", "moutons (pluriel)", ["sheeps", "sheepes"],
    "<b>sheep</b> est invariable : one sheep, lots of sheep."),
  D("There are three [mice] under the bed!", "souris (pluriel)", ["mouses", "mices"],
    "a mouse → three <b>mice</b>."),
  D("[Is] there a beach near your house?", "question : y a-t-il … ?", ["Are", "Has", "Does"],
    "Question : on inverse → <b>Is there</b> a beach…? Réponse : Yes, there is."),
  D("How many [children] are there in your class?", "enfants (pluriel)", ["childs", "childrens"],
    "<b>How many</b> + pluriel : how many <b>children</b>?"),
  D("There [isn't] a lake in my town.", "il n'y a pas (un seul)", ["aren't", "doesn't", "hasn't"],
    "Négation au singulier : <b>There isn't</b> a lake.", ["is not"]),
  D("There are many [wolves] in Canada.", "loups (pluriel de wolf)", ["wolfs", "wolfes"],
    "Un nom en <b>-f</b> fait souvent son pluriel en <b>-ves</b> : wolf → wolves."),
];

// ---------- 4. In town: prepositions and directions ----------

const TOWN_BUILDER = [
  B("Traduis : Tourne à gauche.", "Turn left.", ['right', 'Walk'],
    "<b>Turn left</b> = tourne à gauche, <b>turn right</b> = à droite. Impératif : verbe seul."),
  B("Traduis : Va tout droit.", "Go straight on.", ['left', 'Turn'],
    "<b>Go straight on</b> = va tout droit."),
  B("Traduis : Où est la gare, s'il vous plaît ?", "Where is the station, please?", ['What', 'are'],
    "<b>Where</b> = où. La gare = <b>the station</b>."),
  B("Traduis : La banque est à côté du cinéma.", "The bank is next to the cinema.", ['between', 'on'],
    "<b>next to</b> = à côté de."),
  B("Traduis : Le chat est sous la table.", "The cat is under the table.", ['on', 'in'],
    "<b>under</b> = sous ; <b>on</b> = sur ; <b>in</b> = dans."),
  B("Traduis : Le parc est en face de l'école.", "The park is opposite the school.", ['behind', 'of'],
    "<b>opposite</b> = en face de (sans « of » !)."),
  B("Traduis : Il y a une boulangerie dans ma rue.", "There is a bakery in my street.", ['are', "There's"],
    "<b>There is</b> + singulier. <b>a bakery</b> = une boulangerie.", ["There's a bakery in my street."]),
  B("Traduis : La poste est entre la banque et le café.", "The post office is between the bank and the café.", ['next', 'behind'],
    "<b>between</b> … <b>and</b> … = entre … et …"),
  B("Traduis : Prends la deuxième rue à droite.", "Take the second street on the right.", ['left', 'first'],
    "<b>Take the second street on the right</b> : second = deuxième, on the right = à droite."),
];

const TOWN_QUIZ = [
  Q(E('📦🐱') + "Where is the cat? (le chat est dans la boîte)", ["in the box", "on the box", "under the box", "behind the box"],
    "<b>in</b> = dans."),
  Q("« Derrière la maison » se dit…", ["behind the house", "in front of the house", "next to the house", "opposite the house"],
    "<b>behind</b> = derrière ; <b>in front of</b> = devant."),
  Q("« Devant l'église » se dit…", ["in front of the church", "behind the church", "between the church", "under the church"],
    "<b>in front of</b> = devant."),
  Q("Le panneau dit <b>➡️</b>. Le passant dit…", ["Turn right.", "Turn left.", "Go straight on.", "Go back."],
    "La flèche va à droite : <b>Turn right</b>."),
  Q("Où achètes-tu du pain ?", ["at the baker's", "at the station", "at the post office", "at the library"],
    "Le boulanger = <b>the baker</b>. « Chez le boulanger » = at the <b>baker's</b> (avec 's !)."),
  Q("Où empruntes-tu des livres ?", ["at the library", "at the bookshop", "at the bank", "at the museum"],
    "Faux ami ! <b>library</b> = bibliothèque. Une librairie = a <b>bookshop</b>."),
  Q("« Excuse me, where is the museum? » Le passant demande…", ["où est le musée", "où est la mairie", "à quelle heure ouvre le musée", "comment aller à la gare"],
    "<b>Excuse me</b> = excusez-moi ; <b>museum</b> = musée."),
];

export default {
  id: 'en-ch3',
  subject: 'anglais',
  title: 'Unit 3 – Countries and landscapes',
  short: 'Unit 3',
  lessons: [
    {
      id: '6e-en3-uk', title: 'The UK & English-speaking countries', icon: 'chat', engine: 'mix', topic: 'Royaume-Uni et pays anglophones',
      params: {
        parts: [
          { engine: 'sort', params: { bins: UK_BINS, items: UK_ITEMS, perRound: 6, prompt: 'Dans quelle nation du Royaume-Uni ? Range chaque carte !' } },
          { engine: 'quiz', params: { questions: COUNTRY_QUIZ, count: 6 } },
        ],
      },
    },
    {
      id: '6e-en3-weather', title: 'Weather & landscapes', icon: 'globe', engine: 'mix', topic: 'Météo et paysages',
      params: {
        parts: [
          { engine: 'listen', params: { items: WEATHER_LISTEN, count: 5, lang: 'en-GB', audioFirst: true } },
          { engine: 'memory', params: { pairs: LANDSCAPE_PAIRS, perGame: 6, prompt: 'Associe chaque paysage à son nom anglais !' } },
          { engine: 'quiz', params: { questions: WEATHER_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-en3-animals', title: 'Animals & there is / there are', icon: 'leaf', engine: 'mix', topic: 'Animaux, pluriels, there is / there are',
      params: {
        parts: [
          { engine: 'quiz', params: { questions: ANIMAL_QUIZ, count: 5 } },
          { engine: 'dictee', params: { items: THERE_DICTEE, count: 5, lang: 'en-GB', accents: false } },
        ],
      },
    },
    {
      id: '6e-en3-town', title: 'In town', icon: 'map', engine: 'mix', topic: 'Prépositions de lieu et itinéraire',
      params: {
        parts: [
          { engine: 'builder', params: { items: TOWN_BUILDER, count: 5, lang: 'en-GB' } },
          { engine: 'quiz', params: { questions: TOWN_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: '6e-en3-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Countries and landscapes (révision)', boss: true,
      params: {
        parts: [
          { engine: 'sort', params: { bins: UK_BINS, items: UK_ITEMS, perRound: 4 } },
          { engine: 'dictee', params: { items: THERE_DICTEE, count: 3, lang: 'en-GB', accents: false } },
          { engine: 'quiz', params: { questions: [...COUNTRY_QUIZ, ...WEATHER_QUIZ, ...ANIMAL_QUIZ, ...TOWN_QUIZ], count: 6 } },
        ],
      },
    },
  ],
};
