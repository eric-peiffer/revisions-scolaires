// EMC 6e – Séquence 1 : Représenter les autres et servir l'intérêt général
// (programme d'EMC, arrêté du 29 mai 2024, BO n°24 du 13 juin 2024 : « Apprendre à vivre dans une société démocratique »).
const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
/** Situation: a short scenario, then the question. */
const S = (scene, ask, choices, explain) => Q(`<div class="scenario">${scene}</div>${ask}`, choices, explain);

// ---------- 1. Le délégué de classe ----------

const DELEGUE_SEQ = [
  {
    title: "Remets dans l'ordre l'élection des délégués de classe 🗳️",
    steps: [
      'On explique à la classe le rôle du délégué',
      'Des élèves se portent candidats',
      'Les candidats présentent leurs idées',
      'Chaque élève vote à bulletin secret',
      'On dépouille les bulletins',
      'On annonce les délégués élus',
    ],
    explain: "D'abord on comprend le rôle, puis viennent les <b>candidatures</b>, la présentation, le <b>vote secret</b>, le dépouillement et enfin les résultats.",
  },
  {
    title: 'Remets dans l\'ordre le travail du délégué pour un conseil de classe 📋',
    steps: [
      'Il demande l\'avis de ses camarades',
      'Il prépare ses remarques par écrit',
      'Il prend la parole au conseil de classe',
      'Il fait un compte rendu à la classe',
    ],
    explain: "Le délégué <b>écoute</b> la classe avant, <b>parle en son nom</b> pendant le conseil, puis <b>rend compte</b> à ses camarades après.",
  },
];

const DELEGUE_QUIZ = [
  S('🧒 Tom veut être délégué « pour pouvoir commander les autres ».', 'A-t-il bien compris le rôle ?',
    ['Non : le délégué représente, il ne commande pas', 'Oui : le délégué est le chef', 'Oui, s\'il a de bonnes notes'],
    "Le délégué est un <b>porte-parole</b> : il représente la classe et transmet ses avis. Ce n'est pas un chef."),
  S('👀 Pendant le vote, Sarah regarde le bulletin de son voisin.', 'Est-ce permis ?',
    ['Non : le vote est secret', 'Oui, si son voisin est d\'accord', 'Oui, c\'est plus rapide'],
    "Le vote se fait à <b>bulletin secret</b> : chacun choisit librement, sans pression ni regard des autres."),
  S('🗣️ Inès est déléguée. Le conseil de classe commence.', 'Quel est son rôle ?',
    ['Porter la parole de la classe', 'Donner les notes', 'Décider des punitions', 'Écouter sans rien dire'],
    "Au <b>conseil de classe</b>, le délégué transmet l'avis de la classe : ambiance, difficultés, propositions."),
  S('🤔 La classe veut une sortie au musée. Le délégué, lui, préfère le cinéma.', 'Que dit-il au conseil ?',
    ['L\'avis de la classe', 'Uniquement son avis à lui', 'Rien du tout'],
    "Le délégué <b>représente</b> la classe : il transmet l'avis de ses camarades, même s'il n'est pas le sien."),
  S('😟 Un élève est mis à l\'écart et n\'ose pas en parler.', 'Que peut faire le délégué ?',
    ['L\'écouter et l\'aider à en parler à un adulte', 'Régler le problème seul en criant', 'Ne rien faire, ce n\'est pas son rôle'],
    "Le délégué est à l'<b>écoute</b> et fait le lien avec les adultes (professeur principal, CPE)."),
  S('🗳️ Max a voté pour Léo, mais c\'est Emma qui est élue.', 'Que doit faire Max ?',
    ['Accepter le résultat du vote', 'Refuser de lui parler', 'Exiger un nouveau vote'],
    "En démocratie, on <b>respecte le résultat</b> du vote : Emma représente maintenant toute la classe, y compris Max."),
  Q('Pourquoi vote-t-on à bulletin secret ?', ['Pour voter librement, sans pression', 'Pour aller plus vite', 'Pour cacher le résultat', 'Parce que c\'est un jeu'],
    "Le <b>secret du vote</b> protège la liberté de chacun : personne ne peut forcer ou se moquer de ton choix."),
  Q('Qui élit les délégués de classe ?', ['Les élèves de la classe', 'Le principal', 'Les professeurs', 'Les parents'],
    "Ce sont les <b>élèves de la classe</b> qui élisent leurs représentants."),
  Q('Combien de délégués élit-on dans une classe ?', ['2 délégués et 2 suppléants', 'Un seul', '5 délégués', 'Toute la classe'],
    "On élit <b>deux délégués</b> et deux <b>suppléants</b>, qui les remplacent s'ils sont absents."),
  S('📅 Le délégué veut supprimer le cours de maths du lundi.', 'Peut-il le décider seul ?',
    ['Non, il n\'a pas ce pouvoir', 'Oui, il est élu', 'Oui, si la classe applaudit'],
    "Le délégué <b>propose</b> et transmet, mais il ne décide pas de l'emploi du temps : ce n'est pas un chef."),
  S('🍬 Noé promet des bonbons à ceux qui voteront pour lui.', 'Est-ce acceptable ?',
    ['Non : on vote pour des idées, pas des cadeaux', 'Oui, c\'est une bonne idée', 'Oui, si ce sont de bons bonbons'],
    "Acheter des voix fausse l'élection. On vote pour le <b>projet</b> et les qualités d'un candidat."),
  Q('Quelle qualité est la plus utile pour un délégué ?', ['Savoir écouter et parler pour les autres', 'Être le plus fort', 'Être le plus populaire', 'Avoir les meilleures notes'],
    "Un bon délégué <b>écoute</b> ses camarades et sait <b>parler en leur nom</b>, calmement."),
  Q('Qui participe au conseil de classe ?', ['Professeurs, délégués d\'élèves et de parents', 'Seulement les élèves', 'Seulement le principal', 'Toute la classe'],
    "Le <b>conseil de classe</b> réunit les professeurs, les délégués des élèves et des parents, autour du chef d'établissement (ou de son adjoint)."),
  S('🤫 Un camarade confie au délégué un problème personnel.', 'Que doit faire le délégué ?',
    ['Rester discret', 'Le raconter à toute la cour', 'Le publier sur Internet'],
    "Le délégué doit être <b>discret</b> : ce qu'on lui confie ne se répète pas à tout le monde."),
];

