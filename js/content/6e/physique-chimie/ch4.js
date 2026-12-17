// Physique-chimie – Chapitre 4 : les mouvements (trajectoire, vitesse constante ou variable, calcul et ordres de grandeur).
// Hand-written question banks + generators (chronophotographs, v = d / t).
import { pick, fmt } from '../../../core.js';

/* ---------- chronophotograph drawings ---------- */

/** Positions photographed at equal time intervals, with the first point marked 1. */
function chrono(points, title) {
  return `<svg viewBox="0 0 300 80" width="300" height="80" style="max-width:100%" role="img" aria-label="${title}">
    <rect x="1" y="1" width="298" height="78" rx="8" fill="#f5f6fa" stroke="#dfe6e9"/>
    ${points.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${i === 0 ? '#e17055' : '#0984e3'}"/>`).join('')}
    <text x="${points[0][0]}" y="${Math.min(points[0][1] + 17, 77)}" font-size="12" text-anchor="middle" fill="#2d3436">1</text>
    <text x="292" y="13" font-size="11" text-anchor="end" fill="#636e72">1 : départ</text>
  </svg>`;
}

const line = (xs) => {
  const gaps = xs.slice(1).map((x, i) => x - xs[i]).join(', ');
  return chrono(xs.map((x) => [x, 38]), `Positions alignées, prises à intervalles de temps égaux. Depuis le départ, les distances entre deux positions successives sont : ${gaps} unités du dessin.`);
};
const UNIFORM = line([20, 60, 100, 140, 180, 220, 260]);
const SPEEDUP = line([12, 22, 36, 54, 78, 108, 146, 192, 246]);
const SLOWDOWN = line([20, 82, 136, 180, 216, 244, 264, 278, 288]);
const CIRCLE = chrono(Array.from({ length: 10 }, (_, i) => [150 + 30 * Math.cos((i * Math.PI) / 5), 38 + 30 * Math.sin((i * Math.PI) / 5)]),
  'Dix positions successives forment une boucle fermée. Chaque position est à la même distance du centre de la boucle.');
const CURVE = chrono(Array.from({ length: 9 }, (_, i) => { const x = 20 + i * 32; return [x, 66 - 50 * (1 - ((x - 148) / 128) ** 2)]; }),
  'Les positions vont de gauche à droite. Elles montent de moins en moins vite, puis redescendent de plus en plus vite. Le tracé ne se referme pas.');

/* ---------- 1. Trajectoires ---------- */
const TRAJ_BINS = [
  { id: 'rect', label: 'Rectiligne', icon: '📏', desc: 'une ligne droite' },
  { id: 'circ', label: 'Circulaire', icon: '⭕', desc: 'un cercle (ou un morceau de cercle)' },
  { id: 'curv', label: 'Courbe non circulaire', icon: '〰️', desc: 'une courbe qui ne suit pas un cercle' },
];

const TRAJ_ITEMS = [
  { label: 'Une pomme qui tombe de l\'arbre (vue du sol)', icon: '🍎', bin: 'rect', explain: 'La pomme tombe tout droit vers le bas : trajectoire <b>rectiligne</b>.' },
  { label: 'Un train sur une voie toute droite (vu du quai)', icon: '🚆', bin: 'rect', explain: 'La voie est droite : trajectoire <b>rectiligne</b>.' },
  { label: 'Une boule de bowling lancée bien droit', icon: '🎳', bin: 'rect', explain: 'Elle roule en ligne droite vers les quilles : <b>rectiligne</b>.' },
  { label: 'Un ascenseur qui monte (vu du hall)', icon: '🛗', bin: 'rect', explain: 'L\'ascenseur monte verticalement : trajectoire <b>rectiligne</b>.' },
  { label: 'Un sprinteur sur la ligne droite du 100 m', icon: '🏃', bin: 'rect', explain: 'Le 100 m se court en ligne droite : <b>rectiligne</b>.' },
  { label: 'Une goutte de pluie qui tombe sans vent', icon: '💧', bin: 'rect', explain: 'Sans vent, elle tombe tout droit : <b>rectiligne</b>.' },
  { label: 'Le bout de l\'aiguille d\'une horloge', icon: '🕐', bin: 'circ', explain: 'La pointe tourne autour du centre de l\'horloge : trajectoire <b>circulaire</b>.' },
  { label: 'Une nacelle de grande roue (vue du sol)', icon: '🎡', bin: 'circ', explain: 'La nacelle tourne autour de l\'axe de la roue : trajectoire <b>circulaire</b>.' },
  { label: 'Le bout d\'une pale d\'éolienne', icon: '🌬️', bin: 'circ', explain: 'La pale tourne autour de son axe : le bout décrit un cercle, trajectoire <b>circulaire</b>.' },
  { label: 'Un enfant sur un manège (vu du sol)', icon: '🎠', bin: 'circ', explain: 'Le manège tourne : l\'enfant décrit un cercle, trajectoire <b>circulaire</b>.' },
  { label: 'Un point du bord d\'un CD qui tourne (vu du lecteur)', icon: '💿', bin: 'circ', explain: 'Le disque tourne autour de son centre : <b>circulaire</b>.' },
  { label: 'Un ballon de basket lancé vers le panier', icon: '🏀', bin: 'curv', explain: 'Le ballon monte puis redescend en formant une courbe (pas un cercle) : <b>curviligne</b>.' },
  { label: 'Une voiture sur une route de montagne pleine de virages', icon: '🚗', bin: 'curv', explain: 'Les virages forment une ligne courbe quelconque : <b>curviligne</b>.' },
  { label: 'Un papillon qui volette de fleur en fleur', icon: '🦋', bin: 'curv', explain: 'Son vol fait des courbes dans tous les sens : <b>curviligne</b>.' },
  { label: 'Un skieur qui descend en slalom', icon: '⛷️', bin: 'curv', explain: 'Il zigzague entre les piquets en faisant des courbes : <b>curviligne</b>.' },
  { label: 'Un ballon de foot frappé en lob', icon: '⚽', bin: 'curv', explain: 'Le ballon monte puis retombe : sa trajectoire est une courbe, <b>curviligne</b>.' },
  { label: 'Un serpent qui ondule sur le sable (on suit sa tête)', icon: '🐍', bin: 'curv', explain: 'Sa tête dessine des vagues : sa trajectoire est <b>curviligne</b>.' },
];

/* ---------- 2. Vitesse constante ou variable ---------- */
const SPEED_QUIZ = [
  { kind: 'mcq', visual: UNIFORM, prompt: 'Les positions sont photographiées à intervalles de temps égaux. Comment varie la vitesse de la balle ?', choices: ['Elle est constante', 'Elle augmente', 'Elle diminue'], answer: 0,
    explain: 'Les points sont <b>régulièrement espacés</b> : la balle parcourt la même distance pendant chaque intervalle. Cela correspond à une vitesse constante dans ce modèle.' },
  { kind: 'mcq', visual: SPEEDUP, prompt: 'Les positions sont photographiées à intervalles de temps égaux. Comment varie la vitesse de la balle ?', choices: ['Elle augmente : la balle accélère', 'Elle diminue : la balle ralentit', 'Elle est constante'], answer: 0,
    explain: 'Les points sont de plus en plus <b>écartés</b> : à chaque intervalle, la balle va plus loin. Elle <b>accélère</b>.' },
  { kind: 'mcq', visual: SLOWDOWN, prompt: 'Les positions sont photographiées à intervalles de temps égaux. Comment varie la vitesse de la balle ?', choices: ['Elle diminue : la balle ralentit', 'Elle augmente : la balle accélère', 'Elle est constante'], answer: 0,
    explain: 'Les points sont de plus en plus <b>rapprochés</b> : la balle parcourt de moins en moins de distance. Elle <b>ralentit</b>.' },
  { kind: 'mcq', visual: CIRCLE, prompt: 'Quelle est la trajectoire de cet objet ?', choices: ['Circulaire', 'Rectiligne', 'Curviligne mais pas circulaire'], answer: 0,
    explain: 'Les positions forment un <b>cercle</b> : trajectoire circulaire.' },
  { kind: 'mcq', visual: CURVE, prompt: 'Quelle est la trajectoire de cette balle lancée ?', choices: ['Curviligne', 'Rectiligne', 'Circulaire'], answer: 0,
    explain: 'La balle monte puis redescend : ses positions forment une <b>courbe</b> qui n\'est pas un cercle. Trajectoire curviligne.' },
  { kind: 'mcq', visual: UNIFORM, prompt: 'Comment décrire complètement ce mouvement ?', choices: ['Rectiligne à vitesse constante', 'Rectiligne et accéléré', 'Circulaire à vitesse constante', 'Curviligne et ralenti'], answer: 0,
    explain: 'Les points sont alignés (<b>rectiligne</b>) et également espacés (<b>vitesse constante</b>).' },
  { kind: 'mcq', visual: SPEEDUP, prompt: 'Comment décrire complètement ce mouvement ?', choices: ['Rectiligne et accéléré', 'Rectiligne à vitesse constante', 'Rectiligne et ralenti', 'Circulaire et accéléré'], answer: 0,
    explain: 'Points alignés : <b>rectiligne</b>. Écarts de plus en plus grands : mouvement <b>accéléré</b>.' },
  { kind: 'mcq', prompt: 'Une voiture démarre à un feu vert. Son mouvement est…', choices: ['accéléré', 'ralenti', 'à vitesse constante'], answer: 0,
    explain: 'Au démarrage, la vitesse augmente : le mouvement est <b>accéléré</b>.' },
  { kind: 'mcq', prompt: 'Un vélo freine avant un stop. Son mouvement est…', choices: ['ralenti', 'accéléré', 'à vitesse constante'], answer: 0,
    explain: 'En freinant, la vitesse diminue : mouvement <b>ralenti</b>.' },
  { kind: 'mcq', prompt: 'Une bille est lâchée sans vitesse initiale. Que fait sa vitesse au début de la chute ?', choices: ['Elle augmente', 'Elle diminue', 'Elle reste la même'], answer: 0,
    explain: 'La bille part au repos et prend de la vitesse : son mouvement est <b>accéléré</b> au début de la chute.' },
  { kind: 'mcq', prompt: 'Une valise avance sur un tapis roulant d\'aéroport qui tourne toujours au même rythme. Sa vitesse est…', choices: ['constante', 'de plus en plus grande', 'de plus en plus petite'], answer: 0,
    explain: 'Le tapis avance toujours au même rythme : la valise parcourt la même distance chaque seconde, vitesse <b>constante</b>.' },
  { kind: 'mcq', prompt: 'Une balle roule sur l\'herbe puis s\'arrête toute seule. Son mouvement est…', choices: ['ralenti', 'accéléré', 'à vitesse constante'], answer: 0,
    explain: 'Elle va de moins en moins vite jusqu\'à s\'arrêter : mouvement <b>ralenti</b>.' },
  { kind: 'mcq', prompt: 'Sur une chronophotographie (photos prises à intervalles de temps égaux, mouvement de gauche à droite), que signifient des points de plus en plus rapprochés ?', choices: ['L\'objet ralentit', 'L\'objet accélère', 'L\'objet tourne en rond', 'L\'objet est immobile'], answer: 0,
    explain: 'Pendant le même temps, il parcourt moins de distance : il <b>ralentit</b>.' },
  { kind: 'mcq', prompt: 'Pour comparer les vitesses en regardant seulement les écarts entre positions, on prend les photos…', choices: ['à intervalles de temps égaux', 'n\'importe quand', 'seulement au début', 'par plusieurs appareils différents'], answer: 0,
    explain: 'Avec des <b>intervalles de temps égaux</b>, on peut comparer les distances parcourues entre deux images.' },
  { kind: 'mcq', prompt: 'Léo est assis dans un train qui roule. Par rapport à son siège, Léo est…', choices: ['immobile', 'en mouvement rectiligne', 'en mouvement accéléré'], answer: 0,
    explain: 'Léo ne bouge pas par rapport à son siège : il est <b>immobile</b> par rapport au train… mais en mouvement par rapport au quai ! Le mouvement dépend de l\'<b>observateur</b>.' },
  { kind: 'mcq', prompt: 'Un passager immobile dans un train qui roule est-il en mouvement par rapport au quai ?', choices: ['Oui, il s\'éloigne du quai avec le train', 'Non, il est assis', 'Seulement s\'il marche dans le couloir'], answer: 0,
    explain: 'Par rapport au quai, la position du passager change : il est <b>en mouvement</b>. Tout dépend de « par rapport à quoi ».' },
];

/* ---------- 3. Calculer une vitesse ---------- */
const CALC_QUIZ = [
  { kind: 'mcq', prompt: 'Un objet se déplace à vitesse constante. Quelle formule donne sa vitesse ?', choices: ['v = d ÷ t', 'v = d × t', 'v = t ÷ d', 'v = d + t'], answer: 0,
    explain: 'À vitesse constante, on divise la <b>distance parcourue</b> par la <b>durée</b> du trajet : v = d ÷ t.' },
  { kind: 'mcq', prompt: '« 50 km/h » se lit…', choices: ['50 kilomètres par heure', '50 kilomètres', '50 heures par kilomètre', '50 kilos par heure'], answer: 0,
    explain: 'km/h = <b>kilomètres par heure</b> : en 1 heure, on parcourt 50 km.' },
  { kind: 'mcq', prompt: 'Une voiture roule à 90 km/h. Cela veut dire que…', choices: ['en 1 heure, elle parcourt 90 km', 'en 90 heures, elle parcourt 1 km', 'elle a parcouru 90 km depuis son départ', 'elle pèse 90 kg'], answer: 0,
    explain: 'Une vitesse de 90 km/h, c\'est <b>90 km parcourus en 1 h</b> (si la vitesse reste constante).' },
  { kind: 'num', prompt: 'À vitesse constante, un cycliste parcourt 40 km en 2 h. Quelle est sa vitesse ?', answer: 20, unit: 'km/h',
    explain: 'v = d ÷ t = 40 ÷ 2 = <b>20 km/h</b>.' },
  { kind: 'num', prompt: 'À vitesse constante, un train parcourt 600 km en 2 h. Quelle est sa vitesse ?', answer: 300, unit: 'km/h',
    explain: 'v = 600 ÷ 2 = <b>300 km/h</b> : c\'est la vitesse d\'un TGV !' },
  { kind: 'num', prompt: 'Un robot parcourt 100 cm en 10 s à vitesse constante. Quelle est sa vitesse ?', answer: 10, unit: 'cm/s',
    explain: 'v = 100 ÷ 10 = <b>10 cm/s</b> : le robot parcourt 10 cm par seconde.' },
  { kind: 'num', prompt: 'Un piéton marche 15 km en 3 h à vitesse constante. Quelle est sa vitesse ?', answer: 5, unit: 'km/h',
    explain: 'v = 15 ÷ 3 = <b>5 km/h</b> : une vitesse de marche normale.' },
  { kind: 'num', prompt: 'Une voiture parcourt 160 km en 2 h à vitesse constante. Quelle est sa vitesse ?', answer: 80, unit: 'km/h',
    explain: '160 ÷ 2 = <b>80 km/h</b>.' },
  { kind: 'num', prompt: 'Un chariot roule 20 m en 10 s à vitesse constante. Quelle est sa vitesse ?', answer: 2, unit: 'm/s',
    explain: '20 ÷ 10 = <b>2 m/s</b>.' },
  { kind: 'num', prompt: 'Un bus parcourt 150 km en 3 h à vitesse constante. Quelle est sa vitesse ?', answer: 50, unit: 'km/h',
    explain: '150 ÷ 3 = <b>50 km/h</b>.' },
  { kind: 'num', prompt: 'Un nageur maintient la même vitesse sur 50 m parcourus en 25 s. Quelle est sa vitesse ?', answer: 2, unit: 'm/s',
    explain: 'v = 50 ÷ 25 = <b>2 m/s</b>.' },
  { kind: 'mcq', prompt: 'Deux chariots avancent à vitesse constante et parcourent la même distance. Lequel est le plus rapide ?', choices: ['Celui qui met le moins de temps', 'Celui qui met le plus de temps', 'Ils ont toujours la même vitesse'], answer: 0,
    explain: 'À distance égale, <b>plus la durée est courte, plus la vitesse est grande</b>.' },
  { kind: 'mcq', prompt: 'Alice et Ben roulent chacun à vitesse constante. Alice : 30 km en 1 h. Ben : 50 km en 2 h. Qui est le plus rapide ?', choices: ['Alice (30 km/h)', 'Ben (25 km/h)', 'Ils vont à la même vitesse'], answer: 0,
    explain: 'Alice : 30 km/h. Ben : 50 ÷ 2 = 25 km/h. <b>Alice</b> est la plus rapide.' },
  { kind: 'mcq', prompt: '« m/s » se lit…', choices: ['mètres par seconde', 'minutes par seconde', 'mètres par semaine', 'mètres sur sol'], answer: 0,
    explain: 'm/s = <b>mètres par seconde</b> : la distance parcourue en 1 seconde.' },
  { kind: 'num', prompt: 'Un escargot parcourt 18 m en 3 h à vitesse constante. Quelle est sa vitesse ?', answer: 6, unit: 'm/h',
    explain: '18 ÷ 3 = <b>6 m/h</b>. Pas très rapide !' },
];

function speedQuestion() {
  const kind = pick(['kmh', 'kmh', 'ms']);
  if (kind === 'kmh') {
    const t = pick([2, 3, 4, 5]);
    const v = pick([4, 5, 15, 20, 25, 30, 50, 60, 70, 80, 90, 100, 120]);
    const d = v * t;
    const who = v <= 5 ? 'Un randonneur' : v <= 30 ? 'Un cycliste' : 'Une voiture';
    return { kind: 'num', unit: 'km/h', topic: 'Calculer une vitesse', prompt: `${who} parcourt ${fmt(d)} km en ${t} h à vitesse constante. Quelle est sa vitesse ?`,
      answer: v, explain: `v = d ÷ t = ${fmt(d)} ÷ ${t} = <b>${v} km/h</b>.` };
  }
  const t = pick([2, 4, 5, 10, 20]);
  const v = pick([2, 3, 4, 5, 8, 10]);
  const d = v * t;
  return { kind: 'num', unit: 'm/s', topic: 'Calculer une vitesse', prompt: `Un chien court ${d} m en ${t} s à vitesse constante. Quelle est sa vitesse ?`,
    answer: v, explain: `v = d ÷ t = ${d} ÷ ${t} = <b>${v} m/s</b>.` };
}

/* ---------- 4. Ordres de grandeur ---------- */
const MAGNITUDE_QUIZ = [
  { kind: 'mcq', prompt: 'À quelle vitesse marche environ un piéton ?', choices: ['5 km/h', '50 km/h', '0,5 km/h', '500 km/h'], answer: 0,
    explain: 'Un piéton marche à environ <b>5 km/h</b> : 5 km en une heure.' },
  { kind: 'mcq', prompt: 'Quelle est la vitesse d\'un TGV en pleine ligne ?', choices: ['Environ 300 km/h', 'Environ 30 km/h', 'Environ 3 000 km/h', 'Environ 3 km/h'], answer: 0,
    explain: 'Un TGV roule à environ <b>300 km/h</b> sur les lignes à grande vitesse.' },
  { kind: 'mcq', prompt: 'Dans l\'air, le son se déplace à environ…', choices: ['340 m/s', '3 m/s', '300 000 km/s', '34 km/h'], answer: 0,
    explain: 'Le son va à environ <b>340 m/s</b> dans l\'air : environ 1 km en 3 secondes.' },
  { kind: 'mcq', prompt: 'Dans le vide, la lumière se déplace à environ…', choices: ['300 000 km/s', '340 m/s', '300 km/h', '1 000 km/h'], answer: 0,
    explain: 'Dans le vide, sa vitesse vaut environ <b>300 000 km par seconde</b> !' },
  { kind: 'mcq', prompt: 'Pendant un orage, on voit l\'éclair avant d\'entendre le tonnerre. Pourquoi ?', choices: ['La lumière va beaucoup plus vite que le son', 'Le son va plus vite que la lumière', 'Le tonnerre se produit après l\'éclair', 'Les yeux sont plus près du ciel que les oreilles'], answer: 0,
    explain: 'L\'éclair et le tonnerre se produisent en même temps, mais la <b>lumière</b> (300 000 km/s) arrive presque tout de suite, alors que le <b>son</b> (340 m/s) met plus de temps.' },
  { kind: 'mcq', prompt: 'Quelle est la limite générale de vitesse sur autoroute en France par temps sec ?', choices: ['130 km/h', '13 km/h', '1 300 km/h', '50 km/h'], answer: 0,
    explain: 'La limite générale est <b>130 km/h</b> ; la signalisation peut imposer moins. Sur les sections normalement limitées à 130, la limite est de 110 km/h par temps de pluie.' },
  { kind: 'mcq', prompt: 'Un avion de ligne vole à environ…', choices: ['900 km/h', '90 km/h', '9 km/h', '90 000 km/h'], answer: 0,
    explain: 'Un avion de ligne vole à environ <b>900 km/h</b>, trois fois plus vite qu\'un TGV.' },
  { kind: 'mcq', prompt: 'Un cycliste sur une route plate roule à environ…', choices: ['20 km/h', '2 km/h', '200 km/h', '2 000 km/h'], answer: 0,
    explain: 'À vélo, on roule souvent autour de <b>20 km/h</b>.' },
  { kind: 'mcq', prompt: 'Quel animal est le plus lent ?', choices: ['L\'escargot', 'Le cheval', 'Le guépard', 'Le chien'], answer: 0,
    explain: 'L\'<b>escargot</b> avance de quelques mètres par heure seulement : environ 1 mm par seconde.' },
  { kind: 'mcq', prompt: 'Le guépard, l\'animal terrestre le plus rapide, peut courir à environ…', choices: ['100 km/h', '10 km/h', '1 000 km/h', '5 km/h'], answer: 0,
    explain: 'Le guépard dépasse <b>100 km/h</b> en pointe, mais seulement sur quelques centaines de mètres.' },
  { kind: 'mcq', prompt: 'En ville, la vitesse d\'une voiture est souvent limitée à…', choices: ['50 km/h (ou 30 km/h)', '130 km/h', '5 km/h', '300 km/h'], answer: 0,
    explain: 'En ville, c\'est <b>50 km/h</b>, et de plus en plus souvent 30 km/h.' },
  { kind: 'mcq', prompt: 'Quel est le plus rapide ?', choices: ['Le son dans l\'air', 'Un TGV', 'Une voiture sur autoroute', 'Un cycliste'], answer: 0,
    explain: 'Le son : 340 m/s, soit environ 1 200 km/h. Plus rapide que le TGV (300 km/h) !' },
  { kind: 'mcq', prompt: 'Un coureur de 100 m très rapide atteint environ…', choices: ['10 m/s', '100 m/s', '1 m/s', '340 m/s'], answer: 0,
    explain: 'Les meilleurs sprinteurs font le 100 m en un peu moins de 10 s : environ <b>10 m/s</b>.' },
  { kind: 'mcq', prompt: 'Quelle unité est la plus adaptée pour la vitesse de la lumière ?', choices: ['Le km/s', 'Le mm/h', 'Le m/h', 'Le cm/s'], answer: 0,
    explain: 'La lumière va si vite qu\'on l\'exprime en <b>kilomètres par seconde</b> : 300 000 km/s.' },
  { kind: 'mcq', prompt: 'On voit un éclair, puis on entend le tonnerre 3 secondes plus tard. L\'orage est à environ…', choices: ['1 km', '100 m', '10 km', '300 000 km'], answer: 0,
    explain: 'Le son parcourt 340 m chaque seconde : en 3 s, environ 1 000 m, soit <b>1 km</b>.' },
];

const MAGNITUDE_ORDER = [
  { title: 'Range du plus lent au plus rapide', steps: ['🐌 Escargot', '🚶 Piéton', '🚲 Cycliste', '🚗 Voiture sur autoroute', '🚄 TGV'],
    explain: 'Escargot (quelques m/h) < piéton (5 km/h) < vélo (20 km/h) < voiture (130 km/h) < TGV (300 km/h).' },
  { title: 'Range du plus lent au plus rapide', steps: ['🚶 Piéton', '🐆 Guépard', '✈️ Avion de ligne', '🔊 Le son dans l\'air', '💡 La lumière'],
    explain: 'Piéton 5 km/h < guépard 100 km/h < avion 900 km/h < son 1 200 km/h environ < lumière 300 000 km/s : la plus rapide de toutes.' },
  { title: 'Range du plus lent au plus rapide', steps: ['🐢 Tortue', '🏃 Coureur de 100 m (36 km/h)', '🚗 Voiture en ville (50 km/h)', '🚄 TGV'],
    explain: 'Tortue (moins de 1 km/h) < coureur (environ 36 km/h, soit 10 m/s) < voiture en ville (50 km/h) < TGV (300 km/h).' },
  { title: 'Range du plus lent au plus rapide', steps: ['🚲 Vélo (20 km/h)', '🛵 Scooter (45 km/h)', '🚗 Voiture (130 km/h)', '✈️ Avion (900 km/h)'],
    explain: 'On compare les nombres avec la <b>même unité</b> : 20 < 45 < 130 < 900 km/h.' },
];

export default {
  id: 'pc-ch4',
  subject: 'pc',
  title: 'Chapitre 4 – Les mouvements',
  short: 'Ch. 4',
  lessons: [
    {
      id: 'pc4-traj', title: 'Quelle trajectoire ?', icon: 'chart', engine: 'sort', topic: 'Trajectoires',
      params: { bins: TRAJ_BINS, items: TRAJ_ITEMS, perRound: 8, prompt: 'Rectiligne, circulaire ou curviligne ? Range chaque mouvement !' },
    },
    {
      id: 'pc4-vitesse', title: 'Accélère ou ralentit ?', icon: 'file', engine: 'quiz', topic: 'Vitesse constante ou variable',
      params: { questions: SPEED_QUIZ, count: 8 },
    },
    {
      id: 'pc4-calcul', title: 'Calculer une vitesse', icon: 'clock', engine: 'quiz', topic: 'Calculer une vitesse',
      params: { questions: CALC_QUIZ, generate: speedQuestion, generateRatio: 0.4, count: 8 },
    },
    {
      id: 'pc4-ordres', title: 'Du plus lent au plus rapide', icon: 'bolt', engine: 'mix', topic: 'Ordres de grandeur de vitesses',
      params: {
        parts: [
          { engine: 'order', params: { sequences: MAGNITUDE_ORDER, count: 2 } },
          { engine: 'quiz', params: { questions: MAGNITUDE_QUIZ, count: 6 } },
        ],
      },
    },
    {
      id: 'pc4-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Les mouvements (révision)', boss: true,
      params: {
        parts: [
          { engine: 'sort', params: { bins: TRAJ_BINS, items: TRAJ_ITEMS, perRound: 4 } },
          { engine: 'quiz', params: { questions: SPEED_QUIZ.filter((q) => q.kind === 'mcq'), count: 3 } },
          { engine: 'quiz', params: { questions: [...CALC_QUIZ, ...MAGNITUDE_QUIZ], generate: speedQuestion, generateRatio: 0.3, count: 4 } },
          { engine: 'order', params: { sequences: MAGNITUDE_ORDER, count: 1 } },
        ],
      },
    },
  ],
};
