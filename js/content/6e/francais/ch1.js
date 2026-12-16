// Français – Chapitre 1 : les classes de mots (la nature des mots).
// Programme de français du cycle 3 (arrêté du 10 avril 2025, BO n°16 du 17 avril 2025), étude de la langue :
// nom, déterminant, adjectif qualificatif, pronom, verbe, adverbe, préposition, conjonction de coordination.
// Explanations are what Loupio says after an answer.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const T = (sentence, ask, explain) => ({ sentence, ask, explain });
const S = (label, bin, explain) => ({ label, bin, explain });

// ---------- 1. Le nom et le déterminant ----------

const NOM_DET_TAGS = [
  T('[Le] petit chien aboie.', 'Touche le déterminant.', "« Le » est placé devant le nom « chien » et l'annonce : c'est un <b>déterminant</b> (article défini)."),
  T('Tom mange [une] pomme.', 'Touche le déterminant.', "« Une » annonce le nom « pomme » : c'est un <b>déterminant</b> (article indéfini)."),
  T('[Ces] oiseaux chantent fort.', 'Touche le déterminant.', "« Ces » montre les oiseaux dont on parle : c'est un <b>déterminant démonstratif</b>."),
  T('Elle boit [du] lait.', 'Touche le déterminant.', "« Du » désigne une quantité de lait qu'on ne compte pas : c'est un <b>article partitif</b>."),
  T('Nous lisons [notre] livre.', 'Touche le déterminant.', "« Notre » indique à qui est le livre : c'est un <b>déterminant possessif</b>."),
  T('Le [boulanger] prépare le [pain].', 'Touche les deux noms communs.', "On peut mettre « le » devant <b>boulanger</b> et <b>pain</b> : ce sont des noms communs."),
  T('La [fée] offre une [baguette] magique.', 'Touche les deux noms communs.', "<b>Fée</b> et <b>baguette</b> sont précédés d'un déterminant : ce sont des noms. « Magique » est un adjectif."),
  T('[Paris] est la capitale de la [France].', 'Touche les deux noms propres.', "<b>Paris</b> et <b>France</b> désignent une ville et un pays précis : noms propres, avec une majuscule."),
  T('[Ulysse] retrouve [Pénélope] à [Ithaque].', 'Touche les trois noms propres.', "Un nom propre sert à nommer une personne ou un lieu, par exemple. On l'écrit avec une <b>majuscule</b> : Ulysse, Pénélope, Ithaque."),
  T('Le [renard] regarde le [corbeau] sur sa [branche].', 'Touche les trois noms communs.', "<b>Renard</b>, <b>corbeau</b> et <b>branche</b> sont chacun annoncés par un déterminant (le, le, sa) : ce sont des noms communs."),
];

const DET_BINS = [
  { id: 'article', label: 'Article', icon: '📰', desc: 'le, la, les, un, une, des, du, de l\'' },
  { id: 'possessif', label: 'Possessif', icon: '🎒', desc: 'mon, ton, son, notre, leur…' },
  { id: 'demonstratif', label: 'Démonstratif', icon: '👉', desc: 'ce, cet, cette, ces' },
];

