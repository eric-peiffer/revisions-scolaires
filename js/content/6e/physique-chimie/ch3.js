// Physique-chimie – Chapitre 3 : dangers des produits ménagers, pictogrammes de danger, liquides non miscibles.
// Hand-written question bank. Pictograms are drawn in SVG (white diamond with a red border, black symbol).

const SYMBOLS = {
  explosif: `<circle cx="47" cy="60" r="10"/><path d="M47 48 v-6 M36 52 l-6 -6 M58 52 l6 -6 M30 62 h-8 M64 62 h8 M38 72 l-6 6 M56 72 l6 6" stroke="#000" stroke-width="3"/>
    <path d="M52 34 l4 -8 l2 9 l8 -3 l-5 7 z M30 38 l-2 -7 l6 4 z M68 40 l6 -4 l-2 7 z" />`,
  flamme: `<path d="M50 28 C44 38 36 44 38 56 C39 64 44 69 50 69 C57 69 62 64 62 56 C62 50 58 46 58 40 C55 44 54 48 51 49 C50 42 54 36 50 28 Z"/><rect x="33" y="72" width="34" height="4"/>`,
  comburant: `<path d="M50 30 C45 38 40 42 42 50 C43 54 46 56 50 56 C54 56 57 53 57 49 C57 45 54 43 54 38 C52 41 51 43 50 44 C49 39 52 35 50 30 Z"/>
    <circle cx="50" cy="63" r="9" fill="none" stroke="#000" stroke-width="5"/><rect x="33" y="74" width="34" height="4"/>`,
  gaz: `<g transform="rotate(-25 50 56)"><rect x="30" y="49" width="40" height="15" rx="7.5"/><rect x="70" y="53" width="6" height="7"/></g>`,
  corrosif: `<path d="M30 30 l10 -2 l2 10 l-9 3 z M58 28 l10 2 l-2 10 l-10 -2 z"/>
    <path d="M37 42 v6 M37 52 v4 M63 42 v6 M63 52 v4" stroke="#000" stroke-width="3"/>
    <path d="M26 62 q6 -4 14 0 l2 6 l-16 2 z"/><path d="M56 62 h20 v8 h-6 l-2 -3 l-2 3 h-10 z"/><rect x="24" y="72" width="54" height="3"/>`,
  toxique: `<ellipse cx="50" cy="46" rx="12" ry="11"/><rect x="44" y="53" width="12" height="7" rx="2"/>
    <circle cx="45" cy="45" r="3.5" fill="#fff"/><circle cx="55" cy="45" r="3.5" fill="#fff"/>
    <path d="M32 62 L68 76 M68 62 L32 76" stroke="#000" stroke-width="5" stroke-linecap="round"/>`,
  exclamation: `<path d="M46 28 h8 l-1.5 32 h-5 z"/><circle cx="50" cy="69" r="4.5"/>`,
  sante: `<circle cx="50" cy="32" r="7"/><path d="M34 76 C34 56 38 44 50 44 C62 44 66 56 66 76 Z"/>
    <path d="M50 52 l2.5 5 l5.5 -1.5 l-3 5 l4 3.5 l-5.5 1 l0.5 5.5 l-4 -3.5 l-4 3.5 l0.5 -5.5 l-5.5 -1 l4 -3.5 l-3 -5 l5.5 1.5 z" fill="#fff"/>`,
  environnement: `<path d="M34 72 v-26 M34 50 l-7 -8 M34 56 l7 -9 M34 62 l-6 -4" stroke="#000" stroke-width="3" fill="none"/>
    <rect x="22" y="73" width="56" height="3"/>
    <path d="M48 66 q10 -8 20 0 q-10 8 -20 0 z M68 66 l7 -5 v10 z"/><circle cx="53" cy="65" r="1.5" fill="#fff"/><path d="M51 62 l3 3 M51 68 l3 -3" stroke="#fff"/>`,
};

const SYMBOL_DESCRIPTIONS = {
  explosif: 'Des fragments projetés dans plusieurs directions',
  flamme: 'Une flamme seule',
  comburant: 'Une flamme au-dessus d’un cercle',
  gaz: 'Une bouteille cylindrique inclinée',
  corrosif: 'Deux tubes versent des gouttes sur une main et une plaque',
  toxique: 'Un crâne au-dessus de deux os croisés',
  exclamation: 'Un point d’exclamation',
  sante: 'Une silhouette humaine avec une étoile sur la poitrine',
  environnement: 'Un arbre sans feuilles et un poisson',
};

