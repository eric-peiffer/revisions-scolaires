// Français – Chapitre 2 : les fonctions dans la phrase.
// Programme du cycle 3 (BO n°16 du 17 avril 2025) : sujet, verbe, COD, COI, attribut du sujet, compléments
// circonstanciels, expansions du nom (épithète, complément du nom), phrase simple / complexe.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const T = (sentence, ask, explain) => ({ sentence, ask, explain });
const S = (label, bin, explain) => ({ label, bin, explain });

// ---------- 1. Sujet et verbe ----------

const SUJET_TAGS = [
  T('[Le petit chat] dort sur le lit.', 'Touche le sujet (tout le groupe).', "« C'est <b>le petit chat</b> qui dort » : c'est le sujet du verbe « dort »."),
  T('[Mes deux cousines] arrivent demain.', 'Touche le sujet (tout le groupe).', "« Ce sont <b>mes deux cousines</b> qui arrivent » : sujet pluriel, d'où « arrivent »."),
  T('Dans la forêt vivait [un vieux loup].', 'Touche le sujet (tout le groupe).', "« C'est <b>un vieux loup</b> qui vivait » : le sujet est <b>inversé</b>, placé après le verbe."),
  T('[Nous] partons en vacances.', 'Touche le sujet.', "« C'est <b>nous</b> qui partons » : le sujet est un pronom personnel."),
  T('Le soir, [les oiseaux du lac] chantent.', 'Touche le sujet (tout le groupe).', "« Ce sont <b>les oiseaux du lac</b> qui chantent » ; « le soir » est un complément circonstanciel."),
  T('[Ulysse et ses compagnons] quittent Troie.', 'Touche le sujet (tout le groupe).', "« Ce sont <b>Ulysse et ses compagnons</b> qui quittent Troie » : deux noms reliés par « et », donc verbe au pluriel."),
  T('Sur la colline se dresse [un château].', 'Touche le sujet.', "« C'est <b>un château</b> qui se dresse » : sujet inversé, après le verbe."),
  T('Les enfants [jouent] au ballon.', 'Touche le verbe conjugué.', "<b>Jouent</b> change si on change le temps (jouaient, joueront) : c'est le verbe."),
  T('Chaque matin, Léo [prend] le bus.', 'Touche le verbe conjugué.', "<b>Prend</b> : on peut dire « Léo prenait le bus ». C'est le verbe, conjugué avec le sujet Léo."),
  T('Les sorcières [préparent] une potion.', 'Touche le verbe conjugué.', "<b>Préparent</b> (préparer) s'accorde avec le sujet pluriel « les sorcières »."),
  T('Demain, nous [irons] à la mer.', 'Touche le verbe conjugué.', "<b>Irons</b> est le verbe aller au futur, avec le sujet « nous »."),
  T('Le loup [a] [mangé] la grand-mère.', 'Touche le verbe conjugué (2 mots).', "Au passé composé : auxiliaire <b>a</b> + participe passé <b>mangé</b>."),
];

const SUJET_QUIZ = [
  Q("Comment trouver le sujet d'un verbe ?", ["On encadre : « C'est… qui » + verbe", 'On pose « verbe + quoi ? »', 'On demande « où ? quand ? »', "C'est toujours le premier mot"],
    "On encadre : « <b>C'est</b> le chat <b>qui</b> dort ». Attention : le sujet n'est pas toujours en début de phrase !"),
  Q('Dans « Au loin brillent les étoiles », le sujet est…', ['les étoiles', 'Au loin', 'brillent', 'loin'],
    "« Ce sont <b>les étoiles</b> qui brillent » : le sujet est <b>inversé</b>, après le verbe."),
  Q('Avec quel mot le verbe s\'accorde-t-il ?', ['avec son sujet', 'avec le COD', 'avec le complément de lieu', 'avec le dernier mot'],
    "Le verbe s'accorde en personne et en nombre avec son <b>sujet</b> : « les enfants <b>jouent</b> »."),
  Q('Dans « Les fleurs du jardin poussent », le nom noyau du sujet est…', ['fleurs', 'jardin', 'Les', 'poussent'],
    "Le sujet est « les fleurs du jardin » ; son noyau est <b>fleurs</b> (pluriel), d'où « poussent »."),
  Q('Quelle sorte de mot peut être sujet ?', ['un pronom (il, nous…)', 'une préposition', 'un adverbe', 'une conjonction'],
    "Le sujet est souvent un groupe nominal ou un <b>pronom</b> : « <b>Il</b> pleut », « <b>Nous</b> chantons »."),
];

