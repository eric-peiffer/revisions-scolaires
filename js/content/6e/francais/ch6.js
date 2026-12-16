// Français – Chapitre 6 : lire. Les cinq entrées littéraires de 6e (programme du cycle 3, BO n°16 du 17 avril 2025) :
// « Créer, recréer le monde : récits des origines », « Chanter, enchanter le monde : mots et merveilles »,
// « Se masquer, jouer, déjouer : ruses en action », « Partir à l'aventure ! », « Rencontrer des monstres ».
// Texts are short adaptations (written for this app) or public-domain extracts (La Fontaine, Hugo, Verlaine, Molière).
// Myths and tales are presented as stories, not as facts. Vocabulary (familles de mots, préfixes, sens propre /
// figuré, synonymes) is woven into the quizzes.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
const S = (label, bin, explain) => ({ label, bin, explain });

// ---------- 1. Créer, recréer le monde : récits des origines ----------

const ORIGINES_DOCS = [
  {
    title: 'Prométhée vole le feu',
    source: "D'après la mythologie grecque, texte adapté",
    text: "Au commencement, les hommes vivaient dans le froid et l'obscurité. Le Titan Prométhée eut pitié d'eux. Il monta en secret jusqu'à l'Olympe, déroba une étincelle du feu des dieux et la cacha dans une tige creuse. Puis il l'offrit aux hommes. Mais Zeus entra dans une terrible colère : il fit enchaîner Prométhée sur un rocher du Caucase, où un aigle venait chaque jour lui dévorer le foie, qui repoussait chaque nuit.",
    questions: [
      Q('Qui est Prométhée ?', ['un Titan', 'un simple berger', 'le roi des dieux', 'un monstre marin'],
        "Prométhée est un <b>Titan</b>, un être divin plus ancien que les dieux de l'Olympe."),
      Q('Pourquoi Zeus punit-il Prométhée ?', ['Il a donné le feu des dieux aux hommes', 'Il a tué un dieu', "Il a volé l'aigle de Zeus", 'Il a ouvert une jarre'],
        "Prométhée a <b>volé le feu</b> réservé aux dieux pour l'offrir aux hommes."),
      Q('Que veut dire « déroba » ?', ['vola', 'acheta', 'éteignit', 'trouva'],
        "« Dérober », c'est <b>voler</b> en cachette. Il est au passé simple : il déroba."),
      Q('Ce récit explique surtout…', ['comment les hommes ont obtenu le feu', 'pourquoi la mer est salée', 'la naissance de Zeus', 'la guerre de Troie'],
        "Un <b>récit des origines</b> explique l'origine du monde, des hommes ou d'une chose essentielle, comme le feu."),
    ],
  },
  {
    title: 'La jarre de Pandore',
    source: "D'après la mythologie grecque (Hésiode), texte adapté",
    text: "Pour punir les hommes, Zeus ordonna au dieu forgeron Héphaïstos de façonner une femme avec de la terre et de l'eau : ce fut Pandore, la première femme. Chaque dieu lui fit un cadeau. On lui confia une jarre fermée, en lui défendant de l'ouvrir. Mais Pandore était curieuse. Un jour, elle souleva le couvercle : aussitôt, tous les maux s'échappèrent et se répandirent sur la terre, la maladie, la vieillesse, la misère… Effrayée, elle referma la jarre. Seule l'Espérance resta au fond.",
    questions: [
      Q('Qui a fabriqué Pandore ?', ['Héphaïstos, le dieu forgeron', 'Prométhée', 'Ulysse', 'Athéna'],
        "Sur l'ordre de Zeus, <b>Héphaïstos</b> la façonne avec de la terre et de l'eau."),
      Q('Que reste-t-il au fond de la jarre ?', ["l'Espérance", 'la Maladie', 'le Feu', 'un trésor'],
        "Dans ce récit, tous les malheurs s'échappent, mais l'<b>Espérance</b> reste dans la jarre."),
      Q('Quel défaut pousse Pandore à ouvrir la jarre ?', ['la curiosité', 'la gourmandise', 'la paresse', 'la colère'],
        "Pandore désobéit par <b>curiosité</b> : elle veut savoir ce qu'il y a dedans."),
      Q('« Les maux » est le pluriel de…', ['le mal', 'le mot', 'la mort'],
        "« Des <b>maux</b> » est le pluriel de « un mal » : ce sont des malheurs. À ne pas confondre avec « des mots » !"),
    ],
  },
  {
    title: 'Au commencement',
    source: "D'après la Bible, livre de la Genèse, texte adapté",
    text: "Au commencement, Dieu créa le ciel et la terre. La terre était vide et plongée dans les ténèbres. Dieu dit : « Que la lumière soit ! » et la lumière fut. Il sépara la lumière des ténèbres : il appela la lumière « jour » et les ténèbres « nuit ». En six jours, il créa le ciel, la mer et la terre ferme, les plantes, les astres, les animaux, puis l'homme et la femme. Le septième jour, il se reposa.",
    questions: [
      Q('Combien de jours dure la création dans ce récit ?', ['six jours, puis un jour de repos', 'sept jours de travail', 'un seul jour', 'quarante jours'],
        "Dans la <b>Genèse</b>, Dieu crée le monde en six jours et se repose le septième."),
      Q('Que fait apparaître la parole « Que la lumière soit ! » ?', ['la lumière', 'les animaux', "l'homme", 'les plantes'],
        "Dieu fait apparaître la <b>lumière</b>, puis la sépare des ténèbres."),
      Q('« Les ténèbres » sont…', ["l'obscurité profonde", 'les étoiles', 'les nuages', 'les océans'],
        "Les <b>ténèbres</b> désignent une obscurité totale, le contraire de la lumière."),
    ],
  },
  {
    title: 'Daphné changée en laurier',
    source: "D'après Ovide, Les Métamorphoses, livre I, texte adapté",
    text: "Le dieu Apollon, amoureux de la nymphe Daphné, la poursuivait à travers les bois. Épuisée, Daphné supplia son père, le dieu du fleuve, de la sauver. À peine avait-elle fini sa prière qu'une lourde torpeur saisit ses membres : sa poitrine se couvrit d'une fine écorce, ses cheveux devinrent des feuilles, ses bras des branches, et ses pieds, si rapides, s'enfoncèrent dans le sol comme des racines. Daphné était devenue un laurier.",
    questions: [
      Q('Que devient Daphné ?', ['un laurier', 'une biche', 'une étoile', 'une fontaine'],
        "Daphné est transformée en <b>laurier</b>, l'arbre qui deviendra le symbole d'Apollon."),
      Q('Le titre « Les Métamorphoses » annonce des…', ['transformations', 'batailles', 'voyages en mer', 'repas de fête'],
        "Une <b>métamorphose</b> est un changement de forme : Daphné devient un arbre."),
      Q('« Ses pieds s\'enfoncèrent dans le sol comme des racines » est…', ['une comparaison', 'une personnification', 'une rime', 'une didascalie'],
        "Deux éléments sont rapprochés avec l'outil « <b>comme</b> » : c'est une comparaison."),
    ],
  },
];

