// Français – Chapitre 5 : accords et orthographe grammaticale.
// Programme du cycle 3 (BO n°16 du 17 avril 2025) : accords dans le groupe nominal (genre, nombre, pluriels en
// -s / -x, -al / -aux), accord sujet-verbe, accord de l'attribut, terminaisons proches à l'oral (é / er / ez / ait),
// homophones grammaticaux (a/à, et/est, son/sont, on/ont, ou/où, ce/se, ces/ses, leur/leurs).
import { classification } from '../classify.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const D = (text, hint, wrong, explain) => ({ text, hint, wrong, explain });
const S = (label, bin, explain) => ({ label, bin, explain });

// ---------- 1. Accords dans le groupe nominal ----------

const GN_DICTEE = [
  D('Les [chevaux] galopent.', 'cheval, au pluriel', ['chevals', 'chevaus', 'chevaul'], "Les noms en <b>-al</b> font en général leur pluriel en <b>-aux</b> : un cheval, des chevaux."),
  D('Des [journaux] traînent sur la table.', 'journal, au pluriel', ['journals', 'journaus', 'journeaux'], "Nom en -al → pluriel en <b>-aux</b> : des journaux."),
  D('Les [bateaux] rentrent au port.', 'bateau, au pluriel', ['bateaus', 'batteaux', 'bateau'], "Les noms en <b>-eau</b> prennent un <b>-x</b> au pluriel."),
  D('Les [jeux] sont finis.', 'jeu, au pluriel', ['jeus', 'jeuxs', 'jeu'], "Les noms en <b>-eu</b> prennent généralement un <b>-x</b> au pluriel : des jeux. Il y a des exceptions, comme des pneus et des bleus."),
  D('Deux [hiboux] hululent.', 'hibou, au pluriel', ['hibous', 'hiboues', 'hibou'], "Hibou fait partie des 7 noms en -ou qui prennent un <b>-x</b> : bijou, caillou, chou, genou, hibou, joujou, pou."),
  D('Il y a des [trous] dans le mur.', 'trou, au pluriel', ['troux', 'troues', 'trou'], "Les noms en -ou prennent un <b>-s</b> au pluriel, sauf les 7 exceptions (bijou, caillou…)."),
  D("Il y a de nombreux [festivals] l'été.", 'festival, au pluriel', ['festivaux', 'festivales', 'festival'], "Exception ! Bal, carnaval, chacal, <b>festival</b>, récital font leur pluriel en <b>-als</b>."),
  D('Elle porte des [bijoux] en or.', 'bijou, au pluriel', ['bijous', 'bijoues', 'bijou'], "Bijou est l'un des 7 noms en -ou qui prennent un <b>-x</b>."),
  D('Il ramasse des [cailloux] blancs.', 'caillou, au pluriel', ['caillous', 'cailloues', 'caillou'], "Caillou est l'un des 7 noms en -ou qui prennent un <b>-x</b>."),
  D('Il était une fois une [belle] princesse.', 'beau', ['bel', 'beau', 'bele'], "L'adjectif s'accorde avec le nom : princesse est féminin → <b>belle</b>."),
  D('Elle a cueilli des fleurs [blanches].', 'blanc', ['blancs', 'blanche', 'blances'], "Fleurs = féminin pluriel : blanc → <b>blanches</b>."),
  D('Il lit des contes [merveilleux].', 'merveilleux', ['merveilleuxs', 'merveilleus', 'merveilleuse'], "Un adjectif en -x ne change pas au masculin pluriel : des contes <b>merveilleux</b>."),
  D('Mes amies sont [heureuses].', 'heureux', ['heureux', 'heureuse', 'heureuxes'], "L'attribut s'accorde avec le sujet « mes amies » (féminin pluriel) : -eux → <b>-euses</b>."),
  D('Ils viennent de pays [lointains].', 'lointain', ['lointain', 'lointaines', 'lointin'], "Pays = masculin pluriel : <b>lointains</b>."),
  D('Les chevaliers sont [loyaux].', 'loyal', ['loyals', 'loyales', 'loyeaux'], "Beaucoup d'adjectifs en -al font leur masculin pluriel en <b>-aux</b> : loyal → loyaux. D'autres prennent un -s : banal → banals."),
  D('La [gentille] fée sourit.', 'gentil', ['gentil', 'gentile', 'gentilles'], "Fée est féminin : gentil → gentil<b>le</b> (on double le l)."),
  D('Les sorcières sont [cruelles].', 'cruel', ['cruels', 'cruelle', 'crueles'], "Sujet féminin pluriel : cruel → cru<b>elles</b> (on double le l)."),
  D('Les [nouveaux] élèves arrivent.', 'nouveau', ['nouveaus', 'nouvels', 'nouvelles'], "Masculin pluriel : nouveau → <b>nouveaux</b> (-eau → -eaux)."),
];

