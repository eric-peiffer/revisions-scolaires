// Histoire – Thème 3 : l'Empire romain dans le monde antique (programme cycle 3, BO n°31 du 30/07/2020) :
// conquêtes, paix romaine et romanisation, des chrétiens dans l'Empire, relations avec la Chine des Han.
// Hand-written banks. Explanations are what Loupio says after an answer.
import { MAP_VIEWBOX, MONDE_ANTIQUE_SVG } from './cartes-histoire.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });

// ---------- 1. Conquêtes et premier empereur ----------

const EMPIRE_PLACES = [
  { name: 'Rome', x: 104, y: 115, explain: '<b>Rome</b>, en Italie, est la capitale de l\'Empire.' },
  { name: 'Alésia', x: 66, y: 84, explain: 'À <b>Alésia</b>, Vercingétorix se rend : c\'est une victoire décisive de César dans la conquête de la Gaule (52 av. J.-C.).' },
  { name: 'Carthage', x: 92, y: 150, explain: '<b>Carthage</b>, détruite puis reconstruite par Rome, est une grande ville romaine d\'Afrique.' },
  { name: 'Alexandrie', x: 183, y: 182, explain: '<b>Alexandrie</b>, en Égypte, est la deuxième ville de l\'Empire et un grand port.' },
  { name: 'Athènes', x: 153, y: 138, explain: '<b>Athènes</b>, en Grèce, fait partie de l\'Empire ; les Romains admirent sa culture.' },
  { name: 'La mer Méditerranée', x: 125, y: 165, explain: 'Les Romains l\'appellent <b>Mare nostrum</b>, « notre mer » : elle est entièrement entourée par l\'Empire.' },
  { name: 'Le mur d\'Hadrien', x: 31, y: 41, explain: 'Le <b>mur d\'Hadrien</b> protège la frontière nord de l\'Empire en Bretagne (Grande-Bretagne).' },
  { name: 'Chang\'an', x: 544, y: 161, explain: '<b>Chang\'an</b> (aujourd\'hui Xi\'an) : ancienne capitale des Han et grand départ des routes de la soie.' },
  { name: 'La route de la soie', x: 430, y: 118, explain: 'La <b>route de la soie</b> traverse l\'Asie centrale, de la Chine jusqu\'à la Méditerranée.' },
  { name: 'L\'Inde', x: 405, y: 244, explain: 'L\'<b>Inde</b> commerce par la mer avec l\'Empire romain (poivre, épices, perles).' },
  { name: 'L\'Empire parthe', x: 288, y: 168, explain: 'L\'<b>Empire parthe</b>, en Iran, est le grand rival de Rome à l\'est ; il contrôle une partie de la route de la soie.' },
];

const CONQUETE_DOCS = [
  {
    title: 'Vercingétorix se rend à César',
    source: 'D\'après Plutarque, auteur grec, Vie de César, vers 100 ap. J.-C. (adapté).',
    text: '« <b>Vercingétorix</b>, le chef de toute la guerre, prit ses plus belles armes, para son cheval et sortit des portes d\'<b>Alésia</b>. Il fit le tour de <b>César</b> assis sur son siège, puis sauta à bas de son cheval, jeta ses armes et s\'assit aux pieds de César, sans dire un mot. »',
    questions: [
      Q('Que fait Vercingétorix dans ce texte ?', ['Il se rend à César', 'Il bat César', 'Il devient empereur', 'Il fuit en Bretagne'],
        'Il jette ses armes aux pieds de César : il <b>se rend</b>. C\'est une victoire décisive de César dans la conquête de la Gaule (52 av. J.-C.).'),
      Q('Où se passe la scène ?', ['À Alésia, en Gaule', 'À Rome', 'À Carthage', 'À Athènes'],
        'La scène se passe à <b>Alésia</b>, en Gaule, assiégée par l\'armée de César.'),
      Q('Plutarque a écrit vers 100 ap. J.-C. A-t-il vu la scène ?', ['Non, il écrit 150 ans plus tard', 'Oui, il était soldat', 'Oui, il était Gaulois', 'Oui, il était à côté de César'],
        '52 av. J.-C. → 100 ap. J.-C. : environ <b>150 ans</b> plus tard. Il raconte d\'après d\'autres récits.'),
    ],
  },
  {
    title: 'Auguste raconte son règne',
    source: 'D\'après Auguste, Hauts faits du divin Auguste, texte gravé sur des monuments de l\'Empire, 14 ap. J.-C. (adapté).',
    text: '« J\'ai ajouté l\'<b>Égypte</b> à l\'empire du peuple romain. J\'ai rétabli la <b>paix</b> sur terre et sur mer. Pour mes mérites, le <b>Sénat</b> m\'a donné le nom d\'<b>Auguste</b>. Depuis, j\'ai été au-dessus de tous par mon autorité. »',
    questions: [
      Q('Qui a écrit ce texte ?', ['L\'empereur Auguste lui-même', 'Un esclave gaulois', 'Vercingétorix', 'Un historien chinois'],
        'C\'est <b>Auguste</b> qui raconte sa propre vie : il cherche à donner une belle image de lui.'),
      Q('Qui lui a donné le nom d\'Auguste ?', ['Le Sénat', 'Les Gaulois', 'Le pharaon', 'Les chrétiens'],
        'En <b>27 av. J.-C.</b>, le <b>Sénat</b> donne à Octave le titre d\'Auguste : il devient le premier empereur.'),
      Q('De quoi Auguste se vante-t-il ?', ['D\'avoir rétabli la paix', 'D\'avoir perdu l\'Égypte', 'D\'avoir chassé le Sénat', 'D\'avoir fondé Rome'],
        'Il se présente comme celui qui ramène la <b>paix</b> après les guerres civiles : c\'est le début de la paix romaine.'),
    ],
  },
];

