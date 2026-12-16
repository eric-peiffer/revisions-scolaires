import { chapter, lesson, question } from '../outils.js';

const matter = chapter('pc', 'pc-matiere', 'Matière : états, mélanges et transformations', 'Ch. 1', [
  lesson('pc-matiere-observer', 'Examiner des expériences sur la matière', 'flask', 'doc', {
    docs: [
      {
        title: 'Glace dans une boîte fermée',
        text: 'On pèse une boîte fermée et ses glaçons : 145 g. Dans la salle, la glace fond et on repèse la boîte, toujours fermée.',
        questions: [
          question('Quel changement d’état a lieu ?', 'Une fusion', ['Une solidification', 'Une liquéfaction'],
            'La fusion est le passage de l’état solide à l’état liquide.'),
          question('Que devrait indiquer la balance après la fonte ?', '145 g', ['Moins de 145 g', 'Plus de 145 g'],
            'Aucune matière n’entre ni ne sort de la boîte. Le changement d’état ne change pas la masse totale.'),
          question('Le volume est-il conservé lui aussi ?', 'Pas forcément : l’eau prend moins de place après la fonte',
            ['Oui, puisque la masse est conservée', 'Non : l’eau prend toujours plus de place quand elle fond'],
            'À masse égale, la glace occupe plus de place que l’eau liquide. Volume et masse sont deux grandeurs différentes.'),
          question('Dans le modèle des particules, que deviennent les molécules d’eau quand la glace fond ?', 'Elles restent des molécules d’eau mais peuvent se déplacer les unes par rapport aux autres',
            ['Elles disparaissent', 'Elles deviennent des molécules d’air'],
            'Un changement d’état modifie l’organisation et les mouvements des molécules, sans changer leur nature.'),
        ],
      },
      {
        title: 'Séparer le sable et le sel',
        text: 'On ajoute de l’eau à un mélange de sable et de sel. Après agitation, les grains de sel ne sont plus visibles, mais le sable se dépose au fond.',
        questions: [
          question('Qu’est devenu le sel ?', 'Il est dissous dans l’eau', ['Il a fondu', 'Il s’est évaporé'],
            'Les grains ne sont plus visibles, mais le sel est encore présent dans la solution.'),
          question('Quel est l’aspect du mélange avant de retirer le sable ?', 'Hétérogène', ['Homogène', 'C’est un corps pur'],
            'On distingue le sable et le liquide à l’œil nu : le mélange est hétérogène.'),
          question('Après filtration, comment récupérer le sel du liquide ?', 'Laisser l’eau s’évaporer',
            ['Repasser le liquide dans le même filtre', 'Ajouter encore de l’eau'],
            'Le sel dissous passe à travers le filtre avec l’eau. Quand l’eau s’évapore, le sel reste dans le récipient.'),
        ],
      },
    ],
  }),
  lesson('pc-matiere-transformer', 'Trier les transformations', 'shapes', 'sort', {
    prompt: 'Classe chaque observation d’après ce qui arrive à la matière.',
    bins: [
      { id: 'etat', label: 'Changement d’état' },
      { id: 'melange', label: 'Formation d’un mélange' },
      { id: 'chimique', label: 'Transformation chimique' },
    ],
    items: [
      { bin: 'etat', label: 'Des gouttes d’eau se forment sur un miroir froid.', explain: 'La vapeur d’eau passe de l’état gazeux à l’état liquide : c’est la liquéfaction.' },
      { bin: 'etat', label: 'Une flaque sèche au soleil.', explain: 'L’eau liquide se transforme en vapeur d’eau : c’est l’évaporation.' },
      { bin: 'melange', label: 'Du sucre se dissout dans une tasse de thé.', explain: 'Le sucre et le thé donnent un mélange homogène : on ne distingue plus les grains de sucre.' },
      { bin: 'melange', label: 'L’huile et l’eau forment deux couches au repos.', explain: 'On distingue les deux liquides : l’huile et l’eau ne sont pas miscibles.' },
      { bin: 'chimique', label: 'Une couche de rouille apparaît sur du fer humide.', explain: 'De nouvelles substances se forment lorsque le fer réagit avec le dioxygène en présence d’eau.' },
      { bin: 'chimique', label: 'Du vinaigre et du bicarbonate produisent un nouveau gaz.', explain: 'Du dioxyde de carbone se forme : l’apparition d’une nouvelle substance signale une transformation chimique.' },
    ],
    perRound: 6,
  }),
], 'Organisation et transformations de la matière : changements d’état, conservation de la masse, dissolution, séparation et apparition de nouvelles substances.');

