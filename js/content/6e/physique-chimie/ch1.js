// Physique-chimie – Chapitre 1 : états de la matière, changements d'état, masse et volume, unités.
// Hand-written question banks + generators (graduated cylinder reading, unit conversions).
import { pick, fmt } from '../../../core.js';

const MATERIAL_BINS = [
  { id: 'transp', label: 'Transparence', icon: '👁️' },
  { id: 'rigid', label: 'Rigidité', icon: '📏' },
  { id: 'water', label: 'Imperméabilité', icon: '💧' },
  { id: 'magnet', label: 'Attraction par un aimant', icon: '🧲' },
];
const MATERIAL_ITEMS = [
  ['transp', 'Voir le titre à travers un protège-cahier', 'Une feuille de plastique transparent souple laisse lire le titre ; une feuille d’aluminium le masque.'],
  ['transp', 'Lire une graduation à travers la paroi d’une éprouvette', 'La transparence permet de voir nettement à travers la paroi.'],
  ['transp', 'Observer un insecte sans ouvrir sa boîte', 'Une paroi transparente permet de distinguer les détails de l’insecte.'],
  ['transp', 'Lire des lettres derrière une plaque de verre clair', 'Les lettres restent nettes à travers le verre clair.'],
  ['rigid', 'Comparer la flexion de deux bandes de mêmes dimensions', 'Pose les bandes sur des appuis identiques et applique la même charge au milieu. Celle qui fléchit le moins est la plus rigide dans cet essai.'],
  ['rigid', 'Éviter qu’une étagère ne plie sous ses livres', 'Une étagère doit peu se déformer sous sa charge.'],
  ['rigid', 'Garder une règle droite quand on appuie dessus', 'Une règle rigide se déforme peu.'],
  ['rigid', 'Choisir une planche qui se courbe peu sous un poids', 'On compare la résistance à la déformation avec la même charge.'],
  ['water', 'Empêcher la pluie de traverser la toile d’une tente', 'La toile doit arrêter l’eau.'],
  ['water', 'Vérifier si l’eau traverse un échantillon de tissu', 'On verse la même quantité d’eau sur chaque tissu et on regarde si elle passe dessous.'],
  ['water', 'Empêcher l’eau de traverser la paroi d’un récipient', 'Une paroi imperméable empêche l’eau de passer.'],
  ['water', 'Vérifier si des gouttes traversent le film d’un sac', 'On observe si des gouttes apparaissent de l’autre côté du film.'],
  ['magnet', 'Séparer des trombones en acier de morceaux de papier', 'L’aimant attire les trombones ordinaires en acier et laisse le papier.'],
  ['magnet', 'Trier des clous en fer et des chutes d’aluminium', 'Le fer est attiré par l’aimant, contrairement à l’aluminium dans cet essai.'],
  ['magnet', 'Reconnaître à distance une vis en acier ordinaire parmi des pièces en plastique', 'Approche un aimant et observe si une pièce se déplace vers lui.'],
].map(([bin, label, explain]) => ({ bin, label, explain }));

const MAGNET_BINS = [
  { id: 'yes', label: 'Attiré par l’aimant', icon: '🧲' },
  { id: 'no', label: 'Non attiré par l’aimant', icon: '➖' },
];
const MAGNET_ITEMS = [
  ['yes', 'Clou en fer : il se déplace vers l’aimant.'],
  ['no', 'Chute d’aluminium : elle ne bouge pas.'],
  ['yes', 'Trombone en acier ordinaire : il se colle à l’aimant.'],
  ['no', 'Lamelle de cuivre : elle ne bouge pas.'],
  ['no', 'Morceau de bois : il reste immobile.'],
  ['no', 'Pastille de plastique : elle reste en place.'],
  ['yes', 'Fil de fer : il saute vers l’aimant.'],
  ['no', 'Bande de papier : elle ne change pas de place.'],
].map(([bin, label]) => ({ bin, label, explain: 'On classe chaque échantillon à partir du résultat de l’essai. Tous les métaux ne sont pas attirés par l’aimant.' }));

/* ---------- 1. Les trois états ---------- */
const STATE_BINS = [
  { id: 'solide', label: 'Solide', icon: '🧊', desc: 'forme propre et volume propre' },
  { id: 'liquide', label: 'Liquide', icon: '💧', desc: 'volume propre, prend la forme du récipient' },
  { id: 'gaz', label: 'Gaz', icon: '💨', desc: 'occupe tout l\'espace disponible' },
];