const CONQUETE_QUIZ = [
  Q('Quel général romain conquiert la Gaule ?', ['Jules César', 'Auguste', 'Romulus', 'Constantin'],
    '<b>Jules César</b> conquiert la Gaule entre 58 et 51 av. J.-C.'),
  Q('Qui est Vercingétorix ?', ['Un chef gaulois (arverne)', 'Un empereur romain', 'Un dieu grec', 'Un pharaon'],
    '<b>Vercingétorix</b>, chef du peuple des Arvernes, unit des peuples gaulois contre César.'),
  Q('En quelle année a lieu la bataille d\'Alésia ?', ['52 av. J.-C.', '753 av. J.-C.', '212 ap. J.-C.', '313 ap. J.-C.'],
    'En <b>52 av. J.-C.</b>, César assiège Alésia : Vercingétorix doit se rendre.'),
  Q('César a raconté lui-même sa guerre en Gaule. Pourquoi s\'en méfier ?', ['Il veut montrer sa propre gloire', 'Il ne savait pas écrire', 'Il était gaulois', 'Il a écrit 1 000 ans après'],
    'César raconte <b>sa</b> victoire pour impressionner les Romains : l\'historien doit <b>critiquer</b> ce document.'),
  Q('Qui est le premier empereur romain ?', ['Auguste', 'Jules César', 'Romulus', 'Caracalla'],
    'Octave, fils adoptif de César, devient <b>Auguste</b> en 27 av. J.-C. : c\'est le premier empereur.'),
  Q('En quelle année Octave reçoit-il le titre d\'Auguste ?', ['27 av. J.-C.', '52 av. J.-C.', '509 av. J.-C.', '392 ap. J.-C.'],
    'En <b>27 av. J.-C.</b>, le Sénat lui donne le titre d\'Auguste : début de l\'Empire.'),
  Q('Quels pouvoirs a l\'empereur ?', ['Il commande l\'armée, fait les lois, dirige la religion', 'Aucun, il est décoratif', 'Seulement religieux', 'Seulement militaire'],
    'L\'empereur réunit <b>tous les pouvoirs</b> : chef de l\'armée, des lois et de la religion (grand pontife).'),
  Q('Qu\'est-ce que le culte impérial ?', ['Honorer l\'empereur comme un être sacré', 'Une course de chars', 'Une loi sur les impôts', 'Une prière chrétienne'],
    'Dans tout l\'Empire, on honore l\'empereur dans des temples : le <b>culte impérial</b> unit les habitants autour de lui.'),
  Q('Qu\'appelle-t-on la « paix romaine » ?', ['Deux siècles de calme dans l\'Empire', 'Un traité avec la Chine', 'La fin de l\'armée', 'Une fête religieuse'],
    'Aux <b>Ier et IIe siècles</b>, il y a peu de guerres à l\'intérieur de l\'Empire : c\'est la <b>paix romaine</b>.'),
  Q('Qu\'est-ce que le limes ?', ['La frontière fortifiée de l\'Empire', 'Un fruit', 'Un temple', 'Un jeu du cirque'],
    'Le <b>limes</b> est la frontière de l\'Empire, gardée par des légions, des forts et parfois des murs (mur d\'Hadrien).'),
  Q('Comment les Romains appellent-ils la Méditerranée ?', ['Mare nostrum (« notre mer »)', 'Mer de soie', 'Pont-Euxin', 'Océan'],
    'L\'Empire entoure toute la Méditerranée : les Romains l\'appellent <b>Mare nostrum</b>.'),
  Q('Qu\'est-ce qu\'une légion ?', ['Une unité de l\'armée romaine', 'Une route', 'Un temple', 'Une monnaie'],
    'Une <b>légion</b> compte environ 5 000 soldats citoyens romains, bien entraînés.'),
];

// ---------- 2. La romanisation ----------

const MONUMENTS_PAIRS = [
  { a: '🏛️ Forum', b: 'Grande place publique au cœur de la ville', explain: 'Le <b>forum</b> réunit temples, tribunaux, boutiques : c\'est le centre de la vie publique.' },
  { a: '⚔️ Amphithéâtre', b: 'Combats de gladiateurs', explain: 'Dans l\'<b>amphithéâtre</b> (arènes de Nîmes, Colisée), on regarde les combats de gladiateurs.' },
  { a: '🎭 Théâtre', b: 'On y joue des pièces', explain: 'Le <b>théâtre</b> en demi-cercle, comme à Orange, accueille comédies et tragédies.' },
  { a: '🛁 Thermes', b: 'Bains publics', explain: 'Aux <b>thermes</b>, on se lave, on fait du sport et on discute : bain chaud, tiède, froid.' },
  { a: '💧 Aqueduc', b: 'Apporte l\'eau en ville', explain: 'L\'<b>aqueduc</b> (comme le pont du Gard) amène l\'eau des sources jusqu\'aux fontaines et aux thermes.' },
  { a: '🏇 Cirque', b: 'Courses de chars', explain: 'Au <b>cirque</b> (le Circus Maximus à Rome), les chars tournent sur une piste allongée.' },
  { a: '🛣️ Voie romaine', b: 'Route pavée reliant les villes', explain: 'Les <b>voies romaines</b> permettent à l\'armée, aux marchands et aux messagers de circuler vite.' },
  { a: '⛩️ Temple', b: 'Maison d\'un dieu', explain: 'Le <b>temple</b> abrite la statue d\'un dieu ou de l\'empereur, comme la Maison carrée à Nîmes.' },
  { a: '🏆 Arc de triomphe', b: 'Célèbre une victoire', explain: 'Un <b>arc de triomphe</b> rappelle les victoires de Rome et de l\'empereur.' },
];

