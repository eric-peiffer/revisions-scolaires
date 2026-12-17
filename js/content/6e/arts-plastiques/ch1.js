// Cycle 3: la représentation plastique et les dispositifs de présentation.
import { mcq } from '../../../engines/util.js';

const imageTopic = 'Représenter un sujet et composer une image';
const storyTopic = 'Raconter et présenter en images';
const worksTopic = 'Lire des œuvres : cadrage, espace et intention';
const imageQuestion = (prompt, correct, wrong, explain, visual) =>
  mcq(imageTopic, prompt, correct, wrong, explain, { visual });
const workQuestion = (prompt, correct, wrong, explain) =>
  mcq(worksTopic, prompt, correct, wrong, explain);

const street = `<svg viewBox="0 0 240 110" width="240" style="max-width:100%;height:auto" role="img" aria-label="Une rue : les lignes des trottoirs se rapprochent vers un point central. Le lampadaire A, en bas à gauche, est plus grand que le B, près du centre.">
  <rect width="240" height="110" fill="#ecf1f8"/>
  <path d="M25 105L120 38L215 105" fill="#c5cfdd" stroke="#27354a" stroke-width="2"/>
  <path d="M29 88V32H41M81 63V40H88" fill="none" stroke="#27354a" stroke-width="3"/>
  <text x="12" y="46" fill="#27354a">A</text><text x="64" y="49" fill="#27354a">B</text>
</svg>`;

const cups = `<svg viewBox="0 0 240 105" width="240" style="max-width:100%;height:auto" role="img" aria-label="La tasse A est entière au milieu de son cadre. Le bord gauche du cadre B coupe une partie de la tasse.">
  <rect width="240" height="105" fill="#f3f0e7"/>
  <path d="M15 14H110V82H15ZM130 14H225V82H130Z" fill="#fff" stroke="#3b3546" stroke-width="2"/>
  <path d="M37 33H80V61Q59 73 37 61ZM80 38Q104 39 80 54" fill="none" stroke="#3b3546" stroke-width="3"/>
  <path d="M131 33H152V61Q142 67 131 67M152 38Q176 39 152 54" fill="none" stroke="#3b3546" stroke-width="3"/>
  <text x="57" y="100" fill="#3b3546">A</text><text x="173" y="100" fill="#3b3546">B</text>
</svg>`;