const STATE_ITEMS = [
  { label: 'Un glaçon', icon: '🧊', bin: 'solide', explain: 'Le glaçon garde sa forme tout seul : c\'est de l\'eau à l\'état <b>solide</b>.' },
  { label: 'Un caillou', icon: '🪨', bin: 'solide', explain: 'Je peux le poser n\'importe où, il garde sa forme : <b>solide</b>.' },
  { label: 'Du sable', icon: '🏖️', bin: 'solide', explain: 'Piège ! Le tas de sable prend la forme du seau, mais chaque grain garde sa forme : c\'est un solide en poudre, donc <b>solide</b>.' },
  { label: 'De la farine', icon: '🥖', bin: 'solide', explain: 'La farine coule un peu comme un liquide, mais elle est faite de minuscules grains qui gardent leur forme : <b>solide</b> en poudre.' },
  { label: 'Une pièce de monnaie', icon: '🪙', bin: 'solide', explain: 'Le métal de la pièce a une forme propre : <b>solide</b>.' },
  { label: 'Du beurre sorti du frigo', icon: '🧈', bin: 'solide', explain: 'La plaquette de beurre froid garde sa forme : <b>solide</b>.' },
  { label: 'Une gomme', icon: '🧽', bin: 'solide', explain: 'Je peux la tordre, mais elle reprend sa forme : <b>solide</b>.' },
  { label: 'De l\'eau du robinet', icon: '🚰', bin: 'liquide', explain: 'L\'eau prend la forme du verre et sa surface est plate et horizontale : <b>liquide</b>.' },
  { label: 'De l\'huile', icon: '🫒', bin: 'liquide', explain: 'L\'huile coule et prend la forme de la bouteille : <b>liquide</b>.' },
  { label: 'Du lait', icon: '🥛', bin: 'liquide', explain: 'Le lait coule et prend la forme du bol : <b>liquide</b>.' },
  { label: 'Du jus d\'orange', icon: '🧃', bin: 'liquide', explain: 'Il coule, il prend la forme du verre : <b>liquide</b>.' },
  { label: 'Du chocolat fondu', icon: '🍫', bin: 'liquide', explain: 'Une fois fondu, le chocolat coule : il est devenu <b>liquide</b>.' },
  { label: 'Du sirop de menthe', icon: '🍹', bin: 'liquide', explain: 'Le sirop coule (lentement) et prend la forme du récipient : <b>liquide</b>.' },
  { label: 'L\'air d\'un ballon', icon: '🎈', bin: 'gaz', explain: 'L\'air remplit tout le ballon et on peut le comprimer : c\'est un <b>gaz</b>.' },
  { label: 'La vapeur d\'eau', icon: '♨️', bin: 'gaz', explain: 'La vapeur d\'eau est de l\'eau à l\'état <b>gaz</b> : elle est invisible !' },
  { label: 'Le gaz qui alimente la flamme d\'une cuisinière', icon: '🔥', bin: 'gaz', explain: 'Ce gaz (le gaz naturel par exemple) sort du brûleur à l\'état <b>gaz</b> : il occupe tout l\'espace offert.' },
  { label: 'Les bulles d\'une boisson gazeuse', icon: '🫧', bin: 'gaz', explain: 'Les bulles contiennent du dioxyde de carbone, un <b>gaz</b>.' },
  { label: 'L\'hélium d\'un ballon qui s\'envole', icon: '🎈', bin: 'gaz', explain: 'L\'hélium remplit tout le ballon : c\'est un <b>gaz</b>.' },
];

