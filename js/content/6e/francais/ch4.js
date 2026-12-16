// Français – Chapitre 4 : passé composé (auxiliaire être / avoir, accord du participe passé avec être),
// plus-que-parfait, impératif présent, conditionnel présent.
// Programme du cycle 3 (BO n°16 du 17 avril 2025) : être, avoir, 1er et 2e groupes, faire, aller, dire, venir,
// pouvoir, voir, vouloir, prendre. Tables and MCQs from the generator in conjugaison.js.
import { genTable, genConjQuestion } from './conjugaison.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const D = (text, hint, wrong, explain) => ({ text, hint, wrong, explain });
const S = (label, bin, explain) => ({ label, bin, explain });

// ---------- 1. Le passé composé ----------

const AUX_BINS = [
  { id: 'etre', label: 'avec ÊTRE', icon: '🚶', desc: 'je suis allé…' },
  { id: 'avoir', label: 'avec AVOIR', icon: '✋', desc: "j'ai mangé…" },
];

const AUX_ITEMS = [
  S('aller', 'etre', "Aller se conjugue avec être : je <b>suis</b> allé(e)."),
  S('venir', 'etre', "Venir se conjugue avec être : elle <b>est</b> venue."),
  S('arriver', 'etre', "Nous <b>sommes</b> arrivés : arriver se conjugue avec être."),
  S('partir', 'etre', "Ils <b>sont</b> partis : partir se conjugue avec être."),
  S('tomber', 'etre', "Je <b>suis</b> tombé : tomber se conjugue avec être."),
  S('rester', 'etre', "Elle <b>est</b> restée : rester se conjugue avec être."),
  S('naître', 'etre', "Naître se conjugue avec être : il <b>est</b> né."),
  S('courir', 'avoir', "Courir se conjugue avec avoir : elle <b>a</b> couru. Le mouvement ne suffit pas à choisir l'auxiliaire."),
  S('mourir', 'etre', "Le roi <b>est</b> mort : mourir prend l'auxiliaire être."),
  S('devenir', 'etre', "Elle <b>est</b> devenue reine : devenir prend être."),
  S('manger', 'avoir', "J'<b>ai</b> mangé : la plupart des verbes prennent avoir."),
  S('finir', 'avoir', "Nous <b>avons</b> fini : auxiliaire avoir."),
  S('faire', 'avoir', "Tu <b>as</b> fait : auxiliaire avoir."),
  S('prendre', 'avoir', "Il <b>a</b> pris : auxiliaire avoir."),
  S('voir', 'avoir', "Vous <b>avez</b> vu : auxiliaire avoir."),
  S('être', 'avoir', "Piège : j'<b>ai</b> été. Le verbe être se conjugue avec avoir !"),
  S('avoir', 'avoir', "J'<b>ai</b> eu : avoir se conjugue avec lui-même."),
];

