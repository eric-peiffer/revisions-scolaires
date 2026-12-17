// Anglais – Unit 2 : My daily life at home and at school (axe « Le quotidien : vivre, jouer, apprendre »).
// Daily routine, time, days / months / seasons, school and classroom English (imperative), food, likes,
// present simple (3rd person -s, do / does), frequency adverbs, hobbies, can / can't.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const E = (e) => '<span class="emoji-big">' + e + '</span>';
const L = (say, choices, explain) => ({ say, choices, answer: 0, explain });
const M = (a, b, explain) => ({ a, b, explain });
const B = (prompt, answer, extra, explain, alts) => ({ prompt, answer, extra, explain, ...(alts ? { alts } : {}) });
const D = (text, hint, wrong, explain, alts) => ({ text, hint, wrong, explain, ...(alts ? { alts } : {}) });

// ---------- 1. Daily routine and time ----------

const TIME_LISTEN = [
  L("It's seven o'clock.", ['7 h 00', '7 h 30', '11 h 00', '8 h 00'],
    "<b>o'clock</b> = heure pile : seven o'clock = 7 h 00."),
  L("It's half past eight.", ['8 h 30', '8 h 00', '9 h 30', '2 h 30'],
    "<b>half past eight</b> = la moitié (half) après (past) 8 h → 8 h 30. Piège : ce n'est pas 7 h 30 !"),
  L("It's quarter past ten.", ['10 h 15', '9 h 45', '10 h 30', '10 h 04'],
    "<b>quarter past</b> = un quart d'heure après → 10 h 15."),
  L("It's quarter to nine.", ['8 h 45', '9 h 15', '9 h 45', '4 h 09'],
    "<b>quarter to nine</b> = un quart d'heure avant (to) 9 h → 8 h 45."),
  L("It's twenty past four.", ['4 h 20', '3 h 40', '4 h 40', '20 h 04'],
    "<b>twenty past four</b> = 20 minutes après 4 h → 4 h 20."),
  L("It's ten to six.", ['5 h 50', '6 h 10', '10 h 06', '5 h 10'],
    "<b>ten to six</b> = 10 minutes avant 6 h → 5 h 50."),
  L("I get up at seven.", ['⏰ Je me lève à 7 h.', '🛏️ Je me couche à 7 h.', '🍳 Je déjeune à 7 h.', '🚿 Je me douche à 7 h.'],
    "<b>get up</b> = se lever. Se coucher = <b>go to bed</b>."),
  L("I have breakfast at half past seven.", ['🥣 Je prends mon petit-déjeuner à 7 h 30.', '🥪 Je déjeune à 7 h 30.', '🍝 Je dîne à 7 h 30.', '🥣 Je prends mon petit-déjeuner à 6 h 30.'],
    "<b>have breakfast</b> = prendre le petit-déjeuner ; <b>half past seven</b> = 7 h 30."),
  L("I brush my teeth.", ['🪥 Je me brosse les dents.', '🚿 Je prends une douche.', '💇 Je me coiffe.', '👕 Je m\'habille.'],
    "<b>brush my teeth</b> = me brosser les dents. <b>teeth</b> est le pluriel irrégulier de tooth (une dent)."),
  L("He goes to school by bus.", ['🚌 Il va à l\'école en bus.', '🚲 Il va à l\'école à vélo.', '🚶 Il va à l\'école à pied.', '🚌 Je vais à l\'école en bus.'],
    "<b>He goes</b> : avec he, le verbe prend <b>-es</b>. <b>by bus</b> = en bus (à pied = on foot)."),
];