const PROPS_QUIZ = [
  { kind: 'mcq', prompt: 'Quel état de la matière a une <b>forme propre</b> (il garde sa forme tout seul) ?', choices: ['L\'état solide', 'L\'état liquide', 'L\'état gazeux'], answer: 0,
    explain: 'Seul un <b>solide</b> garde sa forme quand on le change de récipient. Un liquide ou un gaz prend la forme du récipient.' },
  { kind: 'mcq', prompt: 'On verse 20 cL d\'eau d\'un verre haut dans une assiette creuse. Que se passe-t-il ?', choices: ['La forme change mais le volume reste 20 cL', 'La forme et le volume changent', 'Rien ne change', 'Le volume augmente car l\'assiette est plus large'], answer: 0,
    explain: 'Un liquide n\'a pas de forme propre mais il a un <b>volume propre</b> : toujours 20 cL, quelle que soit la forme du récipient.' },
  { kind: 'mcq', prompt: 'Au repos, la surface libre d\'un liquide est…', choices: ['plane et horizontale', 'toujours bombée vers le haut', 'penchée comme le récipient', 'en forme de vague'], answer: 0,
    explain: 'Même si je penche le verre, la surface de l\'eau reste <b>plane et horizontale</b>.' },
  { kind: 'mcq', prompt: 'On bouche une seringue pleine d\'<b>air</b> et on appuie sur le piston. Que se passe-t-il ?', choices: ['Le piston s\'enfonce : l\'air se comprime', 'Le piston ne bouge pas du tout', 'L\'air se transforme en eau', 'La seringue se vide'], answer: 0,
    explain: 'Un gaz est <b>compressible</b> : on peut le serrer dans un plus petit volume.' },
  { kind: 'mcq', prompt: 'On bouche une seringue pleine d\'<b>eau</b> et on appuie sur le piston. Que se passe-t-il ?', choices: ['Le piston ne s\'enfonce presque pas', 'Le piston s\'enfonce facilement', 'L\'eau devient de la vapeur', 'L\'eau devient de la glace'], answer: 0,
    explain: 'Un liquide est presque <b>incompressible</b> : on ne peut pas réduire son volume en appuyant.' },
  { kind: 'mcq', prompt: 'Un gaz enfermé dans un récipient…', choices: ['occupe tout l\'espace disponible', 'reste en bas du récipient', 'garde sa forme', 'forme une surface plane'], answer: 0,
    explain: 'Un gaz n\'a ni forme propre ni volume propre : il <b>occupe tout l\'espace</b> qu\'on lui offre.' },
  { kind: 'mcq', prompt: 'Le sable prend la forme du seau. Pourtant, c\'est…', choices: ['un solide, car chaque grain garde sa forme', 'un liquide, car il coule', 'un gaz, car il y a de l\'air entre les grains', 'un mélange de liquide et de gaz'], answer: 0,
    explain: 'Le sable est un <b>solide divisé</b> (en grains) : si je regarde à la loupe, chaque grain a sa forme propre.' },
  { kind: 'mcq', prompt: 'Quel état est <b>compressible</b> ?', choices: ['L\'état gazeux', 'L\'état liquide', 'L\'état solide'], answer: 0,
    explain: 'Seul le <b>gaz</b> se comprime facilement : c\'est pour ça qu\'on peut gonfler un pneu.' },
  { kind: 'mcq', prompt: 'Quelles sont les deux propriétés d\'un <b>liquide</b> ?', choices: ['Pas de forme propre, mais un volume propre', 'Une forme propre et un volume propre', 'Ni forme propre, ni volume propre', 'Une forme propre, mais pas de volume propre'], answer: 0,
    explain: 'Le liquide prend la forme du récipient, mais son <b>volume</b> ne change pas.' },
  { kind: 'mcq', prompt: 'Quelles sont les deux propriétés d\'un <b>gaz</b> ?', choices: ['Ni forme propre, ni volume propre', 'Une forme propre et un volume propre', 'Pas de forme propre, mais un volume propre', 'Une forme propre, mais pas de volume propre'], answer: 0,
    explain: 'Le gaz prend la forme du récipient et <b>occupe tout son volume</b>.' },
  { kind: 'mcq', prompt: 'Pourquoi un pneu de vélo peut-il contenir beaucoup d\'air ?', choices: ['Parce que l\'air est compressible', 'Parce que l\'air est un solide', 'Parce que le pneu est en métal', 'Parce que l\'air n\'a pas de masse'], answer: 0,
    explain: 'Avec la pompe, on <b>comprime</b> l\'air : on en fait entrer beaucoup dans un petit volume.' },
  { kind: 'mcq', prompt: 'L\'air a-t-il une masse ?', choices: ['Oui, un ballon gonflé est plus lourd que le même ballon vide', 'Non, l\'air ne pèse rien', 'Seulement quand il fait froid', 'Seulement dehors'], answer: 0,
    explain: 'L\'air est de la matière : il a une <b>masse</b> (environ 1,2 g par litre). On peut le vérifier avec une balance précise.' },
  { kind: 'mcq', prompt: 'Que se passe-t-il quand on penche un verre d\'eau (sans la renverser) ?', choices: ['La surface de l\'eau reste horizontale', 'La surface penche avec le verre', 'L\'eau garde la forme du verre droit', 'Le volume d\'eau diminue'], answer: 0,
    explain: 'La surface libre d\'un liquide au repos reste toujours <b>horizontale</b>, comme un niveau à bulle.' },
  { kind: 'mcq', prompt: 'On transvase un glaçon d\'un verre à une assiette. Sa forme…', choices: ['ne change pas', 'devient celle de l\'assiette', 'devient ronde', 'disparaît'], answer: 0,
    explain: 'Le glaçon est <b>solide</b> : il a une forme propre (tant qu\'il ne fond pas).' },
  { kind: 'mcq', prompt: 'L\'odeur d\'un parfum se répand dans toute la pièce. Cela montre qu\'un gaz…', choices: ['occupe tout l\'espace disponible', 'a une forme propre', 'reste près du flacon', 'est incompressible'], answer: 0,
    explain: 'Le parfum devenu gaz se répand partout : un gaz <b>occupe tout l\'espace</b> qu\'on lui laisse.' },
  { kind: 'mcq', prompt: 'En sortant d’une bouilloire, l’eau passe par une zone transparente, puis forme un panache blanc plus loin. Dans quel état est-elle dans la première zone, puis dans le panache ?', choices: ['Gaz, puis gouttelettes liquides', 'Gouttelettes liquides, puis gaz', 'Gaz dans les deux zones', 'Gouttelettes liquides dans les deux zones'], answer: 0,
    explain: 'Juste à la sortie du bec, il y a un petit espace transparent : c\'est la <b>vapeur d\'eau</b>, un gaz invisible. Le « nuage » blanc plus loin, ce sont de minuscules gouttes d\'eau liquide.' },
];

