// Anglais – Unit 4 : Tales and legends (axe « Imaginaire, contes et légendes »).
// Robin Hood, King Arthur, the Loch Ness Monster, fairy tales, characters, was / were and common past forms
// (recognised), adjectives, Halloween / Bonfire Night / Christmas. Legends are presented as legends.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const L = (say, choices, explain) => ({ say, choices, answer: 0, explain });
const M = (a, b, explain) => ({ a, b, explain });
const B = (prompt, answer, extra, explain, alts) => ({ prompt, answer, extra, explain, ...(alts ? { alts } : {}) });
const D = (text, hint, wrong, explain, alts) => ({ text, hint, wrong, explain, ...(alts ? { alts } : {}) });

// ---------- 1. British legends ----------

const CHARACTER_PAIRS = [
  M('🤴', 'king', "<b>king</b> = un roi. Le roi Arthur = King Arthur."),
  M('👸', 'queen', "<b>queen</b> = une reine."),
  M('🛡️', 'knight', "<b>knight</b> = un chevalier. Le « k » est muet : on dit « naït »."),
  M('🧙', 'wizard', "<b>wizard</b> = un magicien, un sorcier (comme Merlin)."),
  M('🧹', 'witch', "<b>witch</b> = une sorcière. La fin se prononce “tch” : /wɪtʃ/."),
  M('🐉', 'dragon', "<b>dragon</b> = un dragon (il y en a un sur le drapeau gallois)."),
  M('🧌', 'giant', "<b>giant</b> = un géant (comme dans Jack and the Beanstalk)."),
  M('🧚', 'fairy', "<b>fairy</b> = une fée. Un conte de fées = a fairy tale."),
  M('🏹', 'bow and arrow', "<b>bow and arrow</b> = un arc et une flèche, l'arme de Robin Hood."),
  M('🗡️', 'sword', "<b>sword</b> = une épée (Excalibur). Le « w » est muet : /sɔːd/ en anglais britannique de référence."),
  M('🏰', 'castle', "<b>castle</b> = un château fort. Le « t » est muet."),
  M('🐺', 'wolf', "<b>wolf</b> = un loup (le grand méchant loup = the Big Bad Wolf)."),
];

const LEGEND_QUIZ = [
  Q("Dans la légende, Robin Hood vit dans la forêt de…", ["Sherwood", "Brocéliande", "Loch Ness", "Camelot"],
    "La légende place <b>Robin Hood</b> dans la forêt de <b>Sherwood</b>, près de Nottingham, en Angleterre."),
  Q("Que fait Robin Hood, selon la légende ?", ["He steals from the rich and gives to the poor.", "He steals from the poor and gives to the rich.", "He is the king of England.", "He is a wizard."],
    "Il <b>vole aux riches pour donner aux pauvres</b> (rich = riche, poor = pauvre)."),
  Q("Le grand ennemi de Robin Hood est…", ["the Sheriff of Nottingham", "Merlin", "the Loch Ness Monster", "King Arthur"],
    "Le méchant de l'histoire est <b>the Sheriff of Nottingham</b> (le shérif)."),
  Q("Comment s'appelle l'épée magique du roi Arthur ?", ["Excalibur", "Durandal", "Camelot", "Sherwood"],
    "<b>Excalibur</b> est l'épée du roi Arthur. Durandal est celle de Roland, un héros français."),
  Q("Qui est Merlin dans la légende du roi Arthur ?", ["a wizard", "a knight", "a giant", "a dragon"],
    "<b>Merlin</b> est un <b>wizard</b> (magicien) qui conseille Arthur."),
  Q("Les chevaliers d'Arthur se réunissent autour de…", ["the Round Table", "the Square Table", "the Big Bed", "the Golden Chair"],
    "La <b>Round Table</b> (Table ronde) : ronde pour que tous les chevaliers soient égaux."),
  Q("Dans de nombreuses versions de la légende, où se trouve la cour du roi Arthur ?", ["Camelot", "Buckingham", "Edinburgh", "Sherwood"],
    "Dans ces versions, Arthur règne à <b>Camelot</b>."),
  Q("Le monstre du Loch Ness, surnommé « Nessie », vivrait…", ["in a lake in Scotland", "in a forest in England", "in a castle in Wales", "in the river Thames"],
    "Selon la légende, <b>Nessie</b> vit dans le <b>Loch Ness</b>, un lac d'Écosse. Personne n'a jamais prouvé qu'il existe !"),
  Q("Comment le jeune Arthur devient-il roi, selon la légende ?", ["He pulls a sword from a stone.", "He kills a giant.", "He finds a golden egg.", "He marries a witch."],
    "Il est le seul à <b>retirer l'épée du rocher</b> (the sword in the stone)."),
  Q("Robin Hood est un très bon…", ["archer", "cook", "king", "wizard"],
    "<b>archer</b> = archer : il tire à l'arc (bow and arrow) mieux que personne."),
];

