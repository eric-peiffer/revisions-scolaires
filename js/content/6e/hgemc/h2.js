// Histoire – Thème 2 : récits fondateurs, croyances et citoyenneté dans la Méditerranée antique au Ier millénaire av. J.-C.
// (programme cycle 3, BO n°31 du 30/07/2020) : cités grecques, Athènes et la démocratie, Rome du mythe à l'histoire,
// naissance du monothéisme juif. Hand-written banks. Explanations are what Loupio says after an answer.
import { MAP_VIEWBOX, MEDITERRANEE_SVG } from './cartes-histoire.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });

// ---------- 1. Le monde des cités grecques ----------

const MED_PLACES = [
  { name: 'Athènes', x: 410, y: 176, explain: '<b>Athènes</b>, en Grèce, est la cité de la démocratie et de la déesse Athéna.' },
  { name: 'Rome', x: 262, y: 104, explain: '<b>Rome</b>, au centre de l\'Italie, est bâtie au bord du Tibre.' },
  { name: 'Carthage', x: 225, y: 200, explain: '<b>Carthage</b>, en Afrique du Nord (Tunisie actuelle), est une grande cité rivale de Rome.' },
  { name: 'Alexandrie', x: 499, y: 296, explain: '<b>Alexandrie</b>, fondée par Alexandre le Grand, est un grand port d\'Égypte, près du delta du Nil.' },
  { name: 'Jérusalem', x: 578, y: 281, explain: '<b>Jérusalem</b>, à l\'est de la Méditerranée, est la ville du Temple des Hébreux.' },
  { name: 'Marseille', x: 160, y: 78, explain: '<b>Marseille</b> (Massalia) est une colonie fondée vers -600 par des Grecs venus de Phocée.' },
  { name: 'Troie', x: 453, y: 143, explain: '<b>Troie</b>, en Asie Mineure, est la ville assiégée par les Grecs dans l\'Iliade d\'Homère.' },
  { name: 'Byzance', x: 490, y: 117, explain: '<b>Byzance</b> est une colonie grecque qui garde le passage vers la mer Noire.' },
  { name: 'Syracuse', x: 295, y: 190, explain: '<b>Syracuse</b>, en Sicile, est une riche colonie grecque.' },
];

const GRECS_DOCS = [
  {
    title: 'Le début de l\'Odyssée',
    source: 'Homère, L\'Odyssée, chant I, VIIIe siècle av. J.-C. (traduction adaptée).',
    text: '« <b>Muse</b>, dis-moi l\'homme aux mille ruses qui erra si longtemps après avoir détruit la ville sainte de <b>Troie</b>. Il vit les cités de nombreux peuples. Sur la mer, il souffrit bien des malheurs en luttant pour sa vie et pour le retour de ses compagnons. »',
    questions: [
      Q('Qui est « l\'homme aux mille ruses » ?', ['Ulysse', 'Romulus', 'Moïse', 'Périclès'],
        'Le héros de l\'Odyssée est <b>Ulysse</b>, roi d\'Ithaque, célèbre pour ses ruses (comme le cheval de Troie).'),
      Q('À qui le poète demande-t-il de l\'aide ?', ['À une Muse, une divinité', 'À un roi', 'À un scribe', 'À un empereur'],
        'Homère invoque la <b>Muse</b>, déesse de l\'inspiration : les dieux sont partout dans ces récits.'),
      Q('Que raconte l\'Odyssée ?', ['Le long retour d\'Ulysse après la guerre de Troie', 'La fondation de Rome', 'La vie de Périclès', 'La sortie d\'Égypte des Hébreux'],
        'L\'<b>Odyssée</b> raconte les dix années de voyage d\'Ulysse pour rentrer chez lui, à Ithaque.'),
    ],
  },
  {
    title: 'Ce qui unit les Grecs',
    source: 'D\'après Hérodote, historien grec, Histoires, livre VIII, Ve siècle av. J.-C. Les Athéniens parlent.',
    text: '« Nous, les <b>Grecs</b>, avons le même sang et la <b>même langue</b>. Nous avons en commun les sanctuaires des <b>dieux</b> et les sacrifices. Nous avons des coutumes semblables. »',
    questions: [
      Q('Selon ce texte, qu\'ont en commun les Grecs ?', ['La langue et les dieux', 'Un seul roi', 'Une seule capitale', 'La même monnaie'],
        'Les Grecs partagent une <b>langue</b>, des <b>dieux</b> et des coutumes, mais ils vivent dans des cités indépendantes.'),
      Q('Les Grecs forment-ils un seul État ?', ['Non, des centaines de cités indépendantes', 'Oui, un royaume', 'Oui, un empire', 'Oui, une république'],
        'Chaque <b>cité</b> a ses lois et son gouvernement : le monde grec est uni par la culture, pas par un État.'),
      Q('Où les Grecs honorent-ils ensemble leurs dieux ?', ['Dans des sanctuaires comme Olympie', 'Dans des synagogues', 'Dans des églises', 'Dans des pyramides'],
        'Les <b>sanctuaires</b> communs (Olympie, Delphes) réunissent tous les Grecs.'),
    ],
  },
];