const PC_DICTEE = [
  D('Mes sœurs sont [arrivées] hier.', 'arriver, passé composé', ['arrivé', 'arrivés', 'arriver'], "Avec <b>être</b>, le participe s'accorde avec le sujet : mes sœurs (féminin pluriel) → arriv<b>ées</b>."),
  D('Nous avons [mangé] une crêpe.', 'manger, passé composé', ['mangés', 'manger', 'mangez'], "Avec <b>avoir</b>, le participe ne s'accorde pas avec le sujet : mangé."),
  D('Les filles sont [tombées] dans la neige.', 'tomber, passé composé', ['tombé', 'tombés', 'tomber'], "Auxiliaire être → accord avec « les filles » : tomb<b>ées</b>."),
  D('Elle est [venue] me voir.', 'venir, passé composé', ['venu', 'venus', 'venir'], "Avec être, accord avec « elle » (féminin) : ven<b>ue</b>."),
  D('Les garçons sont [allés] au stade.', 'aller, passé composé', ['allé', 'allées', 'aller'], "Auxiliaire être → masculin pluriel : all<b>és</b>."),
  D('Il a [fini] son livre.', 'finir, passé composé', ['finit', 'finis', 'finir'], "Participe passé du 2e groupe : fin<b>i</b> (on entend « finie » au féminin : pas de t ni de s)."),
  D("J'ai [pris] le train.", 'prendre, passé composé', ['prit', 'pri', 'prendu'], "Participe passé de prendre : pri<b>s</b> (au féminin : prise)."),
  D('Vous avez [fait] une erreur.', 'faire, passé composé', ['fais', 'fé', 'faites'], "Participe passé de faire : fai<b>t</b> (au féminin : faite)."),
  D('Ils ont [dit] bonjour.', 'dire, passé composé', ['dis', 'dits', 'dire'], "Participe passé de dire : di<b>t</b>, et avec avoir il ne s'accorde pas avec le sujet."),
  D('La reine est [restée] au château.', 'rester, passé composé', ['resté', 'restés', 'rester'], "Rester prend être → accord avec « la reine » : rest<b>ée</b>."),
  D('Tu as [vu] le film ?', 'voir, passé composé', ['vue', 'vus', 'voir'], "Participe passé de voir : <b>vu</b>. Avec avoir, on ne l'accorde pas avec le sujet."),
  D('Nous [sommes] partis tôt.', 'auxiliaire du passé composé', ['avons', 'somme', 'sont'], "Partir se conjugue avec <b>être</b> : nous sommes partis."),
  D('Ils [ont] voulu jouer.', 'auxiliaire du passé composé', ['sont', 'on', 'onts'], "Vouloir se conjugue avec <b>avoir</b> : ils ont voulu."),
  D('Elles sont [nées] en mai.', 'naître, passé composé', ['né', 'nés', 'naître'], "Naître prend être → féminin pluriel : n<b>ées</b>."),
  D("J'ai [pu] entrer.", 'pouvoir, passé composé', ['put', 'pus', 'pue'], "Participe passé de pouvoir : <b>pu</b>."),
  D('Ma tante est [devenue] médecin.', 'devenir, passé composé', ['devenu', 'devenus', 'devenir'], "Devenir prend être → accord avec « ma tante » : deven<b>ue</b>."),
];

// ---------- 2. Le plus-que-parfait ----------

const PQP_DICTEE = [
  D('Il [avait] déjà mangé.', 'auxiliaire, plus-que-parfait', ['avais', 'a', 'aurait'], "Plus-que-parfait = auxiliaire à l'<b>imparfait</b> : il avait mangé."),
  D('Nous [étions] partis la veille.', 'auxiliaire, plus-que-parfait', ['avions', 'étaient', 'sommes'], "Partir prend être, à l'imparfait : nous <b>étions</b> partis."),
  D('Elles étaient [arrivées] trop tard.', 'arriver, plus-que-parfait', ['arrivé', 'arrivés', 'arriver'], "Avec être, accord avec le sujet « elles » : arriv<b>ées</b>."),
  D('Tu avais [fini] ton dessert.', 'finir, plus-que-parfait', ['finit', 'finis', 'finir'], "Participe passé de finir : <b>fini</b>."),
  D("J'[avais] vu ce film.", 'auxiliaire, plus-que-parfait', ['avait', 'étais', 'ai'], "Avoir à l'imparfait avec « je » : j'<b>avais</b> vu."),
  D('Vous aviez [fait] vos devoirs.', 'faire, plus-que-parfait', ['faits', 'fais', 'faire'], "Participe passé de faire : <b>fait</b>. Avec avoir, on ne l'accorde pas avec le sujet."),
  D('Ils [avaient] pris la route.', 'auxiliaire, plus-que-parfait', ['avait', 'étaient', 'ont'], "Prendre se conjugue avec avoir, à l'imparfait : ils <b>avaient</b> pris."),
  D('La fée était [venue] la nuit.', 'venir, plus-que-parfait', ['venu', 'venus', 'venir'], "Venir prend être → accord avec « la fée » : ven<b>ue</b>."),
  D('On [avait] dit non.', 'auxiliaire, plus-que-parfait', ['avaient', 'était', 'a'], "« On » = 3e personne du singulier : on <b>avait</b> dit."),
  D('Les deux frères étaient [tombés] malades.', 'tomber, plus-que-parfait', ['tombé', 'tombées', 'tomber'], "Avec être, accord avec « les deux frères » (masculin pluriel) : tomb<b>és</b>."),
  D('Le loup avait [voulu] entrer.', 'vouloir, plus-que-parfait', ['voulut', 'voulus', 'vouloir'], "Participe passé de vouloir : <b>voulu</b>."),
  D('Elle [était] restée seule.', 'auxiliaire, plus-que-parfait', ['avait', 'étais', 'est'], "Rester prend être : elle <b>était</b> restée."),
  D('Nous avions [chanté] toute la soirée.', 'chanter, plus-que-parfait', ['chantés', 'chanter', 'chantait'], "Avec avoir, pas d'accord avec le sujet : <b>chanté</b>."),
  D('Tu [étais] allé au marché.', 'auxiliaire, plus-que-parfait', ['avais', 'était', 'es'], "Aller prend être : tu <b>étais</b> allé."),
  D('Elles avaient [pu] dormir.', 'pouvoir, plus-que-parfait', ['pus', 'put', 'pues'], "Participe passé de pouvoir : <b>pu</b>, invariable ici."),
];

