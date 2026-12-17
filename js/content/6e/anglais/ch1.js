// Anglais – Unit 1 : Hello! Me, my family and my friends (axe « Personnes et personnages »).
// Greetings, introducing yourself, numbers, alphabet, colours, family, describing people, be / have got, possessives, 's.
// Instructions and explanations in French (what Loupio says); English content in British English.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const E = (e) => '<span class="emoji-big">' + e + '</span>';
const L = (say, choices, explain) => ({ say, choices, answer: 0, explain });
const M = (a, b, explain) => ({ a, b, explain });
const B = (prompt, answer, extra, explain, alts) => ({ prompt, answer, extra, explain, ...(alts ? { alts } : {}) });
const D = (text, hint, wrong, explain, alts) => ({ text, hint, wrong, explain, ...(alts ? { alts } : {}) });

// ---------- 1. Hello! Introducing yourself ----------

const HELLO_LISTEN = [
  L('Good morning!', ['🌅 Bonjour ! (le matin)', '🌙 Bonne nuit !', '👋 Au revoir !', '🌆 Bonsoir !'],
    "<b>Good morning</b> s'utilise le matin, jusqu'à midi. L'après-midi, on dit <b>Good afternoon</b>."),
  L('Good night!', ['🌙 Bonne nuit !', '🌅 Bonjour !', '🌆 Bonsoir !', '🙏 Merci !'],
    "<b>Good night</b> = bonne nuit : on le dit en prenant congé le soir ou avant d'aller se coucher. Pour « bonsoir » en arrivant, c'est <b>Good evening</b>."),
  L('Goodbye! See you tomorrow!', ['👋 Au revoir ! À demain !', '👋 Salut ! Ça va ?', '🌅 Bonjour ! Bienvenue !', '🙏 Merci beaucoup !'],
    "<b>Goodbye</b> = au revoir, et <b>See you tomorrow</b> = à demain (tomorrow = demain)."),
  L("What's your name?", ['🏷️ Comment t\'appelles-tu ?', '🎂 Quel âge as-tu ?', '🏠 Où habites-tu ?', '🙂 Comment vas-tu ?'],
    "<b>What's your name?</b> On répond : <b>My name is…</b> ou <b>I'm…</b>"),
  L('How old are you?', ['🎂 Quel âge as-tu ?', '🙂 Comment vas-tu ?', '🏷️ Comment t\'appelles-tu ?', '🌍 D\'où viens-tu ?'],
    "En anglais, on « est » un âge : <b>I'm eleven</b> (verbe <b>be</b>), jamais « I have eleven » !"),
  L('Where do you live?', ['🏠 Où habites-tu ?', '🌍 D\'où viens-tu ?', '🎂 Quel âge as-tu ?', '🏫 Où est ton école ?'],
    "<b>Where</b> = où, <b>live</b> = habiter. Réponse : <b>I live in Lyon.</b>"),
  L('Where are you from?', ['🌍 D\'où viens-tu ?', '🏠 Où habites-tu ?', '🚌 Où vas-tu ?', '🙂 Qui es-tu ?'],
    "<b>Where are you from?</b> = d'où viens-tu ? Réponse : <b>I'm from France. I'm French.</b>"),
  L('How are you?', ['🙂 Comment vas-tu ?', '🎂 Quel âge as-tu ?', '🏷️ Qui es-tu ?', '🏠 Où habites-tu ?'],
    "<b>How are you?</b> = comment vas-tu ? On répond : <b>I'm fine, thank you!</b>"),
  L("I'm fine, thank you. And you?", ['🙂 Je vais bien, merci. Et toi ?', '😢 Je suis triste. Et toi ?', '👋 Au revoir, à bientôt !', '🎂 J\'ai onze ans. Et toi ?'],
    "<b>fine</b> = bien, <b>thank you</b> = merci, <b>And you?</b> = et toi ?"),
  L("Nice to meet you!", ['🤝 Enchanté(e) !', '👋 À plus tard !', '🙏 De rien !', '😴 Bonne nuit !'],
    "<b>Nice to meet you</b> : on le dit quand on rencontre quelqu'un pour la première fois, c'est « enchanté »."),
  L("I'm twelve and I live in Lille.", ['🎂 J\'ai 12 ans et j\'habite à Lille.', '🎂 J\'ai 20 ans et j\'habite à Lille.', '🎂 J\'ai 12 ans et je viens de Lille.', '🎂 J\'ai 2 ans et j\'habite à Lille.'],
    "<b>twelve</b> = 12 (et <b>twenty</b> = 20). <b>I live in</b> = j'habite à."),
];