const ROUTINE_BUILDER = [
  B("Traduis : Je me lève à 7 heures.", "I get up at seven o'clock.", ['in', 'gets'],
    "Avec une heure, on utilise <b>at</b> : at seven o'clock."),
  B("Traduis : Ma sœur se lève à 8 heures.", "My sister gets up at eight.", ['get', 'in'],
    "My sister = she : au présent simple, le verbe prend un <b>-s</b> → gets up."),
  B("Traduis : Il regarde la télé le soir.", "He watches TV in the evening.", ['watch', 'at'],
    "À la 3e personne du singulier, <b>watch</b> prend -es : <b>watches</b>. « Le soir » = in the evening."),
  B("Traduis : Je ne prends pas de petit-déjeuner.", "I don't have breakfast.", ['doesn\'t', 'not'],
    "Négation au présent simple : <b>don't</b> + verbe (avec I, you, we, they)."),
  B("Traduis : Elle ne va pas à l'école le mercredi.", "She doesn't go to school on Wednesdays.", ['goes', 'don\'t'],
    "Avec she : <b>doesn't</b> + verbe <b>sans -s</b> (le -s est déjà dans does)."),
  B("Traduis : Est-ce que tu te brosses les dents ?", "Do you brush your teeth?", ['Does', 'tooth'],
    "Question au présent simple : <b>Do</b> + sujet + verbe. Avec he / she : Does."),
  B("Traduis : Est-ce qu'il joue au foot ?", "Does he play football?", ['plays', 'Do'],
    "<b>Does</b> he + verbe <b>sans -s</b> : Does he play…?"),
  B("Traduis : Je vais toujours à l'école à pied.", "I always walk to school.", ['walks', 'never'],
    "L'adverbe de fréquence (<b>always</b>) se place <b>avant</b> le verbe."),
  B("Traduis : Nous nous couchons à 9 heures.", "We go to bed at nine.", ['goes', 'in'],
    "<b>go to bed</b> = aller se coucher. Avec we, pas de -s."),
];

const ROUTINE_QUIZ = [
  Q("Complète : « She … breakfast at 7. »", ["has", "have", "haves", "is"],
    "Avec she, have devient <b>has</b> (forme irrégulière)."),
  Q("Complète : « My dad … to work by car. »", ["goes", "go", "gos", "going"],
    "My dad = he → <b>goes</b> (go + es)."),
  Q("Complète : « Tom … his homework after school. »", ["does", "do", "dos", "doing"],
    "do + es = <b>does</b> avec he / she / it."),
  Q("Complète : « … your brother like pizza? »", ["Does", "Do", "Is", "Has"],
    "Question avec he / she (your brother) : <b>Does</b> … like…?"),
  Q("Complète : « I … like milk. »", ["don't", "doesn't", "not", "isn't"],
    "Avec I : <b>don't</b> + verbe."),
  Q("Complète : « She … play the piano. »", ["doesn't", "don't", "isn't", "not"],
    "Avec she : <b>doesn't</b> + verbe sans -s."),
  Q("Quel verbe est bien conjugué avec <b>he</b> ?", ["he studies", "he studys", "he study", "he studyes"],
    "Consonne + y → <b>-ies</b> : study → <b>studies</b>. (Mais play → plays, car voyelle + y.)"),
  Q("Range du plus souvent au moins souvent :", ["always, usually, sometimes, never", "never, sometimes, usually, always", "sometimes, always, never, usually", "usually, never, always, sometimes"],
    "<b>always</b> (toujours) > <b>usually</b> (d'habitude) > <b>sometimes</b> (parfois) > <b>never</b> (jamais)."),
  Q("« Je ne mange jamais de brocolis. »", ["I never eat broccoli.", "I eat never broccoli.", "Never I eat broccoli.", "I don't never eat broccoli."],
    "L'adverbe se place <b>avant</b> le verbe, et <b>never</b> est déjà négatif : pas de don't !"),
  Q("Complète : « He is … late. » (toujours)", ["always", "never", "sometimes", "usually"],
    "Avec <b>be</b>, l'adverbe se place <b>après</b> le verbe : He is <b>always</b> late."),
];

// ---------- 2. At school: days, months, subjects, classroom English ----------