const PQP_QUIZ = [
  Q('Le plus-que-parfait se forme avec…', ["l'auxiliaire à l'imparfait + le participe passé", "l'auxiliaire au présent + le participe passé", 'le radical du futur + -ais', "l'infinitif + -ai"],
    "Plus-que-parfait = <b>avais/étais</b> (imparfait) + participe passé : j'avais chanté, j'étais parti."),
  Q('Le plus-que-parfait exprime une action…', ['antérieure à une autre action passée', 'qui se passera demain', 'qui se passe maintenant', 'imaginaire'],
    "« Quand je suis arrivé, il <b>était parti</b> » : son départ a eu lieu <b>avant</b> mon arrivée."),
  Q('« Il avait plu toute la nuit » est au…', ['plus-que-parfait', 'passé composé', 'imparfait', 'passé simple'],
    "Auxiliaire à l'imparfait (avait) + participe (plu) : <b>plus-que-parfait</b>."),
  Q('« Nous sommes partis » est au…', ['passé composé', 'plus-que-parfait', 'présent', 'passé simple'],
    "Auxiliaire au <b>présent</b> (sommes) + participe passé : passé composé."),
];

// ---------- 3. L'impératif présent ----------

const IMPER_DICTEE = [
  D('Léo, [range] ta chambre !', 'ranger, impératif, tu', ['ranges', 'rangez', 'rangeons'], "1er groupe à l'impératif avec « tu » : <b>pas de -s</b> → range !"),
  D('Les enfants, [finissez] vos assiettes !', 'finir, impératif, vous', ['finisez', 'finissiez', 'finirez'], "2e groupe, personne « vous » : fin<b>issez</b> !"),
  D('Tom, [mange] ta soupe !', 'manger, impératif, tu', ['manges', 'mangez', 'mangeons'], "Verbe en -er : pas de -s à l'impératif avec « tu » → <b>mange</b> !"),
  D('Vite, [allons] au parc !', 'aller, impératif, nous', ['allez', 'allions', 'irons'], "Aller, personne « nous » : <b>allons</b> !"),
  D('Léa, [va] chercher du pain !', 'aller, impératif, tu', ['vas', 'vat', 'aller'], "Aller à l'impératif : <b>va</b> ! (sans -s)."),
  D('Paul, [fais] attention !', 'faire, impératif, tu', ['fait', 'faites', 'fai'], "Faire, avec « tu » : <b>fais</b> ! (avec un -s, ce n'est pas un verbe en -er)."),
  D('Les amis, [soyez] sages !', 'être, impératif, vous', ['soyiez', 'êtes', 'soiez'], "Être à l'impératif : sois, soyons, <b>soyez</b>."),
  D('Max, [sois] prudent !', 'être, impératif, tu', ['soit', 'soi', 'es'], "Être à l'impératif avec « tu » : <b>sois</b> !"),
  D('Ensemble, [chantons] fort !', 'chanter, impératif, nous', ['chantions', 'chantez', 'chanterons'], "Personne « nous » : <b>chantons</b> !"),
  D('Lucas, [prends] ton manteau !', 'prendre, impératif, tu', ['prend', 'prent', 'prenez'], "Prendre avec « tu » : <b>prends</b> !"),
  D('Mes enfants, [dites] merci !', 'dire, impératif, vous', ['disez', 'disiez', 'dîtes'], "Dire, personne « vous » : <b>dites</b> ! (comme au présent)."),
  D('Sam, [choisis] une carte !', 'choisir, impératif, tu', ['choisit', 'choisi', 'choisissez'], "2e groupe avec « tu » : chois<b>is</b> !"),
  D('Emma, [viens] ici !', 'venir, impératif, tu', ['vient', 'viennes', 'venez'], "Venir avec « tu » : <b>viens</b> !"),
  D('Nina, [écoute] la musique !', 'écouter, impératif, tu', ['écoutes', 'écoutez', 'écoutons'], "Verbe en -er : pas de -s avec « tu » → <b>écoute</b> !"),
  D('Mes amis, [ayez] confiance !', 'avoir, impératif, vous', ['ayiez', 'avez', 'aiez'], "Avoir à l'impératif : aie, ayons, <b>ayez</b>."),
  D("Zoé, n'[aie] pas peur !", 'avoir, impératif, tu', ['aies', 'ai', 'as'], "Avoir à l'impératif avec « tu » : <b>aie</b> !"),
];