export function picto(id, cls = 'picto') {
  return `<svg class="${cls}" viewBox="0 0 100 100" role="img" aria-label="${SYMBOL_DESCRIPTIONS[id]}">
    <polygon points="50,4 96,50 50,96 4,50" fill="#fff" stroke="#e30613" stroke-width="7" stroke-linejoin="round"/>
    <g fill="#000">${SYMBOLS[id]}</g></svg>`;
}

export const PICTOS = [
  { id: 'explosif', name: 'Explosif', danger: 'peut exploser (au contact d\'une flamme, d\'une étincelle, d\'un choc ou d\'un frottement)', precaution: 'Éviter les chocs, les frottements et toute source de chaleur.', example: 'certains feux d\'artifice, pétards' },
  { id: 'flamme', name: 'Inflammable', danger: 'peut s\'enflammer facilement (flamme, étincelle, chaleur)', precaution: 'Tenir éloigné des flammes, des étincelles et de la chaleur.', example: 'alcool à brûler, essence, white-spirit, aérosols' },
  { id: 'comburant', name: 'Comburant', danger: 'peut provoquer ou aggraver un incendie, ou une explosion en présence de produits inflammables', precaution: 'Tenir à l\'écart des produits inflammables (combustibles).', example: 'certains produits pour piscine (chlore « choc »), eau oxygénée très concentrée' },
  { id: 'gaz', name: 'Gaz sous pression', danger: 'contient un gaz sous pression : peut exploser sous l\'effet de la chaleur', precaution: 'Ne pas chauffer, ne pas percer, stocker à l\'abri du soleil.', example: 'bouteille de gaz, cartouche de camping-gaz' },
  { id: 'corrosif', name: 'Corrosif', danger: 'ronge et brûle gravement la peau et les yeux ; peut attaquer les métaux', precaution: 'Porter des gants et des lunettes de protection.', example: 'déboucheur de canalisations, certains détartrants, soude' },
  { id: 'toxique', name: 'Toxique (mortel)', danger: 'empoisonne rapidement, même en petite quantité : peut tuer (avalé, respiré ou au contact de la peau)', precaution: 'Ne jamais avaler ni respirer, se laver les mains, garder hors de portée des enfants.', example: 'certains produits contre les rats (raticides), certains insecticides' },
  { id: 'exclamation', name: 'Nocif / irritant', danger: 'peut être nocif si on l\'avale, le respire ou le touche ; peut aussi irriter la peau, les yeux ou les voies respiratoires, provoquer une allergie de la peau, des vertiges ou une somnolence', precaution: 'Éviter le contact avec la peau et les yeux, se laver les mains.', example: 'certains liquides vaisselle et produits d\'entretien' },
  { id: 'sante', name: 'Danger grave pour la santé', danger: 'peut provoquer des maladies graves (cancer, atteinte des organes, allergies respiratoires, problèmes pour avoir des enfants) ; certains produits peuvent être mortels s\'ils passent dans les poumons après avoir été avalés', precaution: 'Ne pas avaler, ne pas respirer les vapeurs, porter des protections.', example: 'certains solvants, white-spirit, certains carburants' },
  { id: 'environnement', name: 'Dangereux pour l\'environnement', danger: 'pollue et est toxique pour les êtres vivants, surtout dans l\'eau (poissons, plantes…)', precaution: 'Ne pas jeter dans l\'évier, les toilettes ou la nature : apporter à la déchetterie.', example: 'certaines eaux de Javel concentrées, certains pesticides' },
];

const PRECAUTION_CASES = {
  explosif: 'Ne pas faire tomber l’emballage : le choc peut déclencher une explosion.',
  flamme: 'Éloigner le produit d’une flamme : il peut prendre feu facilement.',
  comburant: 'Écarter les matériaux combustibles : le produit peut alimenter leur incendie.',
  gaz: 'Garder le récipient au frais : à la chaleur, le gaz sous pression peut faire éclater son contenant.',
  corrosif: 'Se protéger des projections : elles peuvent brûler gravement la peau ou les yeux.',
  toxique: 'Éviter toute exposition : une petite quantité peut provoquer une intoxication mortelle.',
  exclamation: 'Éviter les projections : des gouttes peuvent irriter la peau ou les yeux.',
  sante: 'Suivre les protections indiquées : une exposition peut entraîner une atteinte grave des organes.',
  environnement: 'Porter les restes au point de collecte : ils risquent d’empoisonner les organismes aquatiques.',
};