/* ---------- 2. Changements d'état ---------- */
const CHANGE_QUIZ = [
  { kind: 'mcq', prompt: 'Le passage de l\'état <b>solide</b> à l\'état <b>liquide</b> s\'appelle…', choices: ['la fusion', 'la solidification', 'la vaporisation', 'la liquéfaction'], answer: 0,
    explain: 'Solide → liquide, c\'est la <b>fusion</b> : le glaçon fond.' },
  { kind: 'mcq', prompt: 'Le passage de l\'état <b>liquide</b> à l\'état <b>solide</b> s\'appelle…', choices: ['la solidification', 'la fusion', 'la liquéfaction', 'la vaporisation'], answer: 0,
    explain: 'Liquide → solide, c\'est la <b>solidification</b> : l\'eau gèle au congélateur.' },
  { kind: 'mcq', prompt: 'Le passage de l\'état <b>liquide</b> à l\'état <b>gazeux</b> s\'appelle…', choices: ['la vaporisation', 'la liquéfaction', 'la fusion', 'la solidification'], answer: 0,
    explain: 'Liquide → gaz, c\'est la <b>vaporisation</b>. L\'évaporation se fait à la surface ; lors de l\'ébullition, des bulles de vapeur se forment dans le liquide.' },
  { kind: 'mcq', prompt: 'Le passage de l\'état <b>gazeux</b> à l\'état <b>liquide</b> s\'appelle…', choices: ['la liquéfaction', 'la vaporisation', 'la fusion', 'la solidification'], answer: 0,
    explain: 'Gaz → liquide, c\'est la <b>liquéfaction</b> : la buée sur un miroir froid.' },
  { kind: 'mcq', prompt: 'À la pression atmosphérique normale, la glace d\'eau pure fond à…', choices: ['0 °C', '100 °C', '10 °C', '−10 °C'], answer: 0,
    explain: 'La glace fond à <b>0 °C</b>, et l\'eau liquide gèle aussi à 0 °C.' },
  { kind: 'mcq', prompt: 'À la pression atmosphérique normale, l\'eau pure bout à…', choices: ['100 °C', '0 °C', '50 °C', '200 °C'], answer: 0,
    explain: 'L\'eau pure entre en <b>ébullition à 100 °C</b> à la pression atmosphérique normale (au niveau de la mer).' },
  { kind: 'mcq', prompt: 'On fait fondre 50 g de glace. Quelle masse d\'eau liquide obtient-on ?', choices: ['50 g', 'Moins de 50 g', 'Plus de 50 g', 'On ne peut pas savoir'], answer: 0,
    explain: 'Lors d\'un changement d\'état, la <b>masse se conserve</b> : 50 g de glace donnent 50 g d\'eau.' },
  { kind: 'mcq', prompt: 'Une bouteille d\'eau pleine et fermée, oubliée au congélateur, a éclaté. Pourquoi ?', choices: ['En gelant, l\'eau prend plus de place (son volume augmente)', 'En gelant, l\'eau devient plus lourde', 'Le froid casse le plastique tout seul', 'L\'eau s\'est transformée en gaz'], answer: 0,
    explain: 'Quand l\'eau se solidifie, son <b>volume augmente</b> (la masse, elle, ne change pas). La glace pousse sur la bouteille.' },
  { kind: 'mcq', prompt: 'Le linge mouillé sèche sur le fil. L\'eau du linge…', choices: ['s\'évapore : elle devient vapeur d\'eau', 'se solidifie', 'se liquéfie', 'disparaît complètement de la Terre'], answer: 0,
    explain: 'C\'est une <b>évaporation</b> (une vaporisation lente) : l\'eau passe dans l\'air sous forme de vapeur.' },
  { kind: 'mcq', prompt: 'De la buée apparaît sur le miroir de la salle de bains après la douche. C\'est…', choices: ['une liquéfaction de la vapeur d\'eau', 'une fusion', 'une vaporisation', 'une solidification'], answer: 0,
    explain: 'La vapeur d\'eau de l\'air touche le miroir froid et redevient liquide : <b>liquéfaction</b>.' },
  { kind: 'mcq', prompt: 'Lors d\'un changement d\'état, qu\'est-ce qui se conserve toujours ?', choices: ['La masse', 'Le volume', 'La forme', 'La température de la pièce'], answer: 0,
    explain: 'La <b>masse se conserve</b>. Le volume, lui, peut changer (l\'eau qui gèle prend plus de place).' },
  { kind: 'mcq', prompt: 'Le chocolat fondu se fige en refroidissant dans un moule. C\'est…', choices: ['une solidification', 'une fusion', 'une vaporisation', 'une liquéfaction'], answer: 0,
    explain: 'Le chocolat passe de liquide à solide : <b>solidification</b>.' },
  { kind: 'mcq', prompt: 'Des gouttes d\'eau apparaissent sur une canette sortie du frigo. D\'où viennent-elles ?', choices: ['De la vapeur d\'eau de l\'air qui se liquéfie', 'De la boisson qui traverse le métal', 'De la glace qui fond dans la canette', 'Du métal qui fond'], answer: 0,
    explain: 'L\'air contient de la vapeur d\'eau invisible. Au contact de la canette froide, elle se <b>liquéfie</b>.' },
  { kind: 'mcq', prompt: 'Une flaque disparaît au soleil. L\'eau a subi…', choices: ['une évaporation', 'une fusion', 'une solidification', 'une liquéfaction'], answer: 0,
    explain: 'L\'eau liquide devient vapeur d\'eau : <b>évaporation</b>, une vaporisation lente.' },
  { kind: 'mcq', prompt: 'Quand l\'eau bout dans une casserole, les grosses bulles qui montent contiennent…', choices: ['de la vapeur d\'eau', 'de l\'air', 'de l\'eau liquide', 'de la glace'], answer: 0,
    explain: 'Pendant l\'<b>ébullition</b>, de l\'eau se vaporise au cœur du liquide : les bulles sont remplies de vapeur d\'eau.' },
  { kind: 'mcq', prompt: 'Que fait un glaçon posé dans une pièce à 20 °C ?', choices: ['Il fond, car 20 °C est au-dessus de 0 °C', 'Il reste solide', 'Il se vaporise directement', 'Il grossit'], answer: 0,
    explain: 'Au-dessus de 0 °C, la glace <b>fond</b> : elle devient de l\'eau liquide.' },
];

function massChangeQuestion() {
  const m = pick([20, 35, 50, 80, 120, 150, 250, 400]);
  const [from, to, name] = pick([
    ['glace', 'eau liquide', 'fusion'],
    ['eau liquide', 'glace', 'solidification'],
    ['chocolat solide', 'chocolat fondu', 'fusion'],
    ['beurre solide', 'beurre fondu', 'fusion'],
  ]);
  return { kind: 'num', unit: 'g', topic: 'Changements d\'état', prompt: `On transforme complètement ${m} g de ${from} en ${to}, sans rien perdre. Quelle masse de ${to} obtient-on ?`,
    answer: m, explain: `C'est une ${name}, un changement d'état : la <b>masse se conserve</b>. On obtient <b>${m} g</b>.` };
}