const ORIGINES_QUIZ = [
  Q("Chez Ovide, qu'y a-t-il avant la création du monde ?", ['le Chaos, un mélange confus', 'une grande ville', 'une forêt immense', "le palais de l'Olympe"],
    "Les Métamorphoses commencent par le <b>Chaos</b> : un mélange informe d'où un dieu tire la terre, la mer et le ciel."),
  Q('Dans les Métamorphoses, Deucalion et Pyrrha survivent…', ['au Déluge', 'à la guerre de Troie', 'au Minotaure', 'au chant des sirènes'],
    "Seuls survivants du <b>Déluge</b>, ils repeuplent la terre en jetant des pierres qui deviennent des humains."),
  Q('Chez Ovide, Arachné est changée en araignée par…', ['Athéna (Minerve)', 'Zeus', 'Héphaïstos', 'Poséidon'],
    "Arachné a défié <b>Athéna</b>, la déesse du tissage : pour la punir, la déesse la change en araignée."),
  Q('Quel mot est de la même famille que « créer » ?', ['création', 'crème', 'croire', 'crier'],
    "Créer, <b>création</b>, créateur, créature : même radical « cré- », même idée de faire naître."),
  Q('Un mythe est…', ['un récit très ancien sur les dieux et les héros', 'une histoire vraie récente', 'un poème comique', 'un article de journal'],
    "Le <b>mythe</b> est un récit ancien, transmis de génération en génération, qui explique souvent l'origine des choses."),
  Q('Un travail « titanesque » est un travail…', ['immense', 'minuscule', 'agréable', 'rapide'],
    "Le mot vient des <b>Titans</b>, des divinités grecques très puissantes : titanesque = gigantesque."),
];

// ---------- 2. Chanter, enchanter le monde : la poésie ----------

const POESIE_DOCS = [
  {
    title: 'La Cigale et la Fourmi (début)',
    source: 'Jean de La Fontaine, Fables, livre I, éd. Bernardin-Béchet (1874)',
    text: "La cigale, ayant chanté<br>Tout l'été,<br>Se trouva fort dépourvue<br>Quand la bise fut venue :",
    questions: [
      Q('Combien de vers compte cet extrait ?', ['4', '2', '1', '6'],
        "Il y a <b>4 vers</b> : ils se terminent par « chanté », « été », « dépourvue » et « venue » même si l'écran coupe un vers en deux."),
      Q('Comment sont disposées les rimes (chanté / été, dépourvue / venue) ?', ['rimes plates (AABB)', 'rimes croisées (ABAB)', 'rimes embrassées (ABBA)'],
        "Les rimes se suivent deux par deux : <b>rimes plates</b>, AABB."),
      Q('« La bise » désigne ici…', ["un vent froid d'hiver", 'un baiser', 'une amie', 'un insecte'],
        "Un mot peut avoir plusieurs sens : ici, la <b>bise</b> est le vent du nord, l'hiver arrive."),
    ],
  },
  {
    title: "Demain, dès l'aube (début)",
    source: 'Victor Hugo, Les Contemplations (1856)',
    text: "Demain, dès l'aube, à l'heure où blanchit la campagne,<br>Je partirai. Vois-tu, je sais que tu m'attends.<br>J'irai par la forêt, j'irai par la montagne.<br>Je ne puis demeurer loin de toi plus longtemps.",
    questions: [
      Q('Quelle est la disposition des rimes ?', ['rimes croisées (ABAB)', 'rimes plates (AABB)', 'rimes embrassées (ABBA)'],
        "campagne (A) / attends (B) / montagne (A) / longtemps (B) : <b>rimes croisées</b>."),
      Q('Ces 4 vers forment…', ['une strophe (un quatrain)', 'un acte', 'une réplique', 'un chapitre'],
        "Un groupe de vers est une <b>strophe</b> ; une strophe de 4 vers s'appelle un quatrain."),
      Q('À quel temps sont « partirai » et « irai » ?', ['futur', 'conditionnel présent', 'passé simple', 'présent'],
        "Terminaison <b>-ai</b> du futur : le poète annonce ce qu'il fera demain."),
    ],
  },
  {
    title: "Chanson d'automne (début)",
    source: 'Paul Verlaine, Poèmes saturniens (1866)',
    text: "Les sanglots longs<br>Des violons<br>De l'automne<br>Blessent mon cœur<br>D'une langueur<br>Monotone.",
    questions: [
      Q('Quel mot rime avec « automne » ?', ['monotone', 'violons', 'cœur', 'longs'],
        "aut<b>omne</b> / monot<b>one</b> : même son final [ɔn], c'est une rime."),
      Q('« Les sanglots longs des violons » : quelle figure prête aux violons une action humaine ?', ['une personnification', 'une comparaison avec « comme »', 'une didascalie'],
        "Le mot « sanglots » évoque des pleurs humains pour décrire le son des violons : on peut y lire une <b>personnification</b>."),
    ],
  },
];