const motion = chapter('pc', 'pc-mouvements', 'Décrire les mouvements et les interactions', 'Ch. 2', [
  lesson('pc-mouvements-decrire', 'Observer, mesurer et comparer', 'target', 'quiz', {
    count: 6,
    questions: [
      question('Assise dans un train en marche, Inès est immobile par rapport à quoi ?', 'Son siège', ['Le quai', 'Un arbre le long de la voie'],
        'Inès ne change pas de position par rapport au siège, mais elle change de position par rapport au quai. Il faut préciser l’objet de référence.'),
      question('Quelle trajectoire suit le bout d’une aiguille autour de l’axe d’une horloge ?', 'Une trajectoire circulaire', ['Une trajectoire rectiligne', 'Une suite de lignes droites'],
        'Le bout de l’aiguille reste à la même distance de l’axe et tourne autour de lui : il décrit un cercle.'),
      question('À intervalles de temps égaux, les positions d’une trottinette s’espacent de plus en plus. Que fait sa vitesse ?', 'Elle augmente',
        ['Elle reste constante', 'Elle diminue'],
        'La trottinette parcourt des distances de plus en plus grandes pendant des durées égales : elle accélère.'),
      question('Un coureur parcourt 60 m en 10 s. Quelle est sa vitesse moyenne ?', '6 m/s', ['60 m/s', '600 m/s'],
        'La vitesse moyenne est la distance divisée par la durée : 60 ÷ 10 = 6 mètres par seconde.'),
      question('Une bille en acier roule vers un aimant avant de le toucher. Quelle interaction observe-t-on ?', 'Une interaction à distance',
        ['Une interaction de contact avec l’aimant', 'Aucune interaction puisqu’il n’y a pas de contact'],
        'L’aimant attire la bille sans la toucher : leurs interactions magnétiques s’exercent à distance.'),
      question('Quand les patins d’un frein frottent sur une jante, quelle action ralentit la roue ?', 'L’action de contact des patins',
        ['Une attraction magnétique des patins', 'Une action de la gravité sur les patins uniquement'],
        'Les patins touchent la jante et le frottement s’oppose à son mouvement.'),
    ],
  }),
  lesson('pc-mouvements-protocoles', 'Construire une mesure de mouvement', 'clock', 'order', {
    sequences: [
      {
        title: 'Mesurer la vitesse moyenne d’un jouet roulant',
        steps: ['Mesurer la distance entre deux repères', 'Démarrer le chronomètre au premier repère', 'Arrêter le chronomètre au second repère', 'Diviser la distance par la durée'],
        explain: 'Les deux repères délimitent la distance correspondant exactement à la durée mesurée.',
      },
      {
        title: 'Décrire une trajectoire à partir d’une vidéo',
        steps: ['Fixer la caméra face au trajet', 'Filmer le déplacement', 'Relever les positions successives d’un même point du mobile', 'Décrire la ligne dessinée par l’ensemble des points'],
        explain: 'La trajectoire est l’ensemble des positions successives d’un point de l’objet, observées ici par rapport à la caméra fixe.',
      },
    ],
  }),
], 'Mouvements et interactions : référentiel, trajectoire, vitesse moyenne et actions de contact ou à distance.');

