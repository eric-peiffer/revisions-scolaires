// Anglais – Unit 5 : Arts, likes and feelings (axe « Arts et expression des sentiments »).
// Feelings (How are you? / I feel…), music and instruments, art and films, opinions (I think it's… because…),
// I'd like to / I want to, be + -ing (present continuous), must / mustn't, invitations.
import { classification } from '../classify.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const E = (e) => '<span class="emoji-big">' + e + '</span>';
const L = (say, choices, explain) => ({ say, choices, answer: 0, explain });
const M = (a, b, explain) => ({ a, b, explain });
const B = (prompt, answer, extra, explain, alts) => ({ prompt, answer, extra, explain, ...(alts ? { alts } : {}) });
const D = (text, hint, wrong, explain, alts) => ({ text, hint, wrong, explain, ...(alts ? { alts } : {}) });

// ---------- 1. Feelings ----------

const FEELING_PAIRS = [
  M('😀', 'happy', "<b>happy</b> = content, heureux."),
  M('😢', 'sad', "<b>sad</b> = triste."),
  M('😠', 'angry', "<b>angry</b> = en colère."),
  M('😱', 'scared', "<b>scared</b> = qui a peur, effrayé."),
  M('😴', 'tired', "<b>tired</b> = fatigué."),
  M('🤩', 'excited', "<b>excited</b> = tout excité, impatient (faux ami : pas « excité » au sens d'énervé)."),
  M('🥱', 'bored', "<b>bored</b> = qui s'ennuie."),
  M('😲', 'surprised', "<b>surprised</b> = surpris."),
  M('🤒', 'ill', "<b>ill</b> (ou sick) = malade."),
  M('😋', 'hungry', "<b>hungry</b> = qui a faim. Avoir soif = be thirsty."),
  M('😬', 'nervous', "<b>nervous</b> = stressé, anxieux (avant un contrôle par exemple)."),
  M('😌', 'calm', "<b>calm</b> = calme. Le « l » ne se prononce pas : « kaam »."),
];

const FEELING_LISTEN = [
  L("I'm very happy today!", ['😀 Je suis très content aujourd\'hui !', '😢 Je suis très triste aujourd\'hui !', '😀 J\'étais très content hier !', '😴 Je suis très fatigué aujourd\'hui !'],
    "<b>happy</b> = content ; <b>very</b> = très ; <b>today</b> = aujourd'hui."),
  L("I feel tired.", ['😴 Je me sens fatigué.', '🥱 Je m\'ennuie.', '😠 Je suis en colère.', '🤒 Je suis malade.'],
    "<b>I feel</b> = je me sens ; <b>tired</b> = fatigué."),
  L("She's scared of spiders.", ['🕷️ Elle a peur des araignées.', '🕷️ Il a peur des araignées.', '🕷️ Elle adore les araignées.', '🐍 Elle a peur des serpents.'],
    "<b>be scared of</b> = avoir peur de ; <b>spiders</b> = araignées."),
  L("He's angry because he lost the match.", ['😠 Il est en colère parce qu\'il a perdu le match.', '😀 Il est content parce qu\'il a gagné le match.', '😢 Il est triste parce qu\'il est malade.', '😠 Elle est en colère contre son frère.'],
    "<b>angry</b> = en colère ; <b>because</b> = parce que ; <b>lost</b> = passé de lose (perdre)."),
  L("I'm bored. There's nothing to do!", ['🥱 Je m\'ennuie. Il n\'y a rien à faire !', '😴 Je suis fatigué. Je vais me coucher !', '🤩 Je suis impatient. Vivement demain !', '😢 Je suis triste. Mon chat est malade !'],
    "<b>bored</b> = qui s'ennuie ; <b>nothing</b> = rien."),
  L("We're excited about the holidays!", ['🤩 On a hâte d\'être en vacances !', '😢 On est tristes, les vacances sont finies !', '😬 On a peur de la rentrée !', '🥱 On s\'ennuie pendant les vacances !'],
    "<b>excited about</b> = impatient, tout excité à l'idée de. <b>holidays</b> = vacances (US : vacation)."),
  L("How are you? – Not very well, I'm ill.", ['🤒 Comment vas-tu ? – Pas très bien, je suis malade.', '🙂 Comment vas-tu ? – Très bien, merci.', '🤒 Où es-tu ? – À l\'hôpital.', '😴 Comment vas-tu ? – Je suis fatigué.'],
    "<b>Not very well</b> = pas très bien ; <b>ill</b> = malade."),
  L("Don't be sad! Cheer up!", ['😢➡️😀 Ne sois pas triste ! Allez, courage !', '😠 Ne sois pas en colère ! Calme-toi !', '😱 N\'aie pas peur ! Sois courageux !', '😴 Ne dors pas ! Réveille-toi !'],
    "<b>Don't be sad</b> = ne sois pas triste. <b>Cheer up!</b> sert à remonter le moral : « Allez, courage ! »"),
];