const DET_ITEMS = [
  S("J'ouvre <u>la</u> porte.", 'article', "« La » est un <b>article défini</b> : on parle d'une porte précise."),
  S('Il a <u>un</u> vélo.', 'article', "« Un » est un <b>article indéfini</b> : un vélo parmi d'autres."),
  S("Je bois <u>de l'</u>eau.", 'article', "« De l' » est un <b>article partitif</b> : une partie d'eau qu'on ne compte pas."),
  S('Elle prend <u>des</u> pommes.', 'article', "« Des » est un <b>article indéfini</b> pluriel (le pluriel de « une »)."),
  S('<u>Les</u> enfants rient.', 'article', "« Les » est un <b>article défini</b> pluriel."),
  S('<u>Mon</u> chat dort.', 'possessif', "« Mon » dit à qui est le chat (à moi) : <b>déterminant possessif</b>."),
  S('Range <u>tes</u> affaires.', 'possessif', "« Tes » = les affaires à toi : <b>déterminant possessif</b>."),
  S('<u>Leur</u> maison est grande.', 'possessif', "Devant le nom « maison », « leur » indique le possesseur : <b>déterminant possessif</b>."),
  S('<u>Notre</u> école ferme.', 'possessif', "« Notre » = l'école à nous : <b>déterminant possessif</b>."),
  S('<u>Ce</u> livre est drôle.', 'demonstratif', "« Ce » montre le livre dont on parle : <b>déterminant démonstratif</b>."),
  S('<u>Cette</u> fleur sent bon.', 'demonstratif', "« Cette » montre la fleur : <b>déterminant démonstratif</b> (féminin)."),
  S('<u>Ces</u> nuages sont gris.', 'demonstratif', "« Ces » montre les nuages : <b>déterminant démonstratif</b> pluriel."),
  S('<u>Cet</u> arbre est vieux.', 'demonstratif', "Au masculin, on emploie « <b>cet</b> » devant une voyelle ou un h muet : cet arbre, cet homme."),
];

// ---------- 2. Adjectif, verbe, adverbe (et nom) ----------

const CLASS_BINS = [
  { id: 'nom', label: 'Nom', icon: '🏷️' },
  { id: 'adjectif', label: 'Adjectif', icon: '🎨' },
  { id: 'verbe', label: 'Verbe', icon: '🏃' },
  { id: 'adverbe', label: 'Adverbe', icon: '⏱️' },
];

const CLASS_ITEMS = [
  S('Le <u>loup</u> hurle.', 'nom', "On dit « <b>le</b> loup » : un déterminant l'accompagne, c'est un <b>nom</b>."),
  S('Le loup <u>hurle</u>.', 'verbe', "« Hurle » dit ce que fait le loup et se conjugue (il hurlait, il hurlera) : <b>verbe</b>."),
  S('Un loup <u>affamé</u> rôde.', 'adjectif', "« Affamé » dit comment est le loup : <b>adjectif qualificatif</b>."),
  S('Il marche <u>lentement</u>.', 'adverbe', "« Lentement » précise le verbe et ne change jamais : <b>adverbe</b> (souvent en -ment)."),
  S('La <u>beauté</u> du ciel.', 'nom', "« La beauté » : précédé d'un déterminant, c'est un <b>nom</b>."),
  S('Un ciel <u>bleu</u>.', 'adjectif', "« Bleu » décrit le ciel et s'accorde (des ciels bleus) : <b>adjectif</b>."),
  S('Elle chante <u>bien</u>.', 'adverbe', "« Bien » précise la façon de chanter et est invariable : <b>adverbe</b>."),
  S('Ils <u>courent</u> vite.', 'verbe', "« Courent » est conjugué avec le sujet « ils » : <b>verbe</b>."),
  S('Il fait <u>très</u> froid.', 'adverbe', "« Très » modifie l'adjectif « froid » et ne s'accorde pas : <b>adverbe</b>."),
  S('Une <u>grande</u> forêt.', 'adjectif', "« Grande » décrit la forêt et s'accorde au féminin : <b>adjectif</b>."),
  S('Nous <u>finissons</u> tôt.', 'verbe', "« Finissons » est conjugué avec « nous » : <b>verbe</b> (finir)."),
  S('Le <u>courage</u> du héros.', 'nom', "« Le courage » : un déterminant devant, c'est un <b>nom</b>."),
  S('Il reviendra <u>demain</u>.', 'adverbe', "« Demain » précise le moment et ne varie pas : <b>adverbe</b> de temps."),
  S('Le chevalier <u>combat</u> le dragon.', 'verbe', "Ici « combat » est conjugué avec le sujet « le chevalier » : <b>verbe</b>."),
  S('Un dragon <u>féroce</u>.', 'adjectif', "« Féroce » dit comment est le dragon : <b>adjectif</b>."),
  S('<u>Soudain</u>, la porte claque.', 'adverbe', "« Soudain » indique la manière brusque dont l'action arrive : <b>adverbe</b>, invariable."),
  S('Une <u>forêt</u> profonde.', 'nom', "« Une forêt » : précédé du déterminant « une », c'est un <b>nom</b>."),
  S('Une maison <u>sombre</u>.', 'adjectif', "« Sombre » décrit la maison : <b>adjectif qualificatif</b>."),
];