const HELLO_QUIZ = [
  Q("Comment te présenter ? « Je m'appelle Léa. »", ["My name is Léa.", "My name are Léa.", "I name is Léa.", "Me name is Léa."],
    "On dit <b>My name is…</b> : <b>my</b> = mon, et le verbe être avec « name » est <b>is</b>."),
  Q("« J'ai onze ans. »", ["I'm eleven.", "I have eleven.", "I have eleven years.", "I'm eleven years."],
    "Piège ! En anglais, l'âge se dit avec <b>be</b> : <b>I'm eleven</b> (ou I'm eleven years old). Jamais avec « have »."),
  Q("« Je suis français. »", ["I'm French.", "I'm french.", "I'm France.", "I'm a French."],
    "Les nationalités prennent toujours une <b>majuscule</b> en anglais : <b>French</b>, English, American. France est le pays."),
  Q("Tu arrives à l'école à 8 h. Tu dis…", ["Good morning!", "Good evening!", "Good night!", "Goodbye!"],
    "Le matin, on salue avec <b>Good morning!</b>"),
  Q("Ta correspondante écrit : « I'm from Wales. » Elle vient…", ["du pays de Galles", "d'Écosse", "d'Irlande", "de Londres"],
    "<b>Wales</b> = le pays de Galles, une des 4 nations du Royaume-Uni. Écosse = Scotland."),
  Q("Complète : « … are you? – I'm fine, thanks. »", ["How", "What", "Who", "Where"],
    "<b>How are you?</b> = comment vas-tu ? <b>How</b> veut dire « comment »."),
  Q("Complète : « … is your birthday? – In May. »", ["When", "Who", "How", "What colour"],
    "<b>When</b> = quand. On demande une date : <b>When is your birthday?</b>"),
  Q("Quel mot interrogatif demande « qui » ?", ["Who", "Why", "Where", "What"],
    "<b>Who</b> = qui. <b>Why</b> = pourquoi, <b>Where</b> = où, <b>What</b> = quoi / quel."),
  Q("« Elle s'appelle Emma. »", ["Her name is Emma.", "His name is Emma.", "She name is Emma.", "Hers name is Emma."],
    "Pour une fille, « son / sa » se dit <b>her</b>. Pour un garçon, c'est <b>his</b>."),
];

// ---------- 2. Numbers, alphabet, colours ----------

const NUM_LISTEN = [
  L('thirteen', ['13', '30', '3', '33'], "<b>thirteen</b> = 13 : la fin <b>-teen</b> (accentuée) donne 13 à 19. <b>thirty</b> (accent au début) = 30."),
  L('thirty', ['30', '13', '3', '300'], "<b>thirty</b> = 30 : les dizaines finissent par <b>-ty</b>. 13 = thirteen."),
  L('fifteen', ['15', '50', '5', '55'], "<b>fifteen</b> = 15. Attention : on écrit <b>fif</b>teen, pas « fiveteen »."),
  L('fifty', ['50', '15', '5', '500'], "<b>fifty</b> = 50 (dizaine en <b>-ty</b>)."),
  L('twelve', ['12', '20', '2', '22'], "<b>twelve</b> = 12, un nombre à apprendre par cœur, comme <b>eleven</b> = 11."),
  L('forty-four', ['44', '14', '40', '4'], "<b>forty</b> = 40 (sans « u » !) + <b>four</b> = 4 → 44."),
  L('one hundred', ['100', '1 000', '10', '11'], "<b>one hundred</b> (ou <b>a hundred</b>) = 100."),
  L('seventy-eight', ['78', '87', '68', '17'], "<b>seventy</b> = 70 + <b>eight</b> = 8 → 78. En anglais, pas de « soixante-dix-huit » compliqué !"),
  L('ninety-nine', ['99', '19', '89', '9'], "<b>ninety</b> = 90 + <b>nine</b> = 9 → 99."),
  L('twenty-one', ['21', '12', '20', '31'], "<b>twenty</b> = 20 + <b>one</b> → 21. Un trait d'union relie dizaine et unité."),
];