const GRECS_QUIZ = [
  Q('Qu\'est-ce qu\'une cité grecque ?', ['Une ville et ses campagnes, indépendante', 'Un quartier de Rome', 'Une pyramide', 'Un village nomade'],
    'Une <b>cité</b> (polis) est une communauté de citoyens : une ville et ses terres, avec ses lois et ses dieux protecteurs.'),
  Q('Qu\'est-ce qu\'une colonie grecque ?', ['Une nouvelle cité fondée loin de la Grèce', 'Un temple de Zeus', 'Une armée', 'Un bateau'],
    'Des Grecs partent fonder une <b>colonie</b>, une nouvelle cité, sur les rives de la Méditerranée ou de la mer Noire.'),
  Q('Quelle ville de France est une ancienne colonie grecque ?', ['Marseille', 'Paris', 'Lyon', 'Lille'],
    '<b>Marseille</b> (Massalia) a été fondée vers -600 par des Grecs de Phocée.'),
  Q('Pourquoi des Grecs partaient-ils fonder des colonies ?', ['Pour trouver des terres et commercer', 'Pour fuir les Romains', 'Pour chercher de la soie', 'Pour voir les pyramides'],
    'Les terres cultivables manquaient en Grèce : les colons cherchent de nouvelles <b>terres</b> et font du <b>commerce</b>.'),
  Q('Pour les Grecs, un « barbare » est quelqu\'un qui…', ['ne parle pas grec', 'est très méchant', 'porte la barbe', 'vit à Athènes'],
    'Pour les Grecs, les <b>barbares</b> sont les peuples qui ne parlent pas grec (leur langue sonne « bar-bar »).'),
  Q('Les Grecs sont polythéistes : ils croient…', ['en plusieurs dieux', 'en un seul Dieu', 'qu\'il n\'y a pas de dieu', 'au pharaon'],
    '<b>Poly</b> = plusieurs : les Grecs honorent Zeus, Athéna, Apollon, Poséidon…'),
  Q('Selon les Grecs, où vivent les dieux ?', ['Sur le mont Olympe', 'Dans le Nil', 'À Jérusalem', 'À Rome'],
    'Les douze grands dieux vivent sur le <b>mont Olympe</b>, le plus haut sommet de Grèce.'),
  Q('Les Jeux olympiques antiques avaient lieu…', ['à Olympie, en l\'honneur de Zeus', 'à Rome, pour l\'empereur', 'à Athènes, pour Périclès', 'en Égypte, pour le pharaon'],
    'Tous les <b>4 ans</b>, les Grecs se réunissent à <b>Olympie</b> pour des concours en l\'honneur de <b>Zeus</b>.'),
  Q('Que se passe-t-il entre les cités pendant les Jeux olympiques ?', ['Une trêve sacrée protège le voyage vers Olympie', 'Une grande guerre', 'Des élections', 'Une fête romaine'],
    'Une <b>trêve sacrée</b> permet aux athlètes et spectateurs de voyager en sécurité jusqu\'à Olympie.'),
  Q('Qui est Homère ?', ['Un poète grec (VIIIe s. av. J.-C.)', 'Un roi de Rome', 'Un pharaon', 'Un empereur chinois'],
    '<b>Homère</b> est le poète à qui l\'on attribue l\'Iliade et l\'Odyssée, au VIIIe siècle av. J.-C.'),
  Q('Que raconte l\'Iliade ?', ['La guerre de Troie, avec Achille', 'La fondation de Rome', 'Le voyage d\'Abraham', 'La vie de Jésus'],
    'L\'<b>Iliade</b> raconte un épisode de la guerre de Troie, avec le héros grec <b>Achille</b> et le Troyen Hector.'),
  Q('Selon la légende, comment les Grecs prennent-ils Troie ?', ['En cachant des soldats dans un cheval de bois', 'En creusant un tunnel', 'Grâce à des éléphants', 'En l\'achetant'],
    'C\'est la ruse d\'Ulysse : le <b>cheval de Troie</b>, rempli de soldats grecs. C\'est une légende, un récit fondateur.'),
  Q('Où les Grecs consultent-ils l\'oracle d\'Apollon ?', ['À Delphes', 'À Rome', 'À Babylone', 'À Carthage'],
    'Au sanctuaire de <b>Delphes</b>, une prêtresse, la Pythie, transmet les réponses du dieu Apollon.'),
];

// ---------- 2. Athènes et la démocratie ----------

const ATHENES_BINS = [
  { id: 'citoyen', label: 'Citoyen', icon: '🗳️', desc: 'peut voter à l\'Ecclésia' },
  { id: 'exclu', label: 'Exclu', icon: '🚫', desc: 'ne participe pas à la vie politique' },
];

const ATHENES_ITEMS = [
  { label: 'Périclès, stratège athénien', icon: '🪖', bin: 'citoyen', explain: '<b>Périclès</b>, né de parents athéniens, est citoyen ; il est élu stratège de nombreuses fois.' },
  { label: 'Un potier né à Athènes, fils de citoyens, 30 ans', icon: '🏺', bin: 'citoyen', explain: 'Homme, adulte, né de parents athéniens : il est <b>citoyen</b>, même s\'il est artisan.' },
  { label: 'Un paysan pauvre de 40 ans, libre et de père et mère athéniens', icon: '🧑‍🌾', bin: 'citoyen', explain: 'Sa pauvreté n’enlève pas le droit de vote à cet homme libre, adulte et de parents athéniens.' },
  { label: 'Un rameur de 25 ans, libre, dont les deux parents sont athéniens', icon: '🚣', bin: 'citoyen', explain: 'Il peut voter à l’Ecclésia grâce à son statut de citoyen ; travailler comme rameur ne suffit pas à l’établir.' },
  { label: 'Un vieux sculpteur libre, né d’un père et d’une mère athéniens', icon: '🗿', bin: 'citoyen', explain: 'Son métier et son grand âge ne l’excluent pas du vote.' },
  { label: 'Un jeune Athénien de 20 ans, fils de citoyens', icon: '🧑', bin: 'citoyen', explain: 'Après son service militaire (l\'éphébie), le jeune Athénien est un <b>citoyen</b> à part entière.' },
  { label: 'Une Athénienne, fille de citoyen', icon: '👩', bin: 'exclu', explain: 'Les <b>femmes</b>, même athéniennes, ne votent pas et ne participent pas à l\'Ecclésia.' },
  { label: 'Une prêtresse d\'Athéna', icon: '🏛️', bin: 'exclu', explain: 'Elle a un rôle religieux important, mais comme toutes les <b>femmes</b>, elle ne vote pas.' },
  { label: 'Un esclave des mines d\'argent', icon: '⛏️', bin: 'exclu', explain: 'Les <b>esclaves</b> appartiennent à un maître : ils n\'ont aucun droit politique.' },
  { label: 'Un esclave qui accompagne les enfants à l\'école', icon: '🎒', bin: 'exclu', explain: 'Ce « pédagogue » est un <b>esclave</b> : il est exclu de la citoyenneté.' },
  { label: 'Un marchand venu de Marseille installé à Athènes', icon: '⚓', bin: 'exclu', explain: 'C\'est un <b>métèque</b>, un étranger installé à Athènes : il paie une taxe mais ne vote pas.' },
  { label: 'Un fabricant de boucliers né à Syracuse', icon: '🛡️', bin: 'exclu', explain: 'Étranger vivant à Athènes, il est <b>métèque</b> : même riche, il n\'est pas citoyen.' },
  { label: 'Un garçon de 10 ans, fils de citoyen', icon: '👦', bin: 'exclu', explain: 'Les <b>enfants</b> ne votent pas : il deviendra citoyen une fois adulte.' },
  { label: 'Une marchande de légumes sur l\'agora', icon: '🥬', bin: 'exclu', explain: 'Les <b>femmes</b> peuvent travailler, mais elles sont exclues de la vie politique.' },
];

