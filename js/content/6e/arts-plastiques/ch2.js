// Cycle 3: les fabrications et la relation entre l’objet et l’espace.
import { mcq } from '../../../engines/util.js';

const volumeTopic = 'Fabriquer en deux ou trois dimensions';
const projectTopic = 'Transformer un objet et construire dans l’espace';
const worksTopic = 'Observer une sculpture, un objet ou une installation';
const workQuestion = (prompt, correct, wrong, explain) =>
  mcq(worksTopic, prompt, correct, wrong, explain);

const volumes = {
  prompt: 'Comment la fabrication occupe-t-elle l’espace ?',
  questionPrompt: 'La fabrication reste-t-elle à plat, ressort-elle d’un fond ou peut-on en voir plusieurs côtés sans fond imposé ?',
  bins: [
    { id: 'flat', label: 'À plat', desc: 'Sans volume recherché.' },
    { id: 'relief', label: 'En relief', desc: 'Les formes ressortent d’un fond.' },
    { id: 'round', label: 'Volume autonome', desc: 'Pas de fond imposé ; on peut regarder plusieurs côtés.' },
  ],
  items: [
    { label: 'Une cabane dessinée au crayon sur un plan.', bin: 'flat', explain: 'Le dessin de la cabane est à plat. Il peut représenter un volume sans être lui-même un volume.' },
    { label: 'Un visage dont les traits ressortent d’une plaque d’argile.', bin: 'relief', explain: 'Le visage avance par rapport à la plaque, qui reste le fond du relief.' },
    { label: 'Une chouette de terre posée sur une table et visible tout autour.', bin: 'round', explain: 'Tu peux voir le dos, les côtés et l’avant de cette sculpture : elle n’est pas attachée à un fond.' },
    { label: 'Des aplats de couleur peints sur un papier lisse.', bin: 'flat', explain: 'Les couleurs s’étendent à la surface ; aucun volume n’est recherché.' },
    { label: 'Des arêtes métalliques qui dessinent un cube vide suspendu.', bin: 'round', explain: 'Même si l’intérieur est vide, les arêtes dessinent un volume qu’on peut regarder de plusieurs côtés.' },
    { label: 'Des vagues sculptées à la surface d’une porte en bois.', bin: 'relief', explain: 'Les vagues se détachent de la surface de la porte, qui sert de fond.' },
    { label: 'Un animal fait de morceaux de carton emboîtés, posé sur quatre pattes.', bin: 'round', explain: 'Les morceaux sont assemblés pour produire un objet qui tient sans mur de fond.' },
    { label: 'Une ombre de bateau projetée sur un écran lisse.', bin: 'flat', explain: 'L’ombre se dessine sur la surface de l’écran ; elle ne sort pas comme le ferait un vrai bateau.' },
    { label: 'Des cordelettes épaisses collées sur une planche composent une montagne.', bin: 'relief', explain: 'Tu peux suivre les cordelettes du doigt en sentant qu’elles ressortent du fond.' },
    { label: 'Une photographie imprimée qui donne l’illusion d’un tunnel profond.', bin: 'flat', explain: 'La profondeur est représentée ; l’image imprimée reste à plat.' },
    { label: 'Un avion en papier plié suspendu par un fil.', bin: 'round', explain: 'Le fil le soutient, mais il n’impose pas de fond : on peut voir le dessous, les ailes et le dos.' },
    { label: 'Dans une scène fixée au mur, la coque d’un bateau ressort du panneau.', bin: 'relief', explain: 'La coque avance vers toi, mais elle reste rattachée au panneau du fond.' },
    { label: 'Une empreinte encrée de feuille, imprimée sur un cahier.', bin: 'flat', explain: 'Les nervures laissent des lignes d’encre sur la page, sans former un objet en volume.' },
    { label: 'Un assemblage de cintres qui tient debout sur ses propres pieds.', bin: 'round', explain: 'L’assemblage occupe un espace visible de tous côtés. Ses trous en font partie.' },
    { label: 'Des lettres épaisses qui sortent du fond d’une plaque sculptée.', bin: 'relief', explain: 'Les lettres sont visibles et saillantes, mais on ne peut pas faire le tour de chacune : elles restent liées à la plaque.' },
  ],
  perRound: 5,
};

