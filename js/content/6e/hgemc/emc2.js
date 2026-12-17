// EMC 6e – Séquence 2 : Comprendre la laïcité à l'école
// (programme d'EMC, arrêté du 29 mai 2024, BO n°24 du 13 juin 2024).
// Neutral wording: no religion is named as better or worse; examples stay generic.
const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
/** Situation: a short scenario, then the question. */
const S = (scene, ask, choices, explain) => Q(`<div class="scenario">${scene}</div>${ask}`, choices, explain);

// ---------- 1. La liberté de conscience ----------

const LIBERTE_DOCS = [
  {
    title: 'Déclaration des droits de l\'homme et du citoyen (1789), article 10',
    text: '« Nul ne doit être inquiété pour ses opinions, <b>même religieuses</b>, pourvu que leur manifestation ne trouble pas l\'ordre public établi par la loi. »',
    source: 'DDHC, 26 août 1789, article 10',
    questions: [
      Q('D\'après l\'article 10 de la Déclaration de 1789, peut-on être menacé pour ses opinions religieuses ?', ['Non, personne ne doit être inquiété', 'Oui, toujours', 'Oui, si on est enfant'],
        "« Nul ne doit être <b>inquiété</b> » : personne ne doit être menacé ou puni pour ce qu'il croit ou ne croit pas."),
      Q('D\'après l\'article 10 de la Déclaration de 1789, quelle est la limite à l\'expression de ses opinions ?', ['Ne pas troubler l\'ordre public', 'Ne jamais en parler', 'Demander l\'avis du maire'],
        "On peut exprimer ses convictions tant qu'on ne trouble pas l'<b>ordre public</b> fixé par la loi."),
      Q('En quelle année a été écrite la Déclaration des droits de l\'homme et du citoyen ?', ['1789', '1905', '2004', '1958'],
        "Elle date de <b>1789</b>, au début de la Révolution française."),
    ],
  },
  {
    title: 'Charte de la laïcité à l\'École (2013), article 3',
    text: 'D\'après l\'article 3 : la laïcité garantit la <b>liberté de conscience</b> à tous. Chacun est libre de <b>croire ou de ne pas croire</b>. Chacun peut exprimer ses convictions, dans le respect de celles des autres et dans les limites de l\'ordre public.',
    source: 'D\'après la Charte de la laïcité à l\'École, article 3',
    questions: [
      Q('D\'après l\'article 3 de la Charte de la laïcité à l\'École, chacun est libre…', ['de croire ou de ne pas croire', 'de croire, mais pas de ne pas croire', 'de forcer les autres à croire'],
        "La <b>liberté de conscience</b>, c'est pouvoir croire, ne pas croire ou changer d'avis."),
      Q('D\'après l\'article 3 de la Charte de la laïcité, on exprime ses convictions…', ['en respectant celles des autres', 'en se moquant des autres', 'en criant plus fort que les autres'],
        "Ma liberté s'arrête là où elle empêche celle des autres : on exprime ses convictions avec <b>respect</b>."),
    ],
  },
];

