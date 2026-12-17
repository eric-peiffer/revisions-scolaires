// Français – Chapitre 3 : conjuguer au présent, à l'imparfait, au futur et au passé simple (3es personnes surtout),
// valeurs des temps du récit au passé (imparfait = arrière-plan, passé simple = premier plan).
// Programme du cycle 3 (BO n°16 du 17 avril 2025). Tables and MCQs from the generator in conjugaison.js.
import { genTable, genConjQuestion } from './conjugaison.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const D = (text, hint, wrong, explain) => ({ text, hint, wrong, explain });
const S = (label, bin, explain) => ({ label, bin, explain });

// ---------- 1. Le présent ----------

const PRESENT_DICTEE = [
  D('Les élèves [finissent] leur travail.', 'finir, présent', ['finisent', 'finit', 'finissaient'], "2e groupe : au pluriel, on ajoute <b>-iss-</b> : ils finissent."),
  D('Nous [mangeons] à midi.', 'manger, présent', ['mangons', 'mangeont', 'mangez'], "Le <b>e</b> devant -ons garde le son [ʒ], comme au début de « jour » : nous mang<b>e</b>ons."),
  D('Tu [prends] le bus.', 'prendre, présent', ['prend', 'prens', 'prenais'], "Avec « tu », le verbe finit par <b>-s</b> : tu prends (le d du radical reste)."),
  D('Je [veux] un gâteau.', 'vouloir, présent', ['veut', 'veus', 'voulais'], "Vouloir : je veu<b>x</b>, tu veux, il veut. Le -x est à connaître par cœur."),
  D('Vous [faites] du vélo.', 'faire, présent', ['faisez', 'fêtes', 'faisiez'], "Forme irrégulière : vous <b>faites</b> (comme vous êtes, vous dites)."),
  D('Ils [vont] au cinéma.', 'aller, présent', ['allent', 'vas', 'vonts'], "Aller est irrégulier : ils <b>vont</b>."),
  D('On [peut] entrer.', 'pouvoir, présent', ['peux', 'peu', 'pouvait'], "« On » est à la 3e personne du singulier : on peu<b>t</b>, comme il peut."),
  D('Nous [commençons] la leçon.', 'commencer, présent', ['commencons', 'commenceons', 'commençont'], "La <b>cédille</b> garde le son [s] devant le o : nous commen<b>ç</b>ons."),
  D('Elle [appelle] son chien.', 'appeler, présent', ['appele', 'apelle', 'appellent'], "Appeler double le <b>l</b> devant un e muet : elle appe<b>ll</b>e."),
  D('Vous [dites] la vérité.', 'dire, présent', ['disez', 'dîtes', 'disiez'], "Dire est irrégulier : vous <b>dites</b> (sans accent au présent)."),
  D('Les fées [viennent] au bal.', 'venir, présent', ['vienent', 'venent', 'viens'], "Venir : ils <b>viennent</b>, avec deux n."),
  D('Tu [choisis] un livre.', 'choisir, présent', ['choisi', 'choisit', 'choisie'], "2e groupe, avec « tu » : terminaison <b>-is</b>."),
  D('Je [vois] la mer.', 'voir, présent', ['voit', 'voix', 'voie'], "Avec « je », voir fait je voi<b>s</b>."),
  D('Il [achète] du pain.', 'acheter, présent', ['achete', 'achette', 'achètes'], "Acheter prend un <b>accent grave</b> devant un e muet : il ach<b>è</b>te."),
  D('Nous [sommes] prêts.', 'être, présent', ['somme', 'êtes', 'sont'], "Être : nous <b>sommes</b>, à connaître par cœur."),
  D('Ils [ont] faim.', 'avoir, présent', ['on', 'sont', 'onts'], "Avoir : ils <b>ont</b> (on peut dire « ils avaient faim »)."),
];

// ---------- 2. Imparfait et futur ----------