const DEMOCRATIE_DOCS = [
  {
    title: 'Périclès parle de la démocratie',
    source: 'D\'après un discours de Périclès rapporté par Thucydide, historien athénien, Ve siècle av. J.-C.',
    text: '« Notre constitution s\'appelle <b>démocratie</b>, parce que le pouvoir est entre les mains du plus grand nombre et non d\'une minorité. Chacun peut s\'occuper des affaires de la cité. La <b>pauvreté</b> n\'empêche personne de servir la cité. »',
    questions: [
      Q('Quel cas illustre le mieux la phrase de Périclès sur la pauvreté ?', ['Un citoyen qui vit de son travail de rameur peut voter', 'Un marchand étranger peut voter s’il est assez riche', 'Une prêtresse pauvre peut voter au nom de son temple'],
        'La pauvreté n’empêche pas un <b>citoyen</b> de participer. Ce discours ne dit pas que tous les habitants sont citoyens.'),
      Q('Pourquoi ce régime s\'appelle-t-il démocratie ?', ['Le pouvoir est au plus grand nombre', 'Le pouvoir est à un roi', 'Le pouvoir est aux prêtres', 'Le pouvoir est aux riches'],
        '<b>Dêmos</b> = peuple, <b>kratos</b> = pouvoir : le pouvoir appartient à l\'ensemble des citoyens.'),
      Q('Selon Périclès, un citoyen pauvre peut-il participer ?', ['Oui, la pauvreté n\'empêche pas', 'Non, jamais', 'Seulement s\'il paie', 'Seulement en temps de guerre'],
        'Périclès insiste : la <b>pauvreté</b> n\'empêche pas de servir la cité. Il crée même une indemnité (le misthos).'),
    ],
  },
  {
    title: 'Qui peut être citoyen ?',
    source: 'D\'après Aristote, philosophe grec, La Constitution d\'Athènes, IVe siècle av. J.-C. (adapté).',
    text: '« En 451 av. J.-C., à cause du grand nombre de citoyens, on décida, sur la proposition de Périclès, que ne serait <b>citoyen</b> que celui qui est <b>né de deux parents</b> athéniens. »',
    questions: [
      Q('Quelle condition fixe cette loi ?', ['Être né de père et de mère athéniens', 'Être riche', 'Savoir écrire', 'Être un bon soldat'],
        'Depuis 451, il faut être né de <b>deux parents athéniens</b> pour être citoyen.'),
      Q('Cette loi a-t-elle augmenté le nombre de citoyens ?', ['Non, elle l\'a réduit', 'Oui, beaucoup', 'Oui, un peu', 'Elle n\'a rien changé'],
        'La loi rend la citoyenneté plus difficile à obtenir : le nombre de citoyens <b>diminue</b>.'),
      Q('Qui ne peut pas être citoyen, même avec cette loi ?', ['Les femmes, les esclaves, les métèques', 'Les paysans', 'Les potiers', 'Les vieillards'],
        'Seuls les hommes libres adultes sont citoyens : <b>femmes</b>, <b>esclaves</b> et <b>métèques</b> sont exclus.'),
    ],
  },
  {
    title: 'Un ostracon',
    source: 'Description d\'un tesson de poterie retrouvé sur l\'agora d\'Athènes, Ve siècle av. J.-C.',
    text: 'Sur ce morceau de vase cassé (un <b>ostracon</b>) figure le nom de Thémistocle, fils de Néoclès. Les citoyens pouvaient décider d\'organiser un vote : chacun inscrivait un nom sur un tesson. Ce vote pouvait contraindre un citoyen à quitter Athènes pendant <b>dix ans</b> : c\'est l\'<b>ostracisme</b>.',
    questions: [
      Q('À quoi sert ce tesson ?', ['À voter pour exiler un homme', 'À payer au marché', 'À écrire une lettre', 'À décorer un temple'],
        'L\'<b>ostracon</b> est un bulletin de vote pour l\'ostracisme.'),
      Q('Combien de temps dure l\'exil d\'un homme ostracisé ?', ['Dix ans', 'Un jour', 'Toute sa vie', 'Un mois'],
        'L\'homme ostracisé doit quitter Athènes pendant <b>dix ans</b>, sans perdre ses biens.'),
      Q('Pourquoi les Athéniens ont-ils inventé l\'ostracisme ?', ['Pour éviter qu\'un homme prenne tout le pouvoir', 'Pour punir les voleurs', 'Pour choisir un roi', 'Pour élire les femmes'],
        'Les citoyens écartent un homme trop puissant pour <b>protéger la démocratie</b> d\'un tyran.'),
    ],
  },
];