const RIME_BINS = [
  { id: 'plates', label: 'Rimes plates', icon: '🟰', desc: 'AABB' },
  { id: 'croisees', label: 'Rimes croisées', icon: '❌', desc: 'ABAB' },
  { id: 'embrassees', label: 'Rimes embrassées', icon: '🤗', desc: 'ABBA' },
];

const RIME_ITEMS = [
  S('lune / dune / ciel / miel', 'plates', "Lune-dune, puis ciel-miel : les rimes vont par deux, <b>AABB</b>."),
  S('lune / ciel / dune / miel', 'croisees', "Lune (A), ciel (B), dune (A), miel (B) : <b>ABAB</b>, les rimes se croisent."),
  S('lune / ciel / miel / dune', 'embrassees', "Lune (A) … dune (A) entourent ciel-miel (B) : <b>ABBA</b>, les rimes s'embrassent."),
  S('bois / voix / mer / hiver', 'plates', "Bois-voix, puis mer-hiver : <b>AABB</b>."),
  S('bois / mer / voix / hiver', 'croisees', "Bois (A), mer (B), voix (A), hiver (B) : <b>ABAB</b>."),
  S('bois / mer / hiver / voix', 'embrassees', "Bois … voix entourent mer-hiver : <b>ABBA</b>."),
  S('jour / tour / nuit / bruit', 'plates', "Jour-tour, puis nuit-bruit : <b>AABB</b>."),
  S('jour / nuit / tour / bruit', 'croisees', "Jour (A), nuit (B), tour (A), bruit (B) : <b>ABAB</b>."),
  S('jour / nuit / bruit / tour', 'embrassees', "Jour … tour entourent nuit-bruit : <b>ABBA</b>."),
  S('fleur / cœur / vent / temps', 'plates', "Fleur-cœur, puis vent-temps (même son « an ») : <b>AABB</b>."),
];

const POESIE_QUIZ = [
  Q('« Le soleil sourit aux enfants » est…', ['une personnification', 'une comparaison', 'une rime', 'une didascalie'],
    "Le soleil ne peut pas sourire : on lui prête une action humaine, c'est une <b>personnification</b>."),
  Q('« Ses yeux brillent comme des étoiles » est…', ['une comparaison', 'une personnification', 'un vers libre', 'un aparté'],
    "On rapproche les yeux et les étoiles avec l'outil « <b>comme</b> » : comparaison."),
  Q('Quel mot peut servir d\'outil de comparaison ?', ['tel', 'donc', 'mais', 'car'],
    "Outils de comparaison : comme, <b>tel</b>, pareil à, semblable à, ressembler à…"),
  Q('Robert Desnos a écrit pour les enfants les poèmes…', ['Chantefables et Chantefleurs', 'Les Fables', 'Les Métamorphoses', 'Les Contes de ma mère l\'Oye'],
    "<b>Robert Desnos</b> (1900-1945) a écrit les Chantefables et Chantefleurs, poèmes pleins de jeux de mots et d'animaux."),
  Q('Quel est un synonyme de « merveilleux » ?', ['magnifique', 'affreux', 'banal', 'minuscule'],
    "Un <b>synonyme</b> a presque le même sens : merveilleux ≈ magnifique."),
  Q('Quel est le contraire (antonyme) de « enchanté » ?', ['désenchanté', 'rechanté', 'chantant', 'enchanteur'],
    "Le préfixe <b>dés-</b> marque le contraire : enchanté ≠ désenchanté."),
  Q('Une strophe de quatre vers s\'appelle…', ['un quatrain', 'un tercet', 'un distique', 'un sonnet'],
    "<b>Quatr</b>ain = 4 vers ; tercet = 3 vers ; distique = 2 vers."),
];