const IMP_FUT_DICTEE = [
  D('Autrefois, les enfants [jouaient] dehors.', 'jouer, imparfait', ['jouait', 'jouais', 'jouèrent'], "Imparfait, 3e personne du pluriel : <b>-aient</b>."),
  D('Nous [mangions] souvent des crêpes.', 'manger, imparfait', ['mangeions', 'mangons', 'mangeons'], "Devant le i de -ions, le g se prononce déjà [ʒ] : nous mang<b>ions</b>."),
  D('Tu [finissais] toujours le premier.', 'finir, imparfait', ['finisais', 'finissait', 'finirais'], "2e groupe à l'imparfait : fin<b>iss</b>ais, avec « tu » → -ais."),
  D('Il [était] une fois un roi.', 'être, imparfait', ['étais', 'étai', 'est'], "Être à l'imparfait : il <b>était</b> (3e personne : -ait)."),
  D('Vous [faisiez] du bruit.', 'faire, imparfait', ['fesiez', 'faisez', 'faisiiez'], "Faire à l'imparfait : radical « fais- » + <b>-iez</b>."),
  D('Je [commençais] à lire.', 'commencer, imparfait', ['commencais', 'commençait', 'commenceais'], "La cédille garde le son [s] devant le a : je commen<b>ç</b>ais."),
  D('Les loups [avaient] faim.', 'avoir, imparfait', ['avait', 'avais', 'eurent'], "Avoir à l'imparfait, pluriel : ils av<b>aient</b>."),
  D('Elle [voyait] la mer.', 'voir, imparfait', ['voyais', 'voiait', 'vit'], "Voir à l'imparfait : radical « voy- » + <b>-ait</b>."),
  D('Demain, nous [irons] à la plage.', 'aller, futur', ['allerons', 'irions', 'iront'], "Aller au futur a un radical spécial : <b>ir-</b> → nous irons."),
  D('Tu [seras] content.', 'être, futur', ['sera', 'serais', 'sras'], "Être au futur : radical <b>ser-</b> + -as."),
  D("Ils [finiront] à l'heure.", 'finir, futur', ['finirons', 'finiraient', 'finissont'], "Pour « finir », le radical du futur est finir- : avec « ils » on ajoute <b>-ont</b>."),
  D('Je [ferai] mes devoirs.', 'faire, futur', ['fairai', 'ferais', 'fera'], "Faire au futur : radical <b>fer-</b> + -ai."),
  D('Vous [verrez] le château.', 'voir, futur', ['voirez', 'verriez', 'verez'], "Voir au futur : radical <b>verr-</b> (deux r) + -ez."),
  D('Elle [viendra] ce soir.', 'venir, futur', ['venira', 'viendrait', 'viendras'], "Venir au futur : radical <b>viendr-</b> + -a."),
  D('Nous [pourrons] jouer.', 'pouvoir, futur', ['pouvrons', 'pourons', 'pourrions'], "Pouvoir au futur : <b>pourr-</b>, avec deux r."),
  D('Tu [chanteras] au spectacle.', 'chanter, futur', ['chantras', 'chanterais', 'chantera'], "1er groupe au futur : l'infinitif entier + <b>-as</b> : chanter-as."),
  D('On [aura] le temps.', 'avoir, futur', ['aurra', 'aurait', 'avra'], "Avoir au futur : radical <b>aur-</b> + -a (« on » = 3e personne du singulier)."),
];

// ---------- 3. Le passé simple ----------