const CHANGE_LAB = [
  { title: 'des glaçons qu\'on chauffe', add: '🧊', into: 'On chauffe doucement un bécher contenant des glaçons.', liquid: '#dff9fb', anim: 'melt', action: 'Chauffer',
    observe: 'Les glaçons deviennent de l\'eau liquide.', question: 'Comment s\'appelle ce changement d\'état ?',
    choices: ['La fusion', 'La solidification', 'La vaporisation', 'La liquéfaction'], answer: 0,
    explain: 'Solide → liquide : c\'est la <b>fusion</b>. La glace fond à 0 °C.' },
  { title: 'de l\'eau chauffée longtemps', add: '🔥', into: 'On chauffe de l\'eau pure dans un bécher, à la pression atmosphérique normale.', liquid: '#74b9ff', anim: 'bubbles', action: 'Chauffer',
    observe: 'De grosses bulles se forment dans tout le liquide, le thermomètre indique 100 °C.', question: 'Que se passe-t-il ?',
    choices: ['L\'ébullition : l\'eau se vaporise', 'Une fusion de l\'eau', 'Une solidification', 'Une liquéfaction'], answer: 0,
    explain: 'L\'eau <b>bout</b> : elle se vaporise rapidement à 100 °C (à la pression atmosphérique normale).' },
  { title: 'un bécher d\'eau qu\'on pèse avant et après congélation', add: '⚖️', into: 'On pèse un bécher et son eau (300 g au total), puis on les pèse après congélation, sans perdre ni ajouter d\'eau.', liquid: '#dff9fb', anim: 'none', action: 'Congeler et peser',
    observe: 'L\'eau est devenue de la glace. La balance indique toujours 300 g (bécher + eau), mais le niveau est un peu monté.', question: 'Que peut-on conclure ?',
    choices: ['La masse se conserve, le volume a augmenté', 'La masse a augmenté', 'La masse et le volume ont diminué', 'Rien n\'a changé du tout'], answer: 0,
    explain: 'Lors de la <b>solidification</b>, la <b>masse se conserve</b> (toujours 300 g pour le bécher et son eau) mais le volume de l\'eau augmente un peu.' },
  { title: 'une assiette froide au-dessus d\'une casserole d\'eau chaude', add: '🍽️', into: 'On tient une assiette froide au-dessus d\'une casserole d\'eau très chaude.', liquid: '#74b9ff', anim: 'none', action: 'Approcher l\'assiette',
    observe: 'Des gouttelettes d\'eau apparaissent sous l\'assiette.', question: 'Comment s\'appelle ce changement d\'état ?',
    choices: ['La liquéfaction', 'La fusion', 'La solidification', 'L\'ébullition'], answer: 0,
    explain: 'La vapeur d\'eau touche l\'assiette froide et redevient liquide : <b>liquéfaction</b>.' },
];

/* ---------- 3. Mesurer masse et volume ---------- */

/** Graduated cylinder (0 to 100 mL, one small mark every 5 mL) filled up to `level` mL, concave meniscus. */
export function cylinder(level) {
  const y0 = 200, k = 1.7; // y of 0 mL, px per mL
  const y = (v) => y0 - v * k;
  const ticks = [];
  for (let v = 0; v <= 100; v += 5) {
    const big = v % 20 === 0;
    ticks.push(`<line x1="40" x2="${big ? 62 : 52}" y1="${y(v)}" y2="${y(v)}" stroke="#2d3436" stroke-width="${big ? 2 : 1.2}"/>`);
    if (big) ticks.push(`<text x="68" y="${y(v) + 5}" font-size="13" fill="#2d3436">${v}</text>`);
  }
  const ly = y(level);
  return `<svg viewBox="0 0 140 230" width="140" height="230" role="img" aria-label="éprouvette graduée">
    <path d="M40 ${ly - 5} Q70 ${ly + 5} 100 ${ly - 5} L100 ${y0} L40 ${y0} Z" fill="#74b9ff" opacity=".75"/>
    <path d="M40 ${ly - 5} Q70 ${ly + 5} 100 ${ly - 5}" fill="none" stroke="#0984e3" stroke-width="2"/>
    <path d="M40 12 L40 ${y0 + 4} M100 12 L100 ${y0 + 4}" stroke="#636e72" stroke-width="3"/>
    <rect x="22" y="${y0 + 4}" width="96" height="10" rx="3" fill="#636e72"/>
    ${ticks.join('')}
    <text x="104" y="26" font-size="12" fill="#2d3436">mL</text>
  </svg>`;
}

function cylinderQuestion() {
  const level = pick([15, 25, 30, 35, 45, 55, 60, 65, 70, 85, 90, 95]);
  return { kind: 'num', unit: 'mL', topic: 'Mesurer une masse et un volume', visual: cylinder(level),
    prompt: 'Quel volume de liquide contient cette éprouvette graduée ?', answer: level,
    explain: `Je lis au <b>bas du ménisque</b> (le creux de la surface). Chaque petit trait vaut 5 mL : le liquide arrive à <b>${level} mL</b>.` };
}