const projects = [
  { title: 'Faire d’une boîte un théâtre de papier', steps: ['Repérer sur la boîte la face qui fera le devant du théâtre', 'Ouvrir cette face en découpant une fenêtre', 'Fixer les rideaux sur les bords de la fenêtre'], explain: 'La fenêtre ouverte donne un cadre au spectacle ; ses bords servent ensuite à accrocher les rideaux.' },
  { title: 'Construire une ville dont les ombres font partie de l’œuvre', steps: ['Assembler des immeubles de carton bien stables', 'Déplacer la lampe autour des immeubles pour essayer leurs ombres', 'Fixer la position où les ombres prolongent le mieux la ville'], explain: 'Les formes sont prêtes avant l’essai. L’orientation de la lumière transforme leur prolongement sur la table.' },
  { title: 'Assembler deux silhouettes avec des fentes', steps: ['Tracer sur les cartons où les silhouettes se croiseront', 'Découper les fentes aux endroits tracés', 'Emboîter les fentes pour que les silhouettes se soutiennent'], explain: 'Le tracé guide la découpe. L’emboîtement peut faire tenir deux parties sans colle.' },
  { title: 'Équilibrer un mobile sans déplacer ses formes sur la baguette', steps: ['Suspendre la baguette déjà chargée par le milieu', 'Repérer quel côté penche quand la baguette est libre', 'Rapprocher le point de suspension du côté qui penche'], explain: 'Le côté qui penche entraîne la baguette. Rapprocher le point de suspension de ce côté réduit son effet de levier.' },
  { title: 'Fabriquer un masque adapté à un visage', steps: ['Comparer le patron au visage pour marquer la place des yeux', 'Découper les ouvertures selon ces marques', 'Essayer le masque et vérifier qu’on voit par les ouvertures'], explain: 'La forme de l’objet et la place des trous dépendent de la personne qui va le porter.' },
  { title: 'Placer un volume à une hauteur qui change la lecture', steps: ['Fabriquer une forme avec un détail différent sous sa base', 'Comparer ce qu’on voit de la forme sur un socle bas et un socle haut', 'Choisir la hauteur qui laisse apparaître le détail du dessous'], explain: 'Un socle plus haut peut donner accès à un point de vue qu’on n’a pas quand l’objet est au sol.' },
  { title: 'Faire dialoguer une installation avec le passage de la porte', steps: ['Observer par où les élèves entrent dans la salle', 'Essayer plusieurs positions des formes en gardant ce passage libre', 'Garder la position qui se découvre le mieux dès l’entrée'], explain: 'Ici, l’endroit d’où le public voit d’abord l’installation aide à choisir comment l’organiser.' },
  { title: 'Multiplier une forme par moulage', steps: ['Presser une coquille dans l’argile pour prendre son empreinte', 'Retirer la coquille pour laisser le creux du moule libre', 'Remplir le creux de pâte à modeler puis retirer la forme obtenue'], explain: 'Le creux garde la trace de la forme. Lorsqu’on le remplit, on retrouve un relief.' },
  { title: 'Construire un volume par pliage', steps: ['Tracer le patron du cube et ses languettes', 'Découper son contour puis plier sur les lignes intérieures', 'Coller les languettes pour fermer le cube'], explain: 'Le patron est à plat. Les plis rapprochent les faces et les languettes les maintiennent ensemble.' },
  { title: 'Réunir des objets trouvés en forme d’animal', steps: ['Chercher des objets dont la forme rappelle un corps, une tête et des pattes', 'Tester plusieurs assemblages libres avec les objets retenus', 'Fixer l’assemblage dont la silhouette rappelle le mieux l’animal'], explain: 'Un même objet peut tenir des rôles différents selon sa place. L’essai aide à choisir avant de fixer.' },
  { title: 'Créer une sculpture dont le trou cadre un détail de la cour', steps: ['Choisir le détail que le public doit voir à travers le trou', 'À la place du public, déplacer la sculpture jusqu’à ce que le détail apparaisse dans le trou', 'Marquer la place choisie pour la sculpture et celle du regard'], explain: 'Le trou joue le rôle d’un cadre. L’effet dépend du lien entre la sculpture, la cour et le point de vue.' },
  { title: 'Photographier l’ombre d’une sculpture faite de fils', steps: ['Tendre un écran clair derrière le volume de fils', 'Déplacer la lampe allumée jusqu’à centrer l’ombre sur l’écran tendu', 'Cadrer et photographier le dessin d’ombre obtenu'], explain: 'Le volume et la lampe produisent une image à plat sur l’écran ; c’est cette image que tu photographies.' },
  { title: 'Créer une sculpture à partir d’une plaque à modeler', steps: ['Rouler la terre pour obtenir une plaque', 'Découper la silhouette dans cette plaque', 'Courber la silhouette découpée pour lui donner du volume'], explain: 'La surface plane devient une forme dans l’espace quand on la courbe.' },
  { title: 'Faire voir un gobelet sous trois angles', steps: ['Placer le gobelet sur un socle au milieu de l’espace', 'Photographier sa silhouette de profil, de dessus et de biais', 'Accrocher côte à côte les vues prises pour comparer les formes'], explain: 'Un même volume peut donner des images très différentes quand on change de point de vue.' },
  { title: 'Réaliser un assemblage qui tient sans colle', steps: ['Poser une pierre plate sur une base large', 'Tester l’équilibre des deux éléments superposés', 'Ajouter le dernier élément près de leur centre une fois l’ensemble stable'], explain: 'On vérifie que les masses se soutiennent avant de monter plus haut. Une base large aide à éviter la bascule.' },
];