const GN_QUIZ = [
  Q('Quel est le pluriel de « un animal » ?', ['des animaux', 'des animals', 'des animauxs', 'des animales'],
    "Les noms en <b>-al</b> font en général <b>-aux</b> au pluriel."),
  Q('Quel nom en -ou prend un -x au pluriel ?', ['genou', 'fou', 'clou', 'trou'],
    "Seulement 7 noms : bijou, caillou, chou, <b>genou</b>, hibou, joujou, pou."),
  Q('Quel est le pluriel de « un bal » ?', ['des bals', 'des baux', 'des bales', 'des baus'],
    "Exceptions en <b>-als</b> : bal, carnaval, chacal, festival, récital."),
  Q('Tous ces animaux sont noirs. Comment accorder « des chats et des chiennes noir… » ?', ['noirs', 'noires', 'noir', 'noire'],
    "Masculin + féminin → l'adjectif se met au <b>masculin pluriel</b> : noirs."),
  Q('Quel groupe nominal est bien accordé ?', ['des robes bleues', 'des robe bleues', 'des robes bleus', 'des robes bleu'],
    "Robe est féminin : le nom prend -s et l'adjectif <b>-es</b> : des robes bleues."),
];

// ---------- 2. L'accord sujet-verbe ----------

const SV_DICTEE = [
  D('Les enfants du quartier [jouent] au foot.', 'jouer, présent', ['joue', 'jous', 'jouez'], "Le sujet est « les enfants du quartier » ; son noyau « enfants » est pluriel : ils <b>jouent</b>."),
  D('Dans la mare [nagent] des canards.', 'nager, présent', ['nage', 'nages', 'nagez'], "Sujet <b>inversé</b> : ce sont des canards qui nagent → pluriel."),
  D('Le chien de mes voisins [aboie] fort.', 'aboyer, présent', ['aboient', 'aboit', 'aboye'], "C'est le chien qui aboie (singulier), pas les voisins : il <b>aboie</b>."),
  D('Ils les [regardent] partir.', 'regarder, présent', ['regarde', 'regardes', 'regardez'], "« les » n'est pas le sujet ! Le sujet est « ils » : ils <b>regardent</b>."),
  D('Toi et moi [sommes] amis.', 'être, présent', ['sont', 'êtes', 'est'], "Toi et moi = <b>nous</b> → nous sommes."),
  D('Léa et Tom [partent] demain.', 'partir, présent', ['part', 'pars', 'partez'], "Deux sujets = <b>ils</b> → ils partent."),
  D('Le chef des musiciens [applaudit].', 'applaudir, présent', ['applaudissent', 'applaudis', 'applaudie'], "C'est « le chef » qui applaudit. Le noyau du sujet est singulier : il <b>applaudit</b>."),
  D('Je leur [donne] un livre.', 'donner, présent', ['donnent', 'donnes', 'donné'], "« leur » n'est pas le sujet : c'est « je » → je <b>donne</b>."),
  D('Sur la branche [chante] un merle.', 'chanter, présent', ['chantent', 'chantes', 'chanté'], "Sujet inversé : c'est <b>un merle</b> qui chante (singulier)."),
  D('Nous, les élèves, [aimons] lire.', 'aimer, présent', ['aiment', 'aime', 'aimez'], "Le sujet est « nous » : nous <b>aimons</b>."),
  D('Les fleurs que tu vois [poussent] vite.', 'pousser, présent', ['pousse', 'pousses', 'poussez'], "Sujet éloigné : ce sont <b>les fleurs</b> qui poussent, pas « tu »."),
  D('Toi et ta sœur [êtes] invités.', 'être, présent', ['sont', 'est', 'sommes'], "Toi et ta sœur = <b>vous</b> → vous êtes."),
  D('On [chante] ensemble.', 'chanter, présent', ['chantent', 'chantons', 'chantes'], "« On » se conjugue à la <b>3e personne du singulier</b> : on chante."),
  D('Où [vont] ces oiseaux ?', 'aller, présent', ['va', 'vas', 'vonts'], "Sujet inversé : ce sont ces oiseaux qui <b>vont</b>."),
  D('Le loup, affamé et furieux, [hurle].', 'hurler, présent', ['hurlent', 'hurles', 'hurlé'], "Sujet éloigné par des adjectifs : le loup (singulier) <b>hurle</b>."),
  D('Les sorcières de ce conte [étaient] méchantes.', 'être, imparfait', ['était', 'étais', 'étaie'], "Le sujet est « les sorcières » (pluriel) : elles <b>étaient</b>."),
];