// ---------- 2. COD et COI ----------

const COD_TAGS = [
  T('Le renard mange [le fromage].', 'Touche le COD.', "Le renard mange quoi ? <b>le fromage</b>, sans préposition : COD."),
  T('Léa écrit [une longue lettre].', 'Touche le COD (tout le groupe).', "Léa écrit quoi ? <b>une longue lettre</b> : COD, directement après le verbe."),
  T('Ulysse aveugle [le Cyclope].', 'Touche le COD.', "Ulysse aveugle qui ? <b>le Cyclope</b>, sans préposition : COD."),
  T('Je [la] regarde.', "Touche le COD (c'est un pronom).", "Je regarde qui ? <b>la</b> (la lune, Léa…) : le COD est un pronom placé <b>avant</b> le verbe."),
  T('Les enfants cueillent [des fraises des bois].', 'Touche le COD (tout le groupe).', "Ils cueillent quoi ? <b>des fraises des bois</b> : tout le groupe est COD."),
  T('Cendrillon perd [sa pantoufle de verre].', 'Touche le COD (tout le groupe).', "Cendrillon perd quoi ? <b>sa pantoufle de verre</b> : COD."),
  T('Il parle [à son ami].', 'Touche le COI (tout le groupe).', "Il parle à qui ? <b>à son ami</b> : le complément commence par une préposition (à) : COI."),
  T('Nous pensons [à nos vacances].', 'Touche le COI (tout le groupe).', "Nous pensons à quoi ? <b>à nos vacances</b> : COI, introduit par « à »."),
  T('Elle se souvient [de ce conte].', 'Touche le COI (tout le groupe).', "Elle se souvient de quoi ? <b>de ce conte</b> : COI, introduit par « de »."),
  T('Tom téléphone [à sa grand-mère].', 'Touche le COI (tout le groupe).', "Tom téléphone à qui ? <b>à sa grand-mère</b> : COI."),
  T('Le roi obéit [à la reine].', 'Touche le COI (tout le groupe).', "Le roi obéit à qui ? <b>à la reine</b> : COI, avec la préposition « à »."),
];

const COD_BINS = [
  { id: 'cod', label: 'COD', icon: '🎯', desc: 'verbe + qui ? quoi ? (sans préposition)' },
  { id: 'coi', label: 'COI', icon: '🪝', desc: 'un complément construit avec à, de… ou repris par un pronom' },
];

const COD_ITEMS = [
  S('Il lit <u>un roman</u>.', 'cod', "Il lit quoi ? un roman, sans préposition : <b>COD</b>."),
  S('Il rêve <u>de dragons</u>.', 'coi', "Il rêve de quoi ? « de » est une préposition : <b>COI</b>."),
  S('Elle ressemble <u>à sa mère</u>.', 'coi', "Elle ressemble à qui ? avec « à » : <b>COI</b>."),
  S('Le chat attrape <u>la souris</u>.', 'cod', "Le chat attrape quoi ? la souris, directement : <b>COD</b>."),
  S('Je doute <u>de sa parole</u>.', 'coi', "Je doute de quoi ? avec « de » : <b>COI</b>."),
  S('Nous aimons <u>les contes</u>.', 'cod', "Nous aimons quoi ? les contes, sans préposition : <b>COD</b>."),
  S('Le bruit nuit <u>à sa santé</u>.', 'coi', "Le bruit nuit à quoi ? avec « à » : <b>COI</b>."),
  S('Le héros affronte <u>le monstre</u>.', 'cod', "Il affronte qui ? le monstre, directement : <b>COD</b>."),
  S('Elle parle <u>de son voyage</u>.', 'coi', "Elle parle de quoi ? avec « de » : <b>COI</b>."),
  S('Tu prépares <u>le repas</u>.', 'cod', "Tu prépares quoi ? le repas : <b>COD</b>."),
];