const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);

function pictoQuestion() {
  const p = PICTOS[Math.floor(Math.random() * PICTOS.length)];
  const others = PICTOS.filter((x) => x !== p).sort(() => Math.random() - 0.5).slice(0, 3);
  const kind = Math.floor(Math.random() * 4);
  const base = { kind: 'mcq', topic: 'Pictogrammes de danger', answer: 0 };
  const full = `Le pictogramme « ${p.name} » signifie que le produit ${p.danger}. Précaution : ${lower(p.precaution)} Exemple : ${p.example}.`;
  if (kind === 0) return { ...base, visual: picto(p.id, 'picto-lg'), prompt: 'Que signifie ce pictogramme ?', choices: [p.name, ...others.map((o) => o.name)], explain: full };
  if (kind === 1) return { ...base, visual: picto(p.id, 'picto-lg'), prompt: 'Quel danger annonce ce pictogramme ?', choices: [`Le produit ${p.danger}.`, ...others.map((o) => `Le produit ${o.danger}.`)], explain: full };
  if (kind === 2) return { ...base, visual: picto(p.id, 'picto-lg'), prompt: 'Quel conseil à un adulte répond précisément au danger signalé par ce pictogramme ?', choices: [PRECAUTION_CASES[p.id], ...others.map((o) => PRECAUTION_CASES[o.id])], explain: full + ' Les autres conseils répondent à d’autres dangers. Pour utiliser le produit, il faut lire toute son étiquette.' };
  return { ...base, prompt: `Quel pictogramme trouve-t-on sur un produit « <b>${p.name.toLowerCase()}</b> » ?`, choices: [picto(p.id), ...others.map((o) => picto(o.id))], explain: full };
}

const MEMORY_PAIRS = PICTOS.map((p) => ({ a: picto(p.id), b: `<span>${p.name}</span>`, aText: picto(p.id, 'picto-sm'), bText: p.name, explain: `${p.name} : ${p.danger}.` }));