const MEASURE_QUIZ = [
  { kind: 'mcq', prompt: 'Quel instrument utilise-t-on pour mesurer une <b>masse</b> ?', choices: ['Une balance', 'Une éprouvette graduée', 'Un thermomètre', 'Une règle'], answer: 0,
    explain: 'La masse se mesure avec une <b>balance</b>, en grammes (g) ou en kilogrammes (kg).' },
  { kind: 'mcq', prompt: 'Quel instrument permet de mesurer précisément le <b>volume</b> d\'un liquide en classe ?', choices: ['Une éprouvette graduée', 'Une balance', 'Un thermomètre', 'Un chronomètre'], answer: 0,
    explain: 'L\'<b>éprouvette graduée</b> est un tube étroit avec des graduations, souvent en mL.' },
  { kind: 'mcq', prompt: 'Pour lire le volume dans une éprouvette, on place l\'œil…', choices: ['à la hauteur de la surface du liquide', 'au-dessus de l\'éprouvette', 'sous l\'éprouvette', 'n\'importe où'], answer: 0,
    explain: 'L\'œil doit être <b>à la hauteur de la surface</b> du liquide, sinon on lit une mauvaise graduation.' },
  { kind: 'mcq', prompt: 'La surface de l\'eau dans une éprouvette est un peu creusée. On lit le volume…', choices: ['au bas du ménisque', 'en haut des bords du ménisque', 'au milieu de l\'éprouvette', 'sur le fond de l\'éprouvette'], answer: 0,
    explain: 'La surface de l\'eau est creusée : on lit au <b>bas de ce ménisque</b>, à hauteur des yeux.' },
  { kind: 'mcq', prompt: 'À quoi sert le bouton « Tare » (ou « 0 ») d\'une balance électronique ?', choices: ['À remettre l\'affichage à zéro avec le récipient posé dessus', 'À allumer la lumière', 'À doubler la masse affichée', 'À mesurer le volume'], answer: 0,
    explain: 'Je pose le récipient vide, j\'appuie sur <b>Tare</b> : la balance affiche 0. Ensuite elle n\'affiche que la masse de ce que j\'ajoute.' },
  { kind: 'mcq', prompt: 'Une balance affiche 180 g avec un bol vide de 80 g et de la farine. Quelle est la masse de farine ?', choices: ['100 g', '180 g', '260 g', '80 g'], answer: 0,
    explain: 'Masse de farine = 180 g − 80 g = <b>100 g</b>. Avec la tare, on n\'aurait même pas besoin de calculer.' },
  { kind: 'mcq', prompt: 'Dans la cuisine, pour mesurer 250 mL de lait, on peut utiliser…', choices: ['un verre doseur', 'une balance de salle de bains', 'un thermomètre', 'un mètre ruban'], answer: 0,
    explain: 'Le <b>verre doseur</b> est gradué en mL (ou cL, L) : c\'est un instrument de mesure de volume.' },
  { kind: 'mcq', prompt: 'L\'unité légale de masse est…', choices: ['le kilogramme (kg)', 'le litre (L)', 'le mètre (m)', 'le degré Celsius (°C)'], answer: 0,
    explain: 'La masse s\'exprime en <b>kilogrammes</b> (et en g, mg…). Le litre sert pour les volumes.' },
  { kind: 'mcq', prompt: 'Le litre (L) est une unité de…', choices: ['volume', 'masse', 'longueur', 'température'], answer: 0,
    explain: 'Le <b>litre</b> mesure un <b>volume</b>, c\'est-à-dire la place occupée.' },
  { kind: 'num', prompt: 'Une éprouvette contient 50 mL d\'eau. On y plonge entièrement un caillou : le niveau monte à 62 mL. Quel est le volume du caillou (en mL) ?', answer: 12, unit: 'mL',
    explain: 'Le caillou a poussé l\'eau : son volume = 62 − 50 = <b>12 mL</b>, soit 12 cm³.' },
  { kind: 'num', prompt: 'Une éprouvette contient 40 mL d\'eau. Avec une bille entièrement immergée, le niveau est à 47 mL. Quel est le volume de la bille (en cm³) ?', answer: 7, unit: 'cm³',
    explain: 'Volume de la bille = 47 − 40 = 7 mL, et <b>1 mL = 1 cm³</b> : donc <b>7 cm³</b>.' },
  { kind: 'mcq', prompt: 'Comment mesurer le volume d\'un petit caillou de forme irrégulière ?', choices: ['Le plonger dans une éprouvette d\'eau et regarder de combien le niveau monte', 'Le peser sur une balance', 'Mesurer sa longueur avec une règle', 'Le chauffer'], answer: 0,
    explain: 'On immerge complètement le caillou. Il prend la place d\'une partie de l\'eau : la <b>différence des volumes lus</b> donne son volume.' },
  { kind: 'mcq', prompt: 'Une éprouvette pleine d\'eau est retournée dans un bac d\'eau. On y recueille du gaz : il chasse 30 mL d\'eau. Quel volume de gaz a-t-on recueilli ?', choices: ['30 mL', '0 mL', '3 mL', '300 mL'], answer: 0,
    explain: 'Le gaz occupe la place de l\'eau qu\'il a chassée : son volume est <b>30 mL</b>.' },
  { kind: 'mcq', prompt: 'Pour peser du sel, on pose une coupelle vide sur la balance et on appuie sur « Tare ». Que doit afficher la balance juste après ?', choices: ['0 g', 'La masse de la coupelle', 'La masse du sel', '100 g'], answer: 0,
    explain: 'La <b>tare</b> remet l\'affichage à <b>0 g</b> : la masse de la coupelle n\'est plus comptée.' },
  { kind: 'mcq', prompt: 'Léa dit : « Ce sac a un volume de 3 kg. » Qu\'est-ce qui ne va pas ?', choices: ['Le kg est une unité de masse, pas de volume', 'Il faut dire 3 kL', 'Rien, c\'est correct', 'Un sac n\'a pas de volume'], answer: 0,
    explain: 'Le kg mesure une <b>masse</b>. Un volume s\'exprime en L, mL, cm³…' },
  { kind: 'mcq', prompt: 'On veut verser exactement 35 mL d\'eau. Quel récipient choisir ?', choices: ['Une éprouvette graduée de 50 mL', 'Un seau de 10 L', 'Une tasse', 'Un bécher sans graduations'], answer: 0,
    explain: 'Une <b>éprouvette</b> de taille proche du volume voulu donne la mesure la plus précise.' },
];