const SV_QUIZ = [
  Q('Dans « Les feuilles de l\'arbre tombent », le verbe s\'accorde avec…', ['feuilles', 'arbre', 'tombent'],
    "« Ce sont les <b>feuilles</b> qui tombent » : le noyau du sujet est au pluriel."),
  Q('« Toi et moi » se remplace par…', ['nous', 'vous', 'ils', 'je'],
    "Toi + moi = <b>nous</b> : « Toi et moi partons »."),
  Q('Dans « Je les vois », pourquoi « vois » ne prend-il pas -ent ?', ['Le sujet est « je », pas « les »', '« vois » est invariable', 'Le verbe est au futur', '« les » est au singulier'],
    "« les » est un pronom complément ; le <b>sujet</b> est « je » → je vois."),
  Q('Avec le pronom « on », le verbe se met à la…', ['3e personne du singulier', '1re personne du pluriel', '3e personne du pluriel', '2e personne du singulier'],
    "« On » se conjugue comme « il » : on <b>chante</b>, on <b>finit</b>."),
];

// ---------- 3. é, er, ez, ait ? ----------

const E_BINS = [
  { id: 'er', label: '-er', icon: '🔤', desc: 'infinitif (→ mordre)' },
  { id: 'e', label: '-é(e)(s)', icon: '✅', desc: 'participe passé (→ mordu)' },
  { id: 'ez', label: '-ez', icon: '🫵', desc: 'avec vous' },
  { id: 'ait', label: '-ait', icon: '🌫️', desc: 'imparfait, il/elle' },
];

const E_ITEMS = [
  S('Je vais chant…', 'er', "On peut dire « je vais <b>mordre</b> » : c'est l'infinitif → chanter."),
  S("J'ai chant…", 'e', "On peut dire « j'ai <b>mordu</b> » : participe passé → chanté."),
  S('Vous chant… bien.', 'ez', "Avec <b>vous</b>, la terminaison est -ez : vous chantez."),
  S('Autrefois, il jou… là.', 'ait', "« Autrefois » : imparfait avec « il » → il jouait."),
  S('Il faut mang…', 'er', "Après « il faut », on met l'infinitif (il faut <b>mordre</b>) → manger."),
  S('Elle a mang…', 'e', "« Elle a <b>mordu</b> » : participe passé → mangé."),
  S('Vous mang… trop.', 'ez', "Sujet <b>vous</b> → vous mangez."),
  S('Il est tomb…', 'e', "« Il est <b>mordu</b> » se dit : participe passé → tombé."),
  S('Pour rentr…, il court.', 'er', "Après une préposition (pour), on met l'infinitif → rentrer."),
  S('Ne vous inquiét… pas !', 'ez', "Sujet sous-entendu <b>vous</b> (impératif) → inquiétez."),
  S('Quand il était petit, il dessin…', 'ait', "Habitude du passé avec « il » : imparfait → il dessinait."),
  S('Elle a commenc… à lire.', 'e', "Après l'auxiliaire « a » : participe passé → commencé."),
  S('Je dois termin…', 'er', "« Je dois <b>mordre</b> » : infinitif → terminer."),
  S('À cette époque, chaque soir, elle rêv…', 'ait', "Une habitude passée avec « elle » : imparfait → elle rêvait."),
];