const SCHOOL_PAIRS = [
  M('✏️', 'pencil', "<b>pencil</b> = un crayon à papier. Un stylo = a pen."),
  M('🖊️', 'pen', "<b>pen</b> = un stylo."),
  M('📏', 'ruler', "<b>ruler</b> = une règle."),
  M('✂️', 'scissors', "<b>scissors</b> = des ciseaux (toujours au pluriel)."),
  M('📕', 'book', "<b>book</b> = un livre. Un cahier = an exercise book."),
  M('🎒', 'schoolbag', "<b>schoolbag</b> = un cartable."),
  M('🖍️', 'crayon', "<b>crayon</b> = un crayon de couleur (cire). Faux ami !"),
  M('🧮', 'maths', "<b>maths</b> = les maths (en anglais américain : math)."),
  M('🔬', 'science', "<b>science</b> = les sciences (SVT, physique)."),
  M('🎨', 'art', "<b>art</b> = les arts plastiques."),
  M('🎵', 'music', "<b>music</b> = la musique."),
  M('⚽', 'PE', "<b>PE</b> (Physical Education) = l'EPS, le sport."),
];

const SCHOOL_QUIZ = [
  Q("Le prof dit : « Open your books! » Tu…", ["ouvres ton livre", "fermes ton livre", "lis ton livre", "ranges ton livre"],
    "<b>Open</b> = ouvrez. L'impératif anglais = verbe seul, sans sujet. Fermez = <b>Close</b>."),
  Q("Le prof dit : « Don't talk! » Ça veut dire…", ["Ne parlez pas !", "Parlez !", "Écoutez !", "Répétez !"],
    "L'impératif négatif : <b>Don't</b> + verbe. Don't talk = ne parlez pas."),
  Q("« Écoutez et répétez ! »", ["Listen and repeat!", "Look and say!", "Read and write!", "Sit down and listen!"],
    "<b>Listen</b> = écoutez, <b>repeat</b> = répétez."),
  Q("Tu n'as pas compris. Tu dis…", ["Can you repeat, please?", "Can I go to the toilet?", "Sit down, please!", "Be quiet, please!"],
    "<b>Can you repeat, please?</b> = pouvez-vous répéter, s'il vous plaît ?"),
  Q("Comment demander « Comment dit-on « trousse » en anglais ? »", ["How do you say « trousse » in English?", "What is « trousse » in English say?", "How do you spell « trousse »?", "Where is my « trousse »?"],
    "<b>How do you say … in English?</b> (une trousse = a pencil case)."),
  Q("Quel jour vient après <b>Tuesday</b> ?", ["Wednesday", "Monday", "Thursday", "Sunday"],
    "Monday, Tuesday, <b>Wednesday</b> (mercredi), Thursday, Friday, Saturday, Sunday. Les jours prennent une majuscule."),
  Q("Le week-end, c'est…", ["Saturday and Sunday", "Friday and Saturday", "Sunday and Monday", "Thursday and Friday"],
    "<b>Saturday</b> = samedi, <b>Sunday</b> = dimanche."),
  Q("Quel mois est le 12e de l'année ?", ["December", "November", "October", "January"],
    "<b>December</b> = décembre. Les mois prennent une majuscule en anglais."),
  Q("En quelle saison est le mois de July ?", ["summer", "winter", "autumn", "spring"],
    "En Europe, juillet est en <b>summer</b> (été). Printemps = spring, automne = autumn (US : fall), hiver = winter."),
  Q("« Mon anniversaire est le 3 mai. »", ["My birthday is on the 3rd of May.", "My birthday is in the 3rd of May.", "My birthday is at 3 May.", "My birthday are on May 3."],
    "Devant une date précise ou un jour : <b>on</b>. Devant un mois seul : in May."),
  Q("Complète : « We have English … Monday. »", ["on", "in", "at", "the"],
    "Devant un jour de la semaine : <b>on</b> Monday."),
  Q("En Angleterre, beaucoup d'élèves portent…", ["un uniforme", "un casque", "un costume de fête", "un tablier"],
    "Dans la plupart des écoles britanniques, les élèves portent un <b>school uniform</b> (souvent pull, cravate, blazer)."),
];