/* ---------- 4. Unités et conversions ---------- */
const CONV_QUIZ = [
  { kind: 'num', prompt: '1 kg = … g', answer: 1000, unit: 'g', explain: '<b>1 kg = 1 000 g</b> (« kilo » veut dire mille).' },
  { kind: 'num', prompt: '1 g = … mg', answer: 1000, unit: 'mg', explain: '<b>1 g = 1 000 mg</b> (« milli » veut dire millième).' },
  { kind: 'num', prompt: '1 L = … mL', answer: 1000, unit: 'mL', explain: '<b>1 L = 1 000 mL</b>.' },
  { kind: 'num', prompt: '1 L = … cL', answer: 100, unit: 'cL', explain: '<b>1 L = 100 cL</b> (« centi » veut dire centième).' },
  { kind: 'num', prompt: '1 mL = … cm³', answer: 1, unit: 'cm³', explain: '<b>1 mL = 1 cm³</b> : un petit cube de 1 cm de côté contient 1 mL.' },
  { kind: 'num', prompt: '1 L = … cm³', answer: 1000, unit: 'cm³', explain: '1 L = 1 000 mL et 1 mL = 1 cm³, donc <b>1 L = 1 000 cm³</b>.' },
  { kind: 'num', prompt: '1 dm³ = … L', answer: 1, unit: 'L', explain: '<b>1 dm³ = 1 L</b> : un cube de 10 cm de côté contient exactement 1 litre.' },
  { kind: 'num', prompt: 'Une bouteille contient 1,5 L. Combien de mL cela fait-il ?', answer: 1500, unit: 'mL', explain: '1,5 × 1 000 = <b>1 500 mL</b>.' },
  { kind: 'num', prompt: 'Une canette contient 33 cL. Combien de mL cela fait-il ?', answer: 330, unit: 'mL', explain: '1 cL = 10 mL, donc 33 cL = <b>330 mL</b>.' },
  { kind: 'num', prompt: 'Un paquet de farine a une masse de 500 g. Combien de kg ?', answer: 0.5, unit: 'kg', explain: '500 ÷ 1 000 = <b>0,5 kg</b> : un demi-kilo.' },
  { kind: 'num', prompt: 'Un comprimé contient 500 mg de médicament. Combien de g ?', answer: 0.5, unit: 'g', explain: '500 mg ÷ 1 000 = <b>0,5 g</b>.' },
  { kind: 'mcq', prompt: 'Quelle est, environ, la masse de 1 L d\'eau ?', choices: ['1 kg', '1 g', '10 kg', '100 g'], answer: 0,
    explain: '<b>1 L d\'eau liquide a une masse d\'environ 1 kg</b> ; la masse de 1 mL est d\'environ 1 g.' },
  { kind: 'num', prompt: 'Une bouteille contient 2 L d\'eau. Quelle est, environ, la masse de cette eau (en kg) ?', answer: 2, unit: 'kg', explain: 'Puisqu\'un litre d\'eau liquide a une masse d\'environ 1 kg, celle de deux litres est d\'environ <b>2 kg</b>.' },
  { kind: 'mcq', prompt: 'Un litre d\'huile a une masse de 920 g et un litre d\'eau liquide d\'environ 1 kg. Quel liquide a la plus petite masse à volume égal ?', choices: ['L\'huile', 'L\'eau', 'Les deux ont forcément la même masse', 'On ne peut pas comparer'], answer: 0,
    explain: 'Les volumes sont égaux, mais <b>920 g est inférieur à 1 000 g</b>. L\'huile a la plus petite masse pour ce volume.' },
  { kind: 'mcq', prompt: 'Range du plus petit au plus grand : 1 L ; 50 cL ; 800 mL.', choices: ['50 cL < 800 mL < 1 L', '1 L < 50 cL < 800 mL', '800 mL < 50 cL < 1 L', '50 cL < 1 L < 800 mL'], answer: 0,
    explain: 'En mL : 50 cL = 500 mL ; 800 mL ; 1 L = 1 000 mL. Donc <b>50 cL < 800 mL < 1 L</b>.' },
  { kind: 'num', prompt: 'Un aquarium contient 30 dm³ d\'eau. Combien de litres ?', answer: 30, unit: 'L', explain: '1 dm³ = 1 L, donc <b>30 dm³ = 30 L</b>.' },
];