const CLASS_TAGS = [
  T('Le [vieux] marin raconte une histoire [incroyable].', 'Touche les deux adjectifs.', "<b>Vieux</b> décrit le marin, <b>incroyable</b> décrit l'histoire : ce sont des adjectifs qualificatifs."),
  T('Les enfants [jouent] dans le jardin.', 'Touche le verbe conjugué.', "« Ce sont les enfants qui <b>jouent</b> » : le verbe change si on change le temps (jouaient)."),
  T('Le renard regarde [attentivement] le corbeau.', "Touche l'adverbe.", "<b>Attentivement</b> précise comment il regarde ; les mots en -ment sont souvent des adverbes."),
  T('Hier, Léa [a] [lu] un conte.', 'Touche le verbe conjugué (2 mots).', "Au passé composé, le verbe a deux mots : l'auxiliaire <b>a</b> + le participe <b>lu</b>."),
  T('La [petite] souris [grise] grignote.', 'Touche les deux adjectifs.', "<b>Petite</b> et <b>grise</b> décrivent la souris et s'accordent avec elle (féminin)."),
  T('Le chat dort [souvent] [ici].', 'Touche les deux adverbes.', "<b>Souvent</b> (temps) et <b>ici</b> (lieu) précisent le verbe et ne varient jamais : adverbes."),
  T('Le vent [souffle] fort sur la mer.', 'Touche le verbe conjugué.', "<b>Souffle</b> dit ce que fait le vent ; à l'imparfait on dirait « soufflait » : c'est le verbe."),
];

// ---------- 3. Pronoms, prépositions, conjonctions ----------

const PETITS_BINS = [
  { id: 'pronom', label: 'Pronom', icon: '🔁', desc: 'reprend un groupe ou désigne sans nommer' },
  { id: 'preposition', label: 'Préposition', icon: '🚪', desc: 'introduit un complément' },
  { id: 'conjonction', label: 'Conjonction de coordination', icon: '🔗', desc: 'mais, ou, et, or, ni, car' },
];

const PETITS_ITEMS = [
  S('Léo arrive : <u>il</u> sourit.', 'pronom', "« Il » remplace « Léo » : <b>pronom personnel</b>."),
  S('Je <u>le</u> vois.', 'pronom', "Ici « le » peut reprendre un groupe nominal (par exemple « le bateau ») : <b>pronom</b>, pas article."),
  S('<u>Nous</u> partons.', 'pronom', "« Nous » est le sujet et désigne des personnes : <b>pronom personnel</b>."),
  S('Elle <u>leur</u> parle.', 'pronom', "Devant le verbe « parle », « leur » veut dire « à eux » : <b>pronom</b>."),
  S("C'est <u>celui</u> de Paul.", 'pronom', "« Celui » peut reprendre un nom déjà cité, par exemple « stylo » : c'est un <b>pronom démonstratif</b>."),
  S('Le livre est <u>sur</u> la table.', 'preposition', "« Sur » introduit le complément « la table » : <b>préposition</b>, invariable."),
  S('Il vient <u>de</u> Lyon.', 'preposition', "Devant un nom de ville, « de » introduit un complément : <b>préposition</b>."),
  S("Je vais <u>à</u> l'école.", 'preposition', "« À » (avec accent) introduit le complément « l'école » : <b>préposition</b>."),
  S('Il part <u>avec</u> son chien.', 'preposition', "« Avec » introduit « son chien » : <b>préposition</b>."),
  S('Il dort <u>pendant</u> le film.', 'preposition', "« Pendant » introduit « le film » : <b>préposition</b>."),
  S('Il sort <u>sans</u> parapluie.', 'preposition', "« Sans » introduit « parapluie » : <b>préposition</b>."),
  S('Il pleut, <u>mais</u> je sors.', 'conjonction', "« Mais » relie deux propositions en marquant une opposition : <b>conjonction de coordination</b>."),
  S('Tu viens <u>ou</u> tu restes ?', 'conjonction', "« Ou » (sans accent) marque le choix : <b>conjonction de coordination</b>."),
  S('Il devait venir, <u>or</u> il est absent.', 'conjonction', "« Or » relie deux propositions en marquant une opposition : <b>conjonction de coordination</b>."),
  S("Il rit <u>car</u> c'est drôle.", 'conjonction', "« Car » annonce une cause : <b>conjonction de coordination</b>."),
  S('Ni Paul <u>ni</u> Léa ne viennent.', 'conjonction', "« Ni » relie deux mots dans une phrase négative : <b>conjonction de coordination</b>."),
  S('Le chat <u>et</u> le chien.', 'conjonction', "« Et » (sans -s) ajoute un élément : <b>conjonction de coordination</b>."),
];

