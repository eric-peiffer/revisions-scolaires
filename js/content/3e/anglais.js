// 3e English, LVA: A2 towards B1 (BO n° 31 du 30/07/2020, annexe 3).
// Four common cultural themes: languages, school and society, travel and migration, meeting other cultures.
import { hasRecording } from '../../speech.js';
import { chapter, document, lesson, question, quiz, words } from './outils.js';

const subject = 'anglais';
const language = 'en-GB';

const en = (text) => `<span lang="${language}">${text}</span>`;

// Only recorded Emma clips may be played: the listen engine would otherwise fall back to a system voice.
const directionClips = [
  [
    'Where is the station, please?', 'Tu viens d’arriver dans une ville anglaise. Que demande la voyageuse ?',
    'Où se trouve la gare', ['Où se trouve l’arrêt de bus', 'À quelle heure part le train'],
    '« Station » désigne la gare. « Where is… ? » sert à demander où se trouve un lieu.',
  ],
  [
    'Take the second street on the right.', 'Quel chemin t’indique-t-on ?',
    'La deuxième rue à droite', ['La première rue à gauche', 'La deuxième rue à gauche'],
    '« Second » = deuxième et « on the right » = à droite. À gauche se dit « on the left ».',
  ],
  [
    'The post office is between the bank and the café.', 'Où se trouve la poste ?',
    'Entre la banque et le café', ['En face de la banque', 'À côté de la gare'],
    '« Between… and… » signifie « entre… et… ». « Opposite » voudrait dire « en face de ».',
  ],
  [
    'The bank is next to the cinema.', 'Où se trouve la banque ?',
    'À côté du cinéma', ['Derrière le cinéma', 'Loin du cinéma'],
    '« Next to » signifie « à côté de ». Derrière se dirait « behind ».',
  ],
  [
    'The park is opposite the school.', 'Où se trouve le parc ?',
    'En face de l’école', ['À côté de l’école', 'Dans l’école'],
    '« Opposite » signifie « en face de » : le parc et l’école sont de part et d’autre de la rue.',
  ],
].map(([say, ask, correct, wrong, explain]) => ({
  say,
  ask,
  choices: [correct, ...wrong],
  answer: 0,
  explain,
  written: question(`${ask}<br><b lang="${language}">${say}</b>`, correct, wrong, explain),
}));

const recordedDirections = directionClips.every(({ say }) => hasRecording(say, language));
const directionsPractice = recordedDirections
  ? lesson('en-voyages-orientation', 'Écouter : se repérer en arrivant', 'sound', 'listen', {
    items: directionClips, count: 4, lang: language,
  })
  : lesson('en-voyages-orientation', 'Lire : se repérer en arrivant', 'file', 'quiz', {
    questions: directionClips.map(({ written }) => written), count: 4,
  });