// ---------- 2. Les élus et les institutions ----------

const ELUS_PAIRS = [
  { a: '🎗️ Le maire', b: '🏘️ La commune', explain: "Le <b>maire</b> dirige la commune, avec le conseil municipal." },
  { a: '🏛️ Le député', b: 'Assemblée nationale', explain: "Les <b>députés</b> siègent à l'Assemblée nationale et votent les lois." },
  { a: '🏛️ Le sénateur', b: 'Le Sénat', explain: "Les <b>sénateurs</b> siègent au Sénat ; avec l'Assemblée nationale, il forme le Parlement." },
  { a: '🇫🇷 Le président de la République', b: 'Palais de l\'Élysée', aText: 'Le président de la République', explain: "Le <b>président de la République</b> travaille au palais de l'Élysée, à Paris." },
  { a: '🇪🇺 Le député européen', b: 'Parlement européen', explain: "Les <b>députés européens</b> siègent au Parlement européen et votent des lois pour l'Union européenne." },
  { a: '🎒 Le délégué de classe', b: 'Le conseil de classe', explain: "Le <b>délégué</b> représente sa classe au conseil de classe." },
  { a: '🧒 Le jeune conseiller', b: 'Conseil municipal des jeunes', explain: "Dans certaines communes, des jeunes élus forment un <b>conseil municipal des jeunes</b> et proposent des projets." },
  { a: '🌱 L\'éco-délégué', b: 'Projets écologiques au collège', explain: "L'<b>éco-délégué</b> propose des actions pour l'environnement dans son collège." },
];