const IMPER_QUIZ = [
  Q("À quoi sert l'impératif ?", ['À donner un ordre ou un conseil', 'À raconter au passé', 'À décrire un décor', 'À exprimer une hypothèse'],
    "L'<b>impératif</b> sert à ordonner, conseiller, interdire : « Range ta chambre ! »."),
  Q("À l'impératif, combien y a-t-il de personnes ?", ['3 (tu, nous, vous)', '6', '1', '2'],
    "Seulement <b>3 personnes</b>, et on n'écrit pas le pronom sujet : chante, chantons, chantez."),
  Q('Quelle forme est correcte ?', ['Chante plus fort !', 'Chantes plus fort !', 'Chantent plus fort !'],
    "On écrit « <b>chante</b> » à la 2e personne du singulier de l'impératif. On ajoute un -s devant certains pronoms pour la liaison : « manges-en », « vas-y »."),
];

// ---------- 4. Le conditionnel présent ----------

const COND_DICTEE = [
  D("Je [voudrais] un verre d'eau.", 'vouloir, conditionnel', ['voudrai', 'voulais', 'vouderais'], "Conditionnel = radical du futur (voudr-) + <b>-ais</b> : je voudrais (demande polie)."),
  D("Si j'étais riche, j'[achèterais] un château.", 'acheter, conditionnel', ['achèterai', 'acheterais', 'achetrais'], "Radical du futur « achèter- » + <b>-ais</b>. Ici, « si j'étais riche » pose une condition imaginée et le conditionnel indique ce qui se passerait."),
  D("Tu [pourrais] m'aider ?", 'pouvoir, conditionnel', ['pourais', 'pourras', 'pouvais'], "Radical <b>pourr-</b> (deux r) + -ais."),
  D('Nous [aimerions] partir.', 'aimer, conditionnel', ['aimerons', 'aimions', 'aimerrions'], "Infinitif + terminaison de l'imparfait <b>-ions</b> : nous aimerions."),
  D('Il [serait] content.', 'être, conditionnel', ['sera', 'serai', 'serais'], "Radical du futur « ser- » + <b>-ait</b>."),
  D('Ils [feraient] le tour du monde.', 'faire, conditionnel', ['feront', 'faisaient', 'fairaient'], "Radical du futur « fer- » + <b>-aient</b>."),
  D('Elle [aurait] peur.', 'avoir, conditionnel', ['aura', 'aurais', 'avait'], "Radical du futur « aur- » + <b>-ait</b>."),
  D('On [irait] à la plage.', 'aller, conditionnel', ['ira', 'allerait', 'irais'], "Radical du futur « ir- » + <b>-ait</b> (« on » = 3e personne du singulier)."),
  D('Je [finirais] bien ce gâteau.', 'finir, conditionnel', ['finirai', 'finissais', 'finirait'], "Infinitif « finir » + <b>-ais</b> : je finirais."),
  D('Vous [viendriez] avec nous ?', 'venir, conditionnel', ['viendrez', 'veniez', 'veniriez'], "Radical du futur « viendr- » + <b>-iez</b>."),
  D('Nous [verrions] la mer.', 'voir, conditionnel', ['verrons', 'voirions', 'voyions'], "Radical du futur « verr- » + <b>-ions</b>."),
  D('Tu [dirais] la vérité.', 'dire, conditionnel', ['diras', 'disais', 'dirait'], "Radical « dir- » + <b>-ais</b>."),
  D('Ils [prendraient] le train.', 'prendre, conditionnel', ['prendront', 'prenaient', 'prenderaient'], "Radical « prendr- » + <b>-aient</b>."),
  D('Je [jouerais] dehors.', 'jouer, conditionnel', ['jouerai', 'jouais', 'jourais'], "Infinitif « jouer » + <b>-ais</b>. Au futur ce serait « jouerai », sans s."),
  D('Elles [chanteraient] avec joie.', 'chanter, conditionnel', ['chanteront', 'chantaient', 'chantraient'], "Infinitif « chanter » + <b>-aient</b>."),
];