const ROMANISATION_BINS = [
  { id: 'oui', label: 'Signe de romanisation', icon: '🏛️' },
  { id: 'non', label: 'Pas un signe de romanisation', icon: '🚫' },
];

const ROMANISATION_ITEMS = [
  { label: 'Un notable gaulois parle latin', icon: '🗣️', bin: 'oui', explain: 'Adopter le <b>latin</b>, la langue de Rome, est un signe de romanisation.' },
  { label: 'Des thermes sont construits à Lutèce', icon: '🛁', bin: 'oui', explain: 'Les <b>thermes</b> sont un loisir typiquement romain : signe de romanisation.' },
  { label: 'Un Gallo-Romain porte la toge', icon: '👘', bin: 'oui', explain: 'La <b>toge</b> est le vêtement du citoyen romain : signe de romanisation.' },
  { label: 'On honore l\'empereur dans un temple de Lyon', icon: '⛩️', bin: 'oui', explain: 'Le <b>culte impérial</b> se répand dans les provinces : signe de romanisation.' },
  { label: 'Un aqueduc amène l\'eau à Nîmes', icon: '💧', bin: 'oui', explain: 'Les <b>aqueducs</b> sont une technique romaine pour équiper les villes.' },
  { label: 'Une voie pavée relie Lyon à Arles', icon: '🛣️', bin: 'oui', explain: 'Les <b>voies romaines</b> relient les villes de l\'Empire.' },
  { label: 'Un notable gaulois devient citoyen romain', icon: '📜', bin: 'oui', explain: 'Recevoir la <b>citoyenneté romaine</b> est un signe d\'intégration dans l\'Empire.' },
  { label: 'On assiste aux gladiateurs dans l\'amphithéâtre', icon: '⚔️', bin: 'oui', explain: 'Les spectacles de l\'<b>amphithéâtre</b> sont un loisir romain adopté dans les provinces.' },
  { label: 'Vercingétorix unit les Gaulois contre César', icon: '🛡️', bin: 'non', explain: 'C\'est une <b>résistance</b> à la conquête romaine, pas une adoption du mode de vie romain.' },
  { label: 'Un paysan des Han élève des vers à soie', icon: '🐛', bin: 'non', explain: 'La Chine des Han ne fait pas partie de l\'Empire romain : <b>pas de romanisation</b>.' },
  { label: 'Un scribe égyptien écrit en hiéroglyphes vers 2000 av. J.-C.', icon: '📜', bin: 'non', explain: 'C\'est bien avant la conquête romaine : <b>pas de romanisation</b>.' },
  { label: 'Un citoyen athénien vote à l\'Ecclésia (Ve s. av. J.-C.)', icon: '🗳️', bin: 'non', explain: 'C\'est la démocratie athénienne, des siècles avant l\'Empire : <b>pas de romanisation</b>.' },
];

const ROMANISATION_DOCS = [
  {
    title: 'Les Bretons adoptent le mode de vie romain',
    source: 'D\'après Tacite, historien romain, Vie d\'Agricola, vers 98 ap. J.-C. Agricola est gouverneur de Bretagne (Grande-Bretagne).',
    text: '« Agricola encourageait les Bretons à construire des <b>temples</b>, des <b>forums</b> et des maisons. Il faisait instruire les fils des chefs. Ceux qui refusaient la langue des Romains voulurent bientôt parler <b>latin</b> avec élégance. Puis notre costume fut à la mode, et la <b>toge</b> se répandit. Peu à peu, ils prirent goût aux <b>bains</b> et aux banquets. »',
    questions: [
      Q('Que font construire les Romains en Bretagne ?', ['Des temples et des forums', 'Des pyramides', 'Des grottes ornées', 'Des ziggourats'],
        'Les Romains construisent des <b>villes à la romaine</b> : temples, forums, thermes…'),
      Q('Quelle langue les fils des chefs bretons apprennent-ils ?', ['Le latin', 'Le grec', 'Le chinois', 'L\'hébreu'],
        'Le <b>latin</b> est la langue de Rome, de l\'administration et de l\'armée.'),
      Q('Comment s\'appelle ce phénomène ?', ['La romanisation', 'La révolution néolithique', 'La démocratie', 'L\'ostracisme'],
        'Adopter la langue, les vêtements, les villes et les loisirs des Romains, c\'est la <b>romanisation</b>.'),
    ],
  },
  {
    title: 'L\'édit de Caracalla',
    source: 'D\'après un papyrus retrouvé en Égypte : décision de l\'empereur Caracalla, 212 ap. J.-C. (adapté).',
    text: 'L\'empereur Caracalla étend le <b>droit de cité romaine</b> aux habitants libres de l\'Empire, hommes et femmes. Les personnes réduites en esclavage ne sont pas concernées.',
    questions: [
      Q('Que décide l\'empereur Caracalla en 212 ?', ['Étendre la citoyenneté aux habitants libres de l\'Empire', 'Libérer les esclaves', 'Persécuter les chrétiens', 'Abandonner Rome'],
        'En <b>212</b>, Caracalla étend la citoyenneté romaine aux <b>habitants libres</b> de l\'Empire.'),
      Q('Qui reste exclu de la citoyenneté ?', ['Les esclaves', 'Les Gaulois libres', 'Les Égyptiens libres', 'Les soldats'],
        'L\'édit étend la citoyenneté à la population <b>libre</b> : les <b>esclaves</b> ne sont pas concernés.'),
      Q('Avant 212, qui était citoyen romain ?', ['Une partie seulement des habitants', 'Personne', 'Tout le monde, même les esclaves', 'Seulement l\'empereur'],
        'Avant 212, seule une <b>partie</b> des habitants (notables, anciens soldats…) avait reçu la citoyenneté.'),
    ],
  },
];