const ELUS_QUIZ = [
  Q('Qui élit le maire ?', ['Les conseillers municipaux', 'Le président de la République', 'Les députés', 'Les élèves'],
    "Les habitants élisent le <b>conseil municipal</b>, qui élit ensuite le maire parmi ses membres."),
  Q('Combien de temps dure le mandat du président de la République ?', ['5 ans', '1 an', '7 ans', 'Toute sa vie'],
    "Le président est élu pour <b>5 ans</b> : c'est le quinquennat."),
  Q('Le Parlement français est formé…', ['de l\'Assemblée nationale et du Sénat', 'du maire et des conseillers', 'du président seul', 'des délégués de classe'],
    "Le <b>Parlement</b> a deux chambres : l'Assemblée nationale (députés) et le Sénat (sénateurs)."),
  Q('Quel est le rôle principal du Parlement ?', ['Voter les lois', 'Diriger les écoles', 'Juger les voleurs', 'Élire les maires'],
    "Les députés et les sénateurs discutent et <b>votent les lois</b>."),
  Q('Qui élit le président de la République ?', ['Tous les citoyens français majeurs', 'Les députés', 'Les maires', 'Le Sénat'],
    "Le président est élu au <b>suffrage universel direct</b> : chaque citoyen majeur vote."),
  S('🛝 Les habitants veulent une nouvelle aire de jeux dans le quartier.', 'À qui s\'adresser ?',
    ['Au maire et au conseil municipal', 'Au président de la République', 'Au Parlement européen'],
    "L'aménagement du quartier concerne la <b>commune</b> : c'est le rôle du maire et du conseil municipal."),
  Q('Qu\'est-ce qu\'un conseil municipal des jeunes ?', ['Des jeunes élus qui proposent des projets', 'Un club de football', 'Un tribunal pour enfants', 'Une classe de collège'],
    "Des jeunes <b>élus par d'autres jeunes</b> y proposent des projets pour leur commune : c'est un apprentissage de la citoyenneté."),
  Q('Un élu représente…', ['tous les citoyens, même ceux qui n\'ont pas voté pour lui', 'seulement ses amis', 'seulement ceux qui ont voté pour lui', 'seulement les adultes riches'],
    "Une fois élu, il <b>représente tout le monde</b> et doit agir pour l'intérêt général."),
  Q('Comment appelle-t-on la durée pendant laquelle un élu exerce sa fonction ?', ['Un mandat', 'Un salaire', 'Un bulletin', 'Une urne'],
    "Le <b>mandat</b> est limité dans le temps : ensuite, les citoyens votent à nouveau."),
  Q('Qui élit les députés européens ?', ['Les citoyens des pays de l\'Union européenne', 'Le maire', 'Le président français seul', 'Les députés français'],
    "Les citoyens de chaque pays de l'<b>Union européenne</b> élisent leurs députés européens tous les 5 ans."),
];

// ---------- 3. Voter : le suffrage universel ----------

const VOTE_SEQ = [
  {
    title: 'Remets dans l\'ordre le vote d\'un citoyen au bureau de vote ✉️',
    steps: [
      'Prendre une enveloppe et les bulletins',
      'Passer dans l\'isoloir',
      'Montrer sa pièce d\'identité',
      'Glisser l\'enveloppe dans l\'urne',
      'Signer la liste d\'émargement',
      'Dépouiller les votes après la fermeture',
    ],
    explain: "On choisit seul dans l'<b>isoloir</b>, on met son enveloppe dans l'<b>urne</b>, on signe, puis les votes sont comptés au <b>dépouillement</b>.",
  },
];