// [from, to, factor, values, explanation of the factor]
const CONVERSIONS = [
  ['kg', 'g', 1000, [2, 3.5, 0.25, 1.2, 0.8, 5], '1 kg = 1 000 g : on multiplie par 1 000'],
  ['g', 'kg', 0.001, [2500, 750, 1500, 300, 4000, 125], '1 000 g = 1 kg : on divise par 1 000'],
  ['g', 'mg', 1000, [2, 0.5, 1.5, 0.25, 3], '1 g = 1 000 mg : on multiplie par 1 000'],
  ['mg', 'g', 0.001, [500, 2000, 250, 1500, 750], '1 000 mg = 1 g : on divise par 1 000'],
  ['L', 'mL', 1000, [2, 0.5, 1.5, 0.25, 0.75, 3], '1 L = 1 000 mL : on multiplie par 1 000'],
  ['mL', 'L', 0.001, [2000, 500, 250, 1500, 750], '1 000 mL = 1 L : on divise par 1 000'],
  ['L', 'cL', 100, [2, 0.5, 1.5, 0.75, 0.33], '1 L = 100 cL : on multiplie par 100'],
  ['cL', 'mL', 10, [25, 33, 50, 75, 20, 15], '1 cL = 10 mL : on multiplie par 10'],
  ['L', 'cm³', 1000, [2, 0.5, 1.5, 0.25, 3], '1 L = 1 000 cm³ : on multiplie par 1 000'],
  ['cm³', 'mL', 1, [250, 15, 80, 500, 42], '1 cm³ = 1 mL : le nombre ne change pas'],
  ['cm³', 'L', 0.001, [2000, 500, 1500, 250], '1 000 cm³ = 1 L : on divise par 1 000'],
  ['dm³', 'L', 1, [5, 12, 0.5, 30], '1 dm³ = 1 L : le nombre ne change pas'],
];

function convQuestion() {
  const [from, to, f, values, rule] = pick(CONVERSIONS);
  const v = pick(values);
  const r = Math.round(v * f * 1e6) / 1e6;
  return { kind: 'num', unit: to, topic: 'Unités de masse et de volume', prompt: `Convertis : ${fmt(v)} ${from} = … ${to}`,
    answer: r, explain: `${rule}. Donc ${fmt(v)} ${from} = <b>${fmt(r)} ${to}</b>.` };
}

export default {
  id: 'pc-ch1',
  detail: 'Rappel de conception : avant de fabriquer un protège-cahier, compare des échantillons par des essais (souplesse, transparence, passage de l’eau). Un prototype permet ensuite de vérifier si le cahier est protégé et son titre lisible.',
  subject: 'pc',
  title: 'Chapitre 1 – États de la matière, masse et volume',
  short: 'Ch. 1',
  lessons: [
    {
      id: 'pc1-materiaux', title: 'Trier les matériaux par propriétés', icon: 'shapes', engine: 'mix', topic: 'Propriétés et choix des matériaux',
      params: { parts: [
        { engine: 'sort', params: { bins: MAGNET_BINS, items: MAGNET_ITEMS, perRound: 6, prompt: 'On approche le même aimant de chaque échantillon. Trie-les selon ce qui a été observé.' } },
        { engine: 'sort', params: { bins: MATERIAL_BINS, items: MATERIAL_ITEMS, perRound: 6, prompt: 'Quelle propriété veut-on vérifier ? Un matériau peut avoir plusieurs propriétés.', questionPrompt: 'Quelle propriété de ce matériau l’essai permet-il de vérifier ?' } },
      ] },
    },
    {
      id: 'pc1-etats', title: 'Solide, liquide ou gaz ?', icon: 'shapes', engine: 'sort', topic: 'Les trois états de la matière',
      params: { bins: STATE_BINS, items: STATE_ITEMS, perRound: 8, prompt: 'Dans quel état est chaque matière, dans la situation décrite sur la carte ? Range chaque carte !' },
    },
    {
      id: 'pc1-props', title: 'Forme, volume, compression', icon: 'flask', engine: 'quiz', topic: 'Les trois états de la matière',
      params: { questions: PROPS_QUIZ, count: 8 },
    },
    {
      id: 'pc1-chgt', title: 'Les changements d\'état', icon: 'flask', engine: 'mix', topic: 'Changements d\'état',
      params: {
        parts: [
          { engine: 'lab', params: { experiments: CHANGE_LAB, count: 2 } },
          { engine: 'quiz', params: { questions: CHANGE_QUIZ, generate: massChangeQuestion, generateRatio: 0.15, count: 6 } },
        ],
      },
    },
    {
      id: 'pc1-mesure', title: 'Mesurer masse et volume', icon: 'calculator', engine: 'quiz', topic: 'Mesurer une masse et un volume',
      params: { questions: MEASURE_QUIZ, generate: cylinderQuestion, generateRatio: 0.35, count: 8 },
    },
    {
      id: 'pc1-unites', title: 'Unités et conversions', icon: 'review', engine: 'quiz', topic: 'Unités de masse et de volume',
      params: { questions: CONV_QUIZ, generate: convQuestion, generateRatio: 0.5, count: 8 },
    },
    {
      id: 'pc1-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'États de la matière, masse et volume (révision)', boss: true,
      params: {
        parts: [
          { engine: 'sort', params: { bins: STATE_BINS, items: STATE_ITEMS, perRound: 4 } },
          { engine: 'quiz', params: { questions: [...PROPS_QUIZ, ...CHANGE_QUIZ], count: 3 } },
          { engine: 'lab', params: { experiments: CHANGE_LAB, count: 1 } },
          { engine: 'quiz', params: { questions: [...MEASURE_QUIZ, ...CONV_QUIZ], generate: () => (Math.random() < 0.5 ? cylinderQuestion() : convQuestion()), generateRatio: 0.4, count: 4 } },
        ],
      },
    },
  ],
};