const SAFETY_QUIZ = [
  { kind: 'mcq', prompt: 'Peut-on mélanger de l\'eau de Javel avec un détartrant ou du vinaigre (produits acides) ?', choices: ['Non, cela libère un gaz toxique (du dichlore)', 'Oui, ça nettoie deux fois mieux', 'Oui, si on met des gants', 'Oui, s\'il y a peu de produit'], answer: 0,
    explain: 'Eau de Javel + produit acide (détartrant, vinaigre, certains produits WC) → dégagement de <b>dichlore</b>, un gaz très toxique qui brûle les poumons. <b>On ne mélange jamais deux produits ménagers.</b>' },
  { kind: 'mcq', prompt: 'Que se passe-t-il si on mélange de l\'eau de Javel et un produit contenant de l\'ammoniaque ?', choices: ['Il se forme des gaz toxiques', 'Rien du tout', 'On obtient de l\'eau pure', 'Le produit sent meilleur'], answer: 0,
    explain: 'Ce mélange produit des gaz <b>toxiques</b> (des chloramines) qui irritent gravement les yeux et les poumons. Règle d\'or : ne jamais mélanger.' },
  { kind: 'mcq', prompt: 'Pourquoi ne faut-il jamais verser un produit ménager dans une bouteille de soda ou d\'eau ?', choices: ['Quelqu\'un pourrait le boire par erreur', 'Le produit deviendrait plus efficace', 'Le plastique va fondre', 'Ce n\'est pas interdit, c\'est pratique'], answer: 0,
    explain: 'Chaque année, des personnes (souvent des enfants) s\'empoisonnent en buvant un produit transvasé. On garde toujours le produit dans son <b>emballage d\'origine</b>, avec son étiquette.' },
  { kind: 'mcq', prompt: 'Où ranger les produits ménagers dangereux ?', choices: ['Dans leur emballage d\'origine, hors de portée des enfants (en hauteur ou dans un placard fermé à clé), loin des aliments', 'Sous l\'évier, sans fermeture', 'À côté de la nourriture', 'Dans la chambre des enfants'], answer: 0,
    explain: 'On les range <b>hors de portée des enfants</b> (en hauteur ou dans un placard fermé à clé), bien bouchés, dans leur emballage d\'origine, loin des aliments.' },
  { kind: 'mcq', prompt: 'Que faut-il faire <b>avant</b> d\'utiliser un produit ménager ?', choices: ['Lire l\'étiquette : pictogrammes et conseils de prudence', 'Le sentir pour savoir ce que c\'est', 'Le goûter un tout petit peu', 'Le mélanger avec un autre produit'], answer: 0,
    explain: 'L\'étiquette indique les <b>dangers</b> (pictogrammes, mention « Danger » ou « Attention ») et les <b>précautions</b> à prendre.' },
  { kind: 'mcq', prompt: 'Un enfant a avalé un produit ménager. Il est conscient et respire normalement. Que faut-il faire ?', choices: ['Prévenir un adulte et appeler le centre antipoison sans attendre', 'Le faire vomir tout de suite', 'Lui faire boire du lait', 'Attendre de voir s\'il a mal'], answer: 0,
    explain: 'On prévient un adulte et on appelle le <b>centre antipoison</b> sans attendre, avec l\'emballage du produit. Ne rien faire boire et ne pas faire vomir. En cas de détresse (inconscience ou difficulté à respirer par exemple), appeler le <b>15</b> ou le <b>112</b>.' },
  { kind: 'mcq', prompt: 'Du produit ménager a éclaboussé un œil. Que faire ?', choices: ['Rincer tout de suite à l\'eau pendant au moins 15 minutes et prévenir un adulte qui appelle les secours', 'Frotter l\'œil très fort', 'Mettre un pansement sans rincer', 'Ne rien faire'], answer: 0,
    explain: 'On <b>rince immédiatement</b> l\'œil à l\'eau tiède, doucement, paupières ouvertes, pendant <b>au moins 15 minutes</b>. On prévient tout de suite un adulte, qui appelle le <b>centre antipoison</b> pendant le rinçage (en cas de détresse : <b>15</b> ou <b>112</b>).' },
  { kind: 'mcq', prompt: 'Pourquoi aérer la pièce quand on utilise des produits ménagers ?', choices: ['Pour ne pas respirer les vapeurs du produit', 'Pour que le produit sèche moins vite', 'Pour faire entrer la poussière', 'Ça ne sert à rien'], answer: 0,
    explain: 'Beaucoup de produits dégagent des vapeurs irritantes ou toxiques : <b>aérer</b> limite ce qu\'on respire.' },
  { kind: 'mcq', prompt: 'Comment se débarrasser d\'un reste de produit dangereux pour l\'environnement ?', choices: ['L\'apporter à la déchetterie', 'Le verser dans l\'évier', 'Le jeter dans le jardin', 'Le verser dans les toilettes'], answer: 0,
    explain: 'Versé dans l\'évier ou la nature, il pollue l\'eau et tue les êtres vivants. On l\'apporte à la <b>déchetterie</b> (point de collecte).' },
  { kind: 'mcq', prompt: 'Quelle est la différence entre un <b>danger</b> et un <b>risque</b> ?', choices: ['Le danger est ce que le produit peut faire ; le risque dépend de la façon dont on l\'utilise', 'C\'est exactement la même chose', 'Le risque est toujours plus grave que le danger', 'Le danger n\'existe que si on se blesse'], answer: 0,
    explain: 'Le <b>danger</b> est une propriété du produit (il est corrosif, inflammable…). Le <b>risque</b>, c\'est la possibilité d\'être blessé : il dépend de l\'exposition. Un produit corrosif bien fermé dans un placard présente peu de risque ; le manipuler sans gants en présente beaucoup.' },
  { kind: 'mcq', prompt: 'Tu vois un déboucheur signalé « corrosif » près de l’évier bouché. Comment réagir ?', choices: ['Laisser le produit fermé et prévenir un adulte', 'Ouvrir le produit pour vérifier de quel liquide il s’agit', 'Commencer le débouchage dès que tu as trouvé des gants'], answer: 0,
    explain: 'Le produit peut brûler gravement la peau ou les yeux. L’adulte décide comment intervenir d’après l’étiquette ; la présence de gants ne suffit pas.' },
  { kind: 'mcq', prompt: 'À quoi sert le bouchon « sécurité enfant » de certains produits ?', choices: ['À rendre l\'ouverture plus difficile pour les jeunes enfants', 'À rendre le produit moins dangereux', 'À éviter qu\'il sèche', 'À le rendre plus joli'], answer: 0,
    explain: 'Ce bouchon est difficile à ouvrir pour un jeune enfant : il réduit le <b>risque</b> d\'intoxication. Le produit, lui, reste aussi dangereux.' },
  { kind: 'mcq', prompt: 'Sur une étiquette, que signifie le mot « <b>Danger</b> » à côté des pictogrammes ?', choices: ['Le produit présente des dangers graves', 'Le produit n\'est pas dangereux', 'Le produit est périmé', 'Le produit est bio'], answer: 0,
    explain: 'Les mentions d\'avertissement sont « <b>Danger</b> » (dangers les plus graves) ou « <b>Attention</b> » (dangers moins graves).' },
];