const works = [
  {
    title: 'Victoire de Samothrace',
    // https://collections.louvre.fr/ark:/53355/cl010252531
    source: 'Musée du Louvre — notice Ma 2369 (description adaptée).',
    text: 'Cette sculpture grecque du début du IIᵉ siècle avant notre ère représente Niké, déesse de la Victoire. La figure en marbre, aujourd’hui sans tête, ouvre ses ailes au-dessus d’une base en forme d’avant de navire. Les plis du vêtement suivent les jambes puis se déploient vers l’arrière.',
    questions: [
      workQuestion('Quel élément transforme la base en partie du récit ?', 'Sa forme d’avant de navire', ['La présence de marbre', 'Le fait qu’elle porte une figure'], 'La base soutient la figure et représente aussi un navire. Sa forme nous donne un indice sur la scène.'),
      workQuestion('Quel détail permet le mieux de proposer que la figure est exposée au vent ?', 'Des plis plaqués sur les jambes puis tirés vers l’arrière', ['Les dimensions du socle au sol', 'L’absence actuelle de la tête'], 'Les directions des plis font penser à un tissu poussé par l’air, même si le marbre reste immobile.'),
      workQuestion('Quel déplacement aide à mieux voir les ailes dans l’espace ?', 'Comparer la vue de face et une vue de côté', ['Reculer tout droit sans changer de direction', 'Se rapprocher uniquement de la base'], 'En changeant de côté, on découvre quelles parties avancent ou reculent par rapport au corps.'),
      workQuestion('Quel indice permet d’affirmer que la figure est sculptée en volume ?', 'Les ailes, le corps et le vêtement occupent plusieurs profondeurs', ['La figure a la même teinte claire en plusieurs endroits', 'L’œuvre date de l’Antiquité'], 'Une statue occupe l’espace. Les différentes parties ne sont pas simplement dessinées sur un fond.'),
      workQuestion('Que peut-on affirmer à partir de la notice sur l’absence de la tête ?', 'La tête manque dans l’état actuel de l’œuvre', ['L’artiste avait choisi de ne pas faire de tête', 'La sculpture avait à l’origine une tête en bois'], 'On peut décrire l’état actuel sans inventer ce qui l’a causé.'),
    ],
  },
  {
    title: 'Fontaine, Marcel Duchamp',
    // https://www.tate.org.uk/art/artworks/duchamp-fountain-t07573
    // https://philamuseum.org/collection/object/92488
    source: 'Tate (notice T07573) et Philadelphia Museum of Art — descriptions adaptées.',
    text: 'En 1917, un urinoir de série signé « R. Mutt » est proposé pour une exposition sous le titre <i>Fontaine</i>. L’œuvre de Marcel Duchamp est refusée. La Tate en conserve une réplique de 1964. On appelle <i>ready-made</i> un objet déjà fabriqué que l’artiste choisit et présente comme une œuvre.',
    questions: [
      workQuestion('Sur quoi porte surtout le geste artistique décrit ici ?', 'Sur le choix et la présentation de l’objet', ['Sur le dessin du premier urinoir de série', 'Sur le modelage à la main de chaque détail'], 'Duchamp agit surtout en choisissant et en présentant autrement une forme qui existe déjà.'),
      workQuestion('Quel changement peut faire oublier la fonction habituelle de cet objet ?', 'Le présenter pour être regardé dans un cadre artistique', ['Le fixer à l’endroit prévu pour qu’on s’en serve', 'Le garder sous son emballage au magasin'], 'Changer le lieu et la fonction invite à regarder autrement les courbes et la surface de l’objet.'),
      workQuestion('Quel cartel distingue clairement le geste original de l’exemplaire exposé ?', 'Fontaine, proposée pour une exposition en 1917 ; réplique de 1964', ['Fontaine, exposée à la Tate en 1917 ; signature ajoutée en 1964', 'Fontaine, créée en 1964 ; exemplaire exposé fabriqué en 1917'], '1917 date la proposition originale, qui a été refusée. 1964 date la réplique conservée par la Tate.'),
      workQuestion('Qu’ajoute le titre Fontaine au déplacement de l’objet ?', 'Un nouveau regard sur un objet lié à l’eau', ['La preuve que de l’eau y coule toujours', 'L’indication de son mode d’emploi'], 'Le mot « fontaine » fait penser à un autre usage de l’eau. Le titre peut modifier le sens sans modifier la matière.'),
      workQuestion('Quel autre projet reprend le principe du ready-made décrit ici ?', 'Choisir une pelle déjà fabriquée et l’exposer sous un titre', ['Modeler à la main une pelle en argile', 'Dessiner une pelle sur le mur du musée'], 'Dans le premier projet, c’est un objet existant qui change de statut parce qu’il est choisi et présenté comme œuvre.'),
    ],
  },
  {
    title: 'Un banc qui encadre la cour',
    source: 'Projet d’installation original de Loupio.',
    text: 'Dans la cour, une classe place un cadre vide devant le banc, à hauteur des yeux d’une personne assise. Quand on s’assoit face au cadre, il isole dans le paysage l’arbre le plus éloigné. Depuis le côté, on voit surtout les murs. Le banc reste utilisable ; des repères indiquent où se placer pour l’essai.',
    questions: [
      workQuestion('Qu’est-ce qui explique qu’on ne voie pas la même chose dans le cadre selon l’endroit ?', 'L’alignement de l’œil, du cadre et du paysage change', ['Le cadre rend tous les éléments de même taille', 'Le banc change de forme quand on tourne autour'], 'Le champ visible dépend du point de vue. En bougeant, on aligne le cadre avec un autre morceau de la cour.'),
      workQuestion('Quel rôle joue l’arbre dans l’œuvre ?', 'Il appartient au paysage que le cadre fait remarquer', ['Il sert de matière première au cadre', 'Il sert de socle au banc'], 'L’arbre a sa place dans l’œuvre par ce qu’on voit à travers le cadre : la classe n’a pas eu besoin de le déplacer.'),
      workQuestion('Qu’est-ce qui risque de changer si on transporte le banc et le cadre dans une salle ?', 'Le morceau de paysage visible depuis le banc', ['La nature du matériau du banc', 'La taille réelle du cadre'], 'Une installation pensée pour un lieu dialogue avec ce lieu. Ici, en salle, l’arbre cadré peut disparaître.'),
      workQuestion('Depuis le repère assis, l’arbre apparaît sous le cadre après un nouvel accrochage. Quel réglage tester sans bouger le banc ?', 'Abaisser un peu le cadre et revérifier depuis le repère', ['Remonter le cadre sans changer de place', 'Élargir le cadre sur les côtés sans changer sa hauteur'], 'L’arbre passe sous le bord inférieur : abaisser le cadre permet de le remettre dans le champ sans changer le point de vue.'),
      workQuestion('Que faire pour qu’un visiteur qui ne s’assoit pas puisse faire un essai du même genre ?', 'Prévoir un deuxième cadre réglé sur un autre point de vue accessible', ['Éloigner le cadre du banc sans refaire les essais', 'Élargir le banc en laissant le point de vue inchangé'], 'On peut régler le dispositif pour plusieurs positions. Ce qui compte est de vérifier ce que cadre chaque point de vue.'),
    ],
  },
];