const COLOUR_PAIRS = [
  M('🔴', 'red', "<b>red</b> = rouge."),
  M('🔵', 'blue', "<b>blue</b> = bleu."),
  M('🟢', 'green', "<b>green</b> = vert."),
  M('🟡', 'yellow', "<b>yellow</b> = jaune."),
  M('🟠', 'orange', "<b>orange</b> = orange (la couleur et le fruit)."),
  M('🟣', 'purple', "<b>purple</b> = violet."),
  M('⚫', 'black', "<b>black</b> = noir."),
  M('⚪', 'white', "<b>white</b> = blanc. En anglais britannique de référence, on prononce /waɪt/."),
  M('🟤', 'brown', "<b>brown</b> = marron."),
  M('🩷', 'pink', "<b>pink</b> = rose."),
];

const ALPHA_QUIZ = [
  Q("En anglais, la lettre <b>E</b> se prononce comme…", ["« i »", "« eu »", "« é »", "« aï »"],
    "Piège ! La lettre <b>E</b> se dit « i » en anglais, et la lettre <b>I</b> se dit « aï »."),
  Q("En anglais, la lettre <b>I</b> se prononce comme…", ["« aï »", "« i »", "« é »", "« eu »"],
    "La lettre <b>I</b> se dit « aï », comme dans <b>I'm</b>."),
  Q("En anglais, la lettre <b>A</b> se prononce comme…", ["« eï »", "« a »", "« i »", "« é »"],
    "La lettre <b>A</b> se dit « eï », comme dans <b>name</b>."),
  Q("Quelle lettre se dit « dji » en anglais ?", ["G", "J", "D", "Z"],
    "Attention à l'inversion : <b>G</b> se dit « dji » et <b>J</b> se dit « djeï »."),
  Q("Quelle lettre se dit « djeï » en anglais ?", ["J", "G", "Y", "A"],
    "<b>J</b> se dit « djeï ». Ne le confonds pas avec <b>G</b> (« dji »)."),
  Q("On t'épelle : « dabeul-you, aï, el, el ». Quel prénom ?", ["WILL", "VILL", "WELL", "BILL"],
    "<b>W</b> se dit « double you » (double u), <b>I</b> « aï », <b>L</b> « el ». « Double L » = LL → <b>WILL</b>."),
  Q("Comment demande-t-on « Comment ça s'écrit ? »", ["How do you spell it?", "How do you say it?", "What is it?", "Where is it?"],
    "<b>spell</b> = épeler. <b>How do you spell your name?</b> = comment s'écrit ton nom ?"),
  Q("De quelle couleur est le ciel par beau temps ? " + E('☀️'), ["blue", "brown", "purple", "grey"],
    "Par beau temps, le ciel est <b>blue</b> (bleu)."),
  Q("Tu mélanges de la peinture <b>red</b> et de la peinture <b>white</b>. Tu obtiens…", ["pink", "purple", "orange", "green"],
    "Rouge + blanc = rose = <b>pink</b>."),
  Q("Tu mélanges de la peinture <b>blue</b> et de la peinture <b>yellow</b>. Tu obtiens…", ["green", "orange", "pink", "brown"],
    "Bleu + jaune = vert = <b>green</b>."),
];

// ---------- 3. My family: possessives and 's ----------

const FAMILY_PAIRS = [
  M('👩 la mère', 'mother', "<b>mother</b> (ou <b>mum</b>) = la mère, la maman."),
  M('👨 le père', 'father', "<b>father</b> (ou <b>dad</b>) = le père, le papa."),
  M('👦 le frère', 'brother', "<b>brother</b> = le frère."),
  M('👧 la sœur', 'sister', "<b>sister</b> = la sœur."),
  M('👵 la grand-mère', 'grandmother', "<b>grandmother</b> (ou <b>grandma</b>, <b>granny</b>) = la grand-mère."),
  M('👴 le grand-père', 'grandfather', "<b>grandfather</b> (ou <b>grandpa</b>) = le grand-père."),
  M('👶', 'baby', "<b>baby</b> = le bébé."),
  M('🧑‍🤝‍🧑 les cousins', 'cousins', "<b>cousins</b> = les cousins / cousines (même mot pour les deux)."),
  M('👨‍👩‍👧‍👦', 'family', "<b>family</b> = la famille."),
  M('🐶', 'pet', "<b>pet</b> = un animal de compagnie. <b>I've got a pet</b> = j'ai un animal."),
];