// ---------- 2. Fairy tales ----------

const TALE_LISTEN = [
  L("Once upon a time, there was a little girl.", ['📖 Il était une fois une petite fille.', '📖 Il y a longtemps, un petit garçon.', '📖 Un jour, une vieille femme.', '📖 Il était une fois un grand roi.'],
    "<b>Once upon a time</b> = il était une fois : c'est le début des contes. <b>there was</b> = il y avait."),
  L("Grandma, what big eyes you have!", ['👀 Grand-mère, comme tu as de grands yeux !', '👂 Grand-mère, comme tu as de grandes oreilles !', '🦷 Grand-mère, comme tu as de grandes dents !', '👀 Grand-mère, tu as les yeux bleus !'],
    "Dans <b>Little Red Riding Hood</b>, le loup déguisé en grand-mère répond : « All the better to see you with! »"),
  L("This porridge is too hot!", ['🥣 Ce porridge est trop chaud !', '🥣 Ce porridge est trop froid !', '🛏️ Ce lit est trop dur !', '🥣 Ce porridge est délicieux !'],
    "Dans <b>Goldilocks and the Three Bears</b>, Boucle d'or goûte les trois bols : too hot, too cold, just right."),
  L("This bed is just right.", ['🛏️ Ce lit est parfait.', '🛏️ Ce lit est trop grand.', '🪑 Cette chaise est parfaite.', '🛏️ Ce lit est trop petit.'],
    "<b>just right</b> = juste comme il faut, parfait."),
  L("Jack climbs the beanstalk.", ['🌱 Jack grimpe le long du haricot géant.', '🐄 Jack vend sa vache.', '🪓 Jack coupe le haricot.', '🌱 Jack plante des haricots.'],
    "Dans <b>Jack and the Beanstalk</b>, Jack grimpe (climbs) jusqu'au château du géant."),
  L("Fee-fi-fo-fum! I smell an Englishman!", ['🧌 Le géant sent l\'odeur d\'un Anglais.', '🧙 Le sorcier lance un sort.', '🐺 Le loup a très faim.', '👸 La reine appelle ses gardes.'],
    "Dans Jack and the Beanstalk, <b>I smell</b> signifie « je sens » et <b>an Englishman</b> signifie « un Anglais »."),
  L("The goose lays golden eggs.", ['🥚 L\'oie pond des œufs d\'or.', '🐔 La poule pond des œufs blancs.', '🥚 Le géant mange des œufs.', '🪙 Jack trouve des pièces d\'or.'],
    "<b>goose</b> = oie (pluriel irrégulier : geese), <b>golden eggs</b> = des œufs d'or."),
  L("And they lived happily ever after.", ['💖 Et ils vécurent heureux pour toujours.', '💔 Et ils se séparèrent.', '😴 Et ils dormirent cent ans.', '🏃 Et ils partirent très loin.'],
    "<b>They lived happily ever after</b> : la fin des contes, comme « ils vécurent heureux… »."),
];

const TALE_BUILDER = [
  B("Traduis : Il était une fois un roi.", "Once upon a time, there was a king.", ['were', 'is'],
    "<b>Once upon a time</b> + <b>there was</b> (singulier au passé)."),
  B("Remets dans l'ordre : Le loup était très méchant.", "The wolf was very bad.", ['were', 'is'],
    "<b>was</b> = était, avec he / she / it et un nom singulier."),
  B("Traduis : Les trois ours étaient dans la forêt.", "The three bears were in the forest.", ['was', 'bear'],
    "Sujet pluriel au passé : <b>were</b>."),
  B("Traduis : Le géant est très grand.", "The giant is very tall.", ['are', 'small'],
    "<b>giant</b> = géant ; <b>tall</b> = grand (de taille)."),
  B("Traduis : Le Petit Chaperon rouge a un panier.", "Little Red Riding Hood has got a basket.", ['have', 'is'],
    "Avec un personnage (= she) : <b>has got</b>. <b>basket</b> = panier."),
  B("Traduis : Le chevalier était courageux.", "The knight was brave.", ['were', 'scary'],
    "<b>brave</b> = courageux. Faux ami : « brave » en anglais ne veut pas dire « gentil »."),
  B("Traduis : Le dragon est effrayant !", "The dragon is scary!", ['scared', 'was'],
    "<b>scary</b> = qui fait peur. <b>scared</b> = qui a peur. Le dragon fait peur : il est scary !"),
];