const PS_DICTEE = [
  D('Le prince [arriva] au château.', 'arriver, passé simple', ['arrivait', 'arrivat', 'arrivas'], "Verbe en -er au passé simple, 3e personne : <b>-a</b>."),
  D('Soudain, le loup [sauta] sur la table.', 'sauter, passé simple', ['sautait', 'sautat', 'sautai'], "Action soudaine, 1er groupe : il saut<b>a</b>."),
  D("Les chevaliers [partirent] à l'aube.", 'partir, passé simple', ['partèrent', 'partaient', 'partirents'], "Partir fait son passé simple en -i : ils part<b>irent</b>."),
  D('Ulysse [prit] son épée.', 'prendre, passé simple', ['prena', 'prenait', 'prie'], "Prendre au passé simple : il <b>prit</b>."),
  D('Elle [fut] très surprise.', 'être, passé simple', ['était', 'fu', 'fûtes'], "Être au passé simple : il/elle <b>fut</b>, sans accent."),
  D('Ils [eurent] peur du dragon.', 'avoir, passé simple', ['eûrent', 'avaient', 'eurrent'], "Avoir au passé simple : ils <b>eurent</b>."),
  D('La fée [fit] un geste.', 'faire, passé simple', ['faisa', 'fait', 'faisit'], "Faire au passé simple : elle <b>fit</b>."),
  D('Le roi [dit] : « Approchez ! »', 'dire, passé simple', ['disa', 'disait', 'disit'], "Dire au passé simple : il <b>dit</b> (même forme qu'au présent)."),
  D('Les enfants [finirent] leur repas.', 'finir, passé simple', ['finissèrent', 'finissaient', 'finirrent'], "2e groupe au passé simple : <b>-irent</b> au pluriel."),
  D('Il [vint] nous voir.', 'venir, passé simple', ['vena', 'venit', 'vient'], "Venir a un passé simple en « in » : il <b>vint</b>."),
  D('Elles [allèrent] dans la forêt.', 'aller, passé simple', ['allairent', 'allaient', 'alèrent'], "Au passé simple, « aller » prend les mêmes terminaisons que les verbes du 1er groupe : elles all<b>èrent</b>."),
  D('Le Cyclope [vit] les marins.', 'voir, passé simple', ['voya', 'voyait', 'vut'], "Voir au passé simple : il <b>vit</b>."),
  D('Les marins [marchèrent] longtemps.', 'marcher, passé simple', ['marchairent', 'marchaient', 'marcherent'], "Avec « ils », passé simple du 1er groupe en <b>-èrent</b>, avec un accent grave."),
  D('Il [voulut] partir.', 'vouloir, passé simple', ['voula', 'voulit', 'voulait'], "Vouloir fait son passé simple en -u : il voul<b>ut</b>."),
  D('Les loups [mangèrent] le festin.', 'manger, passé simple', ['mangeèrent', 'mangeaient', 'mangairent'], "Devant -èrent, pas de e ajouté : ils mang<b>èrent</b>."),
  D('Le chevalier [commença] son récit.', 'commencer, passé simple', ['commenca', 'commençait', 'commençat'], "La cédille garde le son [s] devant le a : il commen<b>ç</b>a."),
  D('Elle [put] enfin sortir.', 'pouvoir, passé simple', ['pouva', 'pouvait', 'pue'], "Pouvoir au passé simple : elle <b>put</b>."),
];

// ---------- 4. Reconnaître les temps et leurs valeurs ----------

const TENSE_BINS = [
  { id: 'present', label: 'Présent', icon: '⏺️' },
  { id: 'imparfait', label: 'Imparfait', icon: '🌫️' },
  { id: 'ps', label: 'Passé simple', icon: '⚡' },
  { id: 'futur', label: 'Futur', icon: '🚀' },
];

const TENSE_ITEMS = [
  S('il chantait', 'imparfait', "Terminaison <b>-ait</b> : imparfait."),
  S('il chanta', 'ps', "Verbe en -er, terminaison <b>-a</b> : passé simple."),
  S('il chantera', 'futur', "Infinitif + <b>-a</b> : futur."),
  S('il chante', 'present', "1er groupe, 3e personne : <b>-e</b> au présent."),
  S('nous finissions', 'imparfait', "<b>-iss-</b> + -ions : imparfait du 2e groupe."),
  S('ils finirent', 'ps', "<b>-irent</b> : passé simple du 2e groupe (ils finirent)."),
  S('nous finirons', 'futur', "Infinitif + <b>-ons</b> : futur."),
  S('nous finissons', 'present', "<b>-issons</b> : présent du 2e groupe."),
  S('elles firent', 'ps', "Faire → elles <b>firent</b> : passé simple."),
  S('elles feront', 'futur', "Radical <b>fer-</b> + -ont : futur."),
  S('elles faisaient', 'imparfait', "Radical « fais- » + <b>-aient</b> : imparfait."),
  S('elles font', 'present', "Elles <b>font</b> : présent de faire."),
  S('tu seras', 'futur', "Radical <b>ser-</b> : futur d'être."),
  S('il fut', 'ps', "Il <b>fut</b> : passé simple d'être."),
  S('tu étais', 'imparfait', "Tu <b>étais</b> : imparfait d'être."),
  S('tu es', 'present', "Tu <b>es</b> : présent d'être."),
];