const FAMILY_QUIZ = [
  Q("Le frère de ta mère est ton…", ["uncle", "aunt", "cousin", "nephew"],
    "<b>uncle</b> = oncle. La sœur de ta mère est ton <b>aunt</b> (tante)."),
  Q("La mère de ton père est ta…", ["grandmother", "granddaughter", "aunt", "stepmother"],
    "<b>grand</b> + <b>mother</b> = grand-mère. Grand-père = <b>grandfather</b>."),
  Q("« Le chat de Tom » se dit…", ["Tom's cat", "The cat Tom", "Tom cat's", "The cat of Tom's"],
    "Pour dire « de quelqu'un », on ajoute <b>'s</b> au possesseur : <b>Tom's cat</b>. Le possesseur vient en premier !"),
  Q("« La chambre de ma sœur » se dit…", ["my sister's bedroom", "my bedroom's sister", "the bedroom my sister", "my sister bedroom's"],
    "Possesseur + <b>'s</b> + objet : <b>my sister's</b> bedroom."),
  Q("Paul a un vélo. C'est… vélo.", ["his", "her", "its", "their"],
    "Paul est un garçon : <b>his</b> bike. En anglais, le possessif dépend du possesseur, pas de l'objet."),
  Q("Julie a un frère. C'est… frère.", ["her", "his", "she", "its"],
    "Julie est une fille : <b>her</b> brother. On ne regarde pas le genre du frère, mais celui de Julie."),
  Q("Mes parents ont une voiture. C'est… voiture.", ["their", "our", "they", "your"],
    "« leur » = <b>their</b> (ils / elles = they). « notre » = <b>our</b>."),
  Q("« Nous aimons notre école. » → We love … school.", ["our", "their", "us", "your"],
    "« notre / nos » = <b>our</b>."),
  Q("Le chien remue… queue. (The dog wags … tail.)", ["its", "it's", "their", "it"],
    "Pour un animal dont on ne précise pas le sexe : <b>its</b>. On peut employer his/her pour un animal mâle/femelle. Attention : <b>it's</b> = it is."),
  Q("Où est le <b>'s</b> ? « Le jouet des enfants »", ["the children's toy", "the childrens' toy", "the toy's children", "the children toy's"],
    "<b>children</b> est un pluriel irrégulier sans « s » : on ajoute simplement <b>'s</b> → the children's toy."),
];

const FAMILY_DICTEE = [
  D("I [have] got two brothers and a sister.", "verbe have, avec I", ["has", "having"],
    "Avec <b>I</b>, <b>you</b>, <b>we</b>, <b>they</b> : <b>have got</b>. Avec he / she / it : has got."),
  D("My cousin [has] got a big dog.", "verbe have, avec « my cousin » = he/she", ["have", "is"],
    "<b>My cousin</b> = he ou she : on dit <b>has got</b> (3e personne du singulier)."),
  D("My mum [is] a nurse.", "verbe être", ["are", "am", "be"],
    "<b>My mum</b> = she → <b>is</b>. I am, you are, he / she / it is."),
  D("My grandparents [are] very kind.", "verbe être", ["is", "am", "be"],
    "<b>My grandparents</b> = they (pluriel) → <b>are</b>."),
  D("I [am] eleven years old.", "verbe être", ["have", "is", "are"],
    "L'âge se dit avec <b>be</b> : <b>I am</b> (I'm) eleven."),
  D("This is my aunt and this is [her] husband, my uncle.", "« son / sa » pour une femme", ["his", "she", "hers"],
    "Le mari de ma tante : c'est <b>her</b> husband, car le possesseur (ma tante) est une femme."),
  D("Have you got any brothers or sisters? – No, I [haven't].", "forme courte négative de have", ["don't", "hasn't", "not"],
    "Réponse courte : <b>No, I haven't.</b> (have not). Avec he / she : No, he hasn't."),
  D("Max is [Tom's] brother.", "« de Tom »", ["Tom", "Toms"],
    "Le possessif s'écrit avec une apostrophe : <b>Tom's</b> brother = le frère de Tom."),
];

// ---------- 4. Describing people ----------

const DESCRIBE_BINS = [
  { id: 'phys', label: 'Physique', icon: '👀', desc: 'ce qu\'on voit' },
  { id: 'char', label: 'Caractère', icon: '💭', desc: 'comment est la personne' },
];