const PETITS_QUIZ = [
  Q('Quelle liste ne contient que des conjonctions de coordination ?', ['mais, ou, et, or, ni, car', 'mais, ou, et, donc, or, ni, car', 'dans, sur, sous, car', 'il, elle, on, nous'],
    "Les six conjonctions de coordination sont <b>mais, ou, et, or, ni, car</b>. « Donc » est un adverbe : on peut dire « Tu pars, donc ? »."),
  Q('Dans « Je <b>la</b> regarde », « la » est…', ['un pronom personnel', 'un article défini', 'un nom commun', 'une préposition'],
    "Ici « la » peut reprendre un groupe nominal comme « la fleur » : c'est un <b>pronom personnel</b>. Dans « la fleur », « la » est un article."),
  Q('Dans « Une fille chante. Elle chante bien », quel groupe « elle » reprend-il ?', ['une fille', 'chante bien', 'bien', 'aucun groupe'],
    "« Elle » reprend <b>une fille</b>, son <b>antécédent</b>. Le pronom évite de répéter ce groupe nominal."),
  Q('Une préposition est un mot…', ['invariable qui introduit un complément', 'qui s\'accorde avec le nom', 'qui remplace un nom', 'qui se conjugue'],
    "à, de, dans, par, pour, sur, avec, sans… : la <b>préposition</b> ne change jamais et introduit un complément (« <b>dans</b> la forêt »)."),
  Q('« Or » est une conjonction dans…', ['Il devait venir, or il est absent.', 'Une couronne en or.', "L'or brille au soleil.", "Un bracelet d'or."],
    "Ici « or » relie deux propositions et veut dire « pourtant » : <b>conjonction</b>. Ailleurs, « or » est un nom (le métal)."),
  Q('Dans « Il vient avec <b>nous</b> », « nous » est…', ['un pronom personnel', 'un déterminant', 'une conjonction', 'un nom propre'],
    "« Nous » désigne des personnes sans les nommer : <b>pronom personnel</b>, ici après la préposition « avec »."),
];

// ---------- 4. Quelle est sa nature ? ----------