const COD_QUIZ = [
  Q('Le COD répond à la question…', ['verbe + qui ? / quoi ? sans préposition', 'verbe + à qui ? / de quoi ?', 'où ? quand ? comment ?', "c'est… qui ?"],
    "Le <b>COD</b> se rattache <b>directement</b> au verbe, sans préposition : « Il mange (quoi ?) une pomme »."),
  Q('Comment remplacer le COI dans « Il parle à sa sœur » ?', ['Il lui parle.', 'Il la parle.', 'Il parle elle.', 'Il parle sa sœur.'],
    "On dit « parler <b>à</b> quelqu'un » : « à sa sœur » est COI. On peut le remplacer par le pronom <b>lui</b>, sans préposition visible."),
];

// ---------- 3. L'attribut du sujet ----------

const ATTR_TAGS = [
  T('La mer semble [calme].', "Touche l'attribut du sujet.", "Après le verbe d'état « semble », <b>calme</b> dit comment est la mer : attribut du sujet."),
  T('Ce chevalier est [courageux].', "Touche l'attribut du sujet.", "« Être » est un verbe d'état : <b>courageux</b> est une caractéristique du chevalier."),
  T('Les enfants deviennent [grands].', "Touche l'attribut du sujet.", "« Devenir » est un verbe d'état ; <b>grands</b> s'accorde avec « les enfants »."),
  T('Le ciel paraît [menaçant].', "Touche l'attribut du sujet.", "Après « paraît » (verbe d'état), <b>menaçant</b> qualifie le ciel : attribut du sujet."),
  T('Pinocchio devient [un vrai petit garçon].', "Touche l'attribut du sujet (tout le groupe).", "Pinocchio = <b>un vrai petit garçon</b> : un groupe nominal peut aussi être attribut."),
  T('La porte reste [fermée].', "Touche l'attribut du sujet.", "« Rester » est un verbe d'état : <b>fermée</b> s'accorde avec « la porte » (féminin)."),
  T("Le loup a l'air [méchant].", "Touche l'attribut du sujet.", "« Avoir l'air » fonctionne comme un verbe d'état : <b>méchant</b> décrit le loup."),
  T('Méduse est [un monstre terrifiant].', "Touche l'attribut du sujet (tout le groupe).", "Méduse = <b>un monstre terrifiant</b>, après le verbe d'état « est »."),
  T('Les rues demeurent [désertes].', "Touche l'attribut du sujet.", "« Demeurer » = rester, verbe d'état ; <b>désertes</b> s'accorde avec « les rues »."),
];

const ATTR_BINS = [
  { id: 'attribut', label: 'Attribut du sujet', icon: '🪞', desc: "après être, sembler, devenir, rester…" },
  { id: 'cod', label: 'COD', icon: '🎯', desc: 'complément relié directement au verbe' },
];

