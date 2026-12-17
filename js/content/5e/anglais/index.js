import { hasRecording } from '../../../speech.js';
import { chapter, lesson, question } from '../outils.js';

const subject = 'anglais';
const language = 'en-GB';

function reading(id, title, source, text, questions) {
  return lesson(`en-${id}-lecture`, 'Lire et comprendre', 'file', 'doc', {
    docs: [{ title, source, text: `<span lang="${language}">${text}</span>`, questions }],
  });
}

function sentences(id, items) {
  return lesson(`en-${id}-phrases`, 'Construire des phrases', 'chat', 'builder', {
    items: items.map(([prompt, answer, explain, wrong]) => ({
      prompt, answer, explain, recall: question(prompt, answer, wrong, explain),
    })),
  });
}

const routineClips = [
  [
    "I get up at seven o'clock.", 'À quelle heure la personne qui parle se lève-t-elle ?',
    'À 7 h', ['À 6 h', 'À 7 h 30'],
    '« Get up » veut dire se lever ; « seven o’clock » désigne sept heures pile.',
  ],
  [
    'I have breakfast at half past seven.', 'À quelle heure la personne qui parle prend-elle son petit déjeuner ?',
    'À 7 h 30', ['À 6 h 30', 'À 7 h 15'],
    '« Half past seven » désigne une demi-heure après sept heures, donc 7 h 30.',
  ],
  [
    'He goes to school by bus.', 'Comment le garçon va-t-il à l’école ?',
    'En bus', ['À vélo', 'À pied'],
    '« By bus » indique le moyen de transport. À pied se dit « on foot ».',
  ],
  [
    "It's windy today.", 'Quel temps fait-il aujourd’hui ?',
    'Il y a du vent', ['Il neige', 'Il fait chaud'],
    '« Wind » signifie vent ; « windy » signifie qu’il y a du vent.',
  ],
].map(([say, ask, correct, wrong, explain]) => ({
  say,
  ask,
  choices: [correct, ...wrong],
  answer: 0,
  explain,
  written: question(`${ask}<br><b lang="${language}">${say}</b>`, correct, wrong, explain),
}));

// The listen engine can use system voices; only enable it for verified recordings.
const recordedRoutine = routineClips.every(({ say }) => hasRecording(say, language));
const routinePractice = recordedRoutine
  ? lesson('en-quotidien-reperes', 'Écouter : heures, trajet et météo', 'sound', 'listen', {
    items: routineClips, count: routineClips.length, lang: language,
  })
  : lesson('en-quotidien-reperes', 'Lire : heures, trajet et météo', 'file', 'quiz', {
    questions: routineClips.map(({ written }) => written), count: routineClips.length,
  });