const DESCRIBE_ITEMS = [
  { label: 'tall', icon: '📏', bin: 'phys', explain: "<b>tall</b> = grand (de taille) : ça se voit, c'est physique." },
  { label: 'short', icon: '🤏', bin: 'phys', explain: "<b>short</b> = petit (de taille), ou court pour les cheveux." },
  { label: 'blond hair', icon: '👱', bin: 'phys', explain: "<b>blond hair</b> = cheveux blonds. En anglais, l'adjectif se place <b>avant</b> le nom." },
  { label: 'blue eyes', icon: '👁️', bin: 'phys', explain: "<b>blue eyes</b> = les yeux bleus : couleur avant le nom." },
  { label: 'curly hair', icon: '🧑‍🦱', bin: 'phys', explain: "<b>curly hair</b> = cheveux bouclés." },
  { label: 'glasses', icon: '👓', bin: 'phys', explain: "<b>He's got glasses</b> = il porte des lunettes." },
  { label: 'a beard', icon: '🧔', bin: 'phys', explain: "<b>a beard</b> = une barbe." },
  { label: 'kind', icon: '💖', bin: 'char', explain: "<b>kind</b> = gentil : c'est un trait de caractère." },
  { label: 'funny', icon: '😂', bin: 'char', explain: "<b>funny</b> = drôle, rigolo." },
  { label: 'shy', icon: '🙈', bin: 'char', explain: "<b>shy</b> = timide." },
  { label: 'lazy', icon: '🦥', bin: 'char', explain: "<b>lazy</b> = paresseux." },
  { label: 'clever', icon: '🧠', bin: 'char', explain: "<b>clever</b> = intelligent, malin." },
  { label: 'friendly', icon: '🤗', bin: 'char', explain: "<b>friendly</b> = sympathique, amical." },
  { label: 'bossy', icon: '👉', bin: 'char', explain: "<b>bossy</b> = autoritaire (qui donne des ordres)." },
];

const DESCRIBE_BUILDER = [
  B("Traduis : Elle a les cheveux longs.", "She has got long hair.", ['hairs', 'is'],
    "<b>hair</b> (cheveux) reste au singulier en anglais, et l'adjectif <b>long</b> va avant le nom."),
  B("Traduis : Il a les yeux verts.", "He has got green eyes.", ['have', 'greens'],
    "<b>has got</b> avec he, et la couleur se place <b>avant</b> le nom : green eyes."),
  B("Traduis : Mon meilleur ami est très drôle.", "My best friend is very funny.", ['has', 'friendly'],
    "Un trait de caractère se dit avec <b>be</b> : is funny. <b>very</b> = très."),
  B("Traduis : Je suis grand et mince.", "I am tall and thin", ['have', 'big'],
    "<b>tall</b> = grand de taille (big = gros, grand en volume), <b>thin</b> = mince.", ["I am thin and tall"]),
  B("Remets dans l'ordre : Ma sœur porte des lunettes.", "My sister has got glasses.", ['have', 'her'],
    "Avec my sister (= she) : <b>has got</b>. Ne pas confondre avec « her »."),
  B("Traduis : Ils sont gentils et sympathiques.", "They are kind and friendly", ['is', 'kinds'],
    "Les adjectifs anglais ne prennent <b>jamais de « s »</b> au pluriel : kind, pas « kinds ».", ["They are friendly and kind"]),
  B("Traduis : A-t-il les cheveux bruns ?", "Has he got brown hair?", ['Does', 'hairs'],
    "Question avec have got : on inverse → <b>Has he got…?</b>"),
  B("Traduis : Ma grand-mère a une petite voiture rouge.", "My grandmother has got a small red car.", ['have', 'reds'],
    "Les adjectifs vont avant le nom, la taille avant la couleur : <b>a small red car</b>."),
];

const DESCRIBE_QUIZ = [
  Q("« Les cheveux noirs » se dit…", ["black hair", "hair black", "black hairs", "hairs black"],
    "L'adjectif se place <b>avant</b> le nom et <b>hair</b> (chevelure) reste au singulier."),
  Q("« Il est grand » (de taille) se dit…", ["He's tall.", "He's long.", "He has tall.", "He's height."],
    "Pour une personne : <b>tall</b>. <b>long</b> s'emploie pour les cheveux ou une route."),
  Q("Complète : « She … got a cat. »", ["has", "have", "is", "does"],
    "Avec <b>she</b>, he, it : <b>has got</b>."),
  Q("Complète : « We … got a big garden. »", ["have", "has", "are", "is"],
    "Avec <b>we</b> (et I, you, they) : <b>have got</b>."),
  Q("Le contraire de <b>tall</b> est…", ["short", "thin", "fat", "young"],
    "<b>tall</b> (grand) ≠ <b>short</b> (petit)."),
  Q("Le contraire de <b>young</b> est…", ["old", "new", "small", "tall"],
    "<b>young</b> (jeune) ≠ <b>old</b> (vieux, âgé)."),
  Q("Quel adjectif décrit le caractère ?", ["shy", "blond", "tall", "curly"],
    "<b>shy</b> (timide) est un trait de caractère ; les autres décrivent le physique."),
  Q("Complète : « My friends … very nice. »", ["are", "is", "am", "has"],
    "<b>My friends</b> = they → <b>are</b>."),
];