const images = [
  imageQuestion('Les deux lampadaires de cette rue ont la même taille en réalité. Lequel le dessin fait-il paraître plus loin ?', 'Le lampadaire B', ['Le lampadaire A', 'Les deux à la même distance'], 'Les lignes de la rue se resserrent au loin et le lampadaire B y est dessiné plus petit.', street),
  imageQuestion('Dans quel cadre peut-on imaginer que la tasse continue au-delà de l’image ?', 'Le cadre B', ['Le cadre A', 'Dans les deux cadres'], 'Le bord coupe la tasse dans B. On appelle <b>hors-champ</b> ce qui continue en dehors de l’image.', cups),
  imageQuestion('Tu veux que le lecteur voie la larme sur une joue. Quel cadrage la rend la plus lisible ?', 'Un gros plan sur le visage', ['Un plan large de la cour', 'Un plan qui montre le personnage de la tête aux pieds'], 'Le gros plan montre une petite partie de la scène en grand : un détail du visage ressort.'),
  imageQuestion('Tu veux que le banc paraisse derrière le tronc, sans changer leur taille. Que fais-tu au croisement des deux contours ?', 'Interrompre le contour du banc et garder celui du tronc', ['Interrompre le contour du tronc et garder celui du banc', 'Laisser les deux contours se croiser sans les interrompre'], 'La forme au premier plan cache une partie de celle qui est derrière : c’est la superposition.'),
  imageQuestion('Dans une image presque toute bleue, comment attirer d’abord le regard sur une petite orange ?', 'La peindre d’un orange vif', ['La peindre du même bleu que le fond', 'Répéter l’orange vif sur tous les objets'], 'Un orange isolé contraste avec le bleu alentour : ce contraste aide l’œil à repérer le fruit.'),
  imageQuestion('Sur une affiche, l’auteur dessine un enfant aussi grand qu’un immeuble. Quel choix change le plus notre lecture ?', 'Il change l’échelle du personnage', ['Il change le sens de lecture', 'Il change le point de vue du spectateur'], 'Changer les tailles les unes par rapport aux autres peut rendre une scène étrange, drôle ou imaginaire.'),
  imageQuestion('Quel dessin d’oiseau est figuratif ?', 'Un oiseau réduit à un bec et deux ailes reconnaissables', ['Des bandes colorées sans sujet reconnaissable', 'Un jeu de taches sans forme identifiable'], 'Figuratif veut dire qu’on reconnaît quelque chose du monde réel ou imaginaire. Un dessin figuratif peut être très simple.'),
  imageQuestion('Tu dois dessiner le vélo tel qu’il est devant toi. Par quoi commencer ?', 'Observer la taille des roues et leur place par rapport au cadre', ['Dessiner d’abord un vélo de mémoire', 'Inventer une troisième roue pour mieux remplir la feuille'], 'Dans un dessin d’observation, on vérifie les formes, leurs tailles et leur place en regardant le modèle.'),
  imageQuestion('Un portrait étire le nez et agrandit les sourcils tout en gardant la personne reconnaissable. De quel procédé s’agit-il ?', 'La caricature', ['Le dessin à l’échelle', 'Le dessin de détail'], 'La caricature exagère des traits choisis. Le résultat peut ressembler au modèle sans le copier fidèlement.'),
  imageQuestion('Des tables portent un motif qui forme une flèche quand on voit tous leurs plateaux. Quelle prise de vue dévoile le mieux la flèche ?', 'Une plongée qui garde tous les plateaux dans le cadre', ['Une photo de profil à hauteur des plateaux', 'Un gros plan sur le plateau le plus proche'], 'Vu d’en haut, le dessin sur les plateaux apparaît d’un seul regard. Regarder de haut en bas, c’est choisir la <b>plongée</b>.'),
  imageQuestion('Tu veux faire sentir qu’une tour domine le personnage au pied de la tour. Quel point de vue l’accentue ?', 'Tout près du sol, en visant le haut', ['À la hauteur du personnage, en gardant un horizon horizontal', 'Depuis un point élevé en face, en visant le pied de la tour'], 'La <b>contre-plongée</b> regarde de bas en haut : la tour peut sembler encore plus imposante.'),
  imageQuestion('Quel choix suggère le mieux un mouvement de gauche à droite dans une seule image ?', 'Montrer derrière le vélo des traits horizontaux qui s’effacent', ['Encadrer le vélo d’un rectangle régulier', 'Placer un disque de même taille de chaque côté du vélo'], 'Des traits qui suivent le trajet et s’effacent derrière le vélo donnent l’impression d’une trace de vitesse.'),
  imageQuestion('Quel format permet de faire voir toute une rangée de maisons sans les couper ni laisser beaucoup de vide au-dessus ?', 'Un format horizontal très large', ['Un format vertical étroit', 'Un format carré serré sur la porte centrale'], 'Le format horizontal suit ici la longueur de la rangée et laisse de la place à ses deux extrémités.'),
  imageQuestion('Un chat est peint si précisément qu’on croit pouvoir le caresser. Quel effet l’artiste cherche-t-il surtout ?', 'Une illusion de présence', ['Une rupture d’échelle', 'Une lecture en plusieurs cases'], 'Les détails et les ombres peuvent donner à un sujet peint l’apparence d’un vrai animal.'),
  imageQuestion('Tu veux donner l’idée du silence avec des formes et des couleurs, sans dessiner d’objet reconnaissable. Quel essai correspond à ta consigne ?', 'Quelques formes pâles très espacées', ['Un doigt posé sur des lèvres', 'La silhouette d’une salle vide'], 'Les formes espacées peuvent suggérer le calme. Une image abstraite peut évoquer une idée sans représenter un objet.'),
];