const ATTR_ITEMS = [
  S('Il est <u>médecin</u>.', 'attribut', "Il = médecin, avec le verbe d'état « être » : <b>attribut</b>."),
  S('Il soigne <u>les malades</u>.', 'cod', "« Soigner » est un verbe d'action : il soigne qui ? <b>COD</b>."),
  S('Elle devient <u>une reine</u>.', 'attribut', "Elle = une reine, avec « devenir » : <b>attribut</b>."),
  S('Elle épouse <u>le roi</u>.', 'cod', "Elle épouse qui ? le roi : <b>COD</b> (elle n'est pas le roi !)."),
  S('Le lac semble <u>gelé</u>.', 'attribut', "Après « sembler », « gelé » décrit le lac : <b>attribut</b>."),
  S('Le froid gèle <u>le lac</u>.', 'cod', "Le froid gèle quoi ? le lac : <b>COD</b>."),
  S('Ce gâteau paraît <u>délicieux</u>.', 'attribut', "Après « paraître », « délicieux » qualifie le gâteau : <b>attribut</b>."),
  S('Je mange <u>ce gâteau</u>.', 'cod', "Je mange quoi ? ce gâteau : <b>COD</b>."),
  S('Tu restes <u>calme</u>.', 'attribut', "Après « rester », « calme » te décrit : <b>attribut</b>."),
  S('Tu gardes <u>ton calme</u>.', 'cod', "Tu gardes quoi ? ton calme : <b>COD</b> du verbe d'action « garder »."),
];

const ATTR_QUIZ = [
  Q("Quel verbe est un verbe d'état ?", ['sembler', 'manger', 'courir', 'prendre'],
    "Les verbes d'état : <b>être, paraître, sembler, devenir, demeurer, rester, avoir l'air</b>. Ils relient le sujet à son attribut."),
  Q("L'attribut du sujet donne…", ['une caractéristique du sujet', "le lieu de l'action", "le moment de l'action", 'ce que le sujet mange'],
    "L'<b>attribut</b> dit comment est (ou ce qu'est) le sujet : « Le ciel est <b>gris</b> »."),
  Q('Pourquoi écrit-on « gentilles » dans « Les fées sont gentilles » ?', ['Il s\'accorde avec le sujet « les fées »', 'Il s\'accorde avec le verbe', 'Il est toujours au pluriel', 'Il s\'accorde avec un COD'],
    "L'attribut s'accorde avec le <b>sujet</b> : les fées (féminin pluriel) → gentill<b>e</b> (féminin), gentille<b>s</b> (pluriel)."),
  Q('Dans « Il est devenu <b>pilote</b> », « pilote » est…', ['attribut du sujet', 'COD', 'COI', 'complément circonstanciel'],
    "« Devenir » est un verbe d'état : il = pilote. C'est un <b>attribut du sujet</b>."),
];

// ---------- 4. Compléments circonstanciels ----------

const CC_TAGS = [
  T('[Ce matin], Léo a raté le bus.', 'Touche le complément circonstanciel de temps.', "Quand ? <b>ce matin</b> : on peut le déplacer (Léo a raté le bus ce matin)."),
  T('Les loups hurlent [dans la forêt].', 'Touche le complément circonstanciel de lieu.', "Où ? <b>dans la forêt</b> : on peut le supprimer, la phrase reste correcte."),
  T('Le chat avance [sans bruit].', 'Touche le complément circonstanciel de manière.', "Comment ? <b>sans bruit</b> : c'est un CC de manière."),
  T('[Au fond de la grotte], le Cyclope dort.', 'Touche le complément circonstanciel de lieu.', "Où ? <b>au fond de la grotte</b> : déplaçable et supprimable."),
  T('Ulysse navigua [pendant dix ans].', 'Touche le complément circonstanciel de temps.', "Combien de temps ? <b>pendant dix ans</b> : CC de temps."),
  T('Elle répond [avec gentillesse].', 'Touche le complément circonstanciel de manière.', "Comment répond-elle ? <b>avec gentillesse</b> : CC de manière."),
  T('Les invités arrivent [à huit heures].', 'Touche le complément circonstanciel de temps.', "Quand ? <b>à huit heures</b> : CC de temps."),
];