const circuit = `<svg viewBox="0 0 220 96" width="220" height="96" role="img" aria-label="Circuit en boucle avec une pile, une lampe et un interrupteur ouvert">
  <g fill="none" stroke="currentColor" stroke-width="2.5">
    <path d="M92 20H32V76H92 M111 76H188V60 M188 36V20H138 M92 20l37 -12 M92 62v28 M111 68v16"/>
    <circle cx="92" cy="20" r="2"/><circle cx="138" cy="20" r="2"/>
    <circle cx="188" cy="48" r="12"/>
    <path d="m180 40 16 16m0-16-16 16"/>
  </g>
</svg>`;

const energy = chapter('pc', 'pc-energie', 'Énergie et circuits électriques', 'Ch. 3', [
  lesson('pc-energie-circuits', 'Faire fonctionner un circuit simple', 'bolt', 'quiz', {
    count: 6,
    questions: [
      question('La lampe du circuit ci-dessous est éteinte. Que faut-il faire pour l’allumer ?', 'Fermer l’interrupteur',
        ['Ouvrir davantage l’interrupteur', 'Débrancher un fil de la pile'],
        'L’interrupteur est ouvert : il manque une liaison sur la boucle. Le fermer permet au courant de circuler.', circuit),
      question('Comment appelle-t-on un montage avec une seule boucle où se suivent deux lampes et une pile ?', 'Un circuit en série',
        ['Un circuit en dérivation', 'Un circuit ouvert'],
        'Dans un circuit en série, les composants appartiennent à une seule et même boucle.'),
      question('Deux lampes sont branchées en dérivation, une sur chaque branche. Que se passe-t-il si on dévisse l’une ?', 'L’autre peut rester allumée',
        ['L’autre s’éteint forcément', 'La pile cesse forcément de fonctionner'],
        'La branche de l’autre lampe forme encore une boucle fermée avec le générateur.'),
      question('Quel matériau peut fermer une boucle dans un circuit à pile utilisé en classe ?', 'Une lame de cuivre',
        ['Une règle en plastique', 'Une bande de papier sec'],
        'Le cuivre est conducteur. Dans ces essais, le plastique et le papier sec sont isolants.'),
      question('Pourquoi ne faut-il pas relier directement les deux bornes d’une pile par un fil ?', 'Cela crée un court-circuit et peut provoquer un échauffement',
        ['Cela recharge la pile trop vite', 'Cela supprime toute circulation du courant dans le fil'],
        'Le courant peut devenir très important dans le fil et échauffer le fil ou la pile.'),
      question('Que devient une partie de l’énergie reçue par une ampoule allumée ?', 'Elle est transférée sous forme de lumière et de chaleur',
        ['Elle disparaît entièrement', 'Elle reste toute stockée dans les fils'],
        'Une lampe reçoit de l’énergie électriquement ; elle en transfère à son environnement par rayonnement lumineux et par chauffage.'),
    ],
  }),
  lesson('pc-energie-conversions', 'Identifier les formes d’énergie', 'bulb', 'sort', {
    prompt: 'Repère la forme d’énergie principalement recherchée en sortie dans chaque situation.',
    bins: [
      { id: 'lumiere', label: 'Lumineuse' },
      { id: 'thermique', label: 'Thermique' },
      { id: 'mouvement', label: 'De mouvement' },
      { id: 'electrique', label: 'Électrique' },
    ],
    items: [
      { bin: 'lumiere', label: 'Une lampe de poche permet de voir le chemin.', explain: 'La lampe produit de la lumière ; elle peut aussi chauffer.' },
      { bin: 'thermique', label: 'Un radiateur réchauffe une pièce.', explain: 'Le radiateur transfère surtout de l’énergie thermique à la pièce.' },
      { bin: 'mouvement', label: 'Un moteur électrique fait tourner une hélice.', explain: 'Le moteur convertit l’énergie reçue électriquement en énergie de mouvement, entre autres.' },
      { bin: 'electrique', label: 'Un panneau photovoltaïque alimente une petite radio.', explain: 'Le panneau permet un transfert électrique à partir de l’énergie reçue de la lumière du Soleil.' },
      { bin: 'thermique', label: 'Une bouilloire fait chauffer de l’eau.', explain: 'L’énergie reçue électriquement permet de chauffer l’eau : son énergie thermique augmente.' },
      { bin: 'electrique', label: 'Une dynamo de vélo alimente le phare.', explain: 'L’alternateur du vélo convertit une partie de l’énergie de mouvement en énergie transférée électriquement au phare.' },
    ],
    perRound: 6,
  }),
], 'L’énergie et ses conversions : sources et formes d’énergie, circuits simples en série ou en dérivation, conducteurs et sécurité.');