const DEMOCRATIE_QUIZ = [
  Q('Que veut dire « démocratie » ?', ['Le pouvoir du peuple', 'Le pouvoir d\'un roi', 'Le pouvoir des dieux', 'Le pouvoir des riches'],
    '<b>Dêmos</b> = le peuple, <b>kratos</b> = le pouvoir : dans une démocratie, ce sont les citoyens qui décident.'),
  Q('Qu\'est-ce que l\'Ecclésia ?', ['L\'assemblée des citoyens', 'Un temple', 'Une armée', 'Un tribunal romain'],
    'L\'<b>Ecclésia</b> réunit tous les citoyens sur la colline de la Pnyx : ils votent les lois, la guerre ou la paix.'),
  Q('Qui sont exclus de la citoyenneté à Athènes ?', ['Femmes, esclaves et métèques', 'Paysans et potiers', 'Marins et soldats', 'Tous les pauvres'],
    'Seuls les hommes libres, adultes, nés de parents athéniens votent. <b>Femmes, esclaves, métèques</b> sont exclus.'),
  Q('Qu\'est-ce qu\'un métèque à Athènes ?', ['Un étranger installé à Athènes', 'Un esclave', 'Un prêtre', 'Un athlète'],
    'Le <b>métèque</b> est un étranger libre qui vit à Athènes : il paie une taxe, fait la guerre, mais ne vote pas.'),
  Q('Au Ve siècle av. J.-C., quelle part des habitants d\'Athènes est citoyenne ?', ['Environ 1 sur 10', 'Tous', 'La moitié', 'Aucun'],
    'Environ <b>40 000 citoyens</b> sur plusieurs centaines de milliers d\'habitants : à peu près <b>un sur dix</b>.'),
  Q('Que fait la Boulè ?', ['Elle prépare les lois votées par l\'Ecclésia', 'Elle commande l\'armée', 'Elle juge les dieux', 'Elle organise les Jeux'],
    'La <b>Boulè</b> est un conseil de 500 citoyens tirés au sort : elle prépare les projets de lois.'),
  Q('Comment choisit-on les 10 stratèges ?', ['Ils sont élus par les citoyens', 'Ils sont tirés au sort', 'Ils sont nommés par un roi', 'C\'est héréditaire'],
    'Les <b>stratèges</b> (généraux) sont <b>élus</b> chaque année. Périclès l\'a été une quinzaine de fois.'),
  Q('Pourquoi Périclès crée-t-il le misthos (une indemnité) ?', ['Pour que les pauvres puissent participer', 'Pour payer les esclaves', 'Pour construire des pyramides', 'Pour payer les Jeux'],
    'Le <b>misthos</b> compense la journée de travail perdue : même un citoyen pauvre peut siéger.'),
  Q('Quel temple Périclès fait-il construire sur l\'Acropole ?', ['Le Parthénon', 'Le Colisée', 'La pyramide de Khéops', 'Le Temple de Jérusalem'],
    'Le <b>Parthénon</b> est dédié à <b>Athéna</b>, la déesse protectrice d\'Athènes.'),
  Q('Comment vote-t-on à l\'Ecclésia ?', ['À main levée', 'Par Internet', 'Le roi décide seul', 'Par tirage au sort'],
    'Les citoyens réunis sur la Pnyx votent le plus souvent <b>à main levée</b>.'),
];

// ---------- 3. Rome, du mythe à l'histoire ----------

const ROME_DOCS = [
  {
    title: 'La légende de Romulus et Rémus',
    source: 'D\'après Tite-Live, historien romain, Histoire romaine, livre I, écrit vers 27 av. J.-C.',
    text: '« Rhéa Silvia mit au monde des jumeaux et déclara que leur père était le dieu <b>Mars</b>. Le roi ordonna de jeter les enfants dans le <b>Tibre</b>. Le panier s\'échoua sur la rive. Une <b>louve</b>, attirée par leurs cris, leur donna son lait. Un berger les trouva et les éleva. »',
    questions: [
      Q('Selon ce récit, qui est le père des jumeaux ?', ['Le dieu Mars', 'Le roi de Rome', 'Zeus', 'Un berger'],
        'Selon la légende, leur père est <b>Mars</b>, dieu de la guerre : les Romains se disent descendants d\'un dieu.'),
      Q('Tite-Live écrit vers 27 av. J.-C. Combien d’années le séparent de 753 av. J.-C., année de fondation selon la tradition romaine ?', ['Plus de 700 ans', 'Environ 75 ans', 'Moins de 30 ans', 'Plus de 750 ans'],
        '753 − 27 = 726 ans : Tite-Live écrit <b>plus de 700 ans après</b>. Il raconte une <b>légende</b>, pas un témoignage.'),
      Q('Que peut apprendre un historien en lisant ce récit ?', ['Comment les Romains racontaient les origines de leur ville', 'La date exacte de construction de la première cabane à Rome', 'La preuve que le dieu Mars était le père de Romulus'],
        'Le mythe renseigne sur les représentations des Romains. Il ne prouve pas que les épisodes racontés se sont produits ; les vestiges peuvent renseigner sur les premiers habitats.'),
    ],
  },
  {
    title: 'Ce que disent les archéologues',
    source: 'D\'après les fouilles archéologiques menées sur le mont Palatin, à Rome, au XXe siècle.',
    text: 'Sur le <b>Palatin</b>, une des collines de Rome, les archéologues ont retrouvé les trous de poteaux de <b>cabanes</b> et des restes d\'un mur datant du <b>VIIIe siècle av. J.-C.</b> Ils ont aussi trouvé des tombes et des poteries de la même époque.',
    questions: [
      Q('Qu\'ont trouvé les archéologues sur le Palatin ?', ['Des traces de cabanes du VIIIe s. av. J.-C.', 'La louve de Romulus', 'Un palais d\'empereur du VIIIe s.', 'Une pyramide'],
        'Des <b>trous de poteaux</b> de cabanes : il y avait un village sur le Palatin au VIIIe siècle av. J.-C.'),
      Q('Que montrent ces fouilles ?', ['Un village existait bien au VIIIe siècle av. J.-C.', 'Une louve a nourri Romulus', 'Rome a été fondée par Mars', 'Rome n\'a jamais existé'],
        'Les vestiges attestent une occupation du <b>Palatin</b> au VIIIe siècle av. J.-C. Ils n\'établissent pas que Rome a été fondée en 753.'),
      Q('Qu\'est-ce qui fournit des indices matériels sur cette occupation ?', ['Les vestiges découverts lors des fouilles', 'La fin merveilleuse du récit', 'Le nom de la louve', 'Les dieux du récit'],
        'L\'historien s\'appuie sur des <b>preuves</b> (fouilles, objets) et distingue le <b>mythe</b> de l\'<b>histoire</b>.'),
    ],
  },
];

