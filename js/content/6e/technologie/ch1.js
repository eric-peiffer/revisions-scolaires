// Sciences et technologie – Réinvestissement des acquis du cours moyen en 6e.

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });

const USES = {
  prompt: 'Est-ce le besoin de la personne, le service rendu par l’objet ou la solution choisie ?',
  bins: [
    { id: 'need', label: 'Besoin', desc: 'Ce dont la personne a besoin', icon: '🙋' },
    { id: 'use', label: 'Fonction d’usage', desc: 'Le service rendu par l’objet', icon: '🎯' },
    { id: 'solution', label: 'Solution technique', desc: 'Un moyen choisi pour faire fonctionner l’objet', icon: '🔧' },
  ],
  items: [
    { label: 'Nina a soif pendant sa sortie.', bin: 'need', explain: 'Nina a besoin de boire. Elle pourrait utiliser une gourde, une fontaine ou un verre.' },
    { label: 'La gourde permet de transporter de l’eau.', bin: 'use', explain: 'Transporter de l’eau décrit le service que rend la gourde, quelle que soit sa forme.' },
    { label: 'La gourde ferme avec un bouchon à vis.', bin: 'solution', explain: 'Le bouchon à vis est un moyen de fermer la gourde. Un autre modèle peut utiliser un clapet.' },
    { label: 'Tom ne veut pas se mouiller en attendant le bus sous la pluie.', bin: 'need', explain: 'Rester au sec est le besoin de Tom. Un parapluie ou un abri pourrait y répondre.' },
    { label: 'L’abri de bus protège les personnes de la pluie.', bin: 'use', explain: 'Protéger les voyageurs est un service rendu par l’abri.' },
    { label: 'Le toit de l’abri est fait de plaques inclinées.', bin: 'solution', explain: 'La pente des plaques est un choix de construction : elle aide l’eau à s’écouler.' },
    { label: 'Aya veut lire le soir sans réveiller les autres.', bin: 'need', explain: 'C’est la situation d’Aya qui fait apparaître le besoin. Plusieurs objets peuvent lui apporter de la lumière.' },
    { label: 'La liseuse éclaire les pages du livre.', bin: 'use', explain: 'Éclairer les pages dit à quoi sert la lampe de lecture.' },
    { label: 'La lampe se fixe au livre avec une pince à ressort.', bin: 'solution', explain: 'La pince à ressort est une façon de maintenir la lampe sur le livre.' },
    { label: 'Sami veut traverser la rivière sans entrer dans l’eau.', bin: 'need', explain: 'Le besoin de Sami est de franchir la rivière au sec.' },
    { label: 'La passerelle permet aux piétons de franchir la rivière.', bin: 'use', explain: 'Faire passer les piétons d’une rive à l’autre est le service rendu.' },
    { label: 'Le tablier de la passerelle est soutenu par deux poutres.', bin: 'solution', explain: 'Les poutres sont les pièces choisies pour soutenir le tablier, la partie sur laquelle on marche.' },
    { label: 'Inès doit emporter ses cahiers en gardant les mains libres.', bin: 'need', explain: 'Le besoin concerne Inès et ce qu’elle veut pouvoir faire.' },
    { label: 'Le sac à dos transporte les affaires de l’élève.', bin: 'use', explain: 'Transporter les affaires est un service rendu par le sac.' },
    { label: 'Le sac se porte avec deux bretelles réglables.', bin: 'solution', explain: 'Les bretelles réglables sont un moyen de porter le sac en l’ajustant à son dos.' },
  ],
};