const E_DICTEE = [
  D('Le chat a [attrapé] la souris.', 'attraper', ['attraper', 'attrapez', 'attrapait'], "« Le chat a <b>mordu</b> » : après l'auxiliaire avoir, participe passé en <b>-é</b>."),
  D('Il faut [ranger] ta chambre.', 'ranger', ['rangé', 'rangez', 'rangeait'], "« Il faut <b>mordre</b> » : après « il faut », infinitif en <b>-er</b>."),
  D('Vous [parlez] trop fort.', 'parler', ['parler', 'parlé', 'parlait'], "Le sujet est <b>vous</b> : terminaison <b>-ez</b>."),
  D('Elle va [jouer] dehors.', 'jouer', ['joué', 'jouez', 'jouait'], "« Elle va <b>mordre</b> » : infinitif en <b>-er</b>."),
  D('Nous avons [visité] le musée.', 'visiter', ['visiter', 'visitez', 'visitait'], "« Nous avons <b>mordu</b> » : participe passé en <b>-é</b>."),
  D('Il [dansait] chaque soir.', 'danser, imparfait', ['dansé', 'danser', 'dansez'], "« Chaque soir » : habitude au passé, imparfait en <b>-ait</b>."),
  D("J'aime [chanter].", 'chanter', ['chanté', 'chantez', 'chantait'], "« J'aime <b>mordre</b> » : après « aimer », le verbe complément se met à l'<b>infinitif</b> : j'aime chanter."),
  D('La porte est [fermée].', 'fermer', ['fermé', 'fermer', 'fermez'], "Après « être », le participe s'accorde avec le sujet « la porte » (féminin) : ferm<b>ée</b>."),
  D('Venez [manger] !', 'manger', ['mangé', 'mangez', 'mangeait'], "« Venez <b>mordre</b> » : le 2e verbe est à l'infinitif en <b>-er</b>."),
  D('Le loup a [soufflé] sur la maison.', 'souffler', ['souffler', 'soufflez', 'soufflait'], "« Le loup a <b>mordu</b> » : participe passé en <b>-é</b>."),
  D('Vous [arrivez] trop tard.', 'arriver', ['arriver', 'arrivé', 'arrivait'], "Sujet <b>vous</b> : terminaison <b>-ez</b>."),
  D('Avant, il [habitait] ici.', 'habiter, imparfait', ['habité', 'habiter', 'habitez'], "« Avant » : situation passée qui dure, imparfait en <b>-ait</b>."),
  D('Il est [tombé] du lit.', 'tomber', ['tomber', 'tombez', 'tombait'], "Après l'auxiliaire « est » : participe passé <b>tombé</b> (sujet masculin singulier)."),
  D('Je commence à [dessiner].', 'dessiner', ['dessiné', 'dessinez', 'dessinait'], "Après la préposition « à » : infinitif en <b>-er</b>."),
  D('Les élèves ont [écouté] le conte.', 'écouter', ['écouter', 'écoutez', 'écoutait'], "« Ils ont <b>mordu</b> » : on attend un participe passé en <b>-é</b>. Avec avoir, il ne s'accorde pas avec le sujet."),
];