const SCHOOL_DICTEE = [
  D("[Close] your books, please.", "fermez", ["Open", "Clothes"],
    "<b>Close</b> = fermez. Le contraire est <b>Open</b>."),
  D("[Don't] eat in the classroom!", "impératif négatif", ["Not", "Doesn't", "No"],
    "Impératif négatif : <b>Don't</b> + verbe, pour tout le monde."),
  D("My favourite day is [Friday].", "vendredi", ["Fryday", "Frieday"],
    "<b>Friday</b> = vendredi, avec une majuscule. En anglais britannique : favourite (US : favorite)."),
  D("We have maths on [Wednesday].", "mercredi", ["Wensday", "Wednsday", "Wendesday"],
    "<b>Wednesday</b> : le premier « d » ne se prononce pas (« ouènzdeï »)."),
  D("Christmas is in [December].", "décembre", ["Decembre", "Desember"],
    "<b>December</b> : finale en <b>-ber</b>, comme September, October, November."),
  D("I sit [down] at my desk.", "« s'asseoir » = sit …", ["up", "on"],
    "<b>Sit down</b> = asseyez-vous. <b>Stand up</b> = levez-vous."),
];

// ---------- 3. Food, drinks and likes ----------

const FOOD_PAIRS = [
  M('🍎', 'apple', "<b>apple</b> = une pomme. On met <b>an</b> devant un <b>son</b> voyelle, comme dans « an apple »."),
  M('🍌', 'banana', "<b>banana</b> = une banane."),
  M('🍞', 'bread', "<b>bread</b> = du pain."),
  M('🧀', 'cheese', "<b>cheese</b> = du fromage."),
  M('🥚', 'egg', "<b>egg</b> = un œuf (an egg)."),
  M('🐟', 'fish', "<b>fish</b> = du poisson (fish and chips !)."),
  M('🍟', 'chips', "<b>chips</b> = des frites en anglais britannique (US : French fries). Les chips en sachet = crisps."),
  M('🥛', 'milk', "<b>milk</b> = du lait."),
  M('🍊', 'orange juice', "<b>orange juice</b> = du jus d'orange : le mot qui précise vient avant."),
  M('🍵', 'tea', "<b>tea</b> = du thé. « A cup of tea » = une tasse de thé."),
  M('🥕', 'carrot', "<b>carrot</b> = une carotte."),
  M('🍗', 'chicken', "<b>chicken</b> = du poulet."),
];

const FOOD_BINS = [
  { id: 'like', label: "J'aime", icon: '😋' },
  { id: 'hate', label: "Je n'aime pas", icon: '🤢' },
];

const FOOD_ITEMS = [
  { label: 'I love pizza!', icon: '🍕', bin: 'like', explain: "<b>I love</b> = j'adore : c'est encore plus fort que I like." },
  { label: 'I like apples.', icon: '🍎', bin: 'like', explain: "<b>I like</b> = j'aime. Pour parler de pommes en général, on dit <b>apples</b> au pluriel. Avec un nom qu'on ne compte pas comme « rice », on dit « I like rice »." },
  { label: "I'm crazy about chocolate!", icon: '🍫', bin: 'like', explain: "<b>I'm crazy about</b> = je suis fou / folle de : j'adore !" },
  { label: 'Yummy!', bin: 'like', explain: "<b>Yummy!</b> = miam, c'est bon !" },
  { label: 'I really like fish.', icon: '🐟', bin: 'like', explain: "<b>I really like</b> = j'aime vraiment." },
  { label: 'Chips are my favourite food.', icon: '🍟', bin: 'like', explain: "<b>my favourite</b> = mon préféré." },
  { label: 'I hate carrots.', icon: '🥕', bin: 'hate', explain: "<b>I hate</b> = je déteste." },
  { label: "I don't like milk.", icon: '🥛', bin: 'hate', explain: "<b>I don't like</b> = je n'aime pas." },
  { label: 'Yuck!', bin: 'hate', explain: "<b>Yuck!</b> = beurk !" },
  { label: "I can't stand broccoli.", icon: '🥦', bin: 'hate', explain: "<b>I can't stand</b> = je ne supporte pas." },
  { label: "I don't like cheese.", icon: '🧀', bin: 'hate', explain: "<b>I don't like cheese</b> = je n'aime pas le fromage." },
  { label: "I'm not keen on eggs.", icon: '🥚', bin: 'hate', explain: "<b>I'm not keen on</b> = je n'aime pas trop (très britannique !)." },
];