const CC_BINS = [
  { id: 'lieu', label: 'Lieu', icon: '📍', desc: 'Où ?' },
  { id: 'temps', label: 'Temps', icon: '🕰️', desc: 'Quand ?' },
  { id: 'maniere', label: 'Manière', icon: '🎭', desc: 'Comment ?' },
];

const CC_ITEMS = [
  S('<u>Dans le jardin</u>, il lit.', 'lieu', "Où lit-il ? dans le jardin : CC de <b>lieu</b>."),
  S('Il partira <u>demain</u>.', 'temps', "Quand partira-t-il ? demain : CC de <b>temps</b>."),
  S('Elle chante <u>joyeusement</u>.', 'maniere', "Comment chante-t-elle ? joyeusement : CC de <b>manière</b>."),
  S('Nous dînons <u>à la cantine</u>.', 'lieu', "Où ? à la cantine : CC de <b>lieu</b>."),
  S("<u>L'hiver dernier</u>, il a neigé.", 'temps', "Quand ? l'hiver dernier : CC de <b>temps</b>."),
  S('Il marche <u>à pas de loup</u>.', 'maniere', "Comment marche-t-il ? à pas de loup (sans bruit) : CC de <b>manière</b>."),
  S('Le bateau coule <u>au large</u>.', 'lieu', "Où coule-t-il ? au large : CC de <b>lieu</b>."),
  S("Il se lève <u>à l'aube</u>.", 'temps', "Quand ? à l'aube (au lever du jour) : CC de <b>temps</b>."),
  S('Il ferme la porte <u>doucement</u>.', 'maniere', "Comment ? doucement : CC de <b>manière</b>."),
  S('Les sirènes chantent <u>sur un rocher</u>.', 'lieu', "Où ? sur un rocher : CC de <b>lieu</b>."),
  S('<u>Il y a longtemps</u>, vivait un roi.', 'temps', "Quand ? il y a longtemps : CC de <b>temps</b>."),
  S('Elle répond <u>avec calme</u>.', 'maniere', "Comment ? avec calme : CC de <b>manière</b>."),
];

const CC_QUIZ = [
  Q('Comment reconnaître un complément circonstanciel ?', ['On peut souvent le déplacer ou le supprimer', 'Il suit toujours le verbe', 'Il est toujours un adverbe', "Il s'accorde avec le sujet"],
    "« Le soir, je lis » → « Je lis le soir » → « Je lis ». Le CC est <b>déplaçable et supprimable</b>."),
  Q('Dans « Le soir, Zoé range sa chambre », quel groupe peut-on déplacer ?', ['Le soir', 'sa chambre', 'Zoé', 'range'],
    "« Zoé range sa chambre <b>le soir</b> » : le CC de temps se déplace. « Sa chambre » est le COD, il reste après le verbe."),
  Q('« Avec prudence » est un CC de…', ['manière', 'lieu', 'temps'],
    "Il répond à la question <b>comment ?</b> : CC de manière."),
  Q('Dans « Les enfants jouent dans la forêt », que précise le CC « dans la forêt » ?', ['Le lieu', 'Le moment', 'La manière', 'Le sujet'],
    "« <b>Dans la forêt</b> » situe la scène : c'est un CC de lieu. Ici, on peut aussi le déplacer en début de phrase."),
];

// ---------- 5. Groupe nominal et phrase complexe ----------