const LIBERTE_QUIZ = [
  S('🙂 Lucas dit qu\'il ne croit en aucun dieu. Yanis lui répond : « C\'est interdit ! »', 'Yanis a-t-il raison ?',
    ['Non : on est libre de ne pas croire', 'Oui, il faut croire', 'Oui, à l\'école seulement'],
    "La <b>liberté de conscience</b> protège autant ceux qui croient que ceux qui ne croient pas."),
  S('👩 Une adulte décide de changer de religion.', 'En a-t-elle le droit ?',
    ['Oui, c\'est sa liberté de conscience', 'Non, c\'est interdit', 'Seulement avec l\'accord du maire'],
    "Chacun peut <b>changer de religion</b> ou ne plus en avoir : c'est un choix personnel."),
  Q('La laïcité, est-ce être contre les religions ?', ['Non, elle protège la liberté de chacun', 'Oui, elle interdit les religions', 'Oui, elle oblige à ne pas croire'],
    "La laïcité n'est <b>pas hostile aux religions</b> : elle permet à chacun de vivre ses convictions librement."),
  Q('Laïcité et athéisme (ne croire en aucun dieu), est-ce pareil ?', ['Non, la laïcité ne choisit aucune conviction', 'Oui, c\'est pareil', 'Oui, la laïcité oblige à ne pas croire'],
    "L'athéisme est une conviction personnelle. La laïcité, elle, est une <b>règle de neutralité</b> de l'État envers toutes les convictions."),
  S('🚶 Dans la rue, Sarah porte un signe religieux.', 'Est-ce permis ?',
    ['Oui, dans la rue chacun est libre', 'Non, c\'est interdit partout', 'Seulement le dimanche'],
    "Dans l'espace public (la rue), chacun peut montrer ses convictions. La loi de 2004 ne concerne que les <b>élèves des écoles publiques</b>."),
  Q('Qu\'est-ce que la liberté de conscience ?', ['Choisir librement ses convictions', 'Être obligé de croire', 'Ne jamais réfléchir', 'Obéir à ses voisins'],
    "C'est la liberté de <b>penser et de croire</b> (ou non) ce que l'on veut."),
  S('🗣️ À la récré, un élève insiste chaque jour pour qu\'un camarade adopte sa religion.', 'Est-ce acceptable ?',
    ['Non : c\'est une pression sur l\'autre', 'Oui, c\'est sa liberté', 'Oui, s\'il est gentil'],
    "On peut parler de ses convictions, mais <b>faire pression</b> sur quelqu'un l'empêche de choisir librement."),
  Q('En France, tous les citoyens sont égaux devant la loi…', ['quelle que soit leur religion', 'seulement s\'ils sont croyants', 'seulement s\'ils ne croient pas', 'selon leur religion'],
    "L'<b>égalité</b> devant la loi vaut pour tous, croyants ou non, quelle que soit leur religion."),
  S('😠 Un élève insulte un camarade à cause de sa religion.', 'Est-ce permis ?',
    ['Non : c\'est une insulte visant sa religion', 'Oui, c\'est la liberté d\'expression', 'Oui, si c\'est pour rire'],
    "Insulter quelqu'un à cause de sa religion est <b>interdit</b> et peut être <b>puni par la loi</b>. La laïcité protège chacun."),
  Q('Qui la laïcité protège-t-elle ?', ['Tout le monde, croyants et non-croyants', 'Seulement les croyants', 'Seulement les non-croyants', 'Seulement les adultes'],
    "La laïcité <b>protège chacun</b> : elle garantit la même liberté et la même égalité pour tous."),
];

// ---------- 2. Les textes de la laïcité ----------

const LOIS_PAIRS = [
  { a: '📅 1789', b: 'Déclaration des droits de l\'homme', explain: "En <b>1789</b>, la DDHC affirme que nul ne doit être inquiété pour ses opinions, même religieuses." },
  { a: '📅 1882', b: 'École publique laïque (Jules Ferry)', explain: "Les lois Ferry rendent l'école primaire publique gratuite en 1881, puis, en <b>1882</b>, l'instruction obligatoire et l'enseignement public laïque." },
  { a: '📅 1905', b: 'Séparation des Églises et de l\'État', explain: "La loi de <b>1905</b> sépare les Églises et l'État : en principe, l'État ne finance aucun culte (la loi prévoit quelques exceptions)." },
  { a: '📅 1958', b: 'Constitution : « République laïque »', explain: "L'article 1er de la <b>Constitution de 1958</b> dit que la France est une République laïque." },
  { a: '📅 2004', b: 'Signes religieux ostensibles interdits aux élèves du public', explain: "La loi de <b>2004</b> interdit aux élèves des écoles, collèges et lycées publics les signes religieux ostensibles." },
  { a: '📅 2013', b: 'Charte de la laïcité à l\'École', explain: "En <b>2013</b>, la Charte de la laïcité est affichée dans les écoles et établissements publics." },
];