const ROMANISATION_QUIZ = [
  Q('Qu\'est-ce que la romanisation ?', ['L\'adoption du mode de vie romain', 'La destruction de Rome', 'L\'invention de l\'écriture', 'La fin de l\'Empire'],
    'Les peuples conquis adoptent peu à peu la langue, les villes, les dieux et les habitudes des Romains : la <b>romanisation</b>.'),
  Q('De quelle langue vient le français ?', ['Du latin', 'Du grec', 'Du gaulois', 'De l\'hébreu'],
    'Le <b>latin</b> parlé en Gaule s\'est transformé au fil des siècles pour donner le français.'),
  Q('En Gaule romaine, une inscription officielle est en latin mais porte le nom d’une divinité gauloise. Quelle interprétation tient compte des deux indices ?', ['Des habitants adoptent des usages romains tout en conservant certaines croyances locales', 'L’usage du latin prouve que les cultes gaulois ont tous disparu', 'Le nom de la divinité prouve que les habitants n’utilisent aucune pratique romaine'],
    'L’inscription emploie la langue officielle romaine, le latin, et mentionne une divinité locale. Les deux traditions coexistent dans cet exemple.'),
  Q('Quelle ville est la capitale des Gaules romaines ?', ['Lugdunum (Lyon)', 'Massalia (Marseille)', 'Alésia', 'Chang\'an'],
    '<b>Lugdunum</b>, aujourd\'hui Lyon, est la grande ville romaine des Gaules.'),
  Q('À quoi servait le pont du Gard ?', ['À apporter l\'eau à Nîmes', 'À faire passer des chars de course', 'À se défendre des Gaulois', 'À garder la soie'],
    'C\'est un pont de l\'<b>aqueduc</b> qui apportait l\'eau des sources jusqu\'à Nîmes.'),
  Q('En quelle année l\'édit de Caracalla étend-il la citoyenneté romaine aux habitants libres de l\'Empire ?', ['212', '52 av. J.-C.', '27 av. J.-C.', '392'],
    'C\'est l\'<b>édit de Caracalla</b>, en <b>212</b>.'),
  Q('Quel droit a un citoyen romain ?', ['Être jugé selon le droit romain', 'Ne jamais payer d\'impôts', 'Avoir des esclaves gratuits', 'Devenir empereur à 18 ans'],
    'La citoyenneté donne des <b>droits</b> et des <b>protections juridiques</b>, qui évoluent au cours de l\'histoire romaine.'),
  Q('À quoi servaient les voies romaines ?', ['Au passage de l\'armée et du commerce', 'Aux courses de chars', 'À l\'irrigation', 'Aux sacrifices'],
    'Les <b>voies romaines</b>, pavées et droites, relient les villes : soldats, marchands et messagers y circulent.'),
  Q('Qu\'est-ce qu\'une villa à l\'époque romaine ?', ['Un grand domaine agricole', 'Un amphithéâtre', 'Une légion', 'Une prison'],
    'La <b>villa</b> est un grand domaine à la campagne, avec la maison du maître et des terres cultivées.'),
  Q('Quelle ville romaine a été ensevelie par le Vésuve en 79 ?', ['Pompéi', 'Lyon', 'Nîmes', 'Carthage'],
    'En <b>79</b>, l\'éruption du Vésuve recouvre <b>Pompéi</b> : la ville, bien conservée, nous montre la vie romaine.'),
];

// ---------- 3. Des chrétiens dans l'Empire ----------