const stories = {
  prompt: 'Quelle solution sert surtout à suggérer une action, à construire une suite ou à présenter les images ?',
  questionPrompt: 'Cette solution sert-elle à suggérer une action dans un cadre, à montrer ce qui change dans le temps ou à présenter l’œuvre au public ?',
  bins: [
    { id: 'one', label: 'Action en une image', desc: 'Des indices réunis dans un cadre.' },
    { id: 'series', label: 'Récit en plusieurs images', desc: 'Une évolution entre les cadres ou les pages.' },
    { id: 'display', label: 'Présentation au public', desc: 'Lieu, accrochage ou éclairage.' },
  ],
  items: [
    { label: 'Une assiette en l’air et des miettes sur sa trajectoire.', bin: 'one', explain: 'Le dessin saisit un instant. Les miettes permettent d’imaginer ce qui vient juste de se passer.' },
    { label: 'Montrer la porte d’abord fermée, puis entrouverte, sans dessiner la main qui l’ouvre.', bin: 'series', explain: 'Le changement entre les deux dessins fait passer du temps dans le récit.' },
    { label: 'Fixer les dessins à hauteur des yeux des élèves.', bin: 'display', explain: 'La hauteur d’accrochage change la manière dont le public voit les dessins.' },
    { label: 'Les pieds du personnage sont en l’air et son écharpe s’étire derrière lui.', bin: 'one', explain: 'La direction de l’écharpe aide à imaginer le mouvement dans cette image fixe.' },
    { label: 'Une photo du même arbre avant, puis après l’orage.', bin: 'series', explain: 'Deux moments montrent la transformation de l’arbre. Le public imagine l’orage entre les deux.' },
    { label: 'Diriger une lampe vers une gravure sombre pour rendre ses détails visibles.', bin: 'display', explain: 'On change l’éclairage autour de la gravure. Son dessin reste le même.' },
    { label: 'Un enfant tend les bras sous un ballon en plein vol.', bin: 'one', explain: 'La pose et la place du ballon font deviner la suite : l’enfant va peut-être l’attraper.' },
    { label: 'Préparer un storyboard : une voyageuse achète un billet, puis monte dans le train.', bin: 'series', explain: 'Un storyboard prépare les plans dans leur ordre. Ici, le second dessin montre ce qui arrive après l’achat du billet.' },
    { label: 'Prévoir assez d’espace devant une grande image pour la voir en reculant.', bin: 'display', explain: 'Le recul permet au regard d’embrasser tout le format, avant de se rapprocher des détails.' },
    { label: 'Une main saisit le bord d’un rideau à moitié levé.', bin: 'one', explain: 'La main et le rideau à mi-hauteur suggèrent une action en cours dans un seul instant.' },
    { label: 'Tourner les pages d’un folioscope pour voir un oiseau battre des ailes.', bin: 'series', explain: 'Les petites différences entre les dessins défilent vite et donnent l’illusion du mouvement.' },
    { label: 'Placer un cartel sous une photographie pour indiquer son titre et sa date.', bin: 'display', explain: 'Le cartel accompagne l’œuvre dans le lieu de visite. Il aide le public à l’identifier.' },
    { label: 'L’ombre d’un chat s’allonge vers un bol renversé.', bin: 'one', explain: 'Les deux indices de cette image fixe permettent d’inventer une petite histoire.' },
    { label: 'En bande dessinée, passer du départ du train à son arrivée sans dessiner le trajet.', bin: 'series', explain: 'Le trajet est sauté entre deux cases : cette partie du récit laissée à imaginer s’appelle une ellipse.' },
    { label: 'Suspendre une image translucide dans une salle pour qu’on puisse la voir des deux côtés.', bin: 'display', explain: 'L’installation permet au public de circuler et de choisir de quel côté regarder.' },
  ],
  perRound: 5,
};