const FOOD_QUIZ = [
  Q("Commande une pomme entière : « I'd like … apple, please. »", ["an", "a", "a slice of", "two"],
    "Devant un son voyelle, on dit <b>an</b> pour demander un seul fruit entier. « A slice of apple » demande une tranche."),
  Q("Tu demandes une seule banane entière au vendeur : « … banana, please. »", ["A", "An", "A piece of", "Two"],
    "Le mot <b>banana</b> commence par un son consonne : <b>a</b> banana, une banane."),
  Q("Au restaurant, pour commander poliment, tu dis…", ["I'd like a sandwich, please.", "I want sandwich.", "Give me a sandwich!", "I'm a sandwich, please."],
    "<b>I'd like</b> (= I would like) = je voudrais : c'est la forme polie."),
  Q("Quel mot désigne le déjeuner dans « We have lunch at noon » ?", ["lunch", "have", "at", "noon"],
    "<b>Lunch</b> désigne le déjeuner. <b>Noon</b> signifie midi."),
  Q("Complète : « I like … football. » (jouer)", ["playing", "play", "plays", "to playing"],
    "Après <b>like / love / hate</b>, on utilise souvent le verbe en <b>-ing</b> : I like playing."),
  Q("Complète : « She … chocolate. »", ["loves", "love", "loving", "is love"],
    "Avec she, au présent simple : <b>loves</b> (avec -s)."),
  Q("Un plat britannique très célèbre est…", ["fish and chips", "la paella", "les sushis", "la choucroute"],
    "<b>Fish and chips</b> : du poisson frit dans une pâte à frire, avec des frites, vendus dans un « chippy »."),
  Q("Ton ami te propose du gâteau. Tu acceptes :", ["Yes, please!", "No, thanks!", "Yes, I am!", "You're welcome!"],
    "<b>Yes, please</b> = oui, s'il te plaît. <b>You're welcome</b> = de rien."),
];

// ---------- 4. Hobbies, sports and can ----------