const E_QUIZ = [
  Q('Pour choisir entre -er et -é, on remplace le verbe par…', ['un verbe comme « mordre / mordu »', 'le pronom « il »', 'un adjectif', 'le même verbe au futur'],
    "Si on peut dire « <b>mordre</b> », c'est l'infinitif (-er) ; si on dit « <b>mordu</b> », c'est le participe passé (-é)."),
];

// ---------- 4. Les homophones grammaticaux ----------

const HOMO_DICTEE = [
  D('Léo [a] un chat.', '', ['à', 'as'], "On peut dire « Léo <b>avait</b> un chat » : c'est le verbe avoir → <b>a</b> sans accent."),
  D('Il va [à] la piscine.', '', ['a', 'as'], "On ne peut pas dire « il va avait la piscine » : c'est la préposition <b>à</b>, avec accent."),
  D('Le ciel [est] bleu.', '', ['et', 'es'], "On peut dire « le ciel <b>était</b> bleu » : verbe être → <b>est</b>."),
  D('Paul [et] Léa jouent.', '', ['est', 'es'], "On peut dire « Paul <b>et puis</b> Léa » : conjonction de coordination → <b>et</b>."),
  D('Ils [sont] en retard.', '', ['son', 'sons'], "On peut dire « ils <b>étaient</b> en retard » : verbe être → <b>sont</b>."),
  D('Il range [son] cartable.', '', ['sont', 'sons'], "On peut dire « <b>mon</b> cartable » : déterminant possessif → <b>son</b>."),
  D('Les élèves [ont] fini.', '', ['on', 'onts'], "On peut dire « les élèves <b>avaient</b> fini » : verbe avoir → <b>ont</b>."),
  D('Demain, [on] part en vacances.', '', ['ont', 'om'], "On peut dire « demain, <b>il</b> part » : pronom sujet → <b>on</b>."),
  D('Tu veux du thé [ou] du lait ?', '', ['où', 'houx'], "On peut dire « <b>ou bien</b> » : choix → <b>ou</b>, sans accent."),
  D('Dis-moi [où] tu vas.', '', ['ou', 'oû'], "Il s'agit d'un lieu : <b>où</b> prend un accent grave."),
  D('Il [se] lave les mains.', '', ['ce', 'ceux'], "Devant un verbe, on peut dire « je <b>me</b> lave » : pronom → <b>se</b>."),
  D('Regarde [ce] château !', '', ['se', 'ceux'], "On peut dire « <b>ce</b> château-là » : déterminant démonstratif devant un nom → <b>ce</b>."),
  D('Tu vois [ces] oiseaux-là ?', 'déterminant démonstratif', ['ses', "c'est"], "On montre les oiseaux (« -là ») : démonstratif → <b>ces</b>."),
  D('Le hérisson dresse [ses] piquants.', 'déterminant possessif', ['ces', "c'est"], "Ce sont les piquants <b>à lui</b> (les siens) : possessif → <b>ses</b>."),
  D('Je [leur] parle souvent.', '', ['leurs', 'leure'], "Devant un verbe, « leur » est un pronom (= à eux) : il ne prend <b>jamais de -s</b>."),
  D('Les enfants rangent [leurs] jouets.', '', ['leur', 'leures'], "Devant un nom pluriel (jouets), le déterminant possessif prend un -s : <b>leurs</b>."),
];