const WORKING = [
  Q('Sur un vélo, quelle pièce entraîne la roue arrière quand on pédale ?', ['La chaîne', 'Le câble de frein', 'La béquille'],
    'La chaîne transmet le mouvement des pédales à la roue arrière. Le câble de frein sert à ralentir.'),
  Q('Pour ralentir, un vélo peut utiliser des patins sur la jante ou des plaquettes sur un disque. Qu’est-ce qui change ?', ['La solution technique', 'La fonction « ralentir »', 'Le besoin de se déplacer'],
    'Les deux systèmes permettent de ralentir. Les pièces et l’endroit où elles frottent sont différents.'),
  Q('À quoi servent les engrenages d’une essoreuse à salade à manivelle ?', ['À transmettre la rotation au panier', 'À retenir l’eau au fond du bol', 'À accrocher le couvercle au bol'],
    'Les roues dentées transmettent la rotation de la manivelle au panier. Le bol recueille l’eau.'),
  Q('Le dossier d’une chaise de bureau s’incline quand on actionne un levier. Quelle est la fonction du levier ?', ['Commander le réglage de l’inclinaison', 'Maintenir les roulettes sur le sol', 'Soutenir le dos pendant l’assise'],
    'Le dossier soutient le dos ; le levier sert ici à déclencher son réglage.'),
  Q('Pourquoi le bord d’un couvercle contient-il parfois un joint souple ?', ['Pour empêcher le liquide de passer entre le couvercle et le récipient', 'Pour que le couvercle tourne avec moins de frottement', 'Pour protéger la base du récipient contre les chocs'],
    'Le joint s’écrase légèrement à la fermeture et comble le petit espace où le liquide pourrait passer.'),
  Q('Le ressort d’une pince à linge appuie sur ses deux branches. Quelle fonction remplit-il ?', ['Maintenir les mâchoires serrées sur le linge', 'Maintenir les mâchoires ouvertes au repos', 'Modifier la taille des branches selon le linge'],
    'Quand tu relâches la pince, le ressort rapproche les mâchoires et maintient le linge sur le fil.'),
  Q('Une montre est vendue en bleu et en vert. Quel choix dépend surtout des goûts de l’acheteur ?', ['La couleur du bracelet', 'La lisibilité de l’heure', 'La tenue de la boucle'],
    'La couleur peut donner envie d’acheter un modèle : elle participe à la <b>fonction d’estime</b>. Lire l’heure et bien fixer la montre sont des services à assurer.'),
  Q('Dans un moulin à café électrique, quelle pièce convertit l’énergie électrique en mouvement pour entraîner les lames ?', ['Le moteur', 'L’interrupteur', 'Le bac à café'],
    'Le moteur convertit l’énergie électrique en mouvement. L’interrupteur commande la mise en marche et le bac recueille le café moulu.'),
  Q('Quelle pièce d’un aspirateur retient les poussières fines sans bloquer tout le passage de l’air ?', ['Le filtre', 'Le moteur', 'Le tuyau'],
    'Le tuyau guide l’air et le moteur participe à l’aspiration. Le filtre laisse passer l’air et retient les poussières.'),
  Q('Dans une lampe de bureau orientable, à quoi sert l’articulation du bras ?', ['À diriger la lumière vers la zone de travail', 'À produire la lumière', 'À mettre la lampe sous tension'],
    'L’articulation permet de changer l’orientation du bras. C’est la source lumineuse qui produit la lumière.'),
  Q('Dans une porte vitrée, quel choix permet de laisser passer la lumière tout en fermant le passage ?', ['Un panneau de verre transparent', 'Un panneau de bois clair', 'Une tôle d’aluminium polie'],
    'Le verre transparent laisse passer une grande partie de la lumière. Un panneau de bois ou de métal, même clair ou brillant, reste opaque.'),
  Q('Une sonnette sans fil est composée d’un bouton extérieur et d’un boîtier qui sonne. À quoi sert le bouton ?', ['À déclencher l’envoi de l’information vers le boîtier', 'À amplifier la sonnerie dans la maison', 'À alimenter le haut-parleur en énergie depuis l’extérieur'],
    'Appuyer sur le bouton commande l’envoi d’un signal ; le boîtier le reçoit et produit le son.'),
  Q('Une règle et un mètre ruban servent à mesurer des longueurs. Quel avantage le ruban souple a-t-il ?', ['Il peut épouser le contour d’un objet rond', 'Il permet de tracer plus facilement une ligne droite', 'Il donne toujours une mesure plus précise'],
    'La souplesse est une propriété utile quand il faut suivre le contour d’un objet, par exemple pour mesurer un tour de taille.'),
  Q('Un sac isotherme garde un goûter frais plus longtemps. Quelle fonction remplit sa paroi isolante ?', ['Ralentir les échanges de chaleur avec l’extérieur', 'Refroidir activement le goûter comme un réfrigérateur', 'Bloquer les chocs sans effet sur la température'],
    'La paroi isolante ralentit l’entrée de chaleur. Elle ne produit pas de froid.'),
  Q('L’essuie-glace a pour fonction de dégager le pare-brise. Quelle pièce réalise directement cette action ?', ['Le balai de caoutchouc', 'La commande au volant', 'Le moteur électrique'],
    'La commande donne l’ordre, le moteur crée le mouvement et le balai pousse l’eau en frottant sur la vitre.'),
];