const FEELING_QUIZ = [
  Q(E('😢') + "How does he feel?", ["He's sad.", "He's happy.", "He's angry.", "He's hungry."],
    "Les larmes montrent qu'il est <b>sad</b> (triste)."),
  Q(E('😠') + "How does she feel?", ["She's angry.", "She's scared.", "She's tired.", "She's bored."],
    "Sourcils froncés, visage rouge : elle est <b>angry</b> (en colère)."),
  Q("Tu as un contrôle de maths et tu te sens stressé. Tu dis…", ["I'm nervous.", "I'm hungry.", "I'm bored.", "I'm calm and sleepy."],
    "Avant un contrôle, on se sent souvent <b>nervous</b> (stressé)."),
  Q("Le film est très long et pas intéressant. Tu es…", ["bored", "excited", "scared", "surprised"],
    "Quand on s'ennuie : <b>I'm bored</b>."),
  Q("Tu as vraiment hâte de fêter ton anniversaire demain ! Tu es…", ["excited", "bored", "angry", "sad"],
    "Impatient et tout content : <b>excited</b>."),
  Q("Complète : « I … happy because it's Saturday! »", ["feel", "feels", "am feel", "have"],
    "Avec I : <b>I feel</b> (sans -s). Avec he / she : he feels."),
];

// ---------- 2. Music, art, films and opinions ----------