const CHRETIENS_DOCS = [
  {
    title: 'Un gouverneur romain face aux chrétiens',
    source: 'D\'après Pline le Jeune, gouverneur romain, lettre à l\'empereur Trajan, vers 112 ap. J.-C. (adapté).',
    text: 'Pline interroge des personnes accusées d\'être <b>chrétiennes</b>. Il fait exécuter celles qui continuent à se déclarer chrétiennes, sauf les citoyens romains qu\'il envoie à Rome. Pour vérifier la parole de ceux qui le nient, il leur demande notamment de prier les dieux romains et de faire une offrande à l\'image de l\'empereur. Des anciens chrétiens lui disent qu\'ils chantaient un hymne au <b>Christ</b> comme à un dieu.',
    questions: [
      Q('Pourquoi Pline demande-t-il à certains accusés de faire une offrande ?', ['Pour vérifier ce que disent ceux qui nient être chrétiens', 'Pour choisir un nouveau consul', 'Pour les remercier', 'Pour leur apprendre à lire'],
        'Pline demande un <b>geste religieux romain</b> à ceux qui disent ne pas être chrétiens.'),
      Q('Que fait Pline à ceux qui continuent à se dire chrétiens et ne sont pas citoyens romains ?', ['Il les fait exécuter', 'Il les nomme consuls', 'Il les libère', 'Il les envoie à Olympie'],
        'La peine est la mort : cette lettre montre un exemple de <b>persécution</b> des chrétiens.'),
      Q('Selon le récit, les chrétiens chantent un hymne au Christ. Qui est le Christ ?', ['Jésus', 'Jupiter', 'Auguste', 'Zeus'],
        '<b>Christ</b> veut dire « celui qui a reçu l\'onction », l\'envoyé de Dieu : c\'est le nom que les chrétiens donnent à <b>Jésus</b>.'),
    ],
  },
  {
    title: 'L\'édit de Milan',
    source: 'D\'après Lactance, auteur chrétien : décision des empereurs Constantin et Licinius, 313 ap. J.-C. (adapté).',
    text: '« Nous avons décidé d\'accorder aux <b>chrétiens</b> et à tous les autres la <b>liberté</b> de suivre la religion de leur choix. Les lieux de réunion qui ont été pris aux chrétiens leur seront rendus. »',
    questions: [
      Q('Que permet l\'édit de Milan ?', ['La liberté de culte, y compris pour les chrétiens', 'D\'interdire le christianisme', 'De fermer les thermes', 'De conquérir la Gaule'],
        'En <b>313</b>, l\'empereur <b>Constantin</b> autorise toutes les religions : les persécutions s\'arrêtent.'),
      Q('Quel empereur prend cette décision avec Licinius ?', ['Constantin', 'Auguste', 'Néron', 'Caracalla'],
        '<b>Constantin</b>, qui favorise ensuite les chrétiens, signe l\'édit de Milan en 313.'),
      Q('Après cet édit, le christianisme est-il la seule religion autorisée ?', ['Non, toutes les religions sont permises', 'Oui, dès 313', 'Non, il est interdit', 'Oui, seulement à Rome'],
        'En 313, c\'est la <b>liberté de culte</b>. Le christianisme devient religion officielle plus tard, sous Théodose (380).'),
    ],
  },
];

const CHRETIENS_QUIZ = [
  Q('Dans quelle région de l\'Empire Jésus a-t-il vécu ?', ['En Palestine (Judée, Galilée)', 'En Gaule', 'En Égypte', 'En Chine'],
    '<b>Jésus</b>, un juif, vit au Ier siècle en <b>Palestine</b>, alors province romaine.'),
  Q('Comment Jésus est-il mort, vers 30 ?', ['Crucifié sur ordre du gouverneur romain', 'Dans un combat de gladiateurs', 'De vieillesse à Rome', 'Dans l\'éruption du Vésuve'],
    'Vers <b>30</b>, à Jérusalem, le gouverneur romain <b>Ponce Pilate</b> le fait crucifier.'),
  Q('Que croient les chrétiens à propos de Jésus ?', ['Il est le fils de Dieu, ressuscité', 'Il est un dieu grec', 'Il est empereur', 'Il est un pharaon'],
    'Les chrétiens croient que Jésus est le <b>Christ</b>, fils de Dieu, et qu\'il est <b>ressuscité</b>.'),
  Q('Comment s\'appellent les livres qui racontent la vie de Jésus ?', ['Les Évangiles', 'La Torah', 'L\'Odyssée', 'Les tablettes d\'Uruk'],
    'Les quatre <b>Évangiles</b> (« bonne nouvelle ») ont été écrits par des disciples après sa mort ; ils font partie du Nouveau Testament.'),
  Q('Qui a beaucoup voyagé pour répandre le christianisme ?', ['Paul', 'Vercingétorix', 'Périclès', 'Caracalla'],
    '<b>Paul</b> voyage dans l\'est de l\'Empire et écrit des lettres aux communautés chrétiennes.'),
  Q('Pourquoi les chrétiens sont-ils parfois persécutés ?', ['Ils refusent le culte de l\'empereur', 'Ils refusent de parler latin', 'Ils construisent des aqueducs', 'Ils sont tous gaulois'],
    'Les chrétiens n\'adorent qu\'<b>un seul Dieu</b> : ils refusent les sacrifices aux dieux et à l\'empereur.'),
  Q('Quel empereur accuse les chrétiens de l\'incendie de Rome en 64 ?', ['Néron', 'Auguste', 'Constantin', 'Théodose'],
    'Après l\'incendie de Rome en <b>64</b>, <b>Néron</b> accuse les chrétiens et en fait exécuter beaucoup.'),
  Q('Que décide Constantin en 313 ?', ['La liberté de culte (édit de Milan)', 'D\'interdire le christianisme', 'De conquérir la Chine', 'De donner la citoyenneté à tous'],
    'Par l\'<b>édit de Milan</b> en <b>313</b>, chacun peut pratiquer la religion de son choix.'),
  Q('Que décide l\'empereur Théodose en 380 ?', ['Le christianisme devient religion officielle', 'Il autorise tous les dieux', 'Il persécute les chrétiens', 'Il fonde Rome'],
    'En <b>380</b> (édit de Thessalonique), Théodose fait du christianisme la <b>religion officielle</b> ; en <b>392</b>, il interdit les cultes païens.'),
  Q('Le christianisme est une religion…', ['monothéiste, née du judaïsme', 'polythéiste, née en Grèce', 'sans dieu', 'venue de Chine'],
    'Comme le judaïsme dont il est issu, le christianisme est un <b>monothéisme</b> : un seul Dieu.'),
];