const COND_BINS = [
  { id: 'futur', label: 'Futur', icon: '🚀', desc: '-ai, -as, -a, -ons, -ez, -ont' },
  { id: 'cond', label: 'Conditionnel', icon: '💭', desc: '-ais, -ais, -ait, -ions, -iez, -aient' },
];

const COND_ITEMS = [
  S('je chanterai', 'futur', "Avec « je », le futur finit par <b>-ai</b>."),
  S('je chanterais', 'cond', "Avec « je », le conditionnel finit par <b>-ais</b>."),
  S('il finira', 'futur', "Terminaison <b>-a</b> : futur."),
  S('il finirait', 'cond', "Terminaison <b>-ait</b> après le radical du futur : conditionnel."),
  S('nous irons', 'futur', "Terminaison <b>-ons</b> : futur."),
  S('nous irions', 'cond', "Terminaison <b>-ions</b> après le radical du futur : conditionnel."),
  S('vous feriez', 'cond', "Terminaison <b>-iez</b> : conditionnel."),
  S('vous ferez', 'futur', "Terminaison <b>-ez</b> : futur."),
  S('ils pourront', 'futur', "Terminaison <b>-ont</b> : futur."),
  S('ils pourraient', 'cond', "Terminaison <b>-aient</b> : conditionnel."),
  S('tu aurais', 'cond', "Radical « aur- » + <b>-ais</b> : conditionnel."),
  S('tu auras', 'futur', "Radical « aur- » + <b>-as</b> : futur."),
];

const AVOIR_DICTEE = [
  D('Les cartes ? Nous les avons [rangées]. (ranger)', 'les = les cartes', ['rangé', 'rangés'], 'Le COD « les » est placé avant « avons rangées » et reprend « les cartes », féminin pluriel.'),
  D('Ce livre ? Je l’ai [lu]. (lire)', 'l’ = le livre', ['lue', 'lus'], '« l’ » reprend « le livre », masculin singulier.'),
  D('La lettre ? Vous l’avez [écrite]. (écrire)', 'l’ = la lettre', ['écrit', 'écrites'], '« l’ » reprend « la lettre », féminin singulier.'),
  D('Les billets ? Tu les as [pris]. (prendre)', 'les = les billets', ['prise', 'prises'], '« les » reprend « les billets », masculin pluriel. « pris » se termine déjà par s.'),
  D('Cette chanson ? On l’a [entendue]. (entendre)', 'l’ = cette chanson', ['entendu', 'entendues'], '« l’ » représente « cette chanson », féminin singulier.'),
  D('Ces deux exercices ? Il les a [terminés]. (terminer)', 'les = ces deux exercices', ['terminé', 'terminées'], 'Le COD avant le verbe reprend un masculin pluriel.'),
  D('Les affiches ? Elle les avait [collées]. (coller)', 'les = les affiches', ['collé', 'collés'], 'La règle vaut aussi au plus-que-parfait : « les » représente les affiches.'),
  D('Jade et Zoé ? Les voisins les ont [invitées]. (inviter)', 'les = Jade et Zoé', ['invité', 'invités'], 'On accorde avec les deux personnes invitées, pas avec le sujet « les voisins ».'),
  D('Les voisins ? Jade les a [invités]. (inviter)', 'les = les voisins', ['invitée', 'invitées'], 'On accorde avec « les voisins », masculin pluriel, pas avec Jade.'),
  D('Cette soupe ? Mes amis l’ont [préparée]. (préparer)', 'l’ = cette soupe', ['préparé', 'préparés'], 'On accorde avec « cette soupe », féminin singulier.'),
  D('Les photos ? Vous les avez [vues]. (voir)', 'les = les photos', ['vu', 'vus'], 'Le COD « les » précède l’auxiliaire et représente « les photos ».'),
  D('Ces fleurs ? Malo les avait [cueillies]. (cueillir)', 'les = ces fleurs', ['cueilli', 'cueillis'], 'Le pronom COD placé avant « avait cueillies » représente « ces fleurs ».'),
  D('Nous avons [rangé] les cartes. (ranger)', 'Nous avons rangé quoi ?', ['rangées', 'rangés'], 'Le COD « les cartes » est placé après : pas d’accord.'),
  D('Elles ont [pris] des billets. (prendre)', 'Elles ont pris quoi ?', ['prise', 'prises'], 'Le COD est après. Avec avoir, on n’accorde pas avec le sujet « elles ».'),
  D('Elle leur a [parlé]. (parler)', 'Elle a parlé à qui ?', ['parlée', 'parlés'], '« leur » répond à « à qui ? » : c’est un COI. Pas d’accord dans cette phrase.'),
];