const ARTS_QUIZ = [
  Q(E('🎸') + "What is it?", ["a guitar", "a violin", "a piano", "a drum"],
    "<b>guitar</b> = une guitare. On dit : I play <b>the</b> guitar."),
  Q(E('🎻') + "What is it?", ["a violin", "a guitar", "a trumpet", "a flute"],
    "<b>violin</b> = un violon."),
  Q(E('🥁') + "What is it?", ["a drum", "a piano", "a trumpet", "a harp"],
    "<b>drum</b> = un tambour ; une batterie = <b>drums</b>."),
  Q(E('🎺') + "What is it?", ["a trumpet", "a flute", "a violin", "a guitar"],
    "<b>trumpet</b> = une trompette."),
  Q(E('🎹') + "What is it?", ["a keyboard", "a computer", "a drum", "a violin"],
    "<b>keyboard</b> = un clavier (de piano ou d'ordinateur)."),
  Q("Quelqu'un qui peint des tableaux est…", ["a painter", "a singer", "a dancer", "an actor"],
    "<b>paint</b> = peindre → <b>a painter</b> = un peintre. sing → singer, dance → dancer."),
  Q("« Je trouve que ce film est génial parce que c'est drôle. »", ["I think this film is great because it's funny.", "I think this film is great because it's boring.", "I think this film is awful because it's funny.", "I think this film is great why it's funny."],
    "<b>I think</b> = je pense / je trouve ; <b>because</b> = parce que ; <b>funny</b> = drôle."),
  Q("Quel mot donne une opinion <b>négative</b> ?", ["awful", "great", "amazing", "beautiful"],
    "<b>awful</b> = affreux, nul. Les autres sont positifs."),
  Q("« Un film d'horreur » se dit…", ["a horror film", "a film horror", "a horror's film", "an horror film"],
    "Le mot qui précise va <b>avant</b> : a horror film (US : movie). Le « h » se prononce : <b>a</b> horror."),
  Q("« Pourquoi aimes-tu ce tableau ? »", ["Why do you like this painting?", "Why you like this painting?", "Where do you like this painting?", "Why does you like this painting?"],
    "<b>Why</b> = pourquoi, puis <b>do you</b> + verbe. On répond avec <b>because</b>."),
  Q("🎤 <b>The Beatles</b> are a famous band from…", ["Liverpool", "Paris", "Sydney", "New York"],
    "<b>The Beatles</b>, le groupe le plus célèbre des années 1960, viennent de <b>Liverpool</b>, en Angleterre."),
  Q("🎭 <b>The Globe</b>, in London, is Shakespeare's…", ["theatre", "school", "castle", "museum"],
    "Le <b>Globe</b> est un <b>théâtre</b> rond de Londres, reconstruit sur le modèle de celui où l'on jouait les pièces de Shakespeare."),
  Q("✍️ <b>Romeo and Juliet</b> is a famous play by…", ["William Shakespeare", "J.K. Rowling", "Beatrix Potter", "Banksy"],
    "<b>Roméo et Juliette</b> est une pièce de théâtre (a play) de <b>William Shakespeare</b>, le plus célèbre auteur anglais."),
  Q("⚡ <b>Harry Potter</b> was written by…", ["J.K. Rowling", "William Shakespeare", "David Hockney", "The Beatles"],
    "Les livres <b>Harry Potter</b> ont été écrits par la Britannique <b>J.K. Rowling</b>. Harry va à l'école de sorcellerie Hogwarts."),
  Q("🐇 <b>Peter Rabbit</b> wears a blue jacket. Who created him?", ["Beatrix Potter", "J.K. Rowling", "Banksy", "Shakespeare"],
    "<b>Peter Rabbit</b>, le petit lapin à la veste bleue, a été inventé et dessiné par <b>Beatrix Potter</b>, une autrice anglaise."),
  Q("🏊 In <b>A Bigger Splash</b>, David Hockney painted a splash in…", ["a swimming pool", "the sea", "a bath", "a lake in Scotland"],
    "Le peintre anglais <b>David Hockney</b> a peint une <b>piscine</b> (swimming pool) en Californie. On ne voit pas le plongeur, seulement l'éclaboussure qu'il a faite (splash)."),
  Q("🖌️ <b>Banksy</b> paints pictures on walls in the street. It's…", ["street art", "a horror film", "a pop song", "a fairy tale"],
    "<b>Banksy</b> fait du <b>street art</b> (art de rue) sur les murs, à Bristol et ailleurs. Personne ne connaît officiellement sa vraie identité !"),
];

const OPINION_BINS = [
  { id: 'pos', label: "J'aime", icon: '👍' },
  { id: 'neg', label: "Je n'aime pas", icon: '👎' },
];

const OPINION_ITEMS = [
  { label: "It's amazing!", icon: '🤩', bin: 'pos', explain: "<b>amazing</b> = génial, incroyable." },
  { label: "It's beautiful.", icon: '🖼️', bin: 'pos', explain: "<b>beautiful</b> = beau, magnifique." },
  { label: 'I think it\'s great.', icon: '👏', bin: 'pos', explain: "<b>great</b> = super, génial." },
  { label: 'I love this song!', icon: '🎵', bin: 'pos', explain: "<b>I love</b> = j'adore." },
  { label: "It's really funny.", icon: '😂', bin: 'pos', explain: "<b>funny</b> = drôle." },
  { label: 'My favourite band!', icon: '🎤', bin: 'pos', explain: "<b>favourite</b> = préféré ; <b>band</b> = groupe de musique." },
  { label: "It's boring.", icon: '🥱', bin: 'neg', explain: "<b>boring</b> = ennuyeux (bored = qui s'ennuie)." },
  { label: "It's awful!", icon: '🤢', bin: 'neg', explain: "<b>awful</b> = affreux, horrible." },
  { label: "I don't like rap.", icon: '🎧', bin: 'neg', explain: "<b>I don't like</b> = je n'aime pas." },
  { label: 'I think it\'s ugly.', icon: '😖', bin: 'neg', explain: "<b>ugly</b> = laid, moche." },
  { label: "It's too long.", icon: '⏳', bin: 'neg', explain: "<b>too long</b> = trop long." },
  { label: 'I hate horror films.', icon: '🧟', bin: 'neg', explain: "<b>I hate</b> = je déteste." },
];