const PEOPLE_DOCS = [
  {
    title: 'Mary Seacole: a real person',
    source: 'National Portrait Gallery, London, notice Mary Seacole.',
    text: 'Mary Seacole is from Jamaica. She helps sick and injured people during the Crimean War. The National Portrait Gallery in London has a portrait of her.',
    questions: [
      Q('Where is Mary from?', ['Jamaica', 'London', 'Scotland'], '« She is from Jamaica » signifie qu’elle vient de Jamaïque. Son portrait est conservé à Londres.'),
      Q('Who does Mary help?', ['Sick and injured people', 'A school football team', 'Artists in a gallery'], '« Sick » signifie malade ; « injured » signifie blessé.'),
      Q('What does the London gallery have?', ['A portrait of Mary', 'Her school bag', 'Her garden'], 'Un « portrait » représente une personne ; cette galerie conserve le portrait de Mary Seacole.'),
    ],
  },
  {
    title: 'Charlie Brown: a comic character',
    source: 'Peanuts, site officiel, fiche Charlie Brown.',
    text: 'Charlie Brown is a character from the American comic strip <i>Peanuts</i> by Charles M. Schulz. Charlie has a dog called Snoopy and likes baseball.',
    questions: [
      Q('Who is Snoopy?', ['Charlie’s dog', 'Charlie’s brother', 'The artist'], '« A dog called Snoopy » : un chien qui s’appelle Snoopy.'),
      Q('Which is true of Charlie Brown?', ['He is a character from an American comic strip', 'He is an artist from Jamaica', 'He is an injured soldier'], '« Comic strip » désigne une bande dessinée en quelques cases.'),
      Q('Qui est une personne réelle dans ce texte ?', ['Charles M. Schulz', 'Snoopy', 'Charlie Brown'], 'Schulz est l’auteur américain de la bande dessinée ; les deux autres sont ses personnages.'),
    ],
  },
];

const SOUND_ITEMS = [
  ['ship', 'ship', 'sheep', 'Le i de ship /ɪ/ est bref. Le ee de sheep /iː/ est plus long et plus fermé.'],
  ['sheep', 'sheep', 'ship', 'Le ee de sheep correspond à /iː/.'],
  ['sit', 'sit', 'seat', 'Le i de sit correspond à /ɪ/ ; ea dans seat correspond à /iː/.'],
  ['seat', 'seat', 'sit', 'Le ea de seat se prononce /iː/, comme le ee de sheep.'],
  ['leave', 'leave', 'live', 'Dans leave, ea se lit /iː/ ; dans le verbe live, i se lit /ɪ/.'],
  ['fill', 'fill', 'feel', 'Fill a le son bref /ɪ/ ; feel a le son /iː/.'],
  ['feel', 'feel', 'fill', 'On entend /iː/ dans feel, /ɪ/ dans fill.'],
  ['bit', 'bit', 'beat', 'Bit contient /ɪ/, beat contient /iː/.'],
  ['beat', 'beat', 'bit', 'Beat rime avec seat : le ea fait /iː/.'],
  ['hat', 'hat', 'at', 'Le h de hat s’entend, comme le souffle d’un petit soupir.'],
  ['at', 'at', 'hat', 'At commence directement par la voyelle.'],
  ['hair', 'hair', 'air', 'Hair commence par un /h/ ; air commence par la voyelle.'],
  ['air', 'air', 'hair', 'Il n’y a pas de souffle /h/ au début de air.'],
  ['heat', 'heat', 'eat', 'Le h initial de heat se prononce.'],
  ['eat', 'eat', 'heat', 'Eat commence par /iː/, sans /h/.'],
].map(([say, right, other, explain]) => {
  const vowels = ['ship', 'sit', 'fill', 'bit', 'sheep', 'seat', 'leave', 'feel', 'beat'];
  const choices = vowels.includes(say)
    ? (vowels.indexOf(say) < 4 ? ['/ɪ/ comme dans sit', '/iː/ comme dans seat'] : ['/iː/ comme dans seat', '/ɪ/ comme dans sit'])
    : (say.startsWith('h') ? ['Le h se prononce', 'Le mot commence par une voyelle'] : ['Le mot commence par une voyelle', 'Le h se prononce']);
  return {
    ...L(say, [right, other], explain),
    written: Q(`Sans audio : dans <b lang="en-GB">${say}</b>, ${vowels.includes(say) ? 'quel son fait la voyelle ?' : 'quel son entends-tu au début quand tu prononces ce mot ?'}`, choices, explain),
  };
});