const HOMOPHONE_CARDS = [
  { label: 'Il a peur.', good: true, explain: "« Il avait peur » : verbe avoir → <b>a</b>. Bien écrit !" },
  { label: 'Elle à froid.', good: false, explain: "On peut dire « elle avait froid » : il faut <b>a</b> sans accent." },
  { label: 'Il est malade.', good: true, explain: "« Il était malade » : verbe être → <b>est</b>." },
  { label: 'Pierre est Paul jouent.', good: false, explain: "Il faut « Pierre <b>et</b> Paul » (et puis) : conjonction de coordination." },
  { label: 'Ils sont partis.', good: true, explain: "« Ils étaient partis » : verbe être → <b>sont</b>." },
  { label: 'Il prend sont sac.', good: false, explain: "On peut dire « mon sac » : déterminant possessif → <b>son</b>." },
  { label: 'On a gagné !', good: true, explain: "« Il a gagné » : pronom → <b>on</b>." },
  { label: 'Ils on gagné.', good: false, explain: "« Ils avaient gagné » : verbe avoir → <b>ont</b>." },
  { label: 'Où vas-tu ?', good: true, explain: "Question sur le lieu : <b>où</b> avec accent." },
  { label: 'Thé où café ?', good: false, explain: "C'est un choix (ou bien) : <b>ou</b> sans accent." },
  { label: 'Il se cache.', good: true, explain: "« Je me cache » : pronom → <b>se</b>." },
  { label: 'Il ce cache.', good: false, explain: "Devant un verbe, c'est le pronom <b>se</b> (je me cache)." },
  { label: 'Je leur écris.', good: true, explain: "Pronom devant le verbe : <b>leur</b>, sans -s." },
  { label: 'Je leurs écris.', good: false, explain: "Devant un verbe, « leur » est un pronom invariable : jamais de -s." },
];

export default {
  id: 'fr-ch5', subject: 'francais', title: 'Chapitre 5 – Accords et orthographe', short: 'Ch. 5',
  lessons: [
    {
      id: '6e-fr5-gn', title: 'Les accords dans le groupe nominal', icon: 'group', engine: 'mix', topic: 'Accords dans le groupe nominal',
      params: { parts: [
        { engine: 'quiz', params: { questions: GN_QUIZ, count: 3 } },
        { engine: 'dictee', params: { prompt: 'Écris le mot bien accordé', items: GN_DICTEE, count: 7 } },
      ] },
    },
    {
      id: '6e-fr5-sujet-verbe', title: "L'accord sujet-verbe", icon: 'group', engine: 'mix', topic: 'Accord sujet-verbe',
      params: { parts: [
        { engine: 'dictee', params: { prompt: 'Conjugue en accordant avec le sujet', items: SV_DICTEE, count: 7 } },
        { engine: 'quiz', params: { questions: SV_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-fr5-e', title: 'é, er, ez ou ait ?', icon: 'music', engine: 'mix', topic: 'Choisir la terminaison : é, er, ez ou ait',
      params: { parts: [
        { engine: 'quiz', params: { questions: E_QUIZ, count: 1 } },
        { engine: 'sort', params: { prompt: 'Quelle terminaison faut-il écrire ?', bins: E_BINS, items: E_ITEMS, perRound: 6 } },
        { engine: 'dictee', params: { prompt: 'Écris le verbe avec la bonne terminaison', items: E_DICTEE, count: 6 } },
      ] },
    },
    {
      id: '6e-fr5-homophones', title: 'Les homophones', icon: 'sound', engine: 'mix', topic: 'Homophones grammaticaux',
      params: { parts: [
        { engine: 'dictee', params: { prompt: 'Écris le bon homophone', items: HOMO_DICTEE, count: 8 } },
        { engine: 'sort', params: classification('Relis et classe les phrases : contiennent-elles une faute d’homophone ?', HOMOPHONE_CARDS, 12, 'Bien écrit', 'Faute d’homophone') },
      ] },
    },
    {
      id: '6e-fr5-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Accords et orthographe (révision)',
      params: { parts: [
        { engine: 'dictee', params: { prompt: 'Écris le mot qui manque', items: [...GN_DICTEE, ...HOMO_DICTEE], count: 5 } },
        { engine: 'sort', params: { prompt: 'Quelle terminaison faut-il écrire ?', bins: E_BINS, items: E_ITEMS, perRound: 4 } },
        { engine: 'quiz', params: { questions: [...GN_QUIZ, ...SV_QUIZ, ...E_QUIZ], count: 5 } },
      ] },
    },
  ],
};