const works = [
  {
    title: 'Sous la vague au large de Kanagawa (La Grande Vague)',
    // https://www.metmuseum.org/art/collection/search/45434
    source: 'The Metropolitan Museum of Art — notice 45434 (description adaptée).',
    text: 'Dans cette estampe japonaise de Katsushika Hokusai (vers 1830–1832), une énorme vague bleue se recourbe au-dessus des barques. L’écume se divise en petites pointes. Au loin, le mont Fuji ressemble à un petit triangle sous la vague. L’image a été imprimée à partir de planches de bois gravées.',
    questions: [
      workQuestion('Quel indice place le mont Fuji loin des barques ?', 'La montagne paraît petite sous la vague', ['Le mont Fuji a une forme triangulaire', 'L’écume comporte de petites pointes'], 'Hokusai joue sur les tailles apparentes : un très grand mont paraît minuscule quand il est loin.'),
      workQuestion('Quel détail aide surtout à imaginer que l’eau bouge ?', 'La crête recourbée éclate en petites pointes', ['Le mont Fuji forme un triangle', 'L’image est imprimée sur papier'], 'La courbe et l’écume qui se disperse montrent une vague en train de se briser.'),
      workQuestion('Quel contraste d’échelle rend la scène impressionnante ?', 'La vague immense domine les petites barques', ['Le mont et la vague ont la même hauteur', 'Les barques occupent la plus grande partie du ciel'], 'Le rapport entre les petites barques et la grande vague aide à sentir la force de la mer.'),
      workQuestion('Quel objet garde les formes pour qu’on puisse imprimer plusieurs exemplaires ?', 'La planche de bois gravée', ['Le premier papier imprimé', 'La barque représentée dans l’image'], 'La planche gravée est une matrice : on peut l’encrer plusieurs fois pour tirer une estampe.'),
      workQuestion('Quel croquis garderait l’organisation principale de cette scène ?', 'Une grande courbe au-dessus de barques et un petit triangle au loin', ['Une haute montagne au premier plan et une vague à l’horizon', 'Des barques au-dessus d’une ligne de mer calme'], 'Même sans détails, la courbe, la place des barques et la taille du mont gardent la composition reconnaissable.'),
    ],
  },
  {
    title: 'La Chambre, Vincent van Gogh',
    // https://www.vangoghmuseum.nl/en/collection/s0047V1962
    source: 'Van Gogh Museum, Amsterdam — notice s0047V1962 (description adaptée).',
    text: 'À Arles en 1888, Vincent van Gogh peint sa chambre : un lit, des chaises et des images au mur. Il choisit des couleurs vives pour exprimer le repos. Il retire les ombres et aplatit volontairement l’intérieur, en pensant aux estampes japonaises. Certaines couleurs ont changé avec le temps : les murs, aujourd’hui bleutés, étaient violets.',
    questions: [
      workQuestion('Quel détail montre que le peintre a fait un choix qui s’écarte d’une copie fidèle ?', 'Il a volontairement retiré les ombres', ['Il a représenté plusieurs chaises', 'Il a peint sa chambre à Arles'], 'Retirer les ombres était une décision du peintre. Il cherchait un effet précis plutôt qu’une copie de ce qu’il voyait.'),
      workQuestion('Une camarade trouve la chambre inquiétante. Quel commentaire distingue ce qu’elle ressent de ce que Van Gogh voulait faire ?', 'Elle peut trouver les couleurs inquiétantes même si Van Gogh voulait exprimer le repos', ['Van Gogh voulait inquiéter tout le monde puisque les couleurs sont vives', 'La notice oblige le public à ressentir le repos voulu par Van Gogh'], 'L’intention du peintre et l’effet ressenti par le public peuvent différer. La notice renseigne ici sur l’intention.'),
      workQuestion('Pourquoi faut-il éviter de dire que Van Gogh a choisi le bleu que nous voyons aujourd’hui pour les murs ?', 'Leurs couleurs ont changé avec le temps', ['Tous les murs sont recouverts par le lit', 'Il n’a peint que les meubles'], 'Selon le musée, les murs étaient violets. Les couleurs visibles aujourd’hui ne suffisent donc pas à retrouver tous ses choix de départ.'),
      workQuestion('Quel élément relie cette peinture aux estampes japonaises selon la notice ?', 'La volonté d’aplatir l’espace et de retirer les ombres', ['Le fait de peindre une chambre à Arles', 'La présence de petites images au mur'], 'La notice explique que Van Gogh a recherché un effet voisin de celui des estampes japonaises.'),
      workQuestion('Quel essai reprend le principe d’aplatissement décrit ici ?', 'Dessiner une salle en grandes plages de couleur sans ombres', ['Assombrir les côtés des objets pour accentuer leur volume', 'Calculer les fuyantes pour donner plus de profondeur'], 'Des plages uniformes et peu d’ombres réduisent les indices de volume et donnent une impression plus plate.'),
    ],
  },
  {
    title: 'Une arrivée en trois plans',
    source: 'Storyboard original de Loupio.',
    text: 'Plan 1 : une place vide au petit matin ; une silhouette approche. Plan 2 : la silhouette s’arrête devant une boîte fermée. Plan 3 : la caméra serre sur une main qui tient une clé. Aucun plan ne montre l’intérieur de la boîte.',
    questions: [
      workQuestion('Quel plan situe le mieux le lieu de l’action ?', 'Le plan 1, avec la place entière', ['Le plan 2, avec la boîte', 'Le plan 3, avec la main'], 'Un plan large donne des repères sur le lieu avant de resserrer sur une action.'),
      workQuestion('Qu’est-ce qui donne envie de regarder un quatrième plan ?', 'On voit la clé mais on ignore ce que contient la boîte', ['On sait déjà ce que la silhouette trouve', 'La place est vide dans le premier plan'], 'On apprend assez pour attendre une ouverture, tout en gardant le contenu secret : c’est un effet de suspense.'),
      workQuestion('Pourquoi serrer sur la main au plan 3 ?', 'Pour donner à la clé l’importance d’un indice', ['Pour mieux situer la boîte sur la place', 'Pour montrer le trajet entier de la silhouette'], 'Un gros plan isole un détail. La clé devient l’information que le public doit remarquer.'),
      workQuestion('Tu veux montrer la clé avant la boîte, tout en commençant par situer le lieu. Dans quel ordre monter les plans ?', '1, 3, 2', ['3, 1, 2', '1, 2, 3'], 'Le plan 1 situe la place. Le plan 3 attire l’attention sur la clé avant que le plan 2 introduise la boîte.'),
      workQuestion('Qu’ajouter pour montrer qu’une heure passe entre l’arrêt et la découverte de la clé ?', 'Une horloge à 7 h au plan 2 et à 8 h au plan 3', ['La même heure inscrite dans les deux plans', 'Un plan plus serré sur la même clé'], 'Deux heures différentes donnent un indice clair sur le temps écoulé entre les plans.'),
    ],
  },
];