// ---------- 3. Se masquer, jouer, déjouer : ruses en action ----------

const THEATRE_DOCS = [
  {
    title: 'Que diable allait-il faire dans cette galère ?',
    source: 'Molière, Les Fourberies de Scapin (1671), acte II, scène 7, extrait en orthographe modernisée (éd. Louandre, 1910). Scapin fait croire à Géronte que son fils a été enlevé sur une galère et qu’on réclame une rançon.',
    text: "<b>GÉRONTE.</b> — Que diable allait-il faire dans cette galère ?<br><b>SCAPIN.</b> — Il ne songeait pas à ce qui est arrivé.<br><b>GÉRONTE.</b> — Va-t'en, Scapin, va-t'en vite dire à ce Turc que je vais envoyer la justice après lui.<br><b>SCAPIN.</b> — La justice en pleine mer ! Vous moquez-vous des gens ?<br><b>GÉRONTE.</b> — Que diable allait-il faire dans cette galère ?",
    questions: [
      Q("Comment appelle-t-on chaque prise de parole d'un personnage ?", ['une réplique', 'une didascalie', 'une strophe', 'un chapitre'],
        "Au théâtre, chaque prise de parole est une <b>réplique</b>, précédée du nom du personnage."),
      Q('Quelle phrase Géronte répète-t-il ?', ['« Que diable allait-il faire… ? »', '« La justice en pleine mer ! »', '« Il ne songeait pas… »'],
        "Géronte, avare, répète « <b>Que diable allait-il faire dans cette galère ?</b> » au lieu de payer la rançon."),
      Q('Quel effet produit cette répétition ?', ['Elle fait rire : comique de répétition', 'Elle fait peur', 'Elle décrit le décor', "Elle annonce la fin de la pièce"],
        "La même phrase revient sans cesse : c'est le <b>comique de répétition</b>."),
      Q('Qui est Scapin ?', ['un valet rusé', 'un roi', 'un pirate turc', 'le fils de Géronte'],
        "Scapin est le <b>valet de Léandre</b>. Il trompe ici Géronte, le père de Léandre, pour aider les jeunes gens."),
    ],
  },
  {
    title: 'Le Renard et le Corbeau, en scène',
    source: "Petite scène écrite d'après « Le Corbeau et le Renard » de La Fontaine",
    text: "<i>Un corbeau est perché sur un arbre, un fromage dans le bec. Le Renard arrive.</i><br><b>LE RENARD</b>, <i>à part</i>. — Ce fromage a l'air délicieux…<br><b>LE RENARD</b>, <i>au Corbeau, en saluant bien bas</i>. — Bonjour, Monsieur du Corbeau ! Que vous êtes joli !<br><b>LE CORBEAU</b>, <i>flatté</i>. — Vraiment ?<br><b>LE RENARD</b>. — Si votre chant ressemble à vos plumes, vous êtes le roi de ce bois !<br><i>Le Corbeau ouvre le bec pour chanter : le fromage tombe.</i>",
    questions: [
      Q('« à part » signifie que le Renard parle…', ['pour lui seul : le public l\'entend, pas le Corbeau', 'très fort au Corbeau', 'en chantant', 'en dehors de la scène'],
        "C'est un <b>aparté</b> : le personnage confie sa pensée au public sans que les autres l'entendent."),
      Q('« en saluant bien bas » est…', ['une didascalie', 'une réplique', 'une rime', 'un acte'],
        "Les <b>didascalies</b>, en italique, indiquent les gestes et le ton : elles ne sont pas prononcées."),
      Q('Quelle ruse le Renard utilise-t-il ?', ['la flatterie', 'la force', 'la magie', 'un déguisement'],
        "Il couvre le Corbeau de compliments : la <b>flatterie</b> lui fait ouvrir le bec."),
    ],
  },
];

const THEATRE_QUIZ = [
  Q('Comment peut-on diviser une pièce de théâtre ?', ['En actes, eux-mêmes divisés en scènes', 'En chapitres et paragraphes', 'En strophes et vers seulement', 'En épisodes et saisons'],
    "Une pièce peut se découper en <b>actes</b>, et chaque acte en <b>scènes</b>."),
  Q('Qui a écrit « Les Fourberies de Scapin » ?', ['Molière', 'Charles Perrault', 'Victor Hugo', 'Homère'],
    "<b>Molière</b> (1622-1673), auteur et comédien, a écrit cette comédie en 1671."),
  Q('Une farce est une courte pièce…', ['comique, pleine de ruses et de coups de bâton', 'triste où le héros meurt', 'en vers sur les dieux', 'sans aucun personnage'],
    "La <b>farce</b> fait rire avec des tromperies, des quiproquos et des coups de bâton."),
  Q('Que veut dire « une fourberie » ?', ['une tromperie, une ruse', 'un acte de courage', 'une gentillesse', 'une colère'],
    "Un fourbe trompe les autres : une <b>fourberie</b> est une ruse malhonnête."),
  Q('Dans le Roman de Renart, Renart est…', ['un goupil (renard) rusé', 'un loup naïf', 'un lion, roi des animaux', 'un coq vaniteux'],
    "<b>Renart</b> est un goupil (l'ancien nom du renard) qui trompe tout le monde par ses ruses."),
  Q('Dans les Fourberies de Scapin, où Scapin fait-il cacher Géronte ?', ['dans un sac', 'dans un coffre', 'dans une armoire', 'dans un tonneau'],
    "C'est la célèbre <b>scène du sac</b> (acte III) : Scapin en profite pour le rouer de coups de bâton."),
];