const CHRETIENS_SEQUENCES = [
  { title: 'Les chrétiens dans l\'Empire ✝️ (dans l\'ordre)',
    steps: ['Jésus prêche en Palestine', 'Jésus est crucifié (vers 30)', 'Paul répand le christianisme', 'Persécutions (Néron, 64)', 'Édit de Milan (313)', 'Religion officielle (Théodose, 380)'],
    explain: 'D\'abord persécuté, le christianisme est <b>autorisé</b> en 313 puis devient <b>religion officielle</b> en 380.' },
  { title: 'Range du plus ancien au plus récent 📅',
    steps: ['Alésia (52 av. J.-C.)', 'Auguste, premier empereur (27 av. J.-C.)', 'Mort de Jésus (vers 30)', 'Édit de Caracalla (212)', 'Édit de Milan (313)'],
    explain: 'Attention au passage de « av. J.-C. » à « ap. J.-C. » : <b>52 av.</b> est avant <b>27 av.</b>, qui est avant <b>30</b>.' },
  { title: 'La soie voyage vers Rome 🐫 (dans l\'ordre)',
    steps: ['Des paysannes chinoises élèvent des vers à soie', 'Les marchands partent de Chang\'an', 'Les caravanes traversent l\'Asie centrale', 'Des marchands parthes revendent la soie', 'Les riches Romains achètent la soie'],
    explain: 'La soie passe de <b>main en main</b> : presque aucun marchand ne fait tout le trajet entre la Chine et Rome.' },
];

// ---------- 4. Rome et la Chine des Han ----------

const ROME_HAN_BINS = [
  { id: 'rome', label: 'Empire romain', icon: '🦅' },
  { id: 'han', label: 'Chine des Han', icon: '🐉' },
];

const ROME_HAN_ITEMS = [
  { label: 'Capitale des Han occidentaux : Chang\'an', icon: '🏯', bin: 'han', explain: '<b>Chang\'an</b> (Xi\'an) est la capitale des premiers Han (puis Luoyang), grand départ des routes de la soie.' },
  { label: 'L\'empereur, « Fils du Ciel »', icon: '☁️', bin: 'han', explain: 'L\'empereur chinois est appelé <b>Fils du Ciel</b> : il gouverne au nom du Ciel.' },
  { label: 'On y fabrique la soie', icon: '🐛', bin: 'han', explain: 'Les Chinois gardent le secret des <b>vers à soie</b> : ils sont les seuls à la produire.' },
  { label: 'Perfectionnement du papier (vers 105)', icon: '📄', bin: 'han', explain: 'Vers 105, la <b>fabrication du papier</b> est perfectionnée en Chine sous les Han.' },
  { label: 'La Grande Muraille contre les peuples des steppes', icon: '🧱', bin: 'han', explain: 'Les Han prolongent la <b>Grande Muraille</b> pour se protéger des nomades du nord.' },
  { label: 'Écriture en caractères chinois', icon: '🖌️', bin: 'han', explain: 'Les Han écrivent avec des <b>caractères</b> tracés au pinceau.' },
  { label: 'Les fonctionnaires suivent les idées de Confucius', icon: '📚', bin: 'han', explain: 'Les Han choisissent des fonctionnaires instruits dans la pensée de <b>Confucius</b>.' },
  { label: 'Capitale : Rome', icon: '🏛️', bin: 'rome', explain: '<b>Rome</b> est la capitale de l\'Empire romain.' },
  { label: 'Le mur d\'Hadrien en Bretagne', icon: '🏰', bin: 'rome', explain: 'Le <b>mur d\'Hadrien</b> protège la frontière nord de l\'Empire romain.' },
  { label: 'On parle latin', icon: '🗣️', bin: 'rome', explain: 'Le <b>latin</b> est la langue de Rome (le grec est aussi parlé à l\'est de l\'Empire).' },
  { label: 'On achète très cher la soie', icon: '💰', bin: 'rome', explain: 'Les riches Romains paient très cher la <b>soie</b> venue de Chine.' },
  { label: 'Combats de gladiateurs', icon: '⚔️', bin: 'rome', explain: 'Les <b>gladiateurs</b> combattent dans les amphithéâtres romains.' },
  { label: 'Les légions gardent le limes', icon: '🛡️', bin: 'rome', explain: 'Les <b>légions</b> romaines défendent le limes, la frontière de l\'Empire.' },
  { label: 'Les citoyens portent la toge', icon: '👘', bin: 'rome', explain: 'La <b>toge</b> est le vêtement officiel du citoyen romain.' },
];