const VOTE_DOC = [
  {
    title: 'Article 3 de la Constitution (1958)',
    text: '« La souveraineté nationale appartient au peuple qui l\'exerce par ses représentants et par la voie du référendum. […] Le suffrage peut être direct ou indirect dans les conditions prévues par la Constitution. Il est toujours <b>universel, égal et secret</b>.<br>Sont électeurs, dans les conditions déterminées par la loi, tous les nationaux français majeurs des deux sexes, jouissant de leurs droits civils et politiques. »',
    source: 'Constitution de la Ve République, article 3 (extrait)',
    questions: [
      Q('D\'après l\'article 3 de la Constitution, à qui appartient la souveraineté nationale ?', ['Au peuple', 'Au président', 'Aux députés', 'Au maire'],
        "La souveraineté appartient au <b>peuple</b>, qui l'exerce par ses représentants élus ou par référendum."),
      Q('D\'après l\'article 3 de la Constitution, le suffrage est toujours…', ['universel, égal et secret', 'payant et public', 'réservé aux hommes', 'obligatoire à 12 ans'],
        "<b>Universel</b> (tous les citoyens majeurs), <b>égal</b> (une voix chacun) et <b>secret</b>."),
      Q('D’après l’article 3, qui remplit les conditions pour voter à l’élection présidentielle ?', ['Maya, Française de 19 ans qui jouit de ses droits civils et politiques', 'Léo, Français de 17 ans qui jouit de ses droits civils et politiques', 'Pablo, Espagnol de 40 ans qui n’a pas la nationalité française'],
        "L’article 3 demande la nationalité française, la majorité et la jouissance des droits civils et politiques. Léo n’est pas majeur ; Pablo n’a pas la nationalité française."),
    ],
  },
];

const VOTE_QUIZ = [
  Q('Que signifie « suffrage universel » ?', ['Tous les citoyens majeurs peuvent voter', 'Seuls les riches votent', 'Seuls les élus votent', 'On vote à main levée'],
    "Avec le <b>suffrage universel</b>, chaque citoyen majeur a le droit de vote, quels que soient sa fortune ou son sexe."),
  Q('À quel âge devient-on électeur en France ?', ['18 ans', '16 ans', '21 ans', '15 ans'],
    "La <b>majorité électorale</b> est fixée à <b>18 ans</b> depuis 1974."),
  Q('Depuis quand les Françaises ont-elles le droit de vote ?', ['1944', '1789', '1848', '2000'],
    "Les femmes obtiennent le droit de vote en <b>1944</b> et votent pour la première fois en 1945."),
  Q('À quoi sert l\'isoloir ?', ['À voter en secret', 'À ranger les urnes', 'À compter les votes', 'À attendre son tour'],
    "Dans l'<b>isoloir</b>, l'électeur choisit son bulletin seul, à l'abri des regards."),
  S('🧑 Jules a 16 ans. Il veut voter à l\'élection présidentielle.', 'Peut-il voter ?',
    ['Non, il faut avoir 18 ans', 'Oui, dès 16 ans', 'Oui, avec ses parents'],
    "Il faut être <b>majeur</b> (18 ans) et citoyen français pour voter à cette élection."),
  S('👴 Un homme veut entrer dans l\'isoloir avec sa voisine pour lui dire quoi voter.', 'Est-ce permis ?',
    ['Non : le vote est personnel et secret', 'Oui, s\'ils sont voisins', 'Oui, pour l\'aider à choisir'],
    "Chacun vote <b>seul et librement</b>. (Seule une personne handicapée peut se faire aider.)"),
  Q('Comment appelle-t-on le fait de ne pas aller voter ?', ['L\'abstention', 'Le dépouillement', 'Le mandat', 'L\'urne'],
    "L'<b>abstention</b>, c'est ne pas participer au vote. Les élus représentent aussi les personnes qui n'ont pas voté."),
  Q('En France, voter est…', ['un droit et un devoir civique', 'interdit aux femmes', 'réservé aux élus', 'payant'],
    "Le vote n'est pas obligatoire, mais c'est un <b>droit</b> conquis et un <b>devoir civique</b>."),
  Q('Que signifie « démocratie » ?', ['Le pouvoir du peuple', 'Le pouvoir d\'un roi', 'Le pouvoir des riches', 'Le pouvoir de l\'armée'],
    "Du grec <i>dêmos</i> (peuple) et <i>kratos</i> (pouvoir) : en <b>démocratie</b>, le peuple choisit ses représentants."),
  S('🇪🇸 Pablo est espagnol, majeur, a le droit de vote et est inscrit sur la liste électorale complémentaire de sa commune pour les municipales.', 'Peut-il voter aux élections municipales ?',
    ['Oui, dans cette commune comme citoyen européen', 'Non, il doit être français', 'Oui, à toutes les élections en France'],
    "Un <b>citoyen d'un autre pays de l'Union européenne</b> peut voter aux municipales en France s'il remplit les conditions et est inscrit sur la liste complémentaire pour cette élection."),
  Q('Comment s\'appelle le comptage des bulletins après le vote ?', ['Le dépouillement', 'L\'isoloir', 'L\'émargement', 'La campagne'],
    "Au <b>dépouillement</b>, des citoyens comptent les bulletins en public : c'est une garantie d'honnêteté."),
];