const HOBBY_LISTEN = [
  L("I can swim.", ['🏊 Je sais nager.', '🏊 Je ne sais pas nager.', '🎤 Je sais chanter.', '🏊 J\'aime nager.'],
    "<b>can</b> + verbe = savoir / pouvoir faire. <b>swim</b> = nager."),
  L("I can't ride a horse.", ['🐴 Je ne sais pas monter à cheval.', '🐴 Je sais monter à cheval.', '🚲 Je ne sais pas faire du vélo.', '🐴 J\'adore les chevaux.'],
    "<b>can't</b> (cannot) = ne sait pas / ne peut pas. <b>ride a horse</b> = monter à cheval."),
  L("She can play the guitar.", ['🎸 Elle sait jouer de la guitare.', '🎸 Il sait jouer de la guitare.', '🎹 Elle sait jouer du piano.', '🎸 Elle ne sait pas jouer de la guitare.'],
    "Avec <b>can</b>, pas de -s même avec she : she <b>can play</b>. Un instrument prend <b>the</b> : the guitar."),
  L("Can you dance?", ['💃 Est-ce que tu sais danser ?', '💃 Je sais danser.', '🎤 Est-ce que tu sais chanter ?', '💃 Veux-tu danser ?'],
    "Question avec can : on inverse → <b>Can you…?</b> Réponse : Yes, I can. / No, I can't."),
  L("I play tennis on Saturdays.", ['🎾 Je joue au tennis le samedi.', '🎾 Je joue au tennis le dimanche.', '⚽ Je joue au foot le samedi.', '🎾 Je regarde le tennis le samedi.'],
    "Un sport se dit <b>sans article</b> : play tennis, play football. <b>on Saturdays</b> = le samedi (tous les samedis)."),
  L("He goes swimming every Sunday.", ['🏊 Il va nager tous les dimanches.', '🏊 Il va nager tous les samedis.', '🚴 Il fait du vélo le dimanche.', '🏊 Je vais nager le dimanche.'],
    "<b>go swimming</b> = aller nager. <b>every Sunday</b> = tous les dimanches."),
  L("My hobby is reading.", ['📚 Mon passe-temps, c\'est la lecture.', '✍️ Mon passe-temps, c\'est l\'écriture.', '🎨 Mon passe-temps, c\'est le dessin.', '📚 Je n\'aime pas lire.'],
    "<b>hobby</b> = passe-temps, <b>reading</b> = la lecture (verbe en -ing employé comme un nom)."),
  L("We can't play video games during the week.", ['🎮 On n\'a pas le droit de jouer aux jeux vidéo en semaine.', '🎮 On joue aux jeux vidéo toute la semaine.', '📺 On ne regarde pas la télé le week-end.', '🎮 On adore les jeux vidéo.'],
    "<b>can't</b> sert aussi à dire qu'on n'a <b>pas le droit</b>. <b>during the week</b> = en semaine."),
];

const HOBBY_QUIZ = [
  Q("Complète : « He can … very fast. »", ["run", "runs", "running", "to run"],
    "Après <b>can</b> : verbe <b>seul</b>, sans -s ni to : can run."),
  Q("« Est-ce que tu sais nager ? – Oui. »", ["Yes, I can.", "Yes, I do.", "Yes, I swim.", "Yes, I am."],
    "On reprend l'auxiliaire de la question : Can you…? → <b>Yes, I can.</b>"),
  Q("Quel sport se joue avec une raquette ? " + E('🏸'), ["badminton", "football", "swimming", "judo"],
    "<b>badminton</b> se joue avec une raquette et un volant."),
  Q("« Je fais du vélo. »", ["I ride my bike.", "I make bike.", "I do my bike.", "I play bike."],
    "Pour un vélo ou un cheval : <b>ride</b>. On dit aussi <b>I go cycling</b>."),
  Q("Dans « I play the piano, and I play football », quels mots désignent l'instrument ?", ["the piano", "football", "and", "I play"],
    "On dit couramment <b>play the piano</b> pour « jouer du piano » et <b>play football</b> pour « jouer au foot »."),
  Q("Complète : « I play … football. »", ["∅ (rien)", "the", "a", "an"],
    "Sport : <b>pas d'article</b> → I play football."),
  Q("Quel mot veut dire « parfois » ?", ["sometimes", "always", "never", "usually"],
    "<b>sometimes</b> = parfois. always = toujours, never = jamais, usually = d'habitude."),
  Q("Quelle phrase est correcte ?", ["She can't swim.", "She can't swims.", "She doesn't can swim.", "She cans swim."],
    "<b>can't</b> + verbe seul. On ne met jamais do / does avec can."),
];