const GN_TAGS = [
  T('Un [énorme] dragon garde le trésor.', "Touche l'adjectif épithète.", "<b>Énorme</b> qualifie « dragon » à l'intérieur du groupe nominal « un énorme dragon » : c'est une <b>épithète</b>."),
  T('Elle porte une robe [de bal].', 'Touche le complément du nom (tout le groupe).', "Une robe de quoi ? <b>de bal</b> : le complément du nom est introduit par une préposition."),
  T('Le château [du roi] domine la ville.', 'Touche le complément du nom (tout le groupe).', "Le château de qui ? <b>du roi</b> (= de + le roi) : complément du nom « château »."),
  T('Une fée [bienveillante] apparaît.', "Touche l'adjectif épithète.", "<b>Bienveillante</b> suit directement le nom « fée » : épithète."),
  T("J'ai perdu la clé [de la maison].", 'Touche le complément du nom (tout le groupe).', "La clé de quoi ? <b>de la maison</b> : complément du nom « clé »."),
  T('Les [grandes] vagues [bleues] frappent la coque.', 'Touche les deux adjectifs épithètes.', "<b>Grandes</b> et <b>bleues</b> entourent le nom « vagues » : deux épithètes."),
  T('Le cheval [à bascule] grince.', 'Touche le complément du nom (tout le groupe).', "Un cheval à quoi ? <b>à bascule</b> : complément du nom introduit par « à »."),
];

const PHRASE_BINS = [
  { id: 'simple', label: 'Phrase simple', icon: '1️⃣', desc: '1 verbe conjugué' },
  { id: 'complexe', label: 'Phrase complexe', icon: '🔢', desc: 'plusieurs verbes conjugués' },
];

const PHRASE_ITEMS = [
  S('Le chat dort au soleil.', 'simple', "Un seul verbe conjugué (dort) : <b>phrase simple</b>."),
  S('Le chat dort et le chien joue.', 'complexe', "Deux verbes conjugués (dort, joue) reliés par « et » : propositions <b>coordonnées</b>."),
  S('Il pleut, je reste à la maison.', 'complexe', "Deux verbes (pleut, reste) séparés par une virgule : propositions <b>juxtaposées</b>."),
  S('Ce soir, nous regarderons un film.', 'simple', "Un seul verbe conjugué (regarderons) : <b>phrase simple</b>."),
  S("Je pense qu'il viendra.", 'complexe', "Deux verbes (pense, viendra) : « qu'il viendra » est une proposition <b>subordonnée</b>."),
  S('Ulysse retrouve enfin Pénélope.', 'simple', "Un seul verbe conjugué (retrouve) : <b>phrase simple</b>."),
  S('Le loup frappe : la grand-mère ouvre.', 'complexe', "Deux verbes (frappe, ouvre) séparés par deux-points : <b>juxtaposées</b>."),
  S("Pendant l'orage, les enfants lisent.", 'simple', "« Pendant l'orage » n'a pas de verbe : un seul verbe (lisent), <b>phrase simple</b>."),
  S('Quand la nuit tombe, les chouettes sortent.', 'complexe', "Deux verbes (tombe, sortent) : « quand la nuit tombe » est une <b>subordonnée</b>."),
  S('Les élèves de 6e visitent le musée.', 'simple', "Un seul verbe conjugué (visitent) : <b>phrase simple</b>."),
];

const GN_QUIZ = [
  Q('Combien de propositions dans « Il court, il saute, il rit » ?', ['3', '1', '2', '4'],
    "Dans cet exemple, chaque <b>verbe conjugué</b> a son sujet : « il court », « il saute », « il rit » → 3 propositions juxtaposées."),
  Q('Deux propositions indépendantes séparées seulement par une virgule ou un point-virgule sont…', ['juxtaposées', 'coordonnées', 'subordonnées'],
    "Sans mot de liaison, seulement une ponctuation : propositions <b>juxtaposées</b>."),
  Q('Dans « Il pleut mais je sors », les propositions sont…', ['coordonnées', 'juxtaposées', 'subordonnées'],
    "Elles sont reliées par la conjonction de coordination « mais » : <b>coordonnées</b>."),
  Q('Dans « Je sais <b>que tu mens</b> », la proposition en gras est…', ['subordonnée', 'juxtaposée', 'coordonnée'],
    "Elle commence par « que » et dépend du verbe « sais » : proposition <b>subordonnée</b>."),
  Q('Dans « un chapeau <b>de paille</b> », « de paille » est…', ['complément du nom', 'adjectif épithète', 'COD', 'CC de lieu'],
    "Il complète le nom « chapeau » grâce à la préposition « de » : <b>complément du nom</b>."),
  Q("Dans quel groupe « gentil » est-il épithète ?", ['un chien très gentil', 'le chien est gentil', 'le chien semble gentil', 'le chien reste gentil'],
    "Dans « un chien très gentil », <b>gentil</b> qualifie le nom dans le groupe nominal. Avec « est », « semble » et « reste », il est attribut du sujet."),
];