const ROME_QUIZ = [
  Q('Selon la légende, qui a fondé Rome ?', ['Romulus', 'Jules César', 'Périclès', 'Ulysse'],
    'Selon la légende, <b>Romulus</b> trace l\'enceinte de Rome et en devient le premier roi.'),
  Q('Quelle est la date légendaire de la fondation de Rome ?', ['753 av. J.-C.', '509 av. J.-C.', '52 av. J.-C.', '313 ap. J.-C.'],
    'Les Romains comptaient les années à partir de <b>753 av. J.-C.</b>, date légendaire de la fondation de leur ville.'),
  Q('Selon la légende, quel animal a nourri Romulus et Rémus ?', ['Une louve', 'Une vache', 'Une chèvre', 'Une ourse'],
    'La <b>louve</b> qui allaite les jumeaux est devenue le symbole de Rome.'),
  Q('Au bord de quel fleuve Rome est-elle bâtie ?', ['Le Tibre', 'Le Nil', 'L\'Euphrate', 'Le Rhône'],
    'Rome est construite sur des collines au bord du <b>Tibre</b>, en Italie.'),
  Q('Selon la légende, que fait Romulus à son frère Rémus ?', ['Il le tue', 'Il le nomme consul', 'Il l\'envoie en Grèce', 'Il partage le trône'],
    'Rémus franchit par moquerie le sillon sacré tracé par Romulus, qui le <b>tue</b>.'),
  Q('Quel régime remplace la royauté à Rome en 509 av. J.-C. ?', ['La République', 'L\'Empire', 'La démocratie athénienne', 'La monarchie égyptienne'],
    'En <b>509 av. J.-C.</b>, les Romains chassent leur dernier roi et fondent la <b>République</b>.'),
  Q('Sous la République, qui dirige Rome ?', ['Deux consuls élus pour un an', 'Un pharaon', 'Un roi à vie', 'Un empereur'],
    'Deux <b>consuls</b>, élus pour <b>un an</b>, se partagent le pouvoir : ainsi personne ne redevient roi.'),
  Q('Que signifie SPQR ?', ['Le Sénat et le peuple romain', 'Sois Prêt Quand Rome…', 'Le roi de Rome', 'Les dieux romains'],
    '<b>SPQR</b> = <i>Senatus PopulusQue Romanus</i>, « le Sénat et le peuple romain » : la devise de la République.'),
  Q('Qu\'est-ce que le Sénat à Rome ?', ['Une assemblée d\'anciens magistrats', 'Un temple de Jupiter', 'Une armée', 'Une école'],
    'Le <b>Sénat</b> réunit d\'anciens magistrats, souvent riches et nobles ; il conseille et a beaucoup d\'influence.'),
  Q('Quel est un devoir du citoyen romain ?', ['Servir dans l\'armée', 'Adorer un seul Dieu', 'Construire une pyramide', 'Parler grec'],
    'Le citoyen romain doit <b>servir dans l\'armée</b> et payer l\'impôt ; en échange, il vote et il est protégé par la loi.'),
  Q('Qu\'est-ce qu\'un mythe ?', ['Un récit merveilleux sur les origines', 'Un document prouvé', 'Une loi écrite', 'Une carte'],
    'Un <b>mythe</b> raconte des origines avec des dieux et des héros ; il n\'est pas une preuve historique.'),
  Q('Selon la légende, de quel héros troyen descendent les Romains ?', ['Énée', 'Achille', 'Moïse', 'Abraham'],
    'Le poète Virgile raconte qu\'<b>Énée</b> a fui Troie en flammes jusqu\'en Italie : il serait l\'ancêtre de Romulus.'),
];

const ROME_SEQUENCES = [
  { title: 'La légende de Romulus et Rémus 🐺 (dans l\'ordre)',
    steps: ['Les jumeaux naissent du dieu Mars', 'Ils sont abandonnés sur le Tibre', 'Une louve les allaite', 'Un berger les élève', 'Romulus fonde Rome et tue Rémus'],
    explain: 'C\'est le <b>récit fondateur</b> de Rome raconté par Tite-Live : une légende, pas un fait prouvé.' },
  { title: 'Rome, du mythe à l\'histoire 🏛️ (dans l\'ordre)',
    steps: ['Cabanes sur le Palatin (VIIIe s. av. J.-C.)', 'Rome gouvernée par des rois', 'Le dernier roi est chassé (509 av. J.-C.)', 'La République : consuls et Sénat'],
    explain: 'L\'archéologie montre un village au VIIIe s. ; puis viennent les <b>rois</b>, et la <b>République</b> en 509.' },
  { title: 'Une séance de l\'Ecclésia 🗳️ (dans l\'ordre)',
    steps: ['La Boulè prépare un projet de loi', 'Les citoyens se réunissent sur la Pnyx', 'Des orateurs débattent', 'Les citoyens votent à main levée'],
    explain: 'La <b>Boulè</b> prépare, l\'<b>Ecclésia</b> débat puis décide par un vote.' },
  { title: 'Range du plus ancien au plus récent 📅',
    steps: ['Premières écritures (vers 3500 av. J.-C.)', 'Premiers Jeux olympiques (776 av. J.-C.)', 'Fondation légendaire de Rome (753 av. J.-C.)', 'Fondation de Marseille (vers 600 av. J.-C.)', 'Naissance de la République romaine (509 av. J.-C.)'],
    explain: 'Avant J.-C., on compte à rebours : <b>plus le nombre est grand, plus c\'est ancien</b>.' },
];