// ---------- 4. L'intérêt général ----------

const INTERET_BINS = [
  { id: 'gen', label: 'Intérêt général', icon: '🤝', desc: 'répond à un besoin commun, même sans profiter directement à chacun' },
  { id: 'part', label: 'Intérêt particulier', icon: '🙋', desc: 'vise d’abord l’avantage d’une personne ou d’un groupe précis' },
];

const INTERET_ITEMS = [
  { label: 'Créer une piste cyclable', icon: '🚲', bin: 'gen', explain: "Tous les habitants peuvent l'utiliser : c'est l'<b>intérêt général</b>." },
  { label: 'Rénover la bibliothèque municipale', icon: '📚', bin: 'gen', explain: "Elle est ouverte à tous : <b>intérêt général</b>." },
  { label: 'Planter des arbres dans la cour', icon: '🌳', bin: 'gen', explain: "Ombre, fraîcheur, biodiversité pour tous les élèves : <b>intérêt général</b>." },
  { label: 'Installer une rampe pour fauteuils roulants', icon: '♿', bin: 'gen', explain: "Rendre le collège accessible à tous : <b>intérêt général</b>." },
  { label: 'Réduire le gaspillage à la cantine', icon: '🍽️', bin: 'gen', explain: "Moins de déchets et d'argent perdu pour tous : <b>intérêt général</b>." },
  { label: 'Protéger la rivière de la pollution', icon: '🏞️', bin: 'gen', explain: "L'eau propre profite à tous, aujourd'hui et demain : <b>intérêt général</b>." },
  { label: 'Ouvrir un nouvel hôpital', icon: '🏥', bin: 'gen', explain: "Tout le monde peut y être soigné : <b>intérêt général</b>." },
  { label: 'Trier les déchets au collège', icon: '♻️', bin: 'gen', explain: "Le tri aide à protéger l'environnement de tous : <b>intérêt général</b>." },
  { label: 'Avoir la meilleure place dans le bus', icon: '🚌', bin: 'part', explain: "Cela ne profite qu'à une personne : <b>intérêt particulier</b>." },
  { label: 'Recevoir un jeu vidéo pour son anniversaire', icon: '🎮', bin: 'part', explain: "C'est un souhait personnel : <b>intérêt particulier</b> (et ce n'est pas mal !)." },
  { label: 'Construire une piscine dans son jardin', icon: '🏊', bin: 'part', explain: "Seule la famille en profite : <b>intérêt particulier</b>." },
  { label: 'Garder le ballon de la classe pour soi', icon: '⚽', bin: 'part', explain: "Une seule personne en profite, au détriment des autres : <b>intérêt particulier</b>." },
  { label: 'Passer devant tout le monde à la cantine', icon: '🏃', bin: 'part', explain: "On gagne du temps pour soi seul : <b>intérêt particulier</b>." },
  { label: 'Avoir moins de devoirs que les autres', icon: '📝', bin: 'part', explain: "Un avantage pour soi seul : <b>intérêt particulier</b>." },
  { label: 'Se garer juste devant chez soi', icon: '🚗', bin: 'part', explain: "Pratique pour une personne : <b>intérêt particulier</b>." },
];