const RENART_PAIRS = [
  { a: 'Renart', b: '🦊 le renard', aText: 'Renart', bText: 'le renard', explain: "<b>Renart</b> le goupil, héros rusé du Roman de Renart." },
  { a: 'Ysengrin', b: '🐺 le loup', aText: 'Ysengrin', bText: 'le loup', explain: "<b>Ysengrin</b> le loup, oncle de Renart et souvent sa victime." },
  { a: 'Chantecler', b: '🐓 le coq', aText: 'Chantecler', bText: 'le coq', explain: "<b>Chantecler</b> le coq, que Renart attrape en le flattant." },
  { a: 'Tiécelin', b: '🐦 le corbeau', aText: 'Tiécelin', bText: 'le corbeau', explain: "<b>Tiécelin</b> le corbeau, à qui Renart vole son fromage." },
  { a: 'Noble', b: '🦁 le lion', aText: 'Noble', bText: 'le lion', explain: "<b>Noble</b> le lion, roi des animaux, qui juge Renart." },
  { a: 'Brun', b: "🐻 l'ours", aText: 'Brun', bText: "l'ours", explain: "<b>Brun</b> l'ours, gourmand de miel, piégé par Renart." },
];

// ---------- 4. Partir à l'aventure ! ----------

const AVENTURE_SEQS = [
  {
    title: 'Remets les étapes du schéma narratif dans l\'ordre',
    steps: ['Situation initiale', 'Élément perturbateur', 'Péripéties', 'Élément de résolution', 'Situation finale'],
    explain: "Le <b>schéma narratif</b> : un équilibre de départ, un problème, des aventures, une solution, un nouvel équilibre.",
  },
  {
    title: 'Ulysse et le Cyclope : remets le récit dans l\'ordre',
    steps: [
      "Ulysse et ses compagnons entrent dans la grotte d'un Cyclope.",
      'Polyphème bloque l\'entrée avec un rocher et dévore des marins.',
      'Ulysse l\'enivre avec du vin et dit s\'appeler « Personne ».',
      "Ulysse et ses hommes crèvent l'œil unique du Cyclope.",
      'Ils s\'échappent cachés sous le ventre des moutons.',
    ],
    explain: "Dans l'<b>Odyssée</b> (chant IX), Ulysse triomphe du géant par la <b>ruse</b>, pas par la force.",
  },
  {
    title: "Le voyage d'Ulysse : remets les étapes dans l'ordre",
    steps: [
      'Ulysse quitte Troie après la guerre.',
      'Il affronte le Cyclope Polyphème.',
      'La magicienne Circé change ses compagnons en porcs.',
      'Il entend le chant des sirènes, attaché au mât.',
      'Il retrouve Pénélope à Ithaque.',
    ],
    explain: "L'<b>Odyssée</b> raconte les dix ans de voyage d'Ulysse pour rentrer de Troie à Ithaque, auprès de Pénélope.",
  },
  {
    title: 'Cendrillon (Perrault) : remets le récit dans l\'ordre',
    steps: [
      'Cendrillon vit, maltraitée, chez sa belle-mère.',
      'Le fils du roi donne un bal.',
      'Grâce à sa marraine la fée, elle assiste à deux bals. Au second, elle s’enfuit à minuit et perd une pantoufle.',
      'La pantoufle de verre perdue lui va parfaitement.',
      'Cendrillon épouse le prince.',
    ],
    explain: "Situation initiale (maltraitée) → élément perturbateur (le bal) → péripéties → résolution (la pantoufle) → situation finale (le mariage).",
  },
  {
    title: 'Hansel et Gretel (Grimm) : remets le récit dans l\'ordre',
    steps: [
      'Un pauvre bûcheron vit avec ses deux enfants et leur belle-mère.',
      'Faute de pain, les enfants sont abandonnés dans la forêt.',
      'Ils trouvent une maison en pain, au toit de gâteau et aux fenêtres de sucre. Une sorcière les capture.',
      'Gretel pousse la sorcière dans le four.',
      'Les enfants rentrent chez leur père avec un trésor.',
    ],
    explain: "Situation initiale → élément perturbateur (l'abandon) → péripéties (la sorcière) → résolution (Gretel la vainc) → situation finale (le retour).",
  },
];