// ---------- 4. La naissance du monothéisme juif ----------

const RELIGION_BINS = [
  { id: 'mono', label: 'Monothéisme', icon: '☝️', desc: 'un seul Dieu' },
  { id: 'poly', label: 'Polythéisme', icon: '🏛️', desc: 'plusieurs dieux' },
];

const RELIGION_ITEMS = [
  { label: 'Les Hébreux prient Yahvé, Dieu unique', icon: '✡️', bin: 'mono', explain: 'Les Hébreux croient en <b>un seul Dieu</b> : c\'est le <b>monothéisme</b>.' },
  { label: '« Tu n\'auras pas d\'autres dieux que moi »', icon: '📜', bin: 'mono', explain: 'Ce commandement de la Bible affirme qu\'il n\'existe qu\'<b>un seul Dieu</b>.' },
  { label: 'Prier au Temple de Jérusalem', icon: '🕍', bin: 'mono', explain: 'Le <b>Temple de Jérusalem</b> est le lieu saint du Dieu unique des Hébreux.' },
  { label: 'Lire la Torah', icon: '📖', bin: 'mono', explain: 'La <b>Torah</b>, les cinq premiers livres de la Bible hébraïque, est le texte sacré du <b>monothéisme</b> juif.' },
  { label: 'Respecter le shabbat', icon: '🕯️', bin: 'mono', explain: 'Le <b>shabbat</b>, jour de repos consacré au Dieu unique, est un commandement de la Bible hébraïque.' },
  { label: 'Interdire les statues de Dieu', icon: '🚫', bin: 'mono', explain: 'La Bible interdit de faire des <b>idoles</b> : le Dieu unique ne se représente pas.' },
  { label: 'Les Grecs honorent Zeus, Athéna, Poséidon', icon: '⚡', bin: 'poly', explain: 'Plusieurs dieux : les Grecs sont <b>polythéistes</b>.' },
  { label: 'Les Romains prient Jupiter, Mars et Vénus', icon: '🦅', bin: 'poly', explain: 'Les Romains honorent de nombreux dieux : ils sont <b>polythéistes</b>.' },
  { label: 'Les Égyptiens vénèrent Râ, Osiris et Isis', icon: '☀️', bin: 'poly', explain: 'Les Égyptiens ont beaucoup de dieux, souvent à tête d\'animal : <b>polythéisme</b>.' },
  { label: 'À Babylone, on honore Marduk et Ishtar', icon: '🏺', bin: 'poly', explain: 'Les Mésopotamiens ont de nombreux dieux : <b>polythéisme</b>.' },
  { label: 'Consulter l\'oracle d\'Apollon à Delphes', icon: '🔮', bin: 'poly', explain: 'Apollon est un des nombreux dieux grecs : <b>polythéisme</b>.' },
  { label: 'Offrir un sacrifice à Zeus à Olympie', icon: '🐂', bin: 'poly', explain: 'Zeus est le roi des dieux grecs, mais pas le seul : <b>polythéisme</b>.' },
  { label: 'Fêter Dionysos au théâtre', icon: '🎭', bin: 'poly', explain: 'Le théâtre grec est né des fêtes du dieu <b>Dionysos</b> : <b>polythéisme</b>.' },
  { label: 'Athéna protège la cité d\'Athènes', icon: '🦉', bin: 'poly', explain: 'Chaque cité grecque a sa divinité protectrice parmi de nombreux dieux : <b>polythéisme</b>.' },
];

const HEBREUX_DOCS = [
  {
    title: 'Dieu parle à Abraham',
    source: 'La Bible hébraïque, livre de la Genèse, chapitre 12 (traduction adaptée).',
    text: '« Le Seigneur dit à <b>Abram</b> : “Quitte ton pays, ta famille et la maison de ton père, et va vers le pays que je te montrerai. Je ferai de toi une <b>grande nation</b>. Je te bénirai.” Abram partit, comme le Seigneur le lui avait dit. Il arriva au pays de <b>Canaan</b>. »',
    questions: [
      Q('Qui parle à Abram (Abraham) ?', ['Le Seigneur, Dieu unique', 'Zeus', 'Un pharaon', 'Un consul'],
        'Dans la Bible, c\'est <b>Dieu</b> (le Seigneur) qui s\'adresse directement à Abraham.'),
      Q('Que promet Dieu à Abraham ?', ['De faire de lui une grande nation', 'De le rendre pharaon', 'De lui donner Rome', 'De le rendre immortel'],
        'Dieu promet une <b>descendance</b> nombreuse : Abraham est présenté comme l\'ancêtre des Hébreux.'),
      Q('Quel type de texte est-ce ?', ['Un récit religieux de la Bible', 'Un document de fouilles', 'Une loi romaine', 'Un poème d\'Homère'],
        'C\'est un <b>récit fondateur</b> religieux. Les historiens ne peuvent pas prouver l\'existence d\'Abraham.'),
    ],
  },
  {
    title: 'Les Dix Commandements',
    source: 'La Bible hébraïque, livre de l\'Exode, chapitre 20 (extraits adaptés).',
    text: '« Je suis le Seigneur ton Dieu, qui t\'ai fait sortir du pays d\'<b>Égypte</b>. Tu n\'auras pas d\'<b>autres dieux</b> que moi. Tu ne te feras pas d\'idole. Souviens-toi du jour du <b>shabbat</b>. Honore ton père et ta mère. Tu ne tueras pas. Tu ne voleras pas. »',
    questions: [
      Q('Quelle phrase montre le monothéisme ?', ['« Tu n\'auras pas d\'autres dieux que moi »', '« Tu ne voleras pas »', '« Honore ton père et ta mère »', '« Tu ne tueras pas »'],
        'Un seul Dieu doit être adoré : c\'est le <b>monothéisme</b>.'),
      Q('Selon la Bible, à qui Dieu donne-t-il ces lois, sur le mont Sinaï ?', ['À Moïse', 'À Romulus', 'À Ulysse', 'À Périclès'],
        'Selon l\'Exode, <b>Moïse</b> conduit les Hébreux hors d\'Égypte et reçoit les Tables de la Loi.'),
      Q('De quel pays Dieu dit-il avoir fait sortir les Hébreux ?', ['L\'Égypte', 'La Grèce', 'La Gaule', 'La Chine'],
        'L\'<b>Exode</b> raconte la sortie d\'<b>Égypte</b> des Hébreux, guidés par Moïse.'),
    ],
  },
];