export default [
  chapter(subject, 'en-portraits', 'Portraits – Anglais LVA (A2)', 'Portraits', [
    reading('portraits', 'Beatrix Potter: a portrait', 'D’après le Victoria and Albert Museum : Beatrix Potter.', `
      Beatrix Potter was born in London in 1866. As a child, she loved drawing animals.
      She wrote and illustrated <i>The Tale of Peter Rabbit</i>. Later, she lived on a farm in the Lake District.
    `, [
      question('Where was Beatrix Potter born?', 'In London', ['On a farm', 'In the Lake District'],
        '« Was born » signifie « est née ». La ferme est un lieu où elle a vécu plus tard : « later ».'),
      question('What did she love doing as a child?', 'Drawing animals', ['Reading maps', 'Playing football'],
        '« As a child » situe le souvenir dans l’enfance ; « drawing animals » = dessiner des animaux.'),
      question('What two things did she do for <i>The Tale of Peter Rabbit</i>?', 'She wrote and illustrated it',
        ['She read and translated it', 'She bought and sold it'],
        'Le texte associe « wrote » (a écrit) et « illustrated » (a illustré).'),
    ]),
    sentences('portraits', [
      ['Traduis : Je dessine des animaux.', 'I draw animals.', 'Au présent simple, avec « I », on utilise la base « draw ».', ['I draws animals.', 'I draw portraits.']],
      ['Traduis avec « has got » : Elle a les cheveux bouclés.', 'She has got curly hair.', 'On dit « has got » avec « she » ; « curly » se place avant « hair ».', ['She has got hair curly.', 'She have got curly hair.']],
      ['Traduis : Il est né à Londres.', 'He was born in London.', '« Was born » signifie « est né » ; devant une ville, on met « in ».', ['He were born in London.', 'He was born on London.']],
    ]),
  ], 'Le parcours de l’application est l’anglais en LVA (cible A2) et propose des activités sur les six axes. À deux : présente ton autoportrait en trois phrases, puis réponds à une question sur tes goûts.'),

  chapter(subject, 'en-quotidien', 'A day in Edinburgh', 'Quotidien', [
    reading('quotidien', 'A message from Edinburgh', 'Message fictif.', `
      Hi! I’m Aisha. I live in Edinburgh, in Scotland. I usually walk to school.
      In winter, it is still dark when I leave home. In summer, I sometimes go to the park after dinner because it is still light.
    `, [
      question('How does Aisha usually get to school?', 'She walks', ['She takes the bus', 'She cycles'],
        '« Usually » = habituellement. Le verbe « walk » indique qu’elle y va à pied.'),
      question('When is it still dark as Aisha leaves home?', 'In winter', ['In summer', 'After dinner'],
        '« In winter » annonce la saison ; « still dark » signifie « encore sombre ».'),
      question('Why does she sometimes go to the park after dinner in summer?', 'It is still light',
        ['She has a school lesson there', 'It is always raining'],
        '« Because » introduit la raison : « it is still light » signifie qu’il fait encore jour.'),
    ]),
    sentences('quotidien', [
      ['Traduis : Le bus part à huit heures.', 'The bus leaves at eight.', '« At » introduit une heure ; « leave » prend un « s » avec « the bus ».', ['The bus leave at eight.', 'The bus leaves on eight.']],
      ['Traduis : Il pleut en automne.', 'It rains in autumn.', '« Autumn » est le mot courant en anglais britannique ; on dit « in » pour une saison.', ['It rain in autumn.', 'It rains at autumn.']],
      ['Traduis : La bibliothèque est près du parc.', 'The library is near the park.', '« Near » introduit ce qui est à proximité, ici « the park ».', ['The library is behind the park.', 'The library is far from the park.']],
    ]),
    routinePractice,
  ], 'Compare ton quotidien à celui d’Aisha : note un point commun et une différence. L’activité sur les repères réutilise quatre extraits Emma déjà intégrés ; sans accès aux enregistrements, elle se fait à l’écrit.'),

  chapter(subject, 'en-ecole-loisirs', 'After-school clubs', 'École et loisirs', [
    reading('ecole-loisirs', 'Clubs at a school in Manchester', 'Affiche fictive.', `
      <b>Monday:</b> Drama club, 3.30 p.m., school hall. Practise a short play with your friends.<br>
      <b>Wednesday:</b> Football club, 4 p.m., sports field. Bring your trainers.<br>
      <b>Thursday:</b> Art club, 3.30 p.m., room 12. You can borrow pencils and paper.
    `, [
      question('Where should you go for the drama club?', 'To the school hall', ['To room 12', 'To the sports field'],
        'La ligne du lundi associe « Drama club » (club de théâtre) à « school hall » (salle polyvalente).'),
      question('What do you need to bring on Wednesday?', 'Trainers', ['Pencils', 'Paper'],
        '« Bring » veut dire apporter ; « trainers » désigne des chaussures de sport en anglais britannique.'),
      question('You’ve forgotten your pencils. Which club can lend you some?', 'The art club', ['The drama club', 'The football club'],
        '« You can borrow » signifie « tu peux emprunter » ; l’affiche cite des crayons et du papier.'),
    ]),
    sentences('ecole-loisirs', [
      ['Traduis : J’aimerais rejoindre le club.', 'I would like to join the club.', '« Would like to » suivi du verbe exprime poliment un souhait.', ['I would like joining the club.', 'I like joining the club.']],
      ['Traduis : Pouvons-nous emprunter des crayons ?', 'Can we borrow pencils?', 'Dans cette question, « can » passe devant « we » et le verbe « borrow » reste à la base.', ['Can we to borrow pencils?', 'Can we lend pencils?']],
      ['Traduis : Tu dois apporter tes chaussures de sport.', 'You must bring your trainers.', 'Après « must », on met directement le verbe : « bring ».', ['You must to bring your trainers.', 'You can bring your trainers.']],
    ]),
  ], 'Avec un partenaire : choisis un club, demande à quelle heure il commence et dis pourquoi il t’intéresse.'),

  chapter(subject, 'en-reel-imaginaire', 'Jack and the Beanstalk', 'Réel et imaginaire', [
    reading('reel-imaginaire', 'A market and a castle', 'Adaptation du conte anglais Jack and the Beanstalk.', `
      Jack went to the market to sell a cow. On the way, he met a man who gave him magic beans for the cow.
      Jack’s mother was angry and threw the beans out of the window. The next morning, Jack climbed a huge beanstalk and saw a castle in the clouds.
    `, [
      question('Why did Jack go to the market?', 'To sell a cow', ['To buy a castle', 'To find his mother'],
        '« To sell a cow » indique le but de son déplacement ; « sell » signifie vendre.'),
      question('What did Jack’s mother do with the beans?', 'She threw them out of the window', ['She cooked them', 'She took them to the market'],
        '« Threw » est le passé de « throw » : elle les a jetés par la fenêtre.'),
      question('Which detail shows that the story enters a world of magic?', 'A castle stands in the clouds',
        ['Jack walks to the market', 'Jack’s mother is angry'],
        'Le château dans les nuages appartient au monde merveilleux ; le marché est un lieu ordinaire.'),
    ]),
    sentences('reel-imaginaire', [
      ['Traduis : Jack a rencontré un homme.', 'Jack met a man.', '« Meet » fait « met » au prétérit : on raconte une rencontre passée.', ['Jack meets a man.', 'Jack meeted a man.']],
      ['Traduis : Les haricots étaient magiques.', 'The beans were magic.', 'Avec « beans » au pluriel, le passé de « be » est « were ».', ['The beans was magic.', 'The beans are magic.']],
      ['Traduis : Sa mère n’a pas acheté les haricots.', 'His mother did not buy the beans.', '« Did not » marque déjà le passé ; le verbe qui suit reste « buy ».', ['His mother did not bought the beans.', 'His mother has not sold the beans.']],
    ]),
  ], 'Raconte la suite en deux phrases : qui vit dans le château et que fait Jack en arrivant ?'),

  chapter(subject, 'en-langues-lieux-histoires', 'Two languages in Wales', 'Langues et histoires', [
    reading('langues-lieux-histoires', 'A sign at the station', 'Scène fictive ; d’après la signalétique bilingue de Transport for Wales.', `
      When Tom arrives by train in Cardiff, he sees a sign: <i lang="cy">Caerdydd</i> / Cardiff.
      These are two names for the same city. <i lang="cy">Caerdydd</i> is Welsh; Cardiff is English.
      In Wales, station signs can show place names in both languages.
    `, [
      question('How does Tom arrive in Cardiff?', 'By train', ['By bus', 'By car'],
        'Le texte dit « arrives by train ». « By » introduit ici le moyen de transport.'),
      question('What does the sign tell Tom?', 'The name of one city in two languages',
        ['The names of two cities', 'The time of the next train'],
        '« The same city » = la même ville. Les formes galloise et anglaise désignent Cardiff.'),
      question('What is the Welsh name on the sign?', '<span lang="cy">Caerdydd</span>', ['Cardiff', 'Wales'],
        'La phrase « Caerdydd is Welsh » donne la langue du premier nom. « Wales » est le nom anglais du pays de Galles.'),
    ]),
    sentences('langues-lieux-histoires', [
      ['Traduis : Le panneau est bilingue.', 'The sign is bilingual.', '« Bilingual » signifie que deux langues sont utilisées.', ['The sign is in Welsh only.', 'The sign is in English only.']],
      ['Traduis : Le gallois est une langue.', 'Welsh is a language.', 'On dit « Welsh » sans article pour nommer la langue, et avec une majuscule.', ['The Welsh is a language.', 'Wales is a language.']],
      ['Traduis : Je peux lire les deux noms.', 'I can read both names.', '« Both » signifie « les deux » ; après « can », on met « read » sans « to ».', ['I can to read both names.', 'I can read only one name.']],
    ]),
  ], 'Explique à un visiteur pourquoi l’affiche comporte deux noms. Pense à un lieu que l’on désigne autrement dans une autre langue.'),

  chapter(subject, 'en-royaume-uni', 'The United Kingdom', 'Royaume-Uni', [
    reading('royaume-uni', 'Four destinations in the United Kingdom', 'Parcours fictif ; d’après l’Office for National Statistics, Countries of the UK.', `
      Ella lives in Belfast, in Northern Ireland. Her friend lives in Cardiff, in Wales.
      They plan to visit Edinburgh, in Scotland, in July. Then they want to see London, the capital of England and of the United Kingdom.
      England, Scotland, Wales and Northern Ireland are the four countries of the United Kingdom.
    `, [
      question('Where does Ella live?', 'In Belfast', ['In Cardiff', 'In Edinburgh'],
        '« Lives in » désigne la ville où elle habite. Les autres villes sont celles d’une amie ou d’un voyage.'),
      question('Which place do the friends plan to visit first?', 'Edinburgh', ['London', 'Belfast'],
        '« Then » (ensuite) introduit Londres, après la visite d’Édimbourg.'),
      question('Which list names the four countries of the United Kingdom?', 'England, Scotland, Wales and Northern Ireland',
        ['England, Scotland, Wales and Ireland', 'England, Scotland, London and Northern Ireland'],
        'Le Royaume-Uni comprend l’Angleterre, l’Écosse, le pays de Galles et l’Irlande du Nord. Londres en est la capitale.'),
    ]),
    sentences('royaume-uni', [
      ['Traduis : Cardiff est au pays de Galles.', 'Cardiff is in Wales.', '« Wales » désigne le pays de Galles ; pas besoin d’article devant ce nom en anglais.', ['Cardiff is in the Wales.', 'Cardiff is in Welsh.']],
      ['Traduis : Belfast est en Irlande du Nord.', 'Belfast is in Northern Ireland.', '« Northern Ireland » est le nom anglais de l’Irlande du Nord.', ['Belfast is in the Northern Ireland.', 'Belfast is near Northern Ireland.']],
      ['Traduis : Ils veulent visiter l’Écosse.', 'They want to visit Scotland.', 'Après « want », le verbe s’introduit avec « to » : « want to visit ».', ['They want visit Scotland.', 'They want to visit Scottish.']],
    ]),
  ], 'Axe obligatoire : le Royaume-Uni. Choisis deux destinations du document et propose un itinéraire : « First, … Then, … ».'),
];