const NATURE_QUIZ = [
  Q('Dans « Le chien <b>noir</b> aboie », « noir » est…', ['un adjectif qualificatif', 'un nom commun', 'un adverbe', 'un verbe'],
    "« Noir » dit comment est le chien et s'accorde (des chiennes noires) : <b>adjectif qualificatif</b>."),
  Q('« Rapidement » est…', ['un adverbe', 'un adjectif', 'un nom', 'un verbe'],
    "Formé sur « rapide » + <b>-ment</b>, il est invariable et précise un verbe : <b>adverbe</b>."),
  Q('Dans « Le <b>rire</b> de Léa », « rire » est…', ['un nom commun', 'un verbe', 'un adjectif', 'un adverbe'],
    "Il est précédé du déterminant « le » : ici, « rire » est un <b>nom</b>. La nature dépend de l'emploi dans la phrase !"),
  Q('Dans « Il aime <b>rire</b> », « rire » est…', ['un verbe à l\'infinitif', 'un nom commun', 'un adjectif', 'un adverbe'],
    "Après « aime », sans déterminant, « rire » est un <b>verbe à l'infinitif</b>."),
  Q('Quel mot est un nom propre ?', ['Marseille', 'ville', 'grand', 'marcher'],
    "<b>Marseille</b> désigne une ville unique : nom propre, avec une majuscule."),
  Q('Quel mot est un déterminant possessif ?', ['sa', 'ce', 'une', 'du'],
    "« <b>Sa</b> » indique le possesseur (sa maison = la maison à lui ou à elle)."),
  Q('Quel mot est un déterminant démonstratif ?', ['cette', 'ma', 'la', 'des'],
    "« <b>Cette</b> » montre ce dont on parle : ce, cet, cette, ces sont démonstratifs."),
  Q('Dans « Je bois <b>du</b> jus », « du » est…', ['un article partitif', 'un déterminant possessif', 'un pronom', 'une conjonction'],
    "« Du » désigne une quantité qu'on ne compte pas : <b>article partitif</b>."),
  Q('Quel mot est un verbe ?', ['grandir', 'grandeur', 'grand', 'grandement'],
    "<b>Grandir</b> se conjugue (je grandis) : c'est un verbe. Grandeur = nom, grand = adjectif, grandement = adverbe."),
  Q('Quel mot est un adverbe ?', ['souvent', 'soleil', 'sourd', 'souris'],
    "<b>Souvent</b> indique la fréquence et ne change jamais : adverbe de temps."),
  Q('Dans « Une <b>vieille</b> sorcière », « vieille » est…', ['un adjectif qualificatif', 'un nom commun', 'un déterminant', 'un pronom'],
    "« Vieille » décrit la sorcière et s'accorde au féminin : <b>adjectif</b>."),
  Q('Dans « <b>Elle</b> ouvre la boîte », « Elle » est…', ['un pronom personnel', 'un déterminant', 'un nom propre', 'un article'],
    "« Elle » remplace un nom (Pandore…) et sert de sujet : <b>pronom personnel</b>."),
  Q('Quel mot est une préposition ?', ['dans', 'donc', 'doux', 'dent'],
    "« <b>Dans</b> » introduit un complément (dans la forêt). « Donc » est un adverbe."),
  Q('Quel groupe est un groupe nominal ?', ['la forêt profonde', 'marche vite', 'très lentement', 'il dort'],
    "Le noyau d'un <b>groupe nominal</b> est un nom. Ici, « forêt » est accompagné du déterminant « la » et de l'adjectif « profonde »."),
  Q('Un adverbe est un mot…', ['invariable', 'qui s\'accorde avec le nom', 'qui se conjugue', 'toujours au pluriel'],
    "L'<b>adverbe</b> ne change jamais : il précise un verbe, un adjectif ou un autre adverbe."),
  Q('Dans « Le dragon <b>vole</b> », « vole » est…', ['un verbe conjugué', 'un nom commun', 'un adjectif', 'un adverbe'],
    "« Le dragon vole / volait / volera » : il se conjugue, c'est un <b>verbe</b>."),
  Q('Dans « Le <b>vol</b> du dragon », « vol » est…', ['un nom commun', 'un verbe conjugué', 'un adjectif', 'un adverbe'],
    "Précédé du déterminant « le », « vol » est un <b>nom</b>."),
  Q('Dans « La princesse est <b>belle</b> », « belle » est…', ['un adjectif qualificatif', 'un nom commun', 'un adverbe', 'un verbe'],
    "« Belle » donne une qualité de la princesse et s'accorde avec elle : <b>adjectif</b>."),
];