// ---------- 3. Was / were and past forms (past verbs: comprehension only, A1+) ----------

const PAST_DICTEE = [
  D("Robin Hood [was] a brave archer.", "être, au passé", ["were", "is", "be"],
    "<b>Was</b> s'emploie ici avec he. Avec you, même pour une seule personne, on dit <b>were</b>."),
  D("The knights [were] very strong.", "être, au passé", ["was", "are", "be"],
    "<b>The knights</b> est pluriel : <b>were</b>."),
  D("Once upon a time, there [were] three little pigs.", "il y avait (plusieurs)", ["was", "are", "is"],
    "<b>three little pigs</b> est pluriel : <b>there were</b>."),
  D("Where [were] you yesterday?", "être, au passé, avec you", ["was", "are", "did"],
    "Avec <b>you</b>, toujours <b>were</b>, même pour une seule personne."),
  D("I [was] very tired last night.", "être, au passé, avec I", ["were", "am", "be"],
    "Avec <b>I</b> au passé : <b>was</b>."),
];

const PAST_LISTEN = [
  L("Jack went to the market.", ['🐄 Jack est allé au marché.', '🐄 Jack va au marché.', '🐄 Jack ira au marché.', '🐄 Jack veut aller au marché.'],
    "<b>went</b> est le passé de <b>go</b> (aller) : Jack <b>est allé</b> au marché."),
  L("Goldilocks ate the porridge.", ['🥣 Boucle d\'or a mangé le porridge.', '🥣 Boucle d\'or mange le porridge.', '🥣 Boucle d\'or a préparé le porridge.', '🥣 Boucle d\'or va manger le porridge.'],
    "<b>ate</b> est le passé de <b>eat</b> (manger) : elle <b>a mangé</b>."),
  L("Yesterday I played football with my friends.", ['⚽ Hier, j\'ai joué au foot avec mes amis.', '⚽ Demain, je joue au foot avec mes amis.', '⚽ Aujourd\'hui, je joue au foot avec mes amis.', '⚽ Hier, j\'ai regardé le foot avec mes amis.'],
    "<b>played</b> = play + <b>-ed</b> : c'est du passé. <b>Yesterday</b> = hier."),
  L("Little Red Riding Hood lived near a forest.", ['🌲 Le Petit Chaperon rouge habitait près d\'une forêt.', '🌲 Le Petit Chaperon rouge habite dans un château.', '🌲 Le Petit Chaperon rouge aimait la forêt.', '🌲 Le Petit Chaperon rouge a quitté la forêt.'],
    "<b>lived</b> = live + <b>-d</b> : elle <b>habitait</b>."),
  L("Last Saturday we went to the cinema.", ['🎬 Samedi dernier, nous sommes allés au cinéma.', '🎬 Samedi prochain, nous irons au cinéma.', '🎬 Chaque samedi, nous allons au cinéma.', '🎬 Samedi dernier, nous sommes restés à la maison.'],
    "<b>Last Saturday</b> = samedi dernier, et <b>went</b> = passé de go."),
  L("Jack saw a big castle in the clouds.", ['🏰 Jack a vu un grand château dans les nuages.', '🏰 Jack voit un petit château dans la forêt.', '🏰 Jack a construit un château dans les nuages.', '🏰 Jack a peur du château.'],
    "<b>saw</b> est le passé de <b>see</b> (voir) : Jack <b>a vu</b>."),
  L("The witch had a black cat.", ['🐈‍⬛ La sorcière avait un chat noir.', '🐈‍⬛ La sorcière a un chien noir.', '🐈‍⬛ La sorcière voulait un chat noir.', '🐈‍⬛ La sorcière était un chat noir.'],
    "<b>had</b> est le passé de <b>have</b> : elle <b>avait</b> un chat."),
];