export default {
  id: '6e-arts-fabrications', subject: 'arts-plastiques', title: 'Fabriquer : objets, volumes et espace', short: 'Arts 2',
  detail: 'Assemble trois objets de récupération pour occuper un coin de la pièce. Essaie une autre disposition et présente celle que tu préfères. Décris ce que le spectateur voit en se déplaçant.',
  lessons: [
    { id: '6e-arts-fabrications-volumes', title: 'À plat, en relief ou en volume ?', icon: 'shapes', engine: 'sort', topic: volumeTopic, params: volumes },
    { id: '6e-arts-fabrications-projets', title: 'Construire étape par étape', icon: 'settings', engine: 'order', topic: projectTopic,
      params: { sequences: projects, count: 4 } },
    { id: '6e-arts-fabrications-oeuvres', title: 'Objets et œuvres dans l’espace', icon: 'landmark', engine: 'doc', topic: worksTopic,
      params: { docs: works, count: 1 } },
    { id: '6e-arts-fabrications-defi', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Objets et espace',
      params: { parts: [
        { engine: 'sort', params: { ...volumes, perRound: 4, topic: volumeTopic } },
        { engine: 'order', params: { sequences: projects, count: 3, topic: projectTopic } },
        { engine: 'doc', params: { docs: works, count: 1, topic: worksTopic } },
      ] } },
  ],
};