const EVOLUTION = [
  {
    title: 'Éclairer au fil du temps',
    text: 'Une lampe à huile brûle du combustible et demande de surveiller la flamme. Une lampe électrique à filament ne brûle pas d’huile. Pour un même éclairage, une lampe à LED consomme généralement moins d’électricité qu’une lampe à filament.',
    questions: [
      Q('Quel service ces trois objets rendent-ils ?', ['Éclairer', 'Chauffer une pièce', 'Signaler automatiquement la tombée de la nuit'],
        'Les trois lampes donnent de la lumière, avec des solutions techniques différentes.'),
      Q('Qu’est-ce qui change en passant de la lampe à huile à la lampe à filament ?', ['La manière d’obtenir la lumière', 'Le besoin de voir dans l’obscurité', 'La nécessité d’orienter la lumière vers ce qu’on veut voir'],
        'La lampe à huile utilise une flamme ; la lampe à filament transforme de l’énergie électrique en lumière et en chaleur.'),
      Q('Pourquoi compare-t-on LED et filament pour un même éclairage ?', ['Pour comparer l’énergie utilisée à service égal', 'Pour s’assurer que les deux lampes ont la même forme', 'Pour connaître le coût de fabrication de chacune'],
        'Si les deux éclairent autant, celle qui consomme moins fournit le même service avec moins d’énergie à l’usage.'),
    ],
  },
  {
    title: 'Communiquer à distance',
    text: 'Pour contacter une personne éloignée, on peut lui envoyer une lettre, l’appeler avec un téléphone fixe ou lui envoyer un message avec un téléphone mobile. Le téléphone fixe est relié à un lieu d’installation ; le mobile peut être emporté dans les zones où il capte le réseau.',
    questions: [
      Q('Pour quel besoin compare-t-on ces moyens ?', ['Communiquer à distance', 'Se repérer lors d’un trajet', 'Garder uniquement une trace écrite'],
        'La voix et l’écrit sont deux manières de communiquer avec une personne éloignée.'),
      Q('Quel nouvel usage le mobile facilite-t-il par rapport au téléphone fixe ?', ['Appeler en déplacement', 'Appeler une personne éloignée pour la première fois', 'Entendre la voix lors d’un appel'],
        'On pouvait déjà entendre la voix à distance avec le fixe. Le mobile permet de le faire depuis différents endroits couverts par le réseau.'),
      Q('Que faut-il pour envoyer un message avec le téléphone dans les conditions décrites ?', ['Que le mobile capte le réseau', 'Qu’il se trouve à côté d’un téléphone fixe', 'Que les deux personnes soient au même endroit'],
        'Sans connexion au réseau, le message ne peut pas être transmis par ce réseau.'),
    ],
  },
  {
    title: 'Deux vélos pour un trajet en côte',
    text: 'Le vélo classique avance grâce à l’effort du cycliste. Sur le vélo à assistance électrique, le cycliste pédale aussi, et un moteur alimenté par une batterie l’aide. La batterie doit être rechargée et demande des matières premières à la fabrication.',
    questions: [
      Q('Quel avantage de l’assistance apparaît dans une côte ?', ['Elle peut réduire l’effort de pédalage', 'Elle remplace les freins en descente', 'Elle évite d’avoir besoin de pédaler sur ce vélo'],
        'Le moteur aide le cycliste pendant qu’il pédale.'),
      Q('Quel effet lié à la fabrication distingue le modèle avec assistance ?', ['Il faut notamment produire une batterie', 'Il faut produire un cadre uniquement pour ce modèle', 'Il faut fabriquer des pneus seulement pour ce modèle'],
        'Les deux vélos utilisent un cadre et des pneus. La batterie de l’assistance utilise des matières et de l’énergie supplémentaires.'),
      Q('Pourquoi ne peut-on pas juger l’impact d’un vélo uniquement pendant un trajet ?', ['Il faut aussi regarder sa fabrication, son entretien et sa fin de vie', 'Un trajet donne déjà le bilan de fabrication de toutes les pièces', 'L’impact dépend surtout du nombre de kilomètres annoncés par le vendeur'],
        'Observer tout le <b>cycle de vie</b> évite d’oublier des effets qui se produisent avant et après l’utilisation.'),
    ],
  },
  {
    title: 'Récupérer l’eau de pluie au jardin',
    text: 'Pour arroser son jardin, une école récupère l’eau du toit dans une cuve fermée. Un filtre retient les feuilles à l’entrée. Quand la cuve est pleine, le trop-plein conduit l’excès d’eau vers une zone où elle peut s’infiltrer.',
    questions: [
      Q('Quel effet la cuve peut-elle avoir sur la consommation d’eau du robinet ?', ['Réduire la quantité d’eau du robinet utilisée pour arroser', 'Augmenter la quantité d’eau potable produite par le toit', 'Supprimer le besoin d’eau des plantes quand il fait chaud'],
        'Chaque arrosage avec l’eau stockée peut remplacer un arrosage à l’eau du robinet. Cette eau de pluie n’est pas pour autant potable.'),
      Q('Quel est le rôle du filtre placé à l’entrée de la cuve ?', ['Retenir des débris avant qu’ils n’entrent dans la cuve', 'Évacuer le surplus lorsque la cuve est pleine', 'Transformer l’eau de pluie en eau potable'],
        'Le filtre retient les feuilles. Le trop-plein évacue l’excès d’eau : ces pièces ne remplissent pas la même fonction.'),
      Q('Que faut-il comparer pour savoir si la cuve couvre les besoins d’arrosage en été ?', ['Le volume d’eau disponible et celui nécessaire au jardin', 'La surface du toit et la couleur de la cuve', 'Le diamètre du trop-plein et la taille des feuilles'],
        'Le stockage ne crée pas d’eau. Si les réserves sont inférieures aux besoins, il faudra un complément ou réduire l’arrosage.'),
    ],
  },
  {
    title: 'Mieux entendre au musée',
    text: 'Un musée propose un audioguide avec un casque. Ses visiteurs peuvent régler le volume et choisir une langue. Pour les personnes qui ne peuvent pas entendre l’enregistrement, un texte reprend les mêmes explications.',
    questions: [
      Q('Quel besoin ces deux supports aident-ils à satisfaire ?', ['Comprendre les œuvres exposées', 'Éclairer les œuvres dans les vitrines', 'Identifier les visiteurs à l’entrée'],
        'Le texte et l’audioguide transmettent les explications par des moyens différents.'),
      Q('Quel choix facilite directement l’accès au contenu pour une personne sourde ?', ['Proposer les mêmes explications à l’écrit', 'Augmenter le nombre de casques disponibles', 'Ajouter une langue à l’enregistrement sonore'],
        'Le texte permet de lire les explications sans avoir à entendre le son.'),
      Q('Quelle évolution aiderait une personne qui ne parvient pas à lire les petits caractères du support écrit ?', ['Proposer aussi un texte en gros caractères', 'Réduire le volume du casque', 'Rendre le boîtier de l’audioguide plus léger'],
        'La taille des caractères est une solution sur laquelle on peut agir pour améliorer l’accessibilité du texte.'),
    ],
  },
];