const PAST_QUIZ = [
  Q("Quel mot montre qu'on parle du <b>passé</b> ?", ["yesterday", "tomorrow", "now", "today"],
    "<b>yesterday</b> = hier. tomorrow = demain, now = maintenant, today = aujourd'hui."),
  Q("« He went to London. » Que veut dire <b>went</b> ?", ["est allé", "va", "ira", "veut aller"],
    "<b>went</b> = passé de <b>go</b> (aller)."),
  Q("Quel est le passé de <b>play</b> ?", ["played", "plaid", "plaied", "playd"],
    "Verbe régulier : <b>play + ed = played</b>."),
  Q("Complète : « The giant … very angry. »", ["was", "were", "are", "be"],
    "Un seul géant : <b>was</b>."),
  Q("Complète : « The children … happy. »", ["were", "was", "is", "be"],
    "<b>children</b> est un pluriel (irrégulier) : <b>were</b>."),
  Q("« I saw a dragon! » veut dire…", ["J'ai vu un dragon !", "Je vois un dragon !", "Je vais voir un dragon !", "Je suis un dragon !"],
    "<b>saw</b> = passé de see (voir) : <b>j'ai vu</b>."),
  Q("Quel mot signifie “qui a peur” ?", ["scared", "strong", "magic", "kind"],
    "<b>scared</b> = qui a peur, effrayé."),
  Q("Une baguette magique se dit…", ["a magic wand", "a wand magic", "a magical stick", "a magic sword"],
    "<b>a magic wand</b> : l'adjectif <b>magic</b> se place avant le nom."),
];

// ---------- 4. Festivals: Halloween, Bonfire Night, Christmas ----------

const FEST_BINS = [
  { id: 'hal', label: 'Halloween', icon: '🎃', desc: '31st October' },
  { id: 'bon', label: 'Bonfire Night', icon: '🎆', desc: '5th November' },
  { id: 'xmas', label: 'Christmas', icon: '🎄', desc: '25th December' },
];

const FEST_ITEMS = [
  { label: 'Trick or treat!', icon: '🍬', bin: 'hal', explain: "À <b>Halloween</b>, les enfants frappent aux portes : « Trick or treat! » (une farce ou une friandise !)." },
  { label: "A jack-o'-lantern", icon: '🎃', bin: 'hal', explain: "La citrouille creusée avec une bougie dedans s'appelle un <b>jack-o'-lantern</b> (Halloween)." },
  { label: 'Ghosts and skeletons', icon: '👻', bin: 'hal', explain: "À <b>Halloween</b>, on se déguise en fantômes (ghosts) et squelettes (skeletons)." },
  { label: 'A witch costume', icon: '🧙', bin: 'hal', explain: "Le costume de sorcière (<b>witch</b>) est un grand classique d'Halloween." },
  { label: 'Guy Fawkes', icon: '🧨', bin: 'bon', explain: "En 1605, <b>Guy Fawkes</b> et ses complices ont voulu faire sauter le Parlement de Londres : c'est le Gunpowder Plot. Le complot a échoué." },
  { label: 'Fireworks', icon: '🎆', bin: 'bon', explain: "Le 5 novembre, pour <b>Bonfire Night</b>, on tire des feux d'artifice (fireworks)." },
  { label: 'A big bonfire', icon: '🔥', bin: 'bon', explain: "<b>bonfire</b> = un grand feu de joie, allumé le soir du 5 novembre." },
  { label: 'Remember, remember the fifth of November', icon: '📜', bin: 'bon', explain: "Cette comptine rappelle le complot de <b>Guy Fawkes</b> (5 novembre 1605)." },
  { label: 'Father Christmas', icon: '🎅', bin: 'xmas', explain: "Au Royaume-Uni, le père Noël s'appelle <b>Father Christmas</b> (ou Santa Claus)." },
  { label: 'Christmas crackers', icon: '🎁', bin: 'xmas', explain: "Les <b>crackers</b> sont des papillotes qu'on tire à deux : elles claquent et contiennent une couronne en papier et une blague." },
  { label: 'Christmas pudding', icon: '🍮', bin: 'xmas', explain: "Le <b>Christmas pudding</b> est un gâteau aux fruits secs servi à Noël." },
  { label: 'Stockings by the fireplace', icon: '🧦', bin: 'xmas', explain: "Les enfants accrochent des chaussettes (<b>stockings</b>) près de la cheminée pour que Father Christmas les remplisse." },
  { label: 'Boxing Day', icon: '📦', bin: 'xmas', explain: "<b>Boxing Day</b> tombe le 26 décembre ; au Royaume-Uni, le jour férié peut être reporté si la date tombe un week-end." },
];