// ---------- 3. What are you doing? (be + -ing) ----------

const DOING_BUILDER = [
  B("Au téléphone, tu demandes ce que fait ton amie en ce moment : « Qu’est-ce que tu fais ? »", "What are you doing?", ['do', 'is'],
    "Pour une action <b>en ce moment</b> : be + verbe en <b>-ing</b> → What are you doing?"),
  B("On te demande ce que tu fais en ce moment. Réponds en anglais : « Je peins un tableau. »", "I am painting a picture.", ['paint', "I'm"],
    "En ce moment : <b>I am</b> + verbe en <b>-ing</b> (painting).", ["I'm painting a picture."]),
  B("Décris ce que fait la fille que tu entends en ce moment : « Elle chante une chanson. »", "She is singing a song.", ['sing', 'are'],
    "Avec she : <b>is</b> + singing. C'est en train de se passer."),
  B("Décris ce que font tes amis en ce moment : « Ils regardent un film. »", "They are watching a film.", ['is', 'watch'],
    "Avec they : <b>are</b> + watching. (US : a movie)"),
  B("On croit que vous êtes en train de danser. Détrompe ton interlocuteur : « Nous ne dansons pas. »", "We are not dancing.", ['don\'t', 'dance'],
    "Négation : be + <b>not</b> + verbe en -ing."),
  B("Traduis : Est-ce qu'il est en train de jouer de la batterie ?", "Is he playing the drums?", ['Does', 'play'],
    "Question au présent en -ing : on inverse → <b>Is he</b> playing…?"),
  B("Traduis : Je voudrais aller au cinéma.", "I would like to go to the cinema.", ['going', 'want'],
    "<b>I would like to</b> (I'd like to) + verbe = je voudrais. C'est poli."),
  B("Traduis : Je veux apprendre la guitare.", "I want to learn the guitar.", ['learning', 'like'],
    "<b>I want to</b> + verbe = je veux."),
];

const DOING_DICTEE = [
  D("Look! The baby is [sleeping].", "dormir, en ce moment", ["sleep", "sleeps", "slepping"],
    "En ce moment : is + <b>sleeping</b>."),
  D("We [are] listening to music.", "être, avec we", ["is", "am", "do"],
    "Avec we : <b>are</b> + verbe en -ing."),
  D("I'm [writing] a poem.", "écrire, en -ing", ["writeing", "writting", "write"],
    "write perd son « e » : <b>writing</b> (un seul « t »)."),
  D("Tom is [swimming] in the lake.", "nager, en -ing", ["swiming", "swims", "swim"],
    "swim → <b>swimming</b> : on double le « m »."),
  D("[Is] your sister drawing?", "question avec your sister", ["Does", "Are", "Do"],
    "Question : <b>Is</b> + sujet singulier + verbe en -ing."),
  D("My parents are [dancing] in the kitchen.", "danser, en -ing", ["danceing", "dance", "dancinng"],
    "dance perd son « e » : <b>dancing</b>."),
  D("I'd like [to] visit a museum.", "petit mot après « I'd like »", ["for", "at", "of"],
    "<b>I'd like to</b> + verbe = je voudrais."),
];

// ---------- 4. Rules and invitations ----------