const AVENTURE_DOCS = [
  {
    title: 'Ulysse et le Cyclope',
    source: "D'après Homère, l'Odyssée, chant IX, texte adapté",
    text: "Le Cyclope demanda : « Quel est ton nom, étranger ? » Ulysse répondit : « Mon nom est Personne. » Pendant la nuit, Ulysse et ses compagnons enfoncèrent un pieu brûlant dans l'œil unique du géant. Polyphème hurla de douleur. Les autres Cyclopes accoururent : « Qui te fait du mal ? » — « Personne ne me tue ! » cria-t-il. Alors ils repartirent sans l'aider.",
    questions: [
      Q('Pourquoi Ulysse dit-il s\'appeler « Personne » ?', ['Pour que les autres Cyclopes ne viennent pas aider Polyphème', 'Parce qu\'il a oublié son nom', 'Pour faire rire le Cyclope', 'Parce que c\'est son vrai nom'],
        "Quand Polyphème crie « Personne ne me tue ! », les autres croient que <b>personne</b> ne l'attaque : la ruse a marché."),
      Q("Combien d'yeux a un Cyclope ?", ['un seul', 'deux', 'trois', 'cent'],
        "Les Cyclopes sont des géants avec <b>un seul œil</b> au milieu du front."),
      Q('Quelle qualité d\'Ulysse ce passage montre-t-il ?', ['la ruse', 'la force', 'la naïveté', 'la paresse'],
        "Ulysse est surnommé « aux mille ruses » : il gagne grâce à son <b>intelligence</b>."),
    ],
  },
  {
    title: 'Le chant des sirènes',
    source: "D'après Homère, l'Odyssée, chant XII, texte adapté",
    text: "Ulysse savait que les sirènes attiraient les marins par leur chant pour les faire périr. Il boucha les oreilles de ses compagnons avec de la cire et se fit attacher au mât du navire. Quand il entendit le chant merveilleux, il supplia qu'on le détache, mais ses hommes serrèrent encore plus fort les liens. Le navire passa sans danger.",
    questions: [
      Q('Avec quoi les marins se bouchent-ils les oreilles ?', ['de la cire', 'du coton', 'du sable', 'leurs mains'],
        "Ulysse leur met de la <b>cire</b> dans les oreilles pour qu'ils n'entendent pas le chant."),
      Q('Pourquoi Ulysse se fait-il attacher au mât ?', ['Pour entendre le chant sans pouvoir rejoindre les sirènes', 'Pour dormir tranquille', 'Pour punir ses hommes', 'Pour mieux diriger le navire'],
        "Attaché, il peut écouter le chant <b>sans danger</b> : encore une ruse d'Ulysse."),
    ],
  },
];

const AVENTURE_QUIZ = [
  Q("Selon la tradition, qui est l'auteur de l'Odyssée ?", ['Homère', 'Ovide', 'Molière', 'Perrault'],
    "L'Odyssée est attribuée à <b>Homère</b>, un poète grec qui aurait vécu vers le VIIIe siècle av. J.-C."),
  Q("Quelle est l'île du royaume d'Ulysse ?", ['Ithaque', 'la Crète', 'la Sicile', 'Chypre'],
    "Ulysse est roi d'<b>Ithaque</b>, où l'attendent sa femme Pénélope et son fils Télémaque."),
  Q('Qui attend fidèlement Ulysse pendant vingt ans ?', ['Pénélope, son épouse', 'Circé', 'Athéna', 'Hélène'],
    "<b>Pénélope</b> refuse les prétendants : elle défait la nuit la toile qu'elle tisse le jour."),
  Q('Que fait la magicienne Circé aux compagnons d\'Ulysse ?', ['Elle les change en porcs', 'Elle les noie', 'Elle les endort cent ans', 'Elle les change en pierre'],
    "Avec une potion magique, <b>Circé</b> transforme les marins en porcs."),
  Q("Dans le schéma narratif, l'élément perturbateur…", ["rompt l'équilibre du début", "termine l'histoire", 'présente les personnages', 'résout le problème'],
    "L'<b>élément perturbateur</b> vient troubler la situation initiale et lance l'aventure."),
  Q('Une « odyssée » (avec une minuscule) désigne…', ["un long voyage plein d'aventures", 'un monstre marin', 'un poème court', 'une île grecque'],
    "Le titre est devenu un nom commun : on parle d'une <b>odyssée</b> pour un voyage plein d'aventures."),
  Q('Les « péripéties » d\'un récit sont…', ['les aventures et rebondissements', 'la fin heureuse', 'le titre', "le lieu de l'action"],
    "Les <b>péripéties</b> sont les événements, obstacles et rebondissements que vit le héros."),
];

// ---------- 5. Rencontrer des monstres ----------

const MONSTRES_PAIRS = [
  { a: "👹 l'ogre", b: 'Le Petit Poucet', aText: "l'ogre", bText: 'Le Petit Poucet', explain: "Dans <b>Le Petit Poucet</b> de Perrault, Poucet vole les bottes de sept lieues de l'ogre." },
  { a: '🌹 la Bête', b: 'La Belle et la Bête', aText: 'la Bête', bText: 'La Belle et la Bête', explain: "<b>La Belle et la Bête</b> est notamment connue dans la version de Mme Leprince de Beaumont." },
  { a: '🧙 la sorcière', b: 'Hansel et Gretel', aText: 'la sorcière', bText: 'Hansel et Gretel', explain: "<b>Hansel et Gretel</b>, conte des frères Grimm." },
  { a: '🐂 le Minotaure', b: 'le mythe de Thésée', aText: 'le Minotaure', bText: 'le mythe de Thésée', explain: "Dans <b>le mythe de Thésée</b>, le héros tue le Minotaure dans le labyrinthe de Crète." },
  { a: '🐍 Méduse', b: 'le mythe de Persée', aText: 'Méduse', bText: 'le mythe de Persée', explain: "Dans <b>le mythe de Persée</b>, le héros coupe la tête de la Gorgone Méduse." },
  { a: '👁️ Polyphème', b: "l'Odyssée", aText: 'Polyphème', bText: "l'Odyssée", explain: "Dans <b>l'Odyssée</b> d'Homère, Ulysse aveugle le Cyclope Polyphème." },
  { a: '🐺 le loup', b: 'Le Petit Chaperon rouge', aText: 'le loup', bText: 'Le Petit Chaperon rouge', explain: "<b>Le Petit Chaperon rouge</b> : le loup se déguise en grand-mère." },
  { a: '🧚 la marraine fée', b: 'Cendrillon', aText: 'la marraine fée', bText: 'Cendrillon', explain: "Dans <b>Cendrillon</b> de Perrault, la marraine change une citrouille en carrosse." },
];