const HAN_DOCS = [
  {
    title: 'Un Romain se plaint du prix de la soie',
    source: 'D\'après Pline l\'Ancien, savant romain, Histoire naturelle, livre XII, vers 77 ap. J.-C. (adapté).',
    text: '« Chaque année, l\'<b>Inde</b>, le pays des <b>Sères</b> (les Chinois) et l\'<b>Arabie</b> enlèvent à notre empire au moins cent millions de sesterces. Voilà ce que nous coûtent notre <b>luxe</b> et nos plaisirs ! »',
    questions: [
      Q('Qui sont les « Sères » ?', ['Les Chinois, peuple de la soie', 'Les Gaulois', 'Les Grecs', 'Les Égyptiens'],
        'Les Romains appellent les Chinois les <b>Sères</b>, « le peuple de la soie » (sericum = soie).'),
      Q('De quoi Pline se plaint-il ?', ['Rome dépense trop pour des produits de luxe', 'Les Chinois envahissent Rome', 'Il n\'y a plus de blé', 'Les chrétiens refusent l\'impôt'],
        'Pline regrette que tant d\'argent romain parte acheter <b>soie, épices et parfums</b> en Asie.'),
      Q('Que montre ce texte ?', ['Il y a des échanges entre Rome et l\'Asie', 'Rome a conquis la Chine', 'Les Chinois parlent latin', 'Rome ne commerce pas'],
        'Les produits voyagent sur de très longues distances : il existe des <b>échanges</b> entre l\'Empire romain et l\'Asie.'),
    ],
  },
  {
    title: 'Des envoyés se réclamant de Rome',
    source: 'D\'après le Livre des Han postérieurs, histoire officielle chinoise écrite au Ve siècle (adapté).',
    text: 'Le récit chinois décrit le <b>Da Qin</b> (l\'Empire romain) comme un vaste pays de nombreuses villes. Selon lui, les <b>Parthes</b> voulaient garder le commerce de la <b>soie</b> et faisaient obstacle aux contacts directs. En 166, des voyageurs se réclamant de Rome arrivèrent avec des dons. On ne sait pas s\'ils avaient un mandat officiel.',
    questions: [
      Q('Comment les Chinois appellent-ils l\'Empire romain ?', ['Da Qin', 'Chang\'an', 'Les Sères', 'Mare nostrum'],
        'Pour les Chinois, l\'Empire romain est le pays de <b>Da Qin</b>, très lointain à l\'ouest.'),
      Q('Pourquoi les Parthes gênaient-ils les contacts ?', ['Ils voulaient garder le commerce de la soie', 'Ils parlaient chinois', 'Ils étaient chrétiens', 'Ils avaient détruit Rome'],
        'Placés au milieu de la route, les <b>Parthes</b> gagnaient de l\'argent en servant d\'intermédiaires.'),
      Q('Rome et la Chine se connaissaient-elles bien ?', ['Non, les contacts directs étaient très rares', 'Oui, ils se voyaient chaque jour', 'Oui, ils avaient le même empereur', 'Oui, ils parlaient la même langue'],
        'Les deux empires savaient qu\'ils existaient, mais les <b>contacts directs</b> étaient exceptionnels.'),
    ],
  },
  {
    title: 'Un philosophe romain critique la soie',
    source: 'D\'après Sénèque, philosophe romain, Des bienfaits, Ier siècle ap. J.-C. (adapté).',
    text: '« Je vois des vêtements de <b>soie</b>, si l\'on peut appeler vêtements des étoffes qui ne protègent ni le corps ni la pudeur. On les fait venir à grands frais de pays inconnus, même pour le commerce. »',
    questions: [
      Q('Pourquoi Sénèque critique-t-il la soie ?', ['Elle est très chère et trop légère', 'Elle est trop lourde', 'Elle est gauloise', 'Elle est interdite par la Bible'],
        'La soie est un produit de <b>luxe</b> : fine, transparente, et payée très cher.'),
      Q('D\'où vient la soie ?', ['De Chine, un pays lointain', 'De Gaule', 'D\'Italie', 'De Grèce'],
        'La soie vient de <b>Chine</b>, si loin que les Romains la disent venir de « pays inconnus ».'),
      Q('Qui porte surtout de la soie à Rome ?', ['Les Romains riches', 'Les esclaves', 'Les légionnaires', 'Les paysans'],
        'Seuls les plus <b>riches</b> peuvent s\'offrir ce tissu de luxe.'),
    ],
  },
];

const HAN_QUIZ = [
  Q('À quelle époque règne la dynastie des Han ?', ['De 202 av. J.-C. à 220 ap. J.-C.', 'Vers -10 000', 'Au Moyen Âge', 'Au XXe siècle'],
    'Les <b>Han</b> règnent sur la Chine de <b>202 av. J.-C. à 220 ap. J.-C.</b>, à la même époque que la fin de la République et l\'Empire romain.'),
  Q('Que relie la route de la soie ?', ['La Chine et la Méditerranée', 'Rome et Lyon', 'Athènes et Sparte', 'L\'Égypte et la Gaule'],
    'La <b>route de la soie</b> est un ensemble de pistes qui relie la <b>Chine</b> à la <b>Méditerranée</b> à travers l\'Asie.'),
  Q('Quel produit chinois est très recherché à Rome ?', ['La soie', 'Le blé', 'Le vin', 'L\'huile d\'olive'],
    'La <b>soie</b>, tissu fin et brillant, n\'est fabriquée qu\'en Chine : les Romains la paient très cher.'),
  Q('Que reçoivent les Chinois en échange ?', ['De l\'or, de l\'argent, du verre', 'Du papier', 'De la soie', 'Des vers à soie'],
    'Les Chinois reçoivent des métaux précieux, du <b>verre</b> et des chevaux venus de l\'ouest.'),
  Q('Quel animal transporte les marchandises dans les déserts d\'Asie ?', ['Le chameau', 'L\'éléphant', 'Le cheval de course', 'Le lama'],
    'Le <b>chameau</b> supporte la soif et le froid : il porte les charges des caravanes.'),
  Q('Les marchands font-ils tout le trajet de la Chine à Rome ?', ['Non, les produits passent de marchand en marchand', 'Oui, en deux semaines', 'Oui, en bateau à moteur', 'Oui, à cheval sans s\'arrêter'],
    'Le trajet est trop long : les marchandises passent par de nombreux <b>intermédiaires</b>, comme les Parthes.'),
  Q('Quelle invention chinoise date de l\'époque des Han ?', ['Le papier', 'L\'aqueduc', 'L\'alphabet latin', 'L\'amphithéâtre'],
    'Vers 105, la Chine des Han <b>perfectionne la fabrication du papier</b> ; il n\'arrivera en Europe que bien plus tard.'),
  Q('Que font circuler aussi les routes de la soie ?', ['Des idées et des religions', 'Uniquement des soldats', 'Rien d\'autre que la soie', 'Des trains'],
    'Avec les marchandises voyagent les <b>idées</b> : le bouddhisme, venu d\'Inde, arrive ainsi en Chine.'),
];