const HEBREUX_QUIZ = [
  Q('Que veut dire « monothéisme » ?', ['Croire en un seul Dieu', 'Croire en plusieurs dieux', 'Ne croire en aucun dieu', 'Adorer le roi'],
    '<b>Mono</b> = un seul, <b>théos</b> = dieu : le monothéisme, c\'est croire en un Dieu unique.'),
  Q('Quel peuple est le premier à adopter durablement le monothéisme ?', ['Les Hébreux', 'Les Grecs', 'Les Romains', 'Les Égyptiens'],
    'Au Ier millénaire av. J.-C., les <b>Hébreux</b> affirment l\'existence d\'un Dieu unique, dans un monde polythéiste.'),
  Q('Comment s\'appelle le livre sacré des Hébreux ?', ['La Bible hébraïque', 'L\'Odyssée', 'Le code de Hammurabi', 'L\'Iliade'],
    'La <b>Bible hébraïque</b> rassemble les textes sacrés des Hébreux ; ses cinq premiers livres forment la Torah.'),
  Q('Comment les textes de la Bible hébraïque ont-ils été rédigés ?', ['Par plusieurs auteurs, sur plusieurs siècles', 'Par un seul auteur en une nuit', 'Par un seul auteur en un an', 'En une seule fois à Rome'],
    'La <b>Bible hébraïque</b> réunit des textes rédigés et rassemblés à différentes époques.'),
  Q('Selon la Bible, qui est l\'ancêtre des Hébreux ?', ['Abraham', 'Romulus', 'Périclès', 'Homère'],
    'Selon la Bible, <b>Abraham</b> quitte la Mésopotamie pour Canaan à l\'appel de Dieu.'),
  Q('Selon la Bible, qui fait construire le Temple de Jérusalem ?', ['Le roi Salomon', 'Jules César', 'Le pharaon Khéops', 'Périclès'],
    'Selon la Bible, le roi <b>Salomon</b>, fils de David, construit le premier <b>Temple</b> à Jérusalem.'),
  Q('Que se passe-t-il en 587 av. J.-C. ?', ['Babylone détruit le Temple de Jérusalem', 'Rome est fondée', 'Les Jeux olympiques commencent', 'Athènes devient une démocratie'],
    'Le roi de Babylone détruit le Temple et emmène une partie des Hébreux en <b>exil à Babylone</b>.'),
  Q('Comment s\'appellent les cinq premiers livres de la Bible hébraïque ?', ['La Torah', 'Les Évangiles', 'L\'Iliade', 'Les tablettes'],
    'La <b>Torah</b> (« la Loi ») contient la Genèse, l\'Exode… C\'est le cœur de la religion juive.'),
  Q('Quelle est la ville sainte des Hébreux ?', ['Jérusalem', 'Rome', 'Athènes', 'Babylone'],
    '<b>Jérusalem</b> abrite le Temple, seul lieu où l\'on offre des sacrifices au Dieu unique.'),
  Q('Pour les historiens, les récits sur Abraham et Moïse sont…', ['des récits religieux difficiles à prouver', 'des faits prouvés par des photos', 'des lois romaines', 'des inventions grecques'],
    'Aucune fouille ne prouve leur existence : ce sont des <b>récits fondateurs</b> importants pour la foi, à distinguer de l\'histoire.'),
];

// ---------- 5. Repères : frise et dieux grecs ----------

const H2_EVENTS = [
  { label: 'Premiers Jeux olympiques (selon la tradition)', year: -776, explain: 'Les Grecs datent les premiers <b>Jeux olympiques</b> de 776 av. J.-C.' },
  { label: 'Fondation légendaire de Rome', year: -753, explain: 'Selon la légende, <b>Romulus</b> fonde Rome en 753 av. J.-C.' },
  { label: 'Homère compose l\'Iliade et l\'Odyssée', year: -750, date: 'VIIIe siècle av. J.-C.', explain: 'On attribue ces deux grands poèmes à <b>Homère</b>, au VIIIe siècle av. J.-C.' },
  { label: 'Fondation de Marseille par des Grecs', year: -600, date: 'vers 600 av. J.-C.', explain: 'Des Grecs de Phocée fondent la colonie de <b>Massalia</b>.' },
  { label: 'Destruction du Temple de Jérusalem par Babylone', year: -587, explain: 'Le Temple est détruit et une partie des Hébreux part en <b>exil à Babylone</b>.' },
  { label: 'Naissance de la République romaine', year: -509, explain: 'Les Romains chassent leur dernier roi : début de la <b>République</b>.' },
  { label: 'Victoire des Athéniens à Marathon contre les Perses', year: -490, explain: 'À <b>Marathon</b>, les citoyens-soldats d\'Athènes battent l\'armée perse.' },
  { label: 'Périclès dirige Athènes', year: -450, date: 'Ve siècle av. J.-C.', explain: 'Au <b>Ve siècle av. J.-C.</b>, Périclès est le grand dirigeant de la démocratie athénienne.' },
  { label: 'Fondation d\'Alexandrie en Égypte', year: -331, explain: '<b>Alexandre le Grand</b> fonde ce port qui devient une grande ville grecque d\'Égypte.' },
  { label: 'Rome détruit Carthage', year: -146, explain: 'Après de longues guerres, Rome détruit <b>Carthage</b> et domine la Méditerranée.' },
];