export default {
  id: '6e-tech-ch1', subject: 'technologie', title: 'Chapitre 1 – Objets techniques : des acquis à réinvestir', short: 'Ch. 1',
  lessons: [
    { id: '6e-tech-besoins', title: 'Besoins, fonctions et solutions', icon: 'target', engine: 'sort', topic: 'Besoins et fonctions',
      params: { ...USES, perRound: 6 } },
    { id: '6e-tech-fonctionnement', title: 'Comment ça fonctionne ?', icon: 'settings', engine: 'quiz', topic: 'Fonctionnement des objets',
      params: { questions: WORKING, count: 6 } },
    { id: '6e-tech-evolutions', title: 'Des objets qui évoluent', icon: 'bulb', engine: 'doc', topic: 'Évolution et impacts des objets',
      params: { docs: EVOLUTION, count: 2 } },
    { id: '6e-tech-defi-objets', title: 'Défi du chapitre', icon: 'trophy', boss: true, engine: 'mix', topic: 'Objets techniques et société',
      params: { parts: [
        { engine: 'sort', params: { ...USES, perRound: 4, topic: 'Besoins et fonctions' } },
        { engine: 'quiz', params: { questions: WORKING, count: 4, topic: 'Fonctionnement des objets' } },
        { engine: 'doc', params: { docs: EVOLUTION, count: 1, topic: 'Évolution et impacts des objets' } },
      ] } },
  ],
};