const INTERET_QUIZ = [
  Q('Qu\'est-ce que l\'intérêt général ?', ['Ce qui est utile à toute la société', 'Ce qui m\'est utile à moi', 'Ce que veut le plus riche', 'Ce que veut le plus fort'],
    "L'<b>intérêt général</b> dépasse les envies de chacun : c'est ce qui profite à tous."),
  S('🅿️ La mairie veut transformer un parking en parc. Un commerçant n\'est pas content.', 'Que doivent faire les élus ?',
    ['Écouter chacun puis choisir l\'intérêt général', 'Faire seulement ce que veut le commerçant', 'Tirer à pile ou face'],
    "Les élus <b>écoutent</b> les intérêts particuliers, puis décident pour l'<b>intérêt général</b>."),
  Q('Que veut dire « les générations futures » ?', ['Les personnes qui vivront après nous', 'Les personnes âgées', 'Les élèves de 6e', 'Les élus'],
    "Les <b>générations futures</b>, ce sont nos enfants et petits-enfants : nos choix d'aujourd'hui les concernent."),
  Q('Le développement durable, c\'est…', ['répondre à nos besoins sans nuire aux générations futures', 'consommer toujours plus', 'construire partout', 'ne plus rien faire'],
    "Le <b>développement durable</b> pense à aujourd'hui… et à demain : environnement, société, économie."),
  Q('Quel est le rôle d\'un éco-délégué ?', ['Proposer des actions pour l\'environnement au collège', 'Punir ceux qui jettent un papier', 'Remplacer le professeur', 'Nettoyer seul tout le collège'],
    "Élu dans chaque classe, l'<b>éco-délégué</b> propose et anime des projets durables avec les autres."),
  S('🥖 À la cantine, beaucoup de pain finit à la poubelle.', 'Quelle action d\'éco-délégué est utile ?',
    ['Peser le gaspillage et alerter les élèves', 'Interdire le pain', 'Jeter les plateaux plus vite'],
    "Mesurer puis <b>sensibiliser</b> : c'est une action concrète contre le <b>gaspillage</b>."),
  S('🔥 Hugo ouvre la fenêtre en hiver alors que le chauffage est allumé.', 'Que pourrait proposer l\'éco-délégué ?',
    ['Des affiches pour économiser l\'énergie', 'Couper le chauffage de tout le collège', 'Ne rien dire'],
    "Économiser l'<b>énergie</b> protège la planète et l'argent public : c'est l'intérêt général."),
  Q('À quoi servent les impôts ?', ['À financer les services publics', 'À enrichir le maire', 'À payer les vacances des citoyens', 'À rien'],
    "Les <b>impôts</b> payent écoles, hôpitaux, routes… : des <b>services publics</b> utiles à tous."),
  Q('Quel exemple est un service public ?', ['L\'école publique', 'Une boulangerie', 'Un magasin de jouets', 'Un club privé'],
    "L'<b>école publique</b> est gratuite et ouverte à tous les enfants : elle sert l'intérêt général."),
  S('🧹 Des élèves proposent de nettoyer le parc de la ville un samedi.', 'De quoi s\'agit-il ?',
    ['D\'un engagement pour l\'intérêt général', 'D\'une punition', 'D\'un intérêt particulier'],
    "S'<b>engager</b> bénévolement pour un lieu partagé, c'est agir pour l'intérêt général."),
];