const DIEUX_PAIRS = [
  { a: '⚡ Zeus', b: 'Roi des dieux, maître de la foudre', explain: '<b>Zeus</b> règne sur les dieux de l\'Olympe et lance la foudre.' },
  { a: '🦉 Athéna', b: 'Déesse de la sagesse, protège Athènes', explain: '<b>Athéna</b> a donné son nom à Athènes ; le Parthénon est son temple.' },
  { a: '🔱 Poséidon', b: 'Dieu de la mer', explain: '<b>Poséidon</b>, avec son trident, commande la mer et les tremblements de terre.' },
  { a: '☀️ Apollon', b: 'Dieu des arts, oracle de Delphes', explain: '<b>Apollon</b> répond aux questions des humains à Delphes.' },
  { a: '👑 Héra', b: 'Épouse de Zeus, déesse du mariage', explain: '<b>Héra</b> est la reine des dieux, protectrice du mariage.' },
  { a: '⚔️ Arès', b: 'Dieu de la guerre', explain: '<b>Arès</b> est le dieu grec de la guerre (Mars chez les Romains).' },
  { a: '👟 Hermès', b: 'Messager des dieux', explain: '<b>Hermès</b>, aux sandales ailées, porte les messages des dieux.' },
  { a: '🌾 Déméter', b: 'Déesse des moissons', explain: '<b>Déméter</b> fait pousser le blé : les paysans la prient pour de bonnes récoltes.' },
];

export default {
  id: 'hgemc-h2', subject: 'hgemc', title: 'Histoire 2 – Récits fondateurs, croyances et citoyenneté en Méditerranée', short: 'Hist. 2',
  lessons: [
    {
      id: '6e-h2-cites-grecques', title: 'Le monde des cités grecques', icon: 'landmark', engine: 'mix', topic: 'Le monde des cités grecques',
      params: {
        parts: [
          { engine: 'map', params: { title: 'La Méditerranée antique', svg: MEDITERRANEE_SVG, viewBox: MAP_VIEWBOX, places: MED_PLACES, count: 4, r: 11 } },
          { engine: 'doc', params: { docs: GRECS_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: GRECS_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-h2-democratie', title: 'Athènes et la démocratie', icon: 'clipboard', engine: 'mix', topic: 'La démocratie athénienne',
      params: {
        parts: [
          { engine: 'sort', params: { bins: ATHENES_BINS, items: ATHENES_ITEMS, perRound: 6, prompt: 'Au Ve siècle av. J.-C., qui a le droit de voter à Athènes ?', questionPrompt: 'Cette personne peut-elle voter à l’Ecclésia d’Athènes au Ve siècle av. J.-C. ?' } },
          { engine: 'doc', params: { docs: DEMOCRATIE_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: DEMOCRATIE_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-h2-rome', title: 'Rome, du mythe à l\'histoire', icon: 'shield', engine: 'mix', topic: 'Rome, du mythe à l\'histoire',
      params: {
        parts: [
          { engine: 'order', params: { sequences: ROME_SEQUENCES, count: 2 } },
          { engine: 'doc', params: { docs: ROME_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: ROME_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-h2-hebreux', title: 'Le monothéisme juif', icon: 'file', engine: 'mix', topic: 'La naissance du monothéisme juif',
      params: {
        parts: [
          { engine: 'sort', params: { bins: RELIGION_BINS, items: RELIGION_ITEMS, perRound: 6, prompt: 'Un seul Dieu ou plusieurs dieux ? Range chaque carte !' } },
          { engine: 'doc', params: { docs: HEBREUX_DOCS, count: 1 } },
          { engine: 'quiz', params: { questions: HEBREUX_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-h2-reperes', title: 'Frise du Ier millénaire av. J.-C.', icon: 'clock', engine: 'mix', topic: 'Repères : le Ier millénaire av. J.-C.',
      params: {
        parts: [
          { engine: 'frise', params: { from: -1000, to: 100, step: 100, events: H2_EVENTS, count: 5 } },
          { engine: 'memory', params: { pairs: DIEUX_PAIRS, perGame: 5, prompt: 'Retrouve chaque dieu grec et son rôle' } },
        ],
      },
    },
    {
      id: '6e-h2-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Récits fondateurs, croyances et citoyenneté (révision)',
      params: {
        parts: [
          { engine: 'sort', params: { bins: ATHENES_BINS, items: ATHENES_ITEMS, perRound: 4, prompt: 'Au Ve siècle av. J.-C., qui a le droit de voter à Athènes ?', questionPrompt: 'Cette personne peut-elle voter à l’Ecclésia d’Athènes au Ve siècle av. J.-C. ?' } },
          { engine: 'frise', params: { from: -1000, to: 100, step: 100, events: H2_EVENTS, count: 3 } },
          { engine: 'quiz', params: { questions: [...GRECS_QUIZ, ...DEMOCRATIE_QUIZ, ...ROME_QUIZ, ...HEBREUX_QUIZ], count: 6 } },
        ],
      },
    },
  ],
};