export default {
  id: '6e-arts-representation', subject: 'arts-plastiques', title: 'Représenter et présenter', short: 'Arts 1',
  detail: 'Dessine un objet, fais une copie puis une petite série en changeant le cadrage. Présente les dessins dans deux ordres différents. Dans chaque ordre, quel dessin regardes-tu d’abord ? Qu’est-ce qui a guidé ton regard ?',
  lessons: [
    { id: '6e-arts-representation-images', title: 'Composer une image', icon: 'shapes', engine: 'quiz', topic: imageTopic,
      params: { questions: images, count: 6 } },
    { id: '6e-arts-representation-recit', title: 'Raconter et montrer', icon: 'play', engine: 'sort', topic: storyTopic, params: stories },
    { id: '6e-arts-representation-oeuvres', title: 'Lire des images et des œuvres', icon: 'eye', engine: 'doc', topic: worksTopic,
      params: { docs: works, count: 1 } },
    { id: '6e-arts-representation-defi', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Représentation et présentation',
      params: { parts: [
        { engine: 'quiz', params: { questions: images, count: 4, topic: imageTopic } },
        { engine: 'sort', params: { ...stories, perRound: 3, topic: storyTopic } },
        { engine: 'doc', params: { docs: works, count: 1, topic: worksTopic } },
      ] } },
  ],
};