const ROLE_BINS = [
  { id: 'heros', label: 'Héros / héroïne', icon: '🦸', desc: 'personnage principal' },
  { id: 'adjuvant', label: 'Adjuvant', icon: '🤝', desc: 'aide le héros' },
  { id: 'adversaire', label: 'Adversaire', icon: '😈', desc: "s'oppose au héros" },
];

const ROLE_ITEMS = [
  S('Thésée', 'heros', "<b>Thésée</b> est le héros qui part affronter le Minotaure."),
  S("Ariane et son fil", 'adjuvant', "Grâce au fil d'<b>Ariane</b>, Thésée ressort du labyrinthe : elle l'aide, c'est une adjuvante."),
  S('Le Minotaure', 'adversaire', "Le <b>Minotaure</b> dévore des jeunes gens : c'est l'adversaire de Thésée."),
  S('Persée', 'heros', "<b>Persée</b> est le héros chargé de rapporter la tête de Méduse."),
  S('Athéna, qui prête un bouclier à Persée', 'adjuvant', "Le bouclier brillant d'<b>Athéna</b> permet à Persée de voir Méduse sans la regarder en face."),
  S('Méduse', 'adversaire', "<b>Méduse</b> change en pierre ceux qui la regardent : l'adversaire de Persée."),
  S('Cendrillon', 'heros', "<b>Cendrillon</b> est l'héroïne du conte."),
  S('La marraine fée de Cendrillon', 'adjuvant', "Sa <b>marraine</b> l'aide grâce à la magie : adjuvante."),
  S('La belle-mère de Cendrillon', 'adversaire', "La <b>belle-mère</b> maltraite Cendrillon : adversaire."),
  S('Le Petit Poucet', 'heros', "Le <b>Petit Poucet</b>, petit mais malin, sauve ses frères : c'est le héros."),
  S("L'ogre du Petit Poucet", 'adversaire', "L'<b>ogre</b> veut manger les enfants : adversaire."),
  S('Gretel', 'heros', "<b>Gretel</b> est l'héroïne : elle délivre son frère."),
  S('La sorcière de Hansel et Gretel', 'adversaire', "La <b>sorcière</b> veut manger Hansel : adversaire."),
  S('Ulysse', 'heros', "<b>Ulysse</b> est le héros de l'Odyssée."),
  S('Polyphème', 'adversaire', "Le Cyclope <b>Polyphème</b> dévore les compagnons d'Ulysse : adversaire."),
  S("Athéna, protectrice d'Ulysse", 'adjuvant', "La déesse <b>Athéna</b> aide Ulysse à rentrer chez lui : adjuvante."),
];

const MONSTRES_QUIZ = [
  Q('Le Minotaure est…', ['mi-homme, mi-taureau', 'mi-homme, mi-cheval', 'un serpent à sept têtes', 'un géant à un œil'],
    "Le <b>Minotaure</b> a un corps d'homme et une tête de taureau ; il vit enfermé dans le labyrinthe."),
  Q("Que se passe-t-il, dans le mythe, si l'on regarde Méduse ?", ['On est changé en pierre', "On s'endort", 'On devient invisible', 'On perd la mémoire'],
    "Le regard de <b>Méduse</b> pétrifie : il change en pierre."),
  Q('Comment Thésée sort-il du labyrinthe ?', ["Grâce au fil d'Ariane", 'En volant', 'En creusant un tunnel', 'Grâce à une carte'],
    "Ariane lui donne une pelote de <b>fil</b> qu'il déroule pour retrouver la sortie."),
  Q('Dans un conte, le merveilleux, c\'est…', ['la présence de magie : fées, ogres, objets enchantés…', 'une histoire vraie', 'une description réaliste', 'la date du récit'],
    "Dans un conte <b>merveilleux</b>, la magie et les événements surnaturels font partie du monde de l'histoire."),
  Q('Comment la Bête redevient-elle un prince ?', ["Belle accepte de l'épouser", 'Elle boit une potion', 'Un chevalier la combat', 'Le roi lui pardonne'],
    "Quand <b>Belle</b> promet de l'épouser, l'enchantement est rompu : la Bête redevient prince."),
  Q('Quel mot est de la même famille que « monstre » ?', ['monstrueux', 'montagne', 'moustique', 'monture'],
    "Monstre, <b>monstrueux</b>, monstruosité : même radical, même famille."),
  Q('Que veut dire « avoir une faim de loup » ?', ['Avoir très faim', 'Vouloir nourrir un loup', 'Avoir peur de manger', 'Ne plus avoir faim'],
    "« Avoir une faim de loup » est une expression au <b>sens figuré</b> : elle signifie « avoir très faim »."),
  Q("Dans La Belle et la Bête, que découvre Belle en apprenant à connaître la Bête ?", ["Son apparence effrayante cache de la bonté", "Son apparence suffit à savoir qui elle est", "La Bête est cruelle parce qu'elle lui fait peur", "La Bête veut lui voler sa rose"],
    "Belle découvre que la Bête est <b>généreuse</b>. Le conte l'invite, comme nous, à se demander si l'apparence suffit pour juger quelqu'un."),
  Q('« Il était une fois… » ouvre souvent…', ['un conte', 'une pièce de théâtre', 'un poème', 'un article de journal'],
    "C'est la <b>formule d'ouverture</b> des contes : elle place l'histoire dans un passé lointain et imaginaire."),
  Q('Qui a écrit « Le Petit Poucet » et « Cendrillon » ?', ['Charles Perrault', 'les frères Grimm', 'Homère', 'Molière'],
    "<b>Charles Perrault</b> a publié ces contes en 1697 (Histoires ou contes du temps passé)."),
];