export default {
  id: 'en-ch1',
  subject: 'anglais',
  title: 'Unit 1 – Hello! Me, my family and my friends',
  short: 'Unit 1',
  detail: 'À deux : présente Mary Seacole ou Charlie Brown en deux phrases en anglais sans lire le texte. Ton partenaire pose une question (« Where is … from? » ou « Who is …? »), puis explique en français à quelqu’un qui est la personne ou le personnage.',
  lessons: [
    {
      id: '6e-en1-hello', title: 'Hello! Se présenter', icon: 'chat', engine: 'mix', topic: 'Saluer et se présenter',
      params: {
        parts: [
          { engine: 'listen', params: { items: HELLO_LISTEN, count: 6, lang: 'en-GB', audioFirst: true } },
          { engine: 'quiz', params: { questions: HELLO_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: '6e-en1-numbers', title: 'Numbers, letters & colours', icon: 'calculator', engine: 'mix', topic: 'Nombres, alphabet et couleurs',
      params: {
        parts: [
          { engine: 'listen', params: { items: NUM_LISTEN, count: 5, lang: 'en-GB', audioFirst: true, prompt: 'Écoute le nombre et choisis-le.' } },
          { engine: 'memory', params: { pairs: COLOUR_PAIRS, perGame: 6, prompt: 'Associe chaque couleur à son nom anglais !' } },
          { engine: 'quiz', params: { questions: ALPHA_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: '6e-en1-family', title: 'My family', icon: 'group', engine: 'mix', topic: 'La famille, have got, possessifs',
      params: {
        parts: [
          { engine: 'memory', params: { pairs: FAMILY_PAIRS, perGame: 6, prompt: 'Retrouve les membres de la famille !' } },
          { engine: 'quiz', params: { questions: FAMILY_QUIZ, count: 5 } },
          { engine: 'dictee', params: { items: FAMILY_DICTEE, count: 4, lang: 'en-GB', accents: false } },
        ],
      },
    },
    {
      id: '6e-en1-describe', title: 'Describing people', icon: 'user', engine: 'mix', topic: 'Décrire une personne',
      params: {
        parts: [
          { engine: 'sort', params: { bins: DESCRIBE_BINS, items: DESCRIBE_ITEMS, perRound: 6, prompt: 'Physique ou caractère ? Range chaque mot !' } },
          { engine: 'doc', params: { docs: PEOPLE_DOCS, count: 2 } },
          { engine: 'builder', params: { items: DESCRIBE_BUILDER, count: 4, lang: 'en-GB' } },
          { engine: 'quiz', params: { questions: DESCRIBE_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-en1-sons', title: 'Sounds: ship or sheep? Hat or at?', icon: 'sound', engine: 'listen', topic: 'Sons /ɪ/, /iː/ et /h/',
      params: { items: SOUND_ITEMS, count: 7, lang: 'en-GB', writtenAlternative: true, prompt: 'Quel mot entends-tu ? Après la correction, dis les deux mots en accentuant la différence.' },
    },
    {
      id: '6e-en1-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Me, my family and my friends (révision)', boss: true,
      params: {
        parts: [
          { engine: 'listen', params: { items: [...HELLO_LISTEN, ...NUM_LISTEN], count: 4, lang: 'en-GB', audioFirst: true } },
          { engine: 'builder', params: { items: DESCRIBE_BUILDER, count: 3, lang: 'en-GB' } },
          { engine: 'quiz', params: { questions: [...HELLO_QUIZ, ...FAMILY_QUIZ, ...DESCRIBE_QUIZ], count: 6 } },
        ],
      },
    },
  ],
};