const signals = chapter('pc', 'pc-signaux', 'Lumière, son et information', 'Ch. 4', [
  lesson('pc-signaux-propager', 'Suivre la lumière et le son', 'sound', 'quiz', {
    count: 6,
    questions: [
      question('Dans quel milieu le son ne peut-il pas se propager ?', 'Dans le vide', ['Dans l’air', 'Dans l’eau'],
        'Le son est transmis par des vibrations : il a besoin de matière pour se propager.'),
      question('Quel phénomène permet pourtant de voir le Soleil à travers l’espace presque vide ?', 'La propagation de la lumière dans le vide',
        ['La propagation du son dans le vide', 'La présence d’air entre le Soleil et la Terre'],
        'La lumière peut traverser le vide, contrairement au son.'),
      question('Pourquoi un carton opaque placé entre une lampe et un écran crée-t-il une ombre ?', 'Il bloque une partie de la lumière qui avance en ligne droite dans l’air',
        ['Il aspire la lumière déjà sur l’écran', 'Il transforme toute la lumière en son'],
        'En air homogène, la lumière se propage en ligne droite. Le carton empêche une partie des rayons d’atteindre l’écran.'),
      question('Pourquoi voit-on un cahier non lumineux dans une salle éclairée ?', 'Le cahier diffuse une partie de la lumière reçue vers nos yeux',
        ['Nos yeux envoient de la lumière vers le cahier', 'Le cahier produit sa propre lumière comme une lampe'],
        'Pour être vu, un objet doit envoyer de la lumière vers l’œil : le cahier en reçoit de la lampe et en diffuse une partie.'),
      question('Quel signal transmet l’information « porte fermée » lorsque seul un voyant rouge s’allume ?', 'Un signal lumineux',
        ['Un signal sonore', 'Une vibration du sol'],
        'L’œil reçoit le signal du voyant. La couleur a une signification définie par le dispositif.'),
      question('On voit l’éclair avant d’entendre le tonnerre. Pourquoi ?', 'La lumière se propage plus vite que le son dans l’air',
        ['Le son se propage plus vite que la lumière', 'L’oreille est incapable de recevoir un son quand il fait jour'],
        'Le flash et le bruit sont produits par la décharge électrique. La lumière arrive beaucoup plus vite que le son.'),
    ],
  }),
  lesson('pc-signaux-transmettre', 'Reconstituer la transmission', 'arrow', 'order', {
    sequences: [
      {
        title: 'De la cloche à l’oreille',
        steps: ['Le marteau frappe la cloche', 'La cloche se met à vibrer', 'La vibration se propage dans l’air', 'L’onde sonore atteint le tympan'],
        explain: 'La cloche est l’émetteur ; l’air transmet le signal jusqu’à l’oreille, qui le reçoit.',
      },
      {
        title: 'Lire un message imprimé sur une affiche éclairée',
        steps: ['La lampe émet de la lumière', 'La lumière atteint l’affiche', 'L’affiche diffuse la lumière vers le lecteur', 'Le lecteur reçoit la lumière par ses yeux'],
        explain: 'L’affiche diffuse la lumière et le lecteur peut ainsi lire l’information écrite.',
      },
    ],
  }),
], 'Des signaux pour observer et communiquer : émission, propagation, réception et information.');

export default [matter, motion, energy, signals];