export default {
  id: 'fr-ch4', subject: 'francais', title: 'Chapitre 4 – Conjuguer : temps composés, impératif, conditionnel', short: 'Ch. 4',
  lessons: [
    {
      id: '6e-fr4-pc', title: 'Le passé composé', icon: 'shapes', engine: 'mix', topic: 'Passé composé',
      params: { parts: [
        { engine: 'sort', params: { prompt: 'Au passé composé, quel auxiliaire ?', bins: AUX_BINS, items: AUX_ITEMS, perRound: 6 } },
        { engine: 'dictee', params: { prompt: 'Complète au passé composé', items: PC_DICTEE, count: 6 } },
        { engine: 'conjug', params: { generate: () => genTable({ tenses: ['passe-compose'] }), count: 1 } },
      ] },
    },
    {
      id: '6e-fr4-pqp', title: 'Le plus-que-parfait', icon: 'clock', engine: 'mix', topic: 'Plus-que-parfait',
      params: { parts: [
        { engine: 'quiz', params: { questions: PQP_QUIZ, count: 2 } },
        { engine: 'dictee', params: { prompt: 'Complète au plus-que-parfait', items: PQP_DICTEE, count: 6 } },
        { engine: 'conjug', params: { generate: () => genTable({ tenses: ['plus-que-parfait'] }), count: 1 } },
      ] },
    },
    {
      id: '6e-fr4-imperatif', title: "L'impératif présent", icon: 'sound', engine: 'mix', topic: 'Impératif présent',
      params: { parts: [
        { engine: 'quiz', params: { questions: IMPER_QUIZ, count: 2 } },
        { engine: 'dictee', params: { prompt: "Conjugue le verbe à l'impératif présent", items: IMPER_DICTEE, count: 6 } },
        { engine: 'conjug', params: { generate: () => genTable({ tenses: ['imperatif'] }), count: 2 } },
      ] },
    },
    {
      id: '6e-fr4-conditionnel', title: 'Le conditionnel présent', icon: 'chat', engine: 'mix', topic: 'Conditionnel présent',
      params: { parts: [
        { engine: 'sort', params: { prompt: 'Futur ou conditionnel ?', bins: COND_BINS, items: COND_ITEMS, perRound: 6 } },
        { engine: 'dictee', params: { prompt: 'Conjugue le verbe au conditionnel présent', items: COND_DICTEE, count: 6 } },
        { engine: 'conjug', params: { generate: () => genTable({ tenses: ['conditionnel'] }), count: 1 } },
      ] },
    },
    {
      id: '6e-fr4-avoir-cod', title: 'Avec avoir : le COD avant le verbe', icon: 'pen', engine: 'dictee', topic: 'Participe passé avec avoir',
      params: { items: AVOIR_DICTEE, count: 7, prompt: 'Écris le participe passé du verbe entre parenthèses. Avec avoir, accorde avec le COD placé avant le verbe.' },
    },
    {
      id: '6e-fr4-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Temps composés, impératif, conditionnel (révision)',
      params: { parts: [
        { engine: 'sort', params: { prompt: 'Au passé composé, quel auxiliaire ?', bins: AUX_BINS, items: AUX_ITEMS, perRound: 4 } },
        { engine: 'dictee', params: { prompt: 'Complète avec la bonne forme du verbe', items: [...PC_DICTEE, ...IMPER_DICTEE, ...COND_DICTEE], count: 5 } },
        { engine: 'quiz', params: { questions: [...PQP_QUIZ, ...IMPER_QUIZ], generate: () => genConjQuestion({ tenses: ['passe-compose', 'plus-que-parfait', 'imperatif', 'conditionnel'] }), generateRatio: 0.6, count: 5 } },
      ] },
    },
  ],
};