const SCENES = [
  {
    title: '🏠 Inspection de la cuisine : trouve les situations dangereuses !',
    objects: [
      { x: 18, y: 72, icon: '🪣', label: 'Javel + vinaigre dans un seau', danger: true, explain: 'Mélanger de l\'eau de Javel et un acide (vinaigre, détartrant) libère du dichlore, un gaz toxique. Jamais de mélange !' },
      { x: 45, y: 55, icon: '🥤', label: 'Détartrant dans une bouteille de soda', danger: true, explain: 'On pourrait le boire par erreur ! Un produit reste dans son emballage d\'origine.' },
      { x: 75, y: 76, icon: '👶', label: 'Placard à produits ouvert près du bébé', danger: true, explain: 'Les produits doivent être hors de portée des enfants : en hauteur ou dans un placard fermé à clé.' },
      { x: 85, y: 46, icon: '🧴', label: 'Aérosol posé sur la plaque chaude', danger: true, explain: 'Un aérosol contient un gaz sous pression (souvent inflammable) : la chaleur peut le faire exploser.' },
      { x: 25, y: 20, icon: '🧤', label: 'Gants propres et produit fermé, rangé hors de portée', danger: false, explain: 'Dans cette situation personne ne manipule le produit : il est fermé et inaccessible. Des gants seuls ne rendent pas son utilisation sans risque.' },
      { x: 60, y: 20, icon: '🪟', label: 'Fenêtre ouverte pendant le ménage', danger: false, explain: 'Aérer est une bonne habitude pour ne pas respirer les vapeurs.' },
      { x: 40, y: 22, icon: '🧽', label: 'Liquide vaisselle bien fermé en hauteur', danger: false, explain: 'Rangé, fermé, hors de portée : c\'est parfait.' },
      { x: 55, y: 82, icon: '🍎', label: 'Pommes dans un saladier', danger: false, explain: 'Des fruits sur la table, aucun danger.' },
    ],
  },
  {
    title: '🚿 Inspection de la salle de bain et du garage : trouve les dangers !',
    objects: [
      { x: 20, y: 70, icon: '🙌', label: 'Déboucheur utilisé sans gants', danger: true, explain: 'Un déboucheur est corrosif : il brûle la peau. Gants et lunettes obligatoires.' },
      { x: 50, y: 50, icon: '🕯️', label: 'Alcool à brûler à côté d\'une bougie allumée', danger: true, explain: 'L\'alcool à brûler est inflammable : jamais près d\'une flamme.' },
      { x: 80, y: 72, icon: '🛢️', label: 'Huile de moteur vidée dans le caniveau', danger: true, explain: 'Cela pollue l\'eau et tue les êtres vivants : direction la déchetterie.' },
      { x: 82, y: 40, icon: '🔥', label: 'Bouteille de gaz contre le radiateur', danger: true, explain: 'Un gaz sous pression peut exploser s\'il est chauffé.' },
      { x: 35, y: 78, icon: '🚽', label: 'Javel et produit WC versés ensemble', danger: true, explain: 'Beaucoup de produits WC sont acides : avec l\'eau de Javel, ils libèrent un gaz toxique.' },
      { x: 18, y: 20, icon: '📖', label: 'Étiquette lue avant utilisation', danger: false, explain: 'Lire l\'étiquette est le premier réflexe de sécurité.' },
      { x: 62, y: 20, icon: '🗄️', label: 'Produits fermés dans une armoire en hauteur', danger: false, explain: 'Bien rangés, hors de portée des enfants : très bien.' },
      { x: 40, y: 22, icon: '🧼', label: 'Savon pour les mains', danger: false, explain: 'Le savon pour les mains s\'utilise sans danger particulier.' },
    ],
  },
];