export default {
  id: 'fr-ch6', subject: 'francais', title: 'Chapitre 6 – Lire : mythes, poésie, théâtre, aventures, monstres', short: 'Ch. 6',
  detail: 'Lis un extrait deux fois à voix haute : marque les pauses de ponctuation, puis varie le ton selon ce qui se passe. Raconte l’essentiel du passage à quelqu’un et justifie ton interprétation avec une phrase du texte. Sur papier, écris la suite en un paragraphe, puis relis et améliore un passage. Les extraits de l’app ne remplacent ni les lectures intégrales ni les lectures cursives.',
  lessons: [
    {
      id: '6e-fr6-origines', title: 'Récits des origines', icon: 'flame', engine: 'mix', topic: 'Créer, recréer le monde : récits des origines',
      params: { parts: [
        { engine: 'doc', params: { docs: ORIGINES_DOCS, count: 2 } },
        { engine: 'quiz', params: { questions: ORIGINES_QUIZ, count: 4 } },
      ] },
    },
    {
      id: '6e-fr6-poesie', title: 'Mots et merveilles : la poésie', icon: 'music', engine: 'mix', topic: 'Chanter, enchanter le monde : la poésie',
      params: { parts: [
        { engine: 'doc', params: { docs: POESIE_DOCS, count: 2 } },
        { engine: 'sort', params: { prompt: 'Comment sont disposées ces rimes (fin des 4 vers) ?', bins: RIME_BINS, items: RIME_ITEMS, perRound: 6 } },
        { engine: 'quiz', params: { questions: POESIE_QUIZ, count: 4 } },
      ] },
    },
    {
      id: '6e-fr6-theatre', title: 'Ruses en action : le théâtre', icon: 'music', engine: 'mix', topic: 'Se masquer, jouer, déjouer : ruses en action',
      params: { parts: [
        { engine: 'doc', params: { docs: THEATRE_DOCS, count: 2 } },
        { engine: 'memory', params: { prompt: 'Le Roman de Renart : associe chaque nom à son animal !', pairs: RENART_PAIRS, perGame: 6 } },
        { engine: 'quiz', params: { questions: THEATRE_QUIZ, count: 4 } },
      ] },
    },
    {
      id: '6e-fr6-aventure', title: "Partir à l'aventure !", icon: 'globe', engine: 'mix', topic: "Partir à l'aventure : l'Odyssée et le schéma narratif",
      params: { parts: [
        { engine: 'order', params: { sequences: AVENTURE_SEQS, count: 2 } },
        { engine: 'doc', params: { docs: AVENTURE_DOCS, count: 1 } },
        { engine: 'quiz', params: { questions: AVENTURE_QUIZ, count: 4 } },
      ] },
    },
    {
      id: '6e-fr6-monstres', title: 'Rencontrer des monstres', icon: 'leaf', engine: 'mix', topic: "Rencontrer des monstres : expérience de l'autre, expérience de soi",
      params: { parts: [
        { engine: 'memory', params: { prompt: 'Associe chaque personnage à son histoire !', pairs: MONSTRES_PAIRS, perGame: 5 } },
        { engine: 'sort', params: { prompt: 'Quel rôle joue ce personnage ?', bins: ROLE_BINS, items: ROLE_ITEMS, perRound: 6 } },
        { engine: 'quiz', params: { questions: MONSTRES_QUIZ, count: 4 } },
      ] },
    },
    {
      id: '6e-fr6-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Lire : les cinq grandes entrées (révision)',
      params: { parts: [
        { engine: 'order', params: { sequences: AVENTURE_SEQS, count: 2 } },
        { engine: 'sort', params: { prompt: 'Quel rôle joue ce personnage ?', bins: ROLE_BINS, items: ROLE_ITEMS, perRound: 4 } },
        { engine: 'quiz', params: { questions: [...ORIGINES_QUIZ, ...POESIE_QUIZ, ...THEATRE_QUIZ, ...AVENTURE_QUIZ, ...MONSTRES_QUIZ], count: 7 } },
      ] },
    },
  ],
};