const VALEUR_BINS = [
  { id: 'imp', label: 'Imparfait', icon: '🌫️', desc: 'arrière-plan : décor, description, habitude' },
  { id: 'ps', label: 'Passé simple', icon: '⚡', desc: 'premier plan : actions qui font avancer le récit' },
];

const VALEUR_ITEMS = [
  S('La brume (couvrir) encore le lac quand le bateau partit.', 'imp', "« Couvrait » décrit ce qui était déjà en cours quand le bateau est parti."),
  S('Dès que sa sœur rentrait, elle (lire) avec elle.', 'imp', "« Lisait » : la lecture se répète à chaque retour de sa sœur."),
  S('Le gardien était grand et (avoir) une cicatrice au menton.', 'imp', "« Avait » complète la description du gardien."),
  S('On attendait depuis une heure quand la porte (s’ouvrir).', 'ps', "« S’ouvrit » marque un événement qui interrompt l’attente et fait avancer le récit."),
  S('Il entra, (saluer) les invités et s’assit.', 'ps', "« Salua » s’insère entre deux actions du récit, au <b>passé simple</b>."),
  S("Chaque matin, il (se lever) tôt.", 'imp', "« Chaque matin » annonce une habitude : il se levait (<b>imparfait</b>)."),
  S('Tout était calme lorsqu’un cri (retentir).', 'ps', "Le cri interrompt le calme et fait avancer le récit : « retentit » est ici au <b>passé simple</b>."),
  S('Le château (être) immense et sombre.', 'imp', "C'est une description : le château était (<b>imparfait</b>)."),
  S('Tout à coup, la porte (claquer).', 'ps', "« Tout à coup » : la porte claqua (<b>passé simple</b>)."),
  S('Il (pleuvoir) depuis des heures.', 'imp', "Une action qui dure, en arrière-plan : il pleuvait (<b>imparfait</b>)."),
  S('Un jour, le roi (décider) de partir.', 'ps', "« Un jour » : action unique qui lance l'histoire, le roi décida (<b>passé simple</b>)."),
  S('Autrefois, les enfants (jouer) dehors.', 'imp', "« Autrefois » : habitude du passé, ils jouaient (<b>imparfait</b>)."),
  S('À cet instant, le dragon (surgir).', 'ps', "Action brève à un moment précis : le dragon surgit (<b>passé simple</b>)."),
  S('La forêt (sembler) calme.', 'imp', "Description du décor : la forêt semblait calme (<b>imparfait</b>)."),
];

const VALEUR_QUIZ = [
  Q("Dans un récit au passé, l'imparfait sert surtout à…", ['décrire le décor et les habitudes', 'raconter les actions soudaines', 'parler de demain', 'donner un ordre'],
    "L'<b>imparfait</b> peint l'arrière-plan : décor, portraits, habitudes, actions qui durent."),
  Q('« Les marins traversèrent l’océan en trois mois. » Pourquoi peut-on employer le passé simple ?', ['La traversée est racontée comme un événement complet', 'La traversée est forcément brève', 'La traversée est une habitude', 'La traversée est en cours au moment où on parle'],
    "Le passé simple présente la traversée comme un événement achevé du récit, même si elle <b>dure trois mois</b>."),
  Q('« Le soleil brillait. Soudain, un orage éclata. » Quel verbe est au premier plan ?', ['éclata', 'brillait'],
    "<b>Éclata</b> (passé simple) est l'action qui fait avancer l'histoire ; « brillait » décrit le décor."),
  Q('Complète au passé simple : « À cet instant, les rameurs … le signal. »', ['donnèrent', 'donnaient', 'donnèrent-ils', 'donnons'],
    'Le sujet « les rameurs » correspond à « ils ». Au passé simple, « donner » prend ici la terminaison <b>-èrent</b>.'),
  Q('Complète au futur : « Demain, je … les deux équipes. »', ['retrouverai', 'retrouvais', 'retrouverais', 'retrouva'],
    'Au futur, on ajoute <b>-ai</b> à « retrouver » avec « je ». « Retrouverais », avec un s, est au conditionnel.'),
];
const valueQuestion = 'Dans ce récit au passé, à quel temps faut-il conjuguer le verbe entre parenthèses ?';