const FEST_QUIZ = [
  Q("Quelle est la date d'Halloween ?", ["the 31st of October", "the 5th of November", "the 25th of December", "the 1st of January"],
    "<b>Halloween</b> a lieu le <b>31 octobre</b>, la veille de la Toussaint."),
  Q("Quelle est la date de Bonfire Night ?", ["the 5th of November", "the 31st of October", "the 14th of July", "the 26th of December"],
    "<b>Bonfire Night</b> (ou Guy Fawkes Night) est le <b>5 novembre</b>."),
  Q("Qu'a voulu faire Guy Fawkes en 1605 ?", ["Faire sauter le Parlement", "Construire Big Ben", "Devenir roi d'Écosse", "Découvrir l'Amérique"],
    "Avec d'autres comploteurs, il a voulu <b>faire exploser le Parlement</b> et le roi Jacques Ier (Gunpowder Plot). Il a été arrêté avant."),
  Q("Le lendemain de Noël, au Royaume-Uni, c'est…", ["Boxing Day", "Bonfire Night", "Halloween", "Easter"],
    "<b>Boxing Day</b> = le 26 décembre. Le jour férié peut être reporté si la date tombe un week-end."),
  Q("« Merry Christmas! » veut dire…", ["Joyeux Noël !", "Bonne année !", "Joyeux anniversaire !", "Bonnes vacances !"],
    "<b>Merry Christmas</b> = joyeux Noël. Bonne année = Happy New Year."),
  Q("Que disent les enfants à Halloween en sonnant aux portes ?", ["Trick or treat!", "Merry Christmas!", "Happy birthday!", "Good night!"],
    "<b>Trick or treat!</b> = une farce ou une friandise !"),
  Q("À Halloween, la citrouille creusée avec une bougie s'appelle…", ["a jack-o'-lantern", "a cracker", "a bonfire", "a stocking"],
    "Le <b>jack-o'-lantern</b> est une citrouille (pumpkin) creusée avec une bougie."),
];

export default {
  id: 'en-ch4',
  subject: 'anglais',
  title: 'Unit 4 – Tales and legends',
  short: 'Unit 4',
  detail: 'Dans les récits, entraîne-toi surtout à reconnaître des formes fréquentes du passé comme went, played, was et were. Les phrases à trous avec was et were sont un entraînement guidé.',
  lessons: [
    {
      id: '6e-en4-legends', title: 'British legends', icon: 'flag', engine: 'mix', topic: 'Légendes britanniques',
      params: {
        parts: [
          { engine: 'memory', params: { pairs: CHARACTER_PAIRS, perGame: 6, prompt: 'Personnages et objets des légendes : retrouve les paires !' } },
          { engine: 'quiz', params: { questions: LEGEND_QUIZ, count: 6 } },
        ],
      },
    },
    {
      id: '6e-en4-tales', title: 'Fairy tales', icon: 'book', engine: 'mix', topic: 'Contes de fées',
      params: {
        parts: [
          { engine: 'listen', params: { items: TALE_LISTEN, count: 5, lang: 'en-GB', audioFirst: true } },
          { engine: 'builder', params: { items: TALE_BUILDER, count: 4, lang: 'en-GB' } },
        ],
      },
    },
    {
      id: '6e-en4-past', title: 'Once upon a time: was & were', icon: 'clock', engine: 'mix', topic: 'Was / were et verbes au passé',
      params: {
        parts: [
          { engine: 'listen', params: { items: PAST_LISTEN, count: 6, lang: 'en-GB', audioFirst: true, prompt: 'Écoute ce qui s\'est passé et choisis la bonne traduction.' } },
          { engine: 'dictee', params: { items: PAST_DICTEE, count: 2, lang: 'en-GB', accents: false } },
          { engine: 'quiz', params: { questions: PAST_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-en4-festivals', title: 'Halloween, Bonfire Night & Christmas', icon: 'leaf', engine: 'mix', topic: 'Fêtes et traditions',
      params: {
        parts: [
          { engine: 'sort', params: { bins: FEST_BINS, items: FEST_ITEMS, perRound: 6, prompt: 'À quelle fête ça correspond ? Range chaque carte !' } },
          { engine: 'quiz', params: { questions: FEST_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-en4-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Tales and legends (révision)', boss: true,
      params: {
        parts: [
          { engine: 'listen', params: { items: TALE_LISTEN, count: 3, lang: 'en-GB', audioFirst: true } },
          { engine: 'dictee', params: { items: PAST_DICTEE, count: 3, lang: 'en-GB', accents: false } },
          { engine: 'quiz', params: { questions: [...LEGEND_QUIZ, ...PAST_QUIZ, ...FEST_QUIZ], count: 6 } },
        ],
      },
    },
  ],
};