const LIQUIDS = {
  eau: { name: 'l\'eau', color: '#74b9ff', mass: 1000 },
  huile: { name: 'l\'huile', color: '#fdcb6e', mass: 920 },
  vinaigre: { name: 'le vinaigre', color: '#fab1a0', mass: 1010 },
  miel: { name: 'le miel', color: '#e1a948', mass: 1400 },
  sirop: { name: 'le sirop de grenadine', color: '#ff7675', mass: 1300 },
  glycerine: { name: 'la glycérine', color: '#dfe6e9', mass: 1260 },
  cyclo: { name: 'le cyclohexane', color: '#ffeaa7', mass: 780 },
  petrole: { name: 'le pétrole lampant', color: '#ffe8a3', mass: 800 },
  salee: { name: 'l\'eau salée', color: '#81ecec', mass: 1030 },
  dichloro: { name: 'le dichlorométhane', color: '#e0e0e0', mass: 1330 },
};
const SETS = [['eau', 'huile'], ['huile', 'vinaigre'], ['huile', 'miel'], ['huile', 'sirop'], ['eau', 'cyclo'], ['huile', 'glycerine'], ['eau', 'petrole'], ['salee', 'huile'], ['eau', 'dichloro']];

const DENSITY_QUIZ = [
  { kind: 'mcq', prompt: 'Deux liquides sont « <b>non miscibles</b> ». Cela veut dire…', choices: ['qu\'ils ne se mélangent pas : on voit deux couches', 'qu\'ils se mélangent parfaitement', 'qu\'ils s\'évaporent', 'qu\'ils sont tous les deux de l\'eau'], answer: 0,
    explain: 'Non miscibles = ils ne se mélangent pas. Ils forment un <b>mélange hétérogène</b> avec deux couches séparées.' },
  { kind: 'mcq', prompt: 'L\'eau et le sirop de menthe sont…', choices: ['miscibles', 'non miscibles', 'insolubles', 'deux corps purs'], answer: 0,
    explain: 'Le sirop se mélange complètement à l\'eau : ils sont <b>miscibles</b> (mélange homogène).' },
  { kind: 'mcq', prompt: 'Dans un verre, l\'huile flotte au-dessus de l\'eau. Pourquoi ?', choices: ['Pour un même volume, l\'huile a une masse plus petite que l\'eau', 'L\'huile a été versée en dernier', 'L\'huile est plus chaude', 'L\'huile est un corps pur'], answer: 0,
    explain: 'À volume égal, l\'huile a une masse plus petite que l\'eau : environ <b>920 g</b> pour un litre de cette huile, contre environ <b>1 000 g</b> pour un litre d\'eau.' },
  { kind: 'mcq', prompt: 'On verse d\'abord l\'huile puis l\'eau dans un tube. Après quelques secondes…', choices: ['l\'huile remonte au-dessus de l\'eau', 'l\'eau reste au-dessus', 'les deux se mélangent', 'l\'huile disparaît'], answer: 0,
    explain: 'L\'ordre dans lequel on verse ne compte pas : le liquide de plus petite masse volumique finit toujours <b>au-dessus</b>.' },
  { kind: 'mcq', prompt: 'Dans une vinaigrette au repos, où se trouve l\'huile ?', choices: ['Au-dessus du vinaigre', 'Au fond', 'Mélangée partout', 'Elle s\'est évaporée'], answer: 0,
    explain: 'L\'huile est moins dense que le vinaigre (qui contient surtout de l\'eau) : elle forme la couche du <b>dessus</b>.' },
  { kind: 'mcq', prompt: 'Pourquoi un glaçon flotte-t-il sur l\'eau liquide ?', choices: ['Pour un même volume, la glace est plus légère que l\'eau liquide', 'Parce qu\'il est froid', 'Parce qu\'il contient de l\'air comprimé', 'Parce qu\'il est solide'], answer: 0,
    explain: 'Un litre de glace a une masse d\'environ 920 g, contre environ 1 000 g pour un litre d\'eau liquide : la glace flotte.' },
  { kind: 'mcq', prompt: '1 L de liquide A pèse 800 g et 1 L de liquide B pèse 1 200 g. A et B sont non miscibles. Lequel sera au fond ?', choices: ['Le liquide B', 'Le liquide A', 'Ça dépend de l\'ordre où on les verse', 'Aucun, ils se mélangent'], answer: 0,
    explain: 'Pour un même volume, B est plus lourd : il a la plus grande masse volumique et se place <b>au fond</b>.' },
  { kind: 'mcq', prompt: 'Un mélange d\'eau et d\'huile est…', choices: ['un mélange hétérogène', 'un mélange homogène', 'un corps pur', 'une solution'], answer: 0,
    explain: 'On distingue deux couches : c\'est un mélange <b>hétérogène</b>.' },
];