// ---------- 5. Repères ----------

const H3_EVENTS = [
  { label: 'Début de la dynastie des Han en Chine', year: -202, explain: 'Les <b>Han</b> unifient la Chine pour plus de quatre siècles.' },
  { label: 'Vercingétorix se rend à César à Alésia', year: -52, explain: 'C\'est une victoire <b>décisive</b> de César dans la conquête de la Gaule.' },
  { label: 'Auguste devient le premier empereur', year: -27, explain: 'Le Sénat donne à Octave le titre d\'<b>Auguste</b> : début de l\'Empire.' },
  { label: 'Mort de Jésus à Jérusalem', year: 30, date: 'vers 30', explain: 'Jésus est <b>crucifié</b> sur ordre du gouverneur romain.' },
  { label: 'Néron persécute les chrétiens après l\'incendie de Rome', year: 64, explain: 'Première grande <b>persécution</b> des chrétiens, à Rome.' },
  { label: 'Perfectionnement de la fabrication du papier en Chine', year: 105, date: 'vers 105', explain: 'Sous les Han, la fabrication du <b>papier</b> est perfectionnée.' },
  { label: 'Le récit chinois signale des envoyés se réclamant de Rome', year: 166, explain: 'Le <b>Livre des Han postérieurs</b> raconte l\'arrivée de ces voyageurs ; leur statut officiel est incertain.' },
  { label: 'Édit de Caracalla : la citoyenneté romaine est étendue', year: 212, explain: 'La <b>citoyenneté romaine</b> est étendue aux habitants libres de l\'Empire.' },
  { label: 'Édit de Milan : liberté de culte', year: 313, explain: 'L\'empereur <b>Constantin</b> autorise le christianisme et les autres religions.' },
  { label: 'Le christianisme devient religion officielle', year: 380, explain: 'Par l\'édit de Thessalonique, l\'empereur <b>Théodose</b> fait du christianisme la religion officielle (en 392, il interdit les cultes païens).' },
];

export default {
  id: 'hgemc-h3', subject: 'hgemc', title: "Histoire 3 – L'Empire romain dans le monde antique", short: 'Hist. 3',
  lessons: [
    {
      id: '6e-h3-conquetes', title: 'Conquêtes et premier empereur', icon: 'shield', engine: 'mix', topic: 'Conquêtes, Auguste et paix romaine',
      params: {
        parts: [
          { engine: 'map', params: { title: 'L\'Empire romain et la Chine des Han (IIe siècle)', svg: MONDE_ANTIQUE_SVG, viewBox: MAP_VIEWBOX, places: EMPIRE_PLACES, count: 4, r: 10 } },
          { engine: 'doc', params: { docs: CONQUETE_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: CONQUETE_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-h3-romanisation', title: 'Vivre à la romaine', icon: 'flask', engine: 'mix', topic: 'La romanisation et la citoyenneté',
      params: {
        parts: [
          { engine: 'sort', params: { bins: ROMANISATION_BINS, items: ROMANISATION_ITEMS, perRound: 5, prompt: 'Signe de romanisation ou pas ? Range chaque carte !' } },
          { engine: 'memory', params: { pairs: MONUMENTS_PAIRS, perGame: 4, prompt: 'Retrouve chaque monument romain et son usage' } },
          { engine: 'doc', params: { docs: ROMANISATION_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: ROMANISATION_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-h3-chretiens', title: 'Des chrétiens dans l\'Empire', icon: 'shield', engine: 'mix', topic: 'Des chrétiens dans l\'Empire',
      params: {
        parts: [
          { engine: 'order', params: { sequences: CHRETIENS_SEQUENCES, count: 2 } },
          { engine: 'doc', params: { docs: CHRETIENS_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: CHRETIENS_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-h3-han', title: 'Rome et la Chine des Han', icon: 'leaf', engine: 'mix', topic: 'Rome et la Chine des Han',
      params: {
        parts: [
          { engine: 'sort', params: { bins: ROME_HAN_BINS, items: ROME_HAN_ITEMS, perRound: 6, prompt: 'Empire romain ou Chine des Han ? Range chaque carte !' } },
          { engine: 'doc', params: { docs: HAN_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: HAN_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-h3-reperes', title: 'Frise de l\'Empire romain', icon: 'clock', engine: 'mix', topic: 'Repères : l\'Empire romain',
      params: {
        parts: [
          { engine: 'frise', params: { from: -300, to: 500, step: 100, events: H3_EVENTS, count: 5 } },
          { engine: 'map', params: { title: 'L\'Empire romain et la Chine des Han (IIe siècle)', svg: MONDE_ANTIQUE_SVG, viewBox: MAP_VIEWBOX, places: EMPIRE_PLACES, count: 3, r: 10 } },
        ],
      },
    },
    {
      id: '6e-h3-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'L\'Empire romain dans le monde antique (révision)',
      params: {
        parts: [
          { engine: 'sort', params: { bins: ROME_HAN_BINS, items: ROME_HAN_ITEMS, perRound: 4 } },
          { engine: 'frise', params: { from: -300, to: 500, step: 100, events: H3_EVENTS, count: 3 } },
          { engine: 'quiz', params: { questions: [...CONQUETE_QUIZ, ...ROMANISATION_QUIZ, ...CHRETIENS_QUIZ, ...HAN_QUIZ], count: 6 } },
        ],
      },
    },
  ],
};
