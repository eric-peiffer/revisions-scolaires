import { chapter, listenLesson, oralItems } from './activites.js';

const SALUTATIONS = oralItems(
  ['Que fait la personne ?',
    ['👋 Dire bonjour', ['Hello!', 'Hi!', 'Good morning!', 'Hello, Sam!'], 'On dit « Hello! » ou « Hi! » pour saluer. « Good morning! », c’est le bonjour du matin.'],
    ['👋 Dire au revoir', ['Goodbye!', 'Bye!', 'Bye-bye!', 'Goodbye, Ruby!'], 'Quand tu t’en vas, dis « Bye! » ou « Goodbye! ».'],
    ['🙏 Dire merci', ['Thank you!', 'Thanks!', 'Thank you, Jack!'], '« Thank you! » et « Thanks! » veulent dire « Merci ! ».'],
  ],
  ['Que fait la personne ?',
    ['Demande le prénom', ["What's your name?", "What's your first name?", 'And your name?'], 'On te demande ton prénom. Joue la scène à deux : « What’s your name? » — « I’m… ».'],
    ['Dit son prénom', ["I'm Mia.", "My name is Jack.", "I'm Sam."], 'Pour te présenter, dis « I’m… » ou « My name is… », puis ton prénom.'],
    ['Dit « Enchanté ! »', ['Nice to meet you!'], '« Nice to meet you! », c’est « Enchanté ! ». Dis-le en imaginant que tu rencontres quelqu’un.'],
  ],
  ['Que dit la personne ?',
    ['Où habites-tu ?', ['Where do you live?', 'And where do you live?'], '« Where do you live? » : « Où habites-tu ? » À deux, pose la question, puis réponds « I live in… ».'],
    ['J’habite à Londres', ['I live in London.', 'I live in London with my family.'], '« I live in… » : « J’habite à… ». « London », c’est Londres, au Royaume-Uni.'],
    ['J’habite à Paris', ['I live in Paris.', 'I live in Paris with my family.'], '« I live in Paris. » : « J’habite à Paris. »'],
  ],
);

const AGE = oralItems(
  ['Quel âge entends-tu ?',
    ['🎂 6 ans', ["I'm six.", "I'm six years old.", 'My brother is six.'], '« Six » veut dire 6. « I’m six. » : « J’ai 6 ans. »'],
    ['🎂 7 ans', ["I'm seven.", "I'm seven years old.", 'My sister is seven.'], '« Seven » veut dire 7. « I’m seven. » : « J’ai 7 ans. »'],
    ['🎂 8 ans', ["I'm eight.", "I'm eight years old.", 'My friend is eight.'], '« Eight » veut dire 8. « I’m eight. » : « J’ai 8 ans. »'],
    ['🎂 9 ans', ["I'm nine.", "I'm nine years old.", 'My sister is nine.'], '« Nine » veut dire 9. « I’m nine. » : « J’ai 9 ans. »'],
  ],
  ['Que dit la personne ?',
    ['Quel âge as-tu ?', ['How old are you?', 'And how old are you?'], '« How old are you? » : « Quel âge as-tu ? » Demande à quelqu’un de te répondre avec « I’m… ».'],
    ['Quel est ton prénom ?', ["And what's your name?", 'Your name, please?'], '« What’s your name? » : « Comment tu t’appelles ? »'],
    ['Joyeux anniversaire !', ['Happy birthday!', 'Happy birthday, Mia!'], '« Happy birthday! » : « Joyeux anniversaire ! » Essaie de le dire comme si tu souhaitais un anniversaire.'],
  ],
);

const HUMEUR = oralItems(
  ['Quel visage correspond à la phrase ?',
    ['😀 Content', ["I'm happy.", "Today I'm happy.", "I'm very happy.", 'My friend is happy.'], '« Happy » veut dire « content ». Pour dire que tu es content, dis « I’m happy. ».'],
    ['😢 Triste', ["I'm sad.", "Today I'm sad.", "I'm very sad.", 'My friend is sad.'], '« Sad » veut dire « triste ».'],
    ['😴 Fatigué', ["I'm tired.", "Today I'm tired.", "I'm very tired.", 'My friend is tired.'], '« Tired » veut dire « fatigué ».'],
    ['😠 Fâché', ["I'm angry.", "Today I'm angry.", "I'm very angry.", 'My friend is angry.'], '« Angry » veut dire « fâché ».'],
  ],
  ['Que dit la personne ?',
    ['Comment ça va ?', ['How are you?', 'How are you today?'], 'Dis « How are you? » pour demander « Comment ça va ? ».'],
    ['Ça va bien', ["I'm fine.", "I'm fine, thank you."], 'À deux, essayez : « How are you? » — « I’m fine, thank you. ».'],
    ['Pas très bien', ['Not very well, thanks.', "I'm not very well."], '« Not very well » veut dire « pas très bien ».'],
  ],
);

const FAMILLE = oralItems(['De qui la personne parle-t-elle dans sa famille ?',
  ['Ma sœur', ['My sister.', 'This is my sister.', 'Hello! This is my sister.', "My sister's name is Lucy."], '« My sister » veut dire « ma sœur ».'],
  ['Mon frère', ['My brother.', 'This is my brother.', 'Hi! This is my brother.', "My brother's name is Sam."], '« My brother » veut dire « mon frère ».'],
  ['Ma maman', ['My mum.', 'This is my mum.', 'Look! This is my mum.', "My mum's name is Anna."], 'En anglais britannique, « mum » veut dire « maman ».'],
  ['Mon papa', ['My dad.', 'This is my dad.', 'Come and meet my dad!', "My dad's name is Tom."], '« My dad » veut dire « mon papa ».'],
]);

export default chapter('enfant', 'Bonjour, c’est moi !', 'L’enfant', 'user', [
  listenLesson('salutations', 'Dire bonjour et se présenter', 'chat', SALUTATIONS),
  listenLesson('age', 'Quel âge as-tu ?', 'calendar', AGE),
  listenLesson('humeur', 'Comment te sens-tu ?', 'heart', HUMEUR),
  listenLesson('famille', 'Présenter sa famille', 'group', FAMILLE),
]);