const LOIS_DOCS = [
  {
    title: 'Constitution de 1958, article 1er',
    text: '« La France est une République <b>indivisible, laïque, démocratique et sociale</b>. Elle assure l\'égalité devant la loi de tous les citoyens sans distinction d\'origine, de race ou de religion. Elle respecte toutes les croyances. »',
    source: 'Constitution de la Ve République, article 1er (extrait)',
    questions: [
      Q('D\'après l\'article 1er de la Constitution, la République française est…', ['indivisible, laïque, démocratique et sociale', 'religieuse et royale', 'laïque et athée', 'réservée aux croyants'],
        "Ces quatre mots définissent la République : la <b>laïcité</b> en fait partie."),
      Q('D\'après l\'article 1er de la Constitution, la République…', ['respecte toutes les croyances', 'interdit les croyances', 'préfère une religion', 'ignore la loi'],
        "« Elle <b>respecte toutes les croyances</b> » : la laïcité n'est pas contre les religions."),
      Q('D\'après l\'article 1er de la Constitution, l\'égalité devant la loi vaut…', ['sans distinction de religion', 'seulement pour certaines religions', 'seulement pour les non-croyants'],
        "Tous les citoyens sont <b>égaux</b> devant la loi, quelle que soit leur religion."),
    ],
  },
  {
    title: 'Loi du 9 décembre 1905, articles 1 et 2',
    text: 'Article 1 : « La République assure la <b>liberté de conscience</b>. Elle garantit le libre exercice des cultes […] dans l\'intérêt de l\'ordre public. »<br>Article 2 : « La République ne reconnaît, ne salarie ni ne subventionne <b>aucun culte</b>. »',
    source: 'Loi concernant la séparation des Églises et de l\'État (extraits)',
    questions: [
      Q('D\'après la loi de 1905, que garantit la République ?', ['La liberté de conscience et de culte', 'Une religion officielle', 'L\'interdiction des cultes'],
        "La loi de 1905 assure la <b>liberté de conscience</b> et le libre exercice des cultes."),
      Q('D\'après l\'article 2 de la loi de 1905, l\'État paie-t-il les religieux ?', ['Non, il ne salarie aucun culte', 'Oui, tous', 'Seulement une religion'],
        "L'article 2 dit que la République ne reconnaît, ne salarie ni ne subventionne <b>aucun culte</b> : c'est le principe de <b>séparation</b> (avec quelques exceptions prévues par la loi)."),
    ],
  },
];

const LOIS_QUIZ = [
  Q('Que sépare la loi de 1905 ?', ['Les Églises et l\'État', 'Les filles et les garçons', 'Paris et la province', 'Les élèves et les professeurs'],
    "La loi de <b>1905</b> sépare les <b>Églises</b> (les religions) et l'<b>État</b> : chacun reste dans son domaine."),
  Q('Que dit la loi de 2004 ?', ['Les signes ou tenues qui manifestent ostensiblement une appartenance religieuse sont interdits aux élèves du public', 'Toutes les religions sont interdites', 'Les enseignants choisissent la religion des élèves'],
    "Dans les écoles, collèges et lycées <b>publics</b>, les signes ou tenues qui manifestent ostensiblement une appartenance religieuse sont interdits aux élèves. La règle ne se réduit pas à la taille d'un signe."),
  Q('Où est affichée la Charte de la laïcité à l\'École ?', ['Dans les écoles et établissements publics', 'Dans les magasins', 'Uniquement à l\'Élysée', 'Nulle part'],
    "Depuis 2013, la <b>Charte de la laïcité</b> est affichée dans les écoles, collèges et lycées publics."),
  Q('« Laïque » vient d\'un mot grec qui désigne…', ['le peuple', 'le prêtre', 'le roi', 'le soldat'],
    "<i>Laos</i> en grec signifie le <b>peuple</b> : l'État laïque appartient à tous, sans distinction de croyance."),
  Q('Quel texte affirme que la France est une République laïque ?', ['La Constitution (article 1er)', 'Le Code de la route', 'Le règlement de la cantine', 'Un journal'],
    "L'<b>article 1er de la Constitution</b> place la laïcité parmi les principes de la République."),
  S('🏛️ Une mairie veut accrocher dans la salle du conseil un symbole religieux.', 'Est-ce conforme à la laïcité ?',
    ['Non : l\'État et la mairie sont neutres', 'Oui, si le maire le veut', 'Oui, si c\'est petit'],
    "Les bâtiments et les agents publics doivent rester <b>neutres</b> : ils servent tous les citoyens."),
];