const RULE_CARDS = [
  { label: 'You must speak quietly in the rooms.', good: true, explain: "« Speak quietly » veut dire parler doucement. <b>Must</b> indique que le règlement l’exige." },
  { label: 'You mustn’t touch the paintings.', good: true, explain: "<b>Mustn’t</b> marque une interdiction : le règlement dit de ne pas toucher les tableaux." },
  { label: 'You mustn’t eat in the rooms.', good: true, explain: "Manger est interdit dans les salles : <b>mustn’t eat</b>." },
  { label: 'You mustn’t use the flash.', good: true, explain: "Le règlement interdit le flash. <b>Mustn’t</b> veut dire « il ne faut pas »." },
  { label: 'You must leave your snack outside the rooms.', good: true, explain: "« Leave your snack outside » veut dire laisser ton goûter dehors : c’est compatible avec l’interdiction de manger dans les salles." },
  { label: 'You must walk, not run.', good: true, explain: "Le règlement exige de marcher : <b>must walk</b>." },
  { label: 'You must run in the rooms.', good: false, explain: "« Must run » demande de courir. Le règlement exige au contraire de marcher." },
  { label: 'You must put your hand on the statue.', good: false, explain: "Poser la main sur la statue, c’est toucher une œuvre. Le règlement dit de ne pas le faire." },
  { label: 'You must speak loudly.', good: false, explain: "« Loudly » veut dire fort. Il faut au contraire parler doucement : <b>speak quietly</b>." },
  { label: 'You must touch the paintings.', good: false, explain: "« Must touch » donne un ordre. Le règlement interdit le geste : <b>you mustn’t touch</b>." },
  { label: 'You must eat ice cream in the rooms.', good: false, explain: "« Must eat » demande de manger, mais c’est interdit dans ces salles." },
  { label: 'You can use the flash if the room is dark.', good: false, explain: "« Can » donne une permission. Le règlement ne prévoit pas d’exception pour une salle sombre." },
];
const museumRules = 'Dans les salles, parle doucement, marche, ne touche pas les œuvres, ne mange pas et n’utilise pas le flash.';
const rulesSort = {
  ...classification(`${museumRules} Classe les phrases selon ce règlement.`, RULE_CARDS, 8, 'Respecte le règlement', 'Ne respecte pas le règlement'),
  questionPrompt: `${museumRules}<br>Cette phrase est-elle compatible avec le règlement ?`,
};

const INVITE_QUIZ = [
  Q("« Tu veux venir à ma fête ? »", ["Do you want to come to my party?", "Do you want come to my party?", "Are you want to come to my party?", "You want to come at my party?"],
    "<b>Do you want to</b> + verbe…? = tu veux… ?"),
  Q("Tu acceptes l'invitation avec plaisir :", ["Yes, I'd love to!", "Sorry, I can't.", "No, I don't.", "Yes, I'm love."],
    "<b>Yes, I'd love to!</b> = oui, avec plaisir !"),
  Q("Tu refuses poliment :", ["Sorry, I can't. I'm busy.", "No! I don't want!", "Yes, I'd love to!", "I'm sorry, I can."],
    "<b>Sorry, I can't</b> = désolé, je ne peux pas. <b>busy</b> = occupé."),
  Q("Complète : « You … talk on the phone at the cinema. » (interdit)", ["mustn't", "must", "can", "want"],
    "Interdiction : <b>mustn't</b> + verbe."),
  Q("Complète : « You … wear a helmet on your bike. » (obligation)", ["must", "mustn't", "don't", "aren't"],
    "Obligation : <b>must</b> + verbe. helmet = casque."),
  Q("Complète : « She must … her homework. »", ["do", "does", "doing", "to do"],
    "Après <b>must</b>, verbe seul : must do (jamais de -s, jamais to)."),
  Q("« Let's go to the concert! » veut dire…", ["Allons au concert !", "Je suis allé au concert.", "Il va au concert.", "Je n'aime pas les concerts."],
    "<b>Let's</b> + verbe = faisons… ! C'est une proposition."),
  Q("Complète : « What … you doing? – I'm drawing. »", ["are", "do", "is", "does"],
    "Avec you et un verbe en -ing : <b>What are you doing?</b>"),
];