export default {
  id: 'fr-ch3', subject: 'francais', title: 'Chapitre 3 – Conjuguer : présent, imparfait, futur, passé simple', short: 'Ch. 3',
  lessons: [
    {
      id: '6e-fr3-present', title: 'Le présent', icon: 'target', engine: 'mix', topic: 'Présent de l\'indicatif',
      params: { parts: [
        { engine: 'conjug', params: { generate: () => genTable({ tenses: ['present'] }), count: 2 } },
        { engine: 'dictee', params: { prompt: 'Conjugue le verbe au présent', items: PRESENT_DICTEE, count: 6 } },
      ] },
    },
    {
      id: '6e-fr3-imp-futur', title: 'Imparfait et futur', icon: 'question', engine: 'mix', topic: 'Imparfait et futur',
      params: { parts: [
        { engine: 'conjug', params: { generate: () => genTable({ tenses: ['imparfait', 'futur'] }), count: 2 } },
        { engine: 'dictee', params: { prompt: 'Conjugue le verbe au temps demandé', items: IMP_FUT_DICTEE, count: 6 } },
      ] },
    },
    {
      id: '6e-fr3-passe-simple', title: 'Le passé simple', icon: 'bolt', engine: 'mix', topic: 'Passé simple',
      params: { parts: [
        { engine: 'dictee', params: { prompt: 'Conjugue le verbe au passé simple', items: PS_DICTEE, count: 6 } },
        { engine: 'conjug', params: { generate: () => genTable({ tenses: ['passe-simple'], persons: [2, 5], rows: 2 }), count: 2 } },
        { engine: 'quiz', params: { generate: () => genConjQuestion({ tenses: ['passe-simple'], persons: [2, 5] }), count: 3 } },
      ] },
    },
    {
      id: '6e-fr3-valeurs', title: 'Quel temps ? Quel rôle ?', icon: 'file', engine: 'mix', topic: 'Reconnaître les temps et leurs valeurs',
      params: { parts: [
        { engine: 'sort', params: { prompt: 'À quel temps est ce verbe ?', questionPrompt: 'À quel temps est ce verbe ?', bins: TENSE_BINS, items: TENSE_ITEMS, perRound: 8 } },
        { engine: 'sort', params: { prompt: valueQuestion, questionPrompt: valueQuestion, bins: VALEUR_BINS, items: VALEUR_ITEMS, perRound: 6 } },
        { engine: 'quiz', params: { questions: VALEUR_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-fr3-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Présent, imparfait, futur, passé simple (révision)',
      params: { parts: [
        { engine: 'dictee', params: { prompt: 'Conjugue le verbe au temps demandé', items: [...PRESENT_DICTEE, ...IMP_FUT_DICTEE, ...PS_DICTEE], count: 5 } },
        { engine: 'sort', params: { prompt: 'À quel temps est ce verbe ?', questionPrompt: 'À quel temps est ce verbe ?', bins: TENSE_BINS, items: TENSE_ITEMS, perRound: 4 } },
        { engine: 'quiz', params: { questions: VALEUR_QUIZ, generate: () => genConjQuestion({ tenses: ['present', 'imparfait', 'futur', 'passe-simple'], persons: [2, 5] }), generateRatio: 0.6, count: 5 } },
      ] },
    },
  ],
};