// ---------- 3. La laïcité à l'école ----------

const ECOLE_BINS = [
  { id: 'oui', label: 'Respecte la laïcité', icon: '✅' },
  { id: 'non', label: 'Ne la respecte pas', icon: '🚫' },
];

const ECOLE_ITEMS = [
  { label: 'Un élève dit qu\'il ne croit en aucun dieu', icon: '💭', bin: 'oui', explain: "Chacun est libre de <b>ne pas croire</b> : c'est la liberté de conscience." },
  { label: 'Un élève porte une petite médaille discrète', icon: '📿', bin: 'oui', explain: "Les signes religieux <b>discrets</b> sont permis ; seuls les signes ostensibles sont interdits aux élèves." },
  { label: 'En histoire, on étudie la naissance de plusieurs religions', icon: '📖', bin: 'oui', explain: "Étudier les religions comme des <b>faits historiques</b> fait partie du programme et respecte la laïcité." },
  { label: 'Le professeur ne dit pas sa religion en classe', icon: '👩‍🏫', bin: 'oui', explain: "L'enseignant respecte la <b>neutralité</b> : il ne montre pas ses convictions." },
  { label: 'Tous les élèves sont traités pareil, quelle que soit leur religion', icon: '⚖️', bin: 'oui', explain: "C'est l'<b>égalité</b> : la laïcité protège chacun de la même façon." },
  { label: 'Un élève suit un cours religieux le week-end, hors du collège', icon: '🗓️', bin: 'oui', explain: "Hors de l'école, chacun pratique librement sa religion : c'est la <b>liberté de culte</b>." },
  { label: 'En principe, l\'État ne salarie aucun culte', icon: '🏛️', bin: 'oui', explain: "Depuis 1905, l'État <b>ne salarie aucun culte</b>, sauf exceptions prévues par la loi : il reste neutre." },
  { label: 'Des élèves de convictions différentes travaillent ensemble', icon: '🤝', bin: 'oui', explain: "La laïcité permet de <b>vivre ensemble</b> au-delà des différences." },
  { label: 'Un élève se moque d\'un camarade à cause de sa religion', icon: '😏', bin: 'non', explain: "Se moquer d'un camarade à cause de sa religion porte atteinte au <b>respect</b> dû à chacun." },
  { label: 'Un élève refuse un cours au nom de sa religion', icon: '🙅', bin: 'non', explain: "Aucun élève ne peut <b>contester un cours</b> du programme au nom de ses convictions." },
  { label: 'Un professeur porte un signe religieux en classe', icon: '🧑‍🏫', bin: 'non', explain: "Les enseignants de l'école publique doivent être <b>neutres</b> : aucun signe religieux." },
  { label: 'Un élève porte une tenue qui manifeste ostensiblement son appartenance religieuse au collège public', icon: '🏫', bin: 'non', explain: "La loi de <b>2004</b> interdit aux élèves les signes et tenues qui manifestent ostensiblement une appartenance religieuse." },
  { label: 'Un élève pousse un camarade à adopter sa religion', icon: '📣', bin: 'non', explain: "C'est du <b>prosélytisme</b> : une pression qui empêche l'autre de choisir librement." },
  { label: 'Un professeur favorise les élèves de sa religion', icon: '📝', bin: 'non', explain: "L'enseignant doit traiter tous les élèves de façon <b>égale</b> et <b>neutre</b>." },
  { label: 'Refuser un camarade dans son équipe à cause de sa religion', icon: '🚷', bin: 'non', explain: "Rejeter quelqu'un pour sa religion, c'est une <b>discrimination</b>, contraire à l'égalité." },
  { label: 'Une affiche du collège dit qu\'une religion est la meilleure', icon: '📌', bin: 'non', explain: "L'école publique est <b>neutre</b> : elle ne met aucune conviction au-dessus des autres." },
];