export default [
  chapter(subject, 'en-langages', 'Signs and voices', 'Langages',
    'Anglais LVA : A2 consolidé, premiers pas vers B1 (present perfect, « for / since »). À l’oral : explique à un camarade, en quatre phrases, quelle langue tu aimerais apprendre et pourquoi.', [
      document('en-langages-lecture', 'Lire et comprendre', [{
        title: 'Learning British Sign Language',
        source: 'Portrait fictif ; d’après le British Sign Language Act 2022 (legislation.gov.uk).',
        text: en(`
          Maya is fourteen and lives in Bristol. Her cousin Leo is deaf, so last year Maya started learning
          British Sign Language, or BSL. In 2022, a law recognised BSL as a language of England, Scotland and Wales.
          Maya has learnt about two hundred signs so far. “BSL is not just English with your hands,” she explains.
          “It has its own grammar, and your face is important too.” Next month, she is going to teach ten signs to her class.
        `),
        questions: [
          question('Why did Maya start learning BSL?', 'Because her cousin is deaf',
            ['Because her teacher asked her to', 'Because she moved to Wales'],
            '« So » introduit une conséquence : Leo est sourd (« deaf »), donc Maya a commencé à apprendre la langue des signes.'),
          question('What happened in 2022?', 'A law recognised BSL as a language',
            ['BSL was invented', 'Maya moved to Bristol'],
            '« Recognised » = reconnu. En 2022, une loi a reconnu la BSL comme une langue en Angleterre, en Écosse et au pays de Galles.'),
          question('According to Maya, what is true about BSL?', 'It has its own grammar',
            ['It is English with your hands', 'Only your hands are important'],
            'Maya dit justement que la BSL n’est « pas juste de l’anglais avec les mains » : elle a sa propre grammaire et le visage compte aussi.'),
          question('What is Maya going to do next month?', 'Teach some signs to her class',
            ['Take a BSL exam', 'Visit Leo in Scotland'],
            '« Be going to » exprime un projet déjà décidé : elle va enseigner dix signes à sa classe.'),
        ],
      }]),
      words('en-langages-phrases', 'Construire des phrases', [
        ['Traduis : J’apprends la langue des signes depuis un an.', 'I have been learning sign language for a year.',
          'Action commencée dans le passé et toujours en cours : present perfect en « have been + -ing ». Devant une durée, « depuis » se traduit par « for ».'],
        ['Traduis : Elle a appris deux cents signes jusqu’ici.', 'She has learnt two hundred signs so far.',
          'Le present perfect (« has learnt ») fait un bilan au moment présent ; « so far » = jusqu’ici.'],
        ['Traduis : Mon cousin est sourd.', 'My cousin is deaf.',
          '« Deaf » = sourd. Attention à ne pas confondre avec « death », la mort.'],
        ['Traduis : Ton visage est important aussi.', 'Your face is important too.',
          '« Too » (aussi) se place en fin de phrase en anglais.'],
        ['Traduis : Parles-tu une autre langue ?', 'Do you speak another language?',
          'Au présent simple, la question se construit avec l’auxiliaire « do » placé avant le sujet.'],
      ]),
      quiz('en-langages-grammaire', 'Grammaire et vocabulaire', [
        question('Complète : Maya ___ BSL since last year.', 'has been learning', ['is learning', 'learns'],
          '« Since » donne le point de départ d’une action toujours en cours : on emploie le present perfect, pas le présent.'),
        question('Complète : I ___ Leo for ten years.', 'have known', ['know', 'am knowing'],
          '« Know » est un verbe d’état : pas de forme en -ing. Avec « for » + durée, on utilise le present perfect simple.'),
        question('Quel mot signifie « sourd » ?', 'deaf', ['blind', 'death'],
          '« Blind » signifie aveugle et « death » la mort. « Deaf » se prononce comme « chef » avec un d.'),
        question('Quelle question demande depuis combien de temps quelqu’un apprend l’anglais ?', 'How long have you been learning English?',
          ['Since when do you learn English?', 'How much time are you learning English?'],
          '« How long » + present perfect interroge sur une durée qui dure encore. Les deux autres phrases calquent le français.'),
        question('Que signifie « bilingual » ?', 'Qui parle deux langues', ['Qui écrit avec les deux mains', 'Qui voyage dans deux pays'],
          '« Bi- » signifie deux, comme dans « bicycle » ; « lingual » vient du latin « lingua », la langue.'),
        question('Complète : For me, English is ___ than BSL.', 'easier', ['more easy', 'easyer'],
          'Adjectif court terminé par -y : le y devient i et on ajoute -er. « More » est réservé aux adjectifs longs.'),
      ]),
    ]),

  chapter(subject, 'en-ecole-societe', 'A voice at school', 'École et société',
    'Anglais LVA : exprimer l’obligation, le conseil et l’hypothèse (B1 en construction). À l’oral : en binôme, défends une idée pour améliorer ton collège et réponds à une objection.', [
      document('en-ecole-societe-lecture', 'Lire et comprendre', [{
        title: 'The school council saves food',
        source: 'Article fictif d’un journal de collège.',
        text: en(`
          At Riverside School in Leeds, every class elects two students to the school council. This year, the council
          noticed that a lot of food was thrown away at lunchtime. The students carried out a survey: 312 pupils answered,
          and most of them wanted smaller portions, with the option to ask for more. The head teacher accepted the idea.
          Since January, the canteen has wasted far less food. “We were listened to,” says Amira, a council member.
          “Now we would like to create a quiet room for pupils who feel stressed.”
        `),
        questions: [
          question('How are council members chosen?', 'Each class elects two students',
            ['The head teacher picks them', 'Teachers vote for the best pupils'],
            '« Elects » = élit. Chaque classe choisit deux représentants par un vote.'),
          question('What problem did the council notice?', 'A lot of food was wasted',
            ['Lunch was too expensive', 'The canteen was too small'],
            '« Was thrown away » est un passif : la nourriture était jetée. « Wasted » reprend la même idée plus loin.'),
          question('What did most pupils want, according to the survey?', 'Smaller portions, with more on request',
            ['Bigger portions for everyone', 'A longer lunch break'],
            '« Smaller » est le comparatif de « small » ; « the option to ask for more » = la possibilité d’en redemander.'),
          question('What is the council’s next project?', 'A quiet room for stressed pupils',
            ['A new canteen', 'A second survey on food'],
            '« Would like to » exprime un souhait poli pour l’avenir : créer une salle calme.'),
        ],
      }]),
      lesson('en-ecole-societe-etapes', 'Remettre dans l’ordre', 'chapters', 'order', {
        sequences: [
          {
            title: 'Remets dans l’ordre le projet du conseil (texte en anglais)',
            steps: ['The council noticed a problem.', 'The students carried out a survey.',
              'They presented the results to the head teacher.', 'The canteen changed the portions.'],
            explain: 'Un projet se raconte au prétérit, dans l’ordre chronologique : constat, enquête, proposition, changement.',
          },
          {
            title: 'Remets dans l’ordre l’élection des représentants de classe',
            steps: ['Candidates write a short speech.', 'They present their ideas to the class.',
              'Every pupil votes in secret.', 'The two winners join the council.'],
            explain: 'On se présente avant le vote, et seuls les élus rejoignent le conseil. « In secret » = à bulletin secret.',
          },
          {
            title: 'Remets dans l’ordre un courriel formel à la cheffe d’établissement',
            steps: ['Dear Mrs Clarke,', 'I am writing on behalf of the school council.',
              'We would like to suggest a quiet room.', 'Yours sincerely,'],
            explain: 'Un courriel formel commence par « Dear » + nom, annonce son objet, puis se termine par « Yours sincerely » quand on connaît le nom du destinataire.',
          },
        ],
      }),
      words('en-ecole-societe-phrases', 'Construire des phrases', [
        ['Traduis : Nous avons mené une enquête.', 'We carried out a survey.',
          '« Carry out » = mener, réaliser. Le prétérit « carried » s’emploie pour une action terminée.'],
        ['Traduis : Les élèves devraient avoir leur mot à dire.', 'Pupils should have a say.',
          '« Should » exprime le conseil ; il est suivi de la base verbale sans « to ». « Have a say » = avoir son mot à dire.'],
        ['Traduis : Tu ne dois pas utiliser ton téléphone en classe.', "You mustn't use your phone in class.",
          '« Mustn’t » exprime une interdiction. Ne pas confondre avec « don’t have to », qui signifie « ne pas être obligé de ».'],
        ['Traduis : Le conseil a été écouté.', 'The council was listened to.',
          'Au passif, la préposition du verbe « listen to » reste après le participe, en fin de phrase.'],
      ]),
      quiz('en-ecole-societe-grammaire', 'Grammaire et vocabulaire', [
        question('Complète : In many British schools, pupils ___ a uniform.', 'wear', ['carry', 'dress'],
          'On « wear » (porte) un vêtement. « Carry » signifie porter un objet à la main.'),
        question('Quelle phrase exprime une absence d’obligation ?', "You don't have to stay after school.",
          ["You mustn't stay after school.", "You can't stay after school."],
          '« Don’t have to » = ne pas être obligé de. « Mustn’t » et « can’t » expriment une interdiction.'),
        question('Complète : If we had a quiet room, pupils ___ less stressed.', 'would feel', ['will feel', 'felt'],
          'Hypothèse sur le présent : « if » + prétérit, puis « would » + base verbale dans la conséquence.'),
        question('Que désigne « head teacher » ?', 'Le chef d’établissement', ['Le professeur principal', 'Le délégué de classe'],
          'Le « head teacher » dirige l’école. Le professeur principal est plutôt le « form tutor ».'),
        question('Complète : The survey ___ by 312 pupils.', 'was answered', ['answered', 'has answer'],
          'Ce sont les élèves qui répondent : le sujet « the survey » subit l’action, donc passif « was + participe passé ».'),
      ]),
    ]),

  chapter(subject, 'en-voyages-migrations', 'Crossing the ocean', 'Voyages et migrations',
    'Anglais LVA : raconter au prétérit, comprendre des indications à l’écoute (clips enregistrés, sinon version écrite). À l’oral : raconte en cinq phrases le voyage ou le déménagement d’une personne que tu connais.', [
      document('en-voyages-migrations-lecture', 'Lire et comprendre', [{
        title: 'The Windrush generation',
        source: 'D’après The National Archives (Royaume-Uni), dossier Windrush.',
        text: en(`
          In June 1948, the ship <i>Empire Windrush</i> reached Tilbury, near London, and on 22 June its passengers
          came ashore. On board were hundreds of
          passengers from the Caribbean, many of them from Jamaica. Britain needed workers after the Second World War,
          and many of these newcomers later worked in hospitals, factories and public transport.
          Today, 22 June is Windrush Day, a day to celebrate the contribution of Caribbean migrants and their families.
        `),
        questions: [
          question('When did the <i>Empire Windrush</i> arrive?', 'In June 1948', ['In 1945, at the end of the war', 'On Windrush Day 2018'],
            'Le texte situe l’arrivée en juin 1948 ; les passagers débarquent le 22 juin (« came ashore »). La guerre était déjà finie.'),
          question('Where did many passengers come from?', 'From the Caribbean', ['From India', 'From Ireland'],
            '« The Caribbean » désigne les Caraïbes ; la Jamaïque (« Jamaica ») est une île de cette région.'),
          question('Why did Britain welcome these newcomers?', 'It needed workers after the war',
            ['It needed soldiers for a war', 'It wanted tourists'],
            '« Needed workers after the Second World War » : le pays manquait de main-d’œuvre pour se reconstruire.'),
          question('What is Windrush Day?', 'A day to celebrate Caribbean migrants',
            ['The day the ship was built', 'A holiday for sailors'],
            '« Celebrate the contribution » = célébrer l’apport des migrants caribéens et de leurs familles.'),
        ],
      }]),
      directionsPractice,
      words('en-voyages-migrations-phrases', 'Construire des phrases', [
        ['Traduis : Ils ont quitté leur pays en 1948.', 'They left their country in 1948.',
          'Action datée et terminée : prétérit. « Left » est le prétérit irrégulier de « leave ».'],
        ['Traduis : Elle est arrivée à Londres il y a deux ans.', 'She arrived in London two years ago.',
          '« Il y a » + durée se traduit par la durée suivie de « ago », avec un prétérit. On arrive « in » une ville.'],
        ['Traduis : Mes grands-parents ont émigré au Canada.', 'My grandparents emigrated to Canada.',
          '« Emigrate to » = émigrer vers un pays. On emploie le prétérit pour un fait passé.'],
        ['Traduis : Pourquoi as-tu déménagé ?', 'Why did you move?',
          'Question au prétérit : « did » porte le temps, donc le verbe reste à la base (« move »).'],
      ]),
    ]),

  chapter(subject, 'en-rencontres', 'Lights in Leicester', 'Rencontres avec d’autres cultures',
    'Anglais LVA : raconter une expérience et exprimer un ressenti (past perfect, vers B1). À l’oral : en binôme, joue l’accueil d’un correspondant et pose-lui trois questions sur une fête de son pays.', [
      document('en-rencontres-lecture', 'Lire et comprendre', [{
        title: 'An exchange during Diwali',
        source: 'Récit fictif inspiré des fêtes de Diwali à Leicester.',
        text: en(`
          Last autumn, Hugo, a French exchange student, stayed with the Patel family in Leicester during Diwali,
          the festival of lights. He helped decorate the house with small clay lamps called diyas and tasted sweets
          he had never eaten before. In the evening, they joined thousands of people on Belgrave Road to watch the
          lights and fireworks. “I felt like a guest at first, but by the end of the week I felt part of the family,” Hugo wrote.
        `),
        questions: [
          question('Who did Hugo stay with?', 'The Patel family', ['A French family', 'His teacher'],
            '« Stayed with » = a séjourné chez. Les Patel sont sa famille d’accueil (« host family »).'),
          question('What are diyas?', 'Small clay lamps', ['Indian sweets', 'Fireworks'],
            'Le texte définit le mot : « small clay lamps called diyas », de petites lampes en terre cuite.'),
          question('What did Hugo do for the first time?', 'He tasted some sweets',
            ['He watched a film', 'He visited London'],
            '« He had never eaten before » (past perfect) : il n’avait jamais mangé ces douceurs auparavant.'),
          question('How did Hugo’s feelings change?', 'He felt more and more at home',
            ['He felt more and more lonely', 'He wanted to leave early'],
            '« At first » (au début) s’oppose à « by the end of the week » : d’invité, il est devenu presque un membre de la famille.'),
        ],
      }]),
      words('en-rencontres-phrases', 'Construire des phrases', [
        ['Traduis : Je n’avais jamais goûté ces douceurs.', 'I had never tasted these sweets.',
          'Le past perfect (« had » + participe passé) situe une expérience avant un moment passé du récit.'],
        ['Traduis : Je me suis senti chez moi.', 'I felt at home.',
          '« Feel at home » = se sentir chez soi ; « felt » est le prétérit irrégulier de « feel ».'],
        ['Traduis : Peux-tu m’expliquer cette tradition ?', 'Can you explain this tradition to me?',
          'Avec « explain », la personne est introduite par « to » après le complément : « explain something to someone ».'],
        ['Traduis : Nous avons regardé les feux d’artifice ensemble.', 'We watched the fireworks together.',
          'Récit d’un moment terminé : prétérit régulier en -ed. « Together » = ensemble.'],
      ]),
      quiz('en-rencontres-grammaire', 'Grammaire et culture', [
        question('Complète : I had never ___ such colourful lights.', 'seen', ['saw', 'see'],
          'Après « had », on emploie le participe passé. Pour « see », c’est « seen » (« saw » est le prétérit).'),
        question('Pour remercier ta famille d’accueil en partant, tu dis :', 'Thank you for having me.',
          ['Thank you to have me.', 'Thanks for my having.'],
          'Après « thank you for », le verbe prend -ing. « Thank you for having me » est la formule habituelle.'),
        question('Complète : Diwali is usually ___ in October or November.', 'celebrated', ['celebrates', 'celebrating'],
          'Diwali ne célèbre rien : la fête est célébrée. Passif « is + participe passé ».'),
        question('Que désigne « host family » ?', 'La famille qui accueille un élève',
          ['La famille qui part en voyage', 'Une famille qui tient un hôtel'],
          '« Host » = hôte qui reçoit. L’élève accueilli est le « guest ».'),
        question('Quelle phrase montre une curiosité respectueuse ?', 'What does this decoration mean?',
          ["That's weird, why do you do that?", "I don't want to try it."],
          'Poser une question ouverte sur le sens d’une tradition montre de l’intérêt sans porter de jugement.'),
      ]),
    ]),
];