const DELIBERATION = [{
  title: 'Le conseil des élèves délibère sur l’usage de la cour',
  text: `<p>Une partie des élèves veut réserver le terrain au ballon pendant toute la récréation. D’autres veulent un espace tranquille pour discuter. Un élève en fauteuil signale que le passage vers la sortie est parfois bloqué.</p>
    <p>Le conseil compare deux solutions : installer une zone calme à côté du terrain, ou alterner des jours avec et sans ballon ; le passage doit rester libre dans les deux cas. Il demande à l’équipe du collège d’essayer la première solution : les deux activités sont possibles chaque jour, mais les joueurs acceptent de réduire la taille du terrain. Le conseil fera un bilan après deux semaines.</p>`,
  questions: [
    Q('Que fait le conseil quand il délibère ?', ['Il écoute les arguments et compare les deux solutions', 'Il compte les voix avant d’entendre les élèves', 'Il laisse chaque groupe faire ce qu’il veut'], 'Délibérer, c’est examiner ensemble des raisons, des besoins et les conséquences de chaque solution avant de décider.'),
      Q('Quel critère doit rester valable dans les deux solutions ?', ['Le passage doit rester accessible', 'Tout le monde doit jouer au ballon', 'Seuls les élèves qui parlent le plus peuvent passer'], 'L’accès de tous à la sortie ne dépend pas du choix d’une activité ou d’un vote majoritaire.'),
      Q('Quel compromis le conseil retient-il ?', ['Jouer tous les jours sur un terrain plus petit et réserver une zone calme', 'Fermer le passage pour agrandir le terrain', 'Interdire toute activité dans la cour'], 'Le conseil préfère permettre les deux activités chaque jour. En échange, les joueurs disposent de moins d’espace.'),
    Q('Pourquoi faire le bilan après l’essai ?', ['Pour vérifier si les différents besoins sont pris en compte et ajuster la solution', 'Pour remplacer le débat par un vote sans explication', 'Pour imposer ensuite l’avis d’un seul groupe'], 'Un essai fournit des observations utiles : on peut justifier ce qu’on garde et expliquer ce qu’on change.'),
  ],
}];

export default {
  id: 'hgemc-emc1',
  subject: 'hgemc',
  title: "EMC 1 – Représenter les autres et servir l'intérêt général",
  short: 'EMC 1',
  detail: 'Délibérez à plusieurs : chacun défend un besoin différent pour la cour. Reformulez l’argument d’un autre groupe, puis proposez une décision commune et expliquez pourquoi elle respecte l’accès de tous.',
  lessons: [
    {
      id: '6e-emc1-delegue', title: 'Le délégué de classe', icon: 'user', engine: 'mix', topic: 'Le délégué de classe',
      params: {
        parts: [
          { engine: 'order', params: { sequences: DELEGUE_SEQ, count: 1 } },
          { engine: 'quiz', params: { questions: DELEGUE_QUIZ, count: 6 } },
        ],
      },
    },
    {
      id: '6e-emc1-elus', title: 'Élus et institutions', icon: 'landmark', engine: 'mix', topic: 'Les élus et les institutions',
      params: {
        parts: [
          { engine: 'memory', params: { pairs: ELUS_PAIRS, perGame: 6, prompt: 'Associe chaque élu à son institution !' } },
          { engine: 'quiz', params: { questions: ELUS_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: '6e-emc1-vote', title: 'Voter : le suffrage universel', icon: 'clipboard', engine: 'mix', topic: 'Le vote et le suffrage universel',
      params: {
        parts: [
          { engine: 'order', params: { sequences: VOTE_SEQ, count: 1 } },
          { engine: 'doc', params: { docs: VOTE_DOC, count: 1 } },
          { engine: 'quiz', params: { questions: VOTE_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-emc1-interet', title: "L'intérêt général", icon: 'globe', engine: 'mix', topic: 'Intérêt général et développement durable',
      params: {
        parts: [
          { engine: 'sort', params: { bins: INTERET_BINS, items: INTERET_ITEMS, perRound: 6, prompt: 'Intérêt général ou intérêt particulier ? Range chaque carte !' } },
          { engine: 'doc', params: { docs: DELIBERATION, count: 1 } },
          { engine: 'quiz', params: { questions: INTERET_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: '6e-emc1-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Représenter les autres et servir l\'intérêt général (révision)',
      params: {
        parts: [
          { engine: 'sort', params: { bins: INTERET_BINS, items: INTERET_ITEMS, perRound: 4 } },
          { engine: 'memory', params: { pairs: ELUS_PAIRS, perGame: 4, prompt: 'Associe chaque élu à son institution !' } },
          { engine: 'quiz', params: { questions: [...DELEGUE_QUIZ, ...ELUS_QUIZ, ...VOTE_QUIZ, ...INTERET_QUIZ], count: 5 } },
        ],
      },
    },
  ],
};