const ECOLE_DOCS = [
  {
    title: 'Charte de la laïcité à l\'École, articles 6 et 7',
    text: 'D\'après l\'article 6 : la laïcité de l\'École permet aux élèves de <b>forger leur personnalité</b> et d\'exercer leur libre arbitre. Elle les <b>protège</b> de toute pression qui les empêcherait de faire leurs propres choix.<br>D\'après l\'article 7 : la laïcité assure aux élèves l\'accès à une <b>culture commune et partagée</b>.',
    source: 'D\'après la Charte de la laïcité à l\'École (2013)',
    questions: [
      Q('D\'après l\'article 6 de la Charte de la laïcité, de quoi la laïcité protège-t-elle les élèves ?', ['Des pressions sur leurs choix', 'Des devoirs', 'Des notes', 'Des récréations'],
        "Elle <b>protège</b> les élèves de toute pression : chacun peut se forger sa propre opinion."),
      Q('D\'après l\'article 7 de la Charte de la laïcité, l\'école donne à tous…', ['une culture commune et partagée', 'une religion commune', 'les mêmes opinions'],
        "Tous les élèves apprennent les mêmes savoirs : une <b>culture commune</b>, quelles que soient leurs convictions."),
    ],
  },
  {
    title: 'Charte de la laïcité à l\'École, article 14',
    text: '« Dans les établissements scolaires <b>publics</b>, les règles de vie des différents espaces, précisées dans le règlement intérieur, sont respectueuses de la laïcité. Le port de signes ou tenues par lesquels les élèves manifestent <b>ostensiblement</b> une appartenance religieuse est interdit. »',
    source: 'Charte de la laïcité à l\'École (2013), article 14',
    questions: [
      Q('D\'après l\'article 14 de la Charte de la laïcité, quels signes sont interdits aux élèves ?', ['Les signes religieux ostensibles', 'Tous les bijoux', 'Les lunettes', 'Les cartables de couleur'],
        "L'interdiction concerne les signes ou tenues par lesquels l'élève manifeste ostensiblement son appartenance religieuse. Elle ne s'applique pas aux signes discrets."),
      Q('D\'après l\'article 14 de la Charte de la laïcité, où s\'applique cette règle ?', ['Dans les écoles, collèges et lycées publics', 'Dans la rue', 'À la maison', 'Au supermarché'],
        "Elle s'applique aux élèves des établissements scolaires <b>publics</b>, pas dans la rue ni à la maison."),
    ],
  },
];