const HOBBY_DICTEE = [
  D("I can [play] the drums.", "jouer, après can", ["plays", "playing", "to play"],
    "Après <b>can</b>, le verbe reste à la base : can <b>play</b>."),
  D("My brother [can't] swim. He's only three!", "ne sait pas", ["don't", "doesn't", "isn't"],
    "<b>can't</b> = ne sait pas / ne peut pas. Pas de doesn't avec can.", ["cannot"]),
  D("She [goes] skateboarding with her friends.", "go, avec she", ["go", "gos", "going"],
    "Avec she : go + <b>es</b> = goes."),
  D("I [never] play golf.", "jamais", ["ever", "always", "not"],
    "<b>never</b> = jamais, placé avant le verbe."),
  D("I like [dancing].", "danser (forme en -ing)", ["danceing", "dance", "dancer"],
    "Verbe en <b>-ing</b> après like. dance perd son « e » : <b>dancing</b>."),
  D("Do you like [swimming]?", "nager (forme en -ing)", ["swiming", "swim", "swimmming"],
    "swim → <b>swimming</b> : on double le « m » (une voyelle courte + une consonne)."),
  D("He [watches] cartoons on Saturday mornings.", "watch, avec he", ["watchs", "watch", "watching"],
    "Après <b>ch</b>, on ajoute <b>-es</b> : watches."),
];

export default {
  id: 'en-ch2',
  subject: 'anglais',
  title: 'Unit 2 – My daily life at home and at school',
  short: 'Unit 2',
  lessons: [
    {
      id: '6e-en2-routine', title: 'My day & the time', icon: 'clock', engine: 'mix', topic: 'Routine, heure, présent simple',
      params: {
        parts: [
          { engine: 'listen', params: { items: TIME_LISTEN, count: 5, lang: 'en-GB', audioFirst: true } },
          { engine: 'builder', params: { items: ROUTINE_BUILDER, count: 4, lang: 'en-GB' } },
          { engine: 'quiz', params: { questions: ROUTINE_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: '6e-en2-school', title: 'At school', icon: 'school', engine: 'mix', topic: 'École, jours, mois, consignes',
      params: {
        parts: [
          { engine: 'memory', params: { pairs: SCHOOL_PAIRS, perGame: 6, prompt: 'Matériel et matières : retrouve les paires !' } },
          { engine: 'quiz', params: { questions: SCHOOL_QUIZ, count: 5 } },
          { engine: 'dictee', params: { items: SCHOOL_DICTEE, count: 3, lang: 'en-GB', accents: false } },
        ],
      },
    },
    {
      id: '6e-en2-food', title: 'Food & likes', icon: 'calculator', engine: 'mix', topic: 'Nourriture, goûts, a / an',
      params: {
        parts: [
          { engine: 'memory', params: { pairs: FOOD_PAIRS, perGame: 6, prompt: 'Miam ! Associe chaque aliment à son nom.' } },
          { engine: 'sort', params: { bins: FOOD_BINS, items: FOOD_ITEMS, perRound: 6, prompt: 'Il aime ou il n\'aime pas ? Range chaque phrase.' } },
          { engine: 'quiz', params: { questions: FOOD_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-en2-hobbies', title: 'Hobbies & can', icon: 'target', engine: 'mix', topic: 'Loisirs, sports, can / can\'t',
      params: {
        parts: [
          { engine: 'listen', params: { items: HOBBY_LISTEN, count: 4, lang: 'en-GB', audioFirst: true } },
          { engine: 'dictee', params: { items: HOBBY_DICTEE, count: 4, lang: 'en-GB', accents: false } },
          { engine: 'quiz', params: { questions: HOBBY_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-en2-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'My daily life (révision)', boss: true,
      params: {
        parts: [
          { engine: 'listen', params: { items: [...TIME_LISTEN, ...HOBBY_LISTEN], count: 4, lang: 'en-GB', audioFirst: true } },
          { engine: 'builder', params: { items: ROUTINE_BUILDER, count: 3, lang: 'en-GB' } },
          { engine: 'quiz', params: { questions: [...ROUTINE_QUIZ, ...SCHOOL_QUIZ, ...FOOD_QUIZ, ...HOBBY_QUIZ], count: 6 } },
        ],
      },
    },
  ],
};