const ARTS_DOCS = [
  {
    title: 'In a London gallery: A Bigger Splash',
    source: 'Tate, notice A Bigger Splash, David Hockney, 1967.',
    text: 'David Hockney is an English painter. <i>A Bigger Splash</i> shows a pool in California. There is a big splash, but we can’t see a swimmer. The painting belongs to Tate in London. <a href="https://www.tate.org.uk/art/artworks/hockney-a-bigger-splash-t03254" target="_blank" rel="noopener noreferrer">Voir le tableau chez Tate (en ligne)</a>.',
    questions: [
      Q('What can you see in the picture?', ['A pool and a splash', 'A swimmer in London', 'A guitar and a train'], 'Le tableau montre la piscine et l’éclaboussure, sans la personne qui a plongé.'),
      Q('Is the pool in London?', ['No, it is in California', 'Yes, it is in London', 'No, it is in Jamaica'], 'La piscine représentée se trouve en Californie ; le tableau appartient à un musée londonien.'),
      Q('Quelle phrase exprime une réaction à ce tableau ?', ['I like the bright colours', 'I can play the drums', 'Tate is in California'], '« I like the bright colours » donne un avis sur les couleurs vives du tableau.'),
    ],
  },
  {
    title: 'A song from Liverpool: Yellow Submarine',
    source: 'The Beatles, site officiel, notice Yellow Submarine.',
    text: 'The Beatles are a band from Liverpool, England. In the 1966 song <i>Yellow Submarine</i>, the singer tells a story about life in a submarine. The group sings the chorus together. <a href="https://www.thebeatles.com/yellow-submarine" target="_blank" rel="noopener noreferrer">Accéder à l’écoute depuis le site officiel (en ligne)</a>.',
    questions: [
      Q('What is Yellow Submarine in this text?', ['A song', 'A painting', 'A museum'], 'Le texte présente la chanson sortie en 1966. Il existe aussi un film portant ce titre.'),
      Q('Where are The Beatles from?', ['Liverpool', 'California', 'Dublin'], 'Liverpool est la ville anglaise d’origine du groupe.'),
      Q('Qu’est-ce que les voix chantent ensemble ?', ['The chorus', 'The title of the painting', 'The museum rules'], '« Chorus » désigne ici le refrain.'),
    ],
  },
];

export default {
  id: 'en-ch5',
  subject: 'anglais',
  title: 'Unit 5 – Arts, likes and feelings',
  short: 'Unit 5',
  detail: 'À deux : l’un présente le tableau de Hockney, l’autre la chanson des Beatles. Demandez « Do you like it? Why? » et justifiez vos avis en anglais par un détail vu ou entendu. Hors ligne, appuyez-vous sur les descriptions. Puis transmettez en français à un camarade le titre, le type d’œuvre et l’avis de votre partenaire.',
  lessons: [
    {
      id: '6e-en5-feelings', title: 'How do you feel?', icon: 'user', engine: 'mix', topic: 'Les sentiments',
      params: {
        parts: [
          { engine: 'memory', params: { pairs: FEELING_PAIRS, perGame: 6, prompt: 'Associe chaque émoji à son sentiment !' } },
          { engine: 'listen', params: { items: FEELING_LISTEN, count: 4, lang: 'en-GB', audioFirst: true } },
          { engine: 'quiz', params: { questions: FEELING_QUIZ, count: 3 } },
        ],
      },
    },
    {
      id: '6e-en5-arts', title: 'Music, art & films', icon: 'music', engine: 'mix', topic: 'Arts et opinions',
      params: {
        parts: [
          { engine: 'quiz', params: { questions: ARTS_QUIZ, count: 6 } },
          { engine: 'doc', params: { docs: ARTS_DOCS, count: 2 } },
          { engine: 'sort', params: { bins: OPINION_BINS, items: OPINION_ITEMS, perRound: 6, prompt: 'Avis positif ou négatif ? Range chaque phrase.' } },
        ],
      },
    },
    {
      id: '6e-en5-doing', title: 'What are you doing?', icon: 'pen', engine: 'mix', topic: 'Be + -ing, I want to / I\'d like to',
      params: {
        parts: [
          { engine: 'builder', params: { items: DOING_BUILDER, count: 4, lang: 'en-GB' } },
          { engine: 'dictee', params: { items: DOING_DICTEE, count: 4, lang: 'en-GB', accents: false } },
        ],
      },
    },
    {
      id: '6e-en5-rules', title: 'Rules & invitations', icon: 'file', engine: 'mix', topic: 'Must / mustn\'t et invitations',
      params: {
        parts: [
          { engine: 'sort', params: rulesSort },
          { engine: 'quiz', params: { questions: INVITE_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: '6e-en5-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Arts, likes and feelings (révision)', boss: true,
      params: {
        parts: [
          { engine: 'listen', params: { items: FEELING_LISTEN, count: 3, lang: 'en-GB', audioFirst: true } },
          { engine: 'builder', params: { items: DOING_BUILDER, count: 3, lang: 'en-GB' } },
          { engine: 'quiz', params: { questions: [...FEELING_QUIZ, ...ARTS_QUIZ, ...INVITE_QUIZ], count: 6 } },
        ],
      },
    },
  ],
};