const ECOLE_QUIZ = [
  S('👩‍🏫 Un élève demande à sa professeure quelle est sa religion. Elle ne répond pas.', 'Pourquoi ?',
    ['Elle doit rester neutre', 'Elle est impolie', 'Elle n\'a pas entendu'],
    "Les agents de l'école publique respectent la <b>neutralité</b> : ils ne montrent pas leurs convictions aux élèves."),
  Q('Pourquoi les enseignants doivent-ils être neutres ?', ['Pour traiter tous les élèves de la même façon', 'Parce qu\'ils n\'ont pas d\'opinion', 'Pour gagner plus', 'Pour faire peur'],
    "La <b>neutralité</b> garantit l'égalité : aucun élève n'est favorisé ou influencé."),
  S('📿 Au collège public, Emma porte un pendentif religieux discret qui ne manifeste pas ostensiblement une appartenance religieuse.', 'Est-ce permis ?',
    ['Oui, un signe discret est permis', 'Non, tout signe est interdit', 'Oui, mais seulement le lundi'],
    "La loi de 2004 interdit les signes <b>ostensibles</b> ; un signe <b>discret</b> reste permis."),
  S('📚 En histoire, la classe étudie les débuts d\'une religion. Un élève refuse d\'écouter.', 'Peut-il refuser ?',
    ['Non : aucun cours ne se conteste au nom d\'une conviction', 'Oui, s\'il n\'est pas croyant', 'Oui, s\'il est croyant'],
    "Étudier un <b>fait religieux</b> n'oblige pas à y croire. Le programme s'applique à tous les élèves."),
  S('😔 Nina est mise à l\'écart à cause de la religion de sa famille.', 'Que faire ?',
    ['En parler à un adulte du collège', 'Ne rien dire', 'Se venger'],
    "C'est une <b>discrimination</b> : les adultes du collège doivent protéger chaque élève."),
  Q('À l\'école publique, la laïcité permet surtout…', ['à chacun de se forger son opinion', 'd\'interdire de penser', 'de choisir une religion pour tous'],
    "À l'abri des pressions, chaque élève peut <b>réfléchir librement</b> et construire ses propres choix."),
  S('🏫 Un élève porte un signe religieux visible à l\'université.', 'La loi de 2004 l\'interdit-elle ?',
    ['Non, elle concerne écoles, collèges, lycées publics', 'Oui, partout', 'Oui, seulement à l\'université'],
    "La loi de 2004 vise les élèves des écoles, collèges et lycées <b>publics</b>, pas les étudiants adultes de l'université."),
  Q('La règle de neutralité religieuse s\'applique…', ['aux agents publics, comme les enseignants', 'à tous les passants dans la rue', 'aux élèves à la maison', 'aux commerçants'],
    "Les <b>agents publics</b> (enseignants, agents de mairie…) sont neutres car ils représentent l'État."),
];

export default {
  id: 'hgemc-emc2',
  subject: 'hgemc',
  title: "EMC 2 – Comprendre la laïcité à l'école",
  short: 'EMC 2',
  lessons: [
    {
      id: '6e-emc2-liberte', title: 'La liberté de conscience', icon: 'leaf', engine: 'mix', topic: 'Liberté de conscience et égalité',
      params: {
        parts: [
          { engine: 'doc', params: { docs: LIBERTE_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: LIBERTE_QUIZ, count: 6 } },
        ],
      },
    },
    {
      id: '6e-emc2-lois', title: 'Les textes de la laïcité', icon: 'file', engine: 'mix', topic: 'Les textes de la laïcité',
      params: {
        parts: [
          { engine: 'memory', params: { pairs: LOIS_PAIRS, perGame: 5, prompt: 'Associe chaque date à son texte !' } },
          { engine: 'doc', params: { docs: LOIS_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: LOIS_QUIZ, count: 3 } },
        ],
      },
    },
    {
      id: '6e-emc2-ecole', title: "La laïcité à l'école", icon: 'school', engine: 'mix', topic: "La laïcité à l'école",
      params: {
        parts: [
          { engine: 'sort', params: { bins: ECOLE_BINS, items: ECOLE_ITEMS, perRound: 6, prompt: 'Respecte la laïcité ou non ? Range chaque situation !' } },
          { engine: 'doc', params: { docs: ECOLE_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: ECOLE_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-emc2-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: "Comprendre la laïcité à l'école (révision)",
      params: {
        parts: [
          { engine: 'sort', params: { bins: ECOLE_BINS, items: ECOLE_ITEMS, perRound: 4 } },
          { engine: 'memory', params: { pairs: LOIS_PAIRS, perGame: 4, prompt: 'Associe chaque date à son texte !' } },
          { engine: 'quiz', params: { questions: [...LIBERTE_QUIZ, ...LOIS_QUIZ, ...ECOLE_QUIZ], count: 5 } },
        ],
      },
    },
  ],
};