export default {
  id: 'fr-ch2', subject: 'francais', title: 'Chapitre 2 – Les fonctions dans la phrase', short: 'Ch. 2',
  lessons: [
    {
      id: '6e-fr2-sujet', title: 'Le sujet et le verbe', icon: 'trophy', engine: 'mix', topic: 'Sujet et verbe',
      params: { parts: [
        { engine: 'tagger', params: { items: SUJET_TAGS, count: 7 } },
        { engine: 'quiz', params: { questions: SUJET_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-fr2-cod-coi', title: 'COD ou COI ?', icon: 'target', engine: 'mix', topic: 'COD et COI',
      params: { parts: [
        { engine: 'quiz', params: { questions: COD_QUIZ, count: 2 } },
        { engine: 'tagger', params: { items: COD_TAGS, count: 6 } },
        { engine: 'sort', params: { prompt: 'Le groupe souligné est-il COD ou COI ?', bins: COD_BINS, items: COD_ITEMS, perRound: 6 } },
      ] },
    },
    {
      id: '6e-fr2-attribut', title: "L'attribut du sujet", icon: 'shapes', engine: 'mix', topic: 'Attribut du sujet',
      params: { parts: [
        { engine: 'tagger', params: { items: ATTR_TAGS, count: 5 } },
        { engine: 'sort', params: { prompt: 'Attribut du sujet ou COD ?', bins: ATTR_BINS, items: ATTR_ITEMS, perRound: 6 } },
        { engine: 'quiz', params: { questions: ATTR_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-fr2-cc', title: 'Où ? Quand ? Comment ?', icon: 'pin', engine: 'mix', topic: 'Compléments circonstanciels',
      params: { parts: [
        { engine: 'sort', params: { prompt: 'Quel complément circonstanciel est souligné ?', bins: CC_BINS, items: CC_ITEMS, perRound: 6 } },
        { engine: 'tagger', params: { items: CC_TAGS, count: 4 } },
        { engine: 'quiz', params: { questions: CC_QUIZ, count: 3 } },
      ] },
    },
    {
      id: '6e-fr2-gn-phrase', title: 'Groupe nominal et phrase complexe', icon: 'grid', engine: 'mix', topic: 'Expansions du nom, phrase simple et complexe',
      params: { parts: [
        { engine: 'tagger', params: { items: GN_TAGS, count: 4 } },
        { engine: 'sort', params: { prompt: 'Phrase simple ou complexe ?', bins: PHRASE_BINS, items: PHRASE_ITEMS, perRound: 6 } },
        { engine: 'quiz', params: { questions: GN_QUIZ, count: 4 } },
      ] },
    },
    {
      id: '6e-fr2-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Fonctions dans la phrase (révision)',
      params: { parts: [
        { engine: 'tagger', params: { items: [...SUJET_TAGS, ...COD_TAGS, ...ATTR_TAGS, ...GN_TAGS], count: 5 } },
        { engine: 'sort', params: { prompt: 'Quel complément circonstanciel est souligné ?', bins: CC_BINS, items: CC_ITEMS, perRound: 4 } },
        { engine: 'quiz', params: { questions: [...COD_QUIZ, ...ATTR_QUIZ, ...CC_QUIZ, ...GN_QUIZ], count: 5 } },
      ] },
    },
  ],
};