export default {
  id: 'pc-ch3',
  subject: 'pc',
  title: 'Chapitre 3 – Sécurité : produits dangereux et liquides non miscibles',
  short: 'Ch. 3',
  lessons: [
    {
      id: 'pc3-memo', title: 'Mémo des pictogrammes', icon: 'book', engine: 'memory', topic: 'Pictogrammes de danger',
      params: { pairs: MEMORY_PAIRS, perGame: 6, prompt: 'Associe chaque pictogramme à son nom !' },
    },
    {
      id: 'pc3-picto', title: 'Que dit ce pictogramme ?', icon: 'shield', engine: 'quiz', topic: 'Pictogrammes de danger',
      params: { generate: pictoQuestion, count: 8 },
    },
    {
      id: 'pc3-hunt', title: 'L\'inspecteur sécurité', icon: 'eye', engine: 'hunt', topic: 'Dangers des produits ménagers',
      params: { scenes: SCENES, count: 2 },
    },
    {
      id: 'pc3-safety', title: 'Ne jamais mélanger !', icon: 'shield', engine: 'quiz', topic: 'Dangers des produits ménagers',
      params: { questions: SAFETY_QUIZ, count: 8 },
    },
    {
      id: 'pc3-safe-order', title: 'Le bon réflexe', icon: 'shield', engine: 'order', topic: 'Dangers des produits ménagers',
      params: {
        count: 2,
        sequences: [
          { title: 'Utiliser un produit ménager en sécurité', steps: ['Lire l\'étiquette et les pictogrammes', 'Mettre des gants (et des lunettes si nécessaire)', 'Utiliser le produit seul, sans le mélanger, en aérant', 'Bien refermer et ranger hors de portée des enfants'], explain: 'Lire, se protéger, utiliser seul, ranger.' },
          { title: 'Quelqu\'un a avalé un produit ménager ; il est conscient et respire normalement', steps: ['Prévenir un adulte', 'Appeler le centre antipoison sans attendre', 'Donner le nom du produit (garder l\'emballage)', 'Suivre les consignes données au téléphone'], explain: 'Ne pas faire vomir et ne rien faire boire. En cas de détresse, appeler le <b>15</b> ou le <b>112</b>.' },
        ],
      },
    },
    {
      id: 'pc3-tube', title: 'Le tube mystère', icon: 'flask', engine: 'tube', topic: 'Liquides non miscibles',
      params: { liquids: LIQUIDS, sets: SETS, count: 4 },
    },
    {
      id: 'pc3-dens', title: 'Qui flotte ?', icon: 'shield', engine: 'quiz', topic: 'Liquides non miscibles',
      params: { questions: DENSITY_QUIZ, count: 6 },
    },
    {
      id: 'pc3-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Sécurité et liquides (révision)', boss: true,
      params: {
        parts: [
          { engine: 'quiz', params: { generate: pictoQuestion, count: 3 } },
          { engine: 'quiz', params: { questions: [...SAFETY_QUIZ, ...DENSITY_QUIZ], count: 4 } },
          { engine: 'tube', params: { liquids: LIQUIDS, sets: SETS, count: 1 } },
        ],
      },
    },
  ],
};