const ADV_CATCH = [
  { label: 'vite', good: true, explain: "« Vite » précise un verbe (courir vite) et ne change pas : <b>adverbe</b>." },
  { label: 'souvent', good: true, explain: "« Souvent » indique la fréquence : <b>adverbe</b>." },
  { label: 'lentement', good: true, explain: "Terminaison <b>-ment</b> sur un adjectif (lente) : adverbe." },
  { label: 'hier', good: true, explain: "« Hier » situe dans le temps et ne varie pas : <b>adverbe</b>." },
  { label: 'très', good: true, explain: "« Très » renforce un adjectif (très grand) : <b>adverbe</b>." },
  { label: 'jamais', good: true, explain: "« Jamais » est un <b>adverbe</b> de temps (et de négation)." },
  { label: 'ici', good: true, explain: "« Ici » indique un lieu : <b>adverbe</b>." },
  { label: 'joli', good: false, explain: "« Joli » s'accorde (jolie, jolis) : c'est un <b>adjectif</b>." },
  { label: 'rapide', good: false, explain: "« Rapide » décrit un nom : <b>adjectif</b>. L'adverbe serait « rapidement »." },
  { label: 'courir', good: false, explain: "« Courir » se conjugue : <b>verbe</b> à l'infinitif." },
  { label: 'maison', good: false, explain: "On dit « une maison » : <b>nom</b> commun." },
  { label: 'doux', good: false, explain: "« Doux » devient « douce » au féminin : <b>adjectif</b>." },
  { label: 'avec', good: false, explain: "« Avec » introduit un complément : <b>préposition</b>." },
  { label: 'mais', good: false, explain: "« Mais » relie deux propositions : <b>conjonction de coordination</b>." },
];

export default {
  id: 'fr-ch1', subject: 'francais', title: 'Chapitre 1 – Les classes de mots', short: 'Ch. 1',
  lessons: [
    {
      id: '6e-fr1-nom-det', title: 'Le nom et le déterminant', icon: 'file', engine: 'mix', topic: 'Nom et déterminant',
      params: { parts: [
        { engine: 'tagger', params: { items: NOM_DET_TAGS, count: 6 } },
        { engine: 'sort', params: { prompt: 'Quelle sorte de déterminant est souligné ?', bins: DET_BINS, items: DET_ITEMS, perRound: 6 } },
      ] },
    },
    {
      id: '6e-fr1-adj-verbe', title: 'Adjectif, verbe ou adverbe ?', icon: 'pen', engine: 'mix', topic: 'Nom, adjectif, verbe, adverbe',
      params: { parts: [
        { engine: 'sort', params: { prompt: 'Quelle est la nature du mot souligné ?', bins: CLASS_BINS, items: CLASS_ITEMS, perRound: 8 } },
        { engine: 'tagger', params: { items: CLASS_TAGS, count: 4 } },
      ] },
    },
    {
      id: '6e-fr1-petits-mots', title: 'Pronoms et petits mots', icon: 'review', engine: 'mix', topic: 'Pronom, préposition, conjonction',
      params: { parts: [
        { engine: 'sort', params: { prompt: 'Quelle est la nature du mot souligné ?', bins: PETITS_BINS, items: PETITS_ITEMS, perRound: 6 } },
        { engine: 'quiz', params: { questions: PETITS_QUIZ, count: 4 } },
      ] },
    },
    {
      id: '6e-fr1-nature', title: 'Quelle est sa nature ?', icon: 'eye', engine: 'mix', topic: 'Classes de mots',
      params: { parts: [
        { engine: 'quiz', params: { questions: NATURE_QUIZ, count: 8 } },
        { engine: 'catch', params: { goal: 'Attrape uniquement les <b>adverbes</b> (mots invariables qui précisent un verbe, un adjectif…) !', items: ADV_CATCH, count: 12, yes: 'Adverbe', no: 'Pas un adverbe' } },
      ] },
    },
    {
      id: '6e-fr1-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Classes de mots (révision)',
      params: { parts: [
        { engine: 'tagger', params: { items: [...NOM_DET_TAGS, ...CLASS_TAGS], count: 4 } },
        { engine: 'sort', params: { prompt: 'Quelle est la nature du mot souligné ?', bins: CLASS_BINS, items: CLASS_ITEMS, perRound: 4 } },
        { engine: 'quiz', params: { questions: [...NATURE_QUIZ, ...PETITS_QUIZ], count: 5 } },
      ] },
    },
  ],
};
