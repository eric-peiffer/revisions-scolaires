// Physique-chimie – Chapitre 2 : mélanges, séparation des constituants, dissolution et transformation chimique.
// Hand-written question bank.
import { classification } from '../classify.js';

const BINS = [
  { id: 'pur', label: 'Corps pur', icon: '💎', desc: 'une seule espèce chimique' },
  { id: 'homo', label: 'Mélange homogène', icon: '🥤', desc: 'on ne distingue pas les constituants à l\'œil nu' },
  { id: 'hetero', label: 'Mélange hétérogène', icon: '🥗', desc: 'on voit au moins deux constituants' },
];

const MIXES = [
  { label: 'Eau distillée', icon: '💧', bin: 'pur', explain: 'L\'eau distillée ne contient que de l\'eau : une seule espèce chimique, c\'est un corps pur.' },
  { label: 'Eau salée', icon: '🧂', bin: 'homo', explain: 'Le sel est dissous : on ne le voit plus, mais il est là (l\'eau a un goût salé). Mélange homogène.' },
  { label: 'Eau boueuse', icon: '🟤', bin: 'hetero', explain: 'On voit des particules de terre en suspension : mélange hétérogène.' },
  { label: 'Vinaigrette', icon: '🥗', bin: 'hetero', explain: 'L\'huile et le vinaigre forment deux couches bien visibles : mélange hétérogène.' },
  { label: 'Air', icon: '🌬️', bin: 'homo', explain: 'L\'air est un mélange de gaz (environ 78 % de diazote, 21 % de dioxygène…) qu\'on ne peut pas distinguer : mélange homogène.' },
  { label: 'Sirop de menthe dilué dans l\'eau', icon: '🍹', bin: 'homo', explain: 'Le sirop se mélange complètement à l\'eau, la couleur est la même partout : mélange homogène.' },
  { label: 'Jus d\'orange avec pulpe', icon: '🍊', bin: 'hetero', explain: 'On voit des morceaux de pulpe : mélange hétérogène.' },
  { label: 'Dioxygène', icon: '🫧', bin: 'pur', explain: 'Le dioxygène est une seule espèce chimique : corps pur.' },
  { label: 'Eau du robinet', icon: '🚰', bin: 'homo', explain: 'L\'eau du robinet contient des sels minéraux dissous qu\'on ne voit pas : mélange homogène (ce n\'est pas un corps pur !).' },
  { label: 'Eau minérale', icon: '🍶', bin: 'homo', explain: 'L\'étiquette liste des minéraux dissous (calcium, magnésium…) : mélange homogène.' },
  { label: 'Eau et huile', icon: '🛢️', bin: 'hetero', explain: 'L\'huile ne se mélange pas à l\'eau : elle forme une couche au-dessus. Mélange hétérogène.' },
  { label: 'Sable et eau', icon: '🏖️', bin: 'hetero', explain: 'Le sable ne se dissout pas : on le voit au fond. Mélange hétérogène.' },
  { label: 'Sucre (saccharose)', icon: '🍬', bin: 'pur', explain: 'Le sucre en poudre est constitué d\'une seule espèce chimique, le saccharose : corps pur.' },
  { label: 'Chlorure de sodium pur', icon: '🧂', bin: 'pur', explain: 'Cet échantillon contient une seule espèce chimique, le chlorure de sodium : c\'est un corps pur.' },
  { label: 'Vinaigre', icon: '🍾', bin: 'homo', explain: 'Le vinaigre est de l\'eau contenant de l\'acide acétique dissous : mélange homogène.' },
  { label: 'Thé sucré (sans feuilles)', icon: '🍵', bin: 'homo', explain: 'Le sucre et les arômes du thé sont dissous : on ne distingue rien, mélange homogène.' },
  { label: 'Soupe avec des morceaux de légumes', icon: '🥣', bin: 'hetero', explain: 'On voit les morceaux : mélange hétérogène.' },
  { label: 'Fil de cuivre', icon: '🧵', bin: 'pur', explain: 'Un fil électrique en cuivre est fait d\'une seule espèce chimique, le cuivre : corps pur.' },
  { label: 'Glaçon d\'eau distillée', icon: '🧊', bin: 'pur', explain: 'C\'est de l\'eau pure à l\'état solide : corps pur (l\'état physique ne change pas la nature).' },
  { label: 'Café filtré', icon: '☕', bin: 'homo', explain: 'Après filtration, il ne reste plus de grains visibles : mélange homogène d\'eau et de substances dissoutes.' },
  { label: 'Granite (roche)', icon: '🪨', bin: 'hetero', explain: 'On voit des grains de différentes couleurs (quartz, mica, feldspath) : mélange hétérogène.' },
  { label: 'Grenadine à l\'eau', icon: '🧃', bin: 'homo', explain: 'La couleur est uniforme : le sirop est mélangé à l\'eau, mélange homogène.' },
  { label: 'Eau de mer avec du sable en suspension', icon: '🌊', bin: 'hetero', explain: 'Le sable se voit : mélange hétérogène (et l\'eau de mer elle-même contient du sel dissous).' },
];

const SEPARATION_QUIZ = [
  { kind: 'mcq', prompt: 'On veut récupérer le <b>sel</b> dissous dans de l\'eau salée. Quelle méthode utiliser ?', choices: ['L\'évaporation', 'La filtration', 'La décantation', 'L\'aimantation'], answer: 0,
    explain: 'Le sel est dissous : il traverse les filtres et ne se dépose pas. En faisant <b>évaporer</b> l\'eau (chauffage, soleil), le sel reste. C\'est le principe des marais salants.' },
  { kind: 'mcq', prompt: 'On veut obtenir de l\'<b>eau pure</b> à partir d\'eau salée. Quelle méthode ?', choices: ['La distillation', 'La filtration', 'La décantation', 'Ajouter du sucre'], answer: 0,
    explain: 'La <b>distillation</b> consiste à vaporiser l’eau puis à refroidir la vapeur pour récupérer de l’eau liquide. Le sel ne part pas avec la vapeur.' },
  { kind: 'mcq', prompt: 'On laisse reposer de l\'eau boueuse : la terre tombe au fond. Comment s\'appelle cette méthode ?', choices: ['La décantation', 'La filtration', 'La distillation', 'L\'évaporation'], answer: 0,
    explain: 'Laisser reposer pour que les particules les plus lourdes se déposent au fond, c\'est la <b>décantation</b>.' },
  { kind: 'mcq', prompt: 'Après une décantation, l\'eau est encore un peu trouble. Que faire pour retirer les petites particules ?', choices: ['Une filtration', 'Une évaporation', 'Ajouter du sel', 'Agiter fort'], answer: 0,
    explain: 'La <b>filtration</b> retient les particules solides trop grosses pour passer par les pores du filtre.' },
  { kind: 'mcq', prompt: 'Lors d\'une filtration, comment s\'appelle le liquide qui passe à travers le filtre ?', choices: ['Le filtrat', 'Le résidu', 'Le distillat', 'Le soluté'], answer: 0,
    explain: 'Le liquide récupéré sous le filtre est le <b>filtrat</b> ; ce qui reste dans le filtre est le <b>résidu</b>.' },
  { kind: 'mcq', prompt: 'Lors d\'une filtration, ce qui reste <b>dans</b> le papier filtre s\'appelle…', choices: ['Le résidu', 'Le filtrat', 'Le solvant', 'Le distillat'], answer: 0,
    explain: 'Les particules retenues par le filtre forment le <b>résidu</b>.' },
  { kind: 'mcq', prompt: 'L\'eau limpide obtenue après filtration d\'une eau boueuse est-elle un corps pur ?', choices: ['Non, elle peut contenir des substances dissoutes', 'Oui, elle est transparente donc pure', 'Oui, le filtre retient tout', 'Non, car elle contient encore de la boue visible'], answer: 0,
    explain: 'Limpide ne veut pas dire pur ! La filtration ne retient pas les substances <b>dissoutes</b> (sels minéraux…). L\'eau filtrée est un mélange homogène.' },
  { kind: 'mcq', prompt: 'Peut-on séparer le sel de l\'eau salée par filtration ?', choices: ['Non, le sel dissous traverse le filtre', 'Oui, le filtre retient le sel', 'Oui, si on filtre deux fois', 'Non, car le sel est plus léger que l\'eau'], answer: 0,
    explain: 'Le sel dissous est mélangé à l\'eau à une échelle invisible : il passe à travers le papier filtre. Il faut une évaporation ou une distillation.' },
  { kind: 'mcq', prompt: 'Pour séparer l\'huile de l\'eau, on utilise…', choices: ['Une ampoule à décanter (décantation)', 'Un papier filtre', 'Un aimant', 'Une évaporation'], answer: 0,
    explain: 'L\'huile et l\'eau ne se mélangent pas : on laisse reposer dans une <b>ampoule à décanter</b>, l\'huile reste au-dessus, puis on fait couler l\'eau par le robinet du bas.' },
  { kind: 'mcq', prompt: 'Pour préparer du thé, on retire les feuilles avec une passoire. Quelle technique de séparation est-ce ?', choices: ['Une filtration', 'Une distillation', 'Une évaporation', 'Une dissolution'], answer: 0,
    explain: 'La passoire laisse passer le liquide et retient les feuilles : c\'est une <b>filtration</b> (grossière).' },
];

const SEQUENCES = [
  { title: 'Séparer des particules d’une eau boueuse', steps: ['Laisser reposer l\'eau boueuse', 'Une partie des particules se dépose au fond (décantation)', 'Verser doucement le liquide dans un entonnoir muni d\'un filtre', 'Récupérer le filtrat dans un bécher'],
    explain: 'D\'abord la <b>décantation</b> (les grosses particules tombent), puis la <b>filtration</b> (les petites sont retenues). Le filtrat est limpide mais pas forcément pur.' },
  { title: 'Récupérer le sel de l\'eau de mer (marais salant)', steps: ['Faire entrer l\'eau de mer dans des bassins peu profonds', 'Le soleil chauffe l\'eau et le vent favorise son évaporation', 'L\'eau s\'évapore peu à peu', 'Le sel reste au fond : le paludier le récolte'],
    explain: 'C\'est une <b>évaporation</b> : l\'eau part dans l\'air, le sel dissous reste.' },
  { title: 'Vérifier que la masse se conserve lors d\'une dissolution', steps: ['Peser l\'eau et le sucre séparément', 'Verser le sucre dans l\'eau', 'Agiter jusqu\'à ce que le sucre ne soit plus visible', 'Peser la solution : la masse totale n\'a pas changé'],
    explain: 'Lors d\'une dissolution, <b>la masse se conserve</b> : masse de la solution = masse du solvant + masse du soluté.' },
  { title: 'Obtenir une solution saturée d\'eau salée', steps: ['Verser de l\'eau dans un verre', 'Ajouter une cuillère de sel et agiter : il se dissout', 'Continuer d\'ajouter du sel en agitant', 'Le sel ne se dissout plus et reste au fond : la solution est saturée'],
    explain: 'Une quantité d\'eau donnée ne peut dissoudre qu\'une quantité limitée de soluté. Au-delà, la solution est <b>saturée</b>.' },
];

const DISTILLATION_QUIZ = [
  { kind: 'mcq', prompt: 'Dans le réfrigérant d\'une distillation, la vapeur d\'eau…', choices: ['se liquéfie (redevient liquide)', 'se solidifie', 'se vaporise', 'se dissout'], answer: 0,
    explain: 'Refroidie par l\'eau froide qui circule autour, la vapeur se <b>liquéfie</b> (passage de l\'état gazeux à l\'état liquide).' },
  { kind: 'mcq', prompt: 'Pendant la distillation de l\'eau salée, où reste le sel ?', choices: ['Dans le ballon', 'Dans le distillat', 'Dans le réfrigérant', 'Il part avec la vapeur'], answer: 0,
    explain: 'L\'eau se vaporise puis se liquéfie dans le réfrigérant. Le <b>sel reste dans le ballon</b>, dans une eau de plus en plus salée. On arrête le chauffage avant que le ballon soit sec.' },
  { kind: 'mcq', prompt: 'Comment s\'appelle le liquide recueilli à la sortie d\'une distillation ?', choices: ['Le distillat', 'Le filtrat', 'Le résidu', 'Le solvant'], answer: 0,
    explain: 'Le liquide obtenu après distillation est le <b>distillat</b>.' },
];

const DISTILLATION_STEPS = [
  { title: 'Obtenir de l\'eau pure par distillation de l\'eau salée', steps: ['Chauffer l\'eau salée dans le ballon', 'L\'eau se vaporise : elle devient vapeur', 'La vapeur monte et entre dans le réfrigérant', 'Refroidie, la vapeur se liquéfie', 'Le distillat (eau pure) coule dans l\'erlenmeyer'],
    explain: 'Distillation = vaporisation puis liquéfaction. Le sel, lui, reste dans le ballon.' },
];

const DISTILLATION_SVG = `
  <rect x="30" y="262" width="160" height="50" rx="10" fill="#b2bec3" stroke="#636e72" stroke-width="3"/>
  <path d="M55 278 h110 M55 292 h110" stroke="#e17055" stroke-width="4" stroke-dasharray="10 6"/>
  <circle cx="110" cy="215" r="46" fill="#fff" stroke="#636e72" stroke-width="4"/>
  <path d="M66 228 A46 46 0 0 0 154 228 Z" fill="#74b9ff" opacity=".8"/>
  <circle cx="95" cy="240" r="3" fill="#fff"/><circle cx="120" cy="232" r="2.5" fill="#fff"/><circle cx="108" cy="248" r="3" fill="#fff"/>
  <rect x="98" y="120" width="24" height="56" fill="#fff" stroke="#636e72" stroke-width="4"/>
  <line x1="110" y1="70" x2="110" y2="133" stroke="#2d3436" stroke-width="4"/><circle cx="110" cy="135" r="5" fill="#d63031"/>
  <rect x="104" y="64" width="12" height="10" fill="#636e72"/>
  <path d="M122 135 L182 160" stroke="#636e72" stroke-width="10" stroke-linecap="round"/>
  <path d="M175 155 L405 245" stroke="#81ecec" stroke-width="34" stroke-linecap="round" opacity=".9"/>
  <path d="M175 155 L405 245" stroke="none"/>
  <path d="M168 152 L425 252" stroke="#636e72" stroke-width="8" stroke-linecap="round"/>
  <path d="M168 152 L425 252" stroke="#dfe6e9" stroke-width="3" stroke-linecap="round"/>
  <path d="M205 160 L205 112" stroke="#636e72" stroke-width="8"/>
  <path d="M378 240 L378 300" stroke="#636e72" stroke-width="8"/>
  <path d="M190 108 l15 -16 l15 16" fill="none" stroke="#0984e3" stroke-width="4"/>
  <path d="M363 310 l15 16 l15 -16" fill="none" stroke="#0984e3" stroke-width="4" transform="rotate(180 378 318)"/>
  <path d="M425 252 L432 268" stroke="#636e72" stroke-width="6"/>
  <path d="M418 272 L448 272 L478 328 L388 328 Z" fill="#fff" stroke="#636e72" stroke-width="4" stroke-linejoin="round"/>
  <path d="M402 306 L462 306 L470 324 L395 324 Z" fill="#74b9ff" opacity=".7"/>
  <circle cx="432" cy="285" r="3" fill="#74b9ff"/>
`;

const LAB = [
  { title: 'du sucre dans de l\'eau', add: '🍬', into: 'On verse du sucre dans un verre d\'eau, puis on agite.', liquid: '#dff9fb', anim: 'dissolve', action: 'Verser et agiter',
    observe: 'Le sucre disparaît peu à peu, le liquide reste transparent et a un goût sucré.',
    choices: ['Une dissolution (le sucre est toujours là, invisible)', 'Une transformation chimique', 'Une fusion du sucre', 'Le sucre a disparu pour toujours'], answer: 0,
    explain: 'Le sucre s\'est <b>dissous</b> : il est toujours présent (goût sucré, masse conservée) mais dispersé dans l\'eau. Le sucre est le <b>soluté</b>, l\'eau le <b>solvant</b>, le mélange obtenu la <b>solution</b>. Attention : on ne dit pas que le sucre « fond » !' },
  { title: 'du vinaigre sur du bicarbonate de soude', add: '🧪', into: 'On verse du vinaigre sur une cuillère de bicarbonate de soude.', liquid: '#ffeaa7', anim: 'bubbles', action: 'Verser le vinaigre',
    observe: 'Des bulles apparaissent sans chauffer. Dans cette simulation, le gaz recueilli trouble l’eau de chaux : c’est du dioxyde de carbone.',
    choices: ['Une transformation chimique (un gaz nouveau se forme)', 'Une simple dissolution', 'Un changement d\'état', 'Un mélange hétérogène sans transformation'], answer: 0,
    explain: 'Des bulles d\'un gaz qui n\'existait pas avant apparaissent (du dioxyde de carbone) : de <b>nouvelles espèces chimiques</b> se forment, c\'est une <b>transformation chimique</b>.' },
  { title: 'des glaçons dans un verre chauffé', add: '🧊', into: 'On chauffe doucement un verre contenant des glaçons.', liquid: '#dff9fb', anim: 'melt', action: 'Chauffer',
    observe: 'Les glaçons deviennent de l\'eau liquide.',
    choices: ['Un changement d\'état (fusion), pas une transformation chimique', 'Une transformation chimique', 'Une dissolution', 'Une distillation'], answer: 0,
    explain: 'La glace et l\'eau liquide sont la <b>même espèce chimique</b> (l\'eau). C\'est une <b>fusion</b>, un changement d\'état : aucune nouvelle espèce n\'apparaît.' },
  { title: 'du sable dans de l\'eau', add: '🏖️', into: 'On verse du sable dans l\'eau, on agite, puis on attend.', liquid: '#74b9ff', grain: '#e1b12c', anim: 'settle', action: 'Verser et agiter',
    observe: 'L\'eau se trouble, puis le sable se dépose au fond.',
    choices: ['Le sable est insoluble : mélange hétérogène', 'Le sable s\'est dissous', 'Une transformation chimique', 'Une solution saturée de sable'], answer: 0,
    explain: 'Le sable est <b>insoluble</b> dans l\'eau : on le voit toujours. On obtient un mélange <b>hétérogène</b>, et le sable se dépose (décantation).' },
  { title: 'un comprimé effervescent dans l\'eau', add: '💊', into: 'On laisse tomber un comprimé effervescent dans un verre d\'eau.', liquid: '#dff9fb', anim: 'bubbles', action: 'Lâcher le comprimé',
    observe: 'Le comprimé pétille sans que l’eau chauffe. Le gaz recueilli trouble l’eau de chaux : c’est du dioxyde de carbone.',
    choices: ['Une transformation chimique (formation d\'un gaz)', 'Une simple dissolution', 'Une fusion', 'Une évaporation'], answer: 0,
    explain: 'Les substances du comprimé réagissent entre elles au contact de l\'eau et forment un <b>gaz nouveau</b> (dioxyde de carbone) : c\'est une transformation chimique.' },
  { title: 'du sel ajouté encore et encore dans l\'eau', add: '🧂', into: 'On ajoute beaucoup de sel dans un petit verre d\'eau en agitant.', liquid: '#dff9fb', grain: '#fff', anim: 'settle', action: 'Ajouter le sel',
    observe: 'Au début le sel se dissout, puis il en reste au fond même en agitant.',
    choices: ['Le liquide est une solution saturée ; le reste du sel forme un dépôt', 'Tout le sel a fini par se dissoudre et le fond contient aussi la solution', 'Le sel du fond est un nouveau solide qui s’est formé par réaction'], answer: 0,
    explain: 'Le liquide ne peut plus dissoudre de sel dans ces conditions : la <b>solution est saturée</b>. Le dépôt de sel non dissous n’en fait pas partie.' },
  { title: 'du vinaigre sur de la craie (calcaire)', add: '🪨', into: 'On verse du vinaigre sur un morceau de craie calcaire.', liquid: '#ffeaa7', anim: 'bubbles', action: 'Verser le vinaigre',
    observe: 'La craie s’use et des bulles se forment. Le gaz recueilli trouble l’eau de chaux : c’est du dioxyde de carbone.',
    choices: ['Une transformation chimique', 'Une dissolution simple', 'Une fusion de la craie', 'Une filtration'], answer: 0,
    explain: 'Le vinaigre réagit avec le calcaire et produit un gaz (dioxyde de carbone) : nouvelles espèces chimiques → <b>transformation chimique</b>. C\'est pour ça que le vinaigre détartre !' },
  { title: 'du sirop de grenadine dans l\'eau', add: '🍒', into: 'On verse du sirop de grenadine dans l\'eau et on mélange.', liquid: '#dff9fb', anim: 'color', action: 'Verser et mélanger',
    observe: 'Toute l\'eau devient rose, de façon uniforme.',
    choices: ['Un mélange homogène, sans nouvelle espèce', 'Une transformation chimique car la couleur change', 'Un mélange hétérogène', 'Une distillation'], answer: 0,
    explain: 'La couleur vient simplement du sirop qui se répartit dans l\'eau : c\'est un <b>mélange homogène</b>. Un changement de couleur n\'est pas toujours une transformation chimique : il faut que de nouvelles espèces se forment.' },
  { title: 'une bougie qu\'on allume', add: '🕯️', into: 'On allume la mèche d\'une bougie.', liquid: '#ffffff', anim: 'flame', action: 'Allumer',
    observe: 'Une flamme apparaît ; la cire est consommée et la bougie raccourcit.',
    choices: ['Une combustion : transformation chimique', 'Une simple fusion de la cire', 'Une dissolution', 'Un mélange homogène'], answer: 0,
    explain: 'La <b>combustion</b> de la cire avec le dioxygène de l\'air produit de nouvelles espèces (dioxyde de carbone et eau) : c\'est une transformation chimique. (La cire qui fond autour de la mèche, elle, est un changement d\'état.)' },
];

const TRANSFORMATION_CARDS = [
  { label: '🔥 Du bois qui brûle', good: true, explain: 'Combustion : de nouvelles espèces se forment (dioxyde de carbone, eau, cendres).' },
  { label: '🔩 Un clou qui rouille', good: true, explain: 'Le fer réagit en présence de dioxygène et d\'eau : il se forme de nouvelles substances qui constituent la rouille.' },
  { label: '🫧 Vinaigre + bicarbonate', good: true, explain: 'Effervescence : un nouveau gaz (dioxyde de carbone) se forme.' },
  { label: '🕯️ La cire d’une bougie qui brûle', good: true, explain: 'Quand la cire brûle, elle réagit avec le dioxygène. De nouvelles substances se forment, dont du dioxyde de carbone.' },
  { label: '🍞 Du pain grillé qui noircit', good: true, explain: 'Le pain qui brunit puis noircit forme de nouvelles substances : transformation chimique.' },
  { label: '💊 Comprimé effervescent dans l\'eau', good: true, explain: 'Les constituants du comprimé réagissent et forment un gaz : transformation chimique.' },
  { label: '🔥 Une allumette qui brûle', good: true, explain: 'Combustion : transformation chimique.' },
  { label: '🍎 Une pomme coupée qui brunit', good: true, explain: 'La chair de la pomme réagit avec le dioxygène de l\'air : nouvelles substances brunes.' },
  { label: '🎆 Un feu d\'artifice', good: true, explain: 'Les poudres brûlent et forment de nouvelles espèces : transformations chimiques.' },
  { label: '🪨 Vinaigre sur du calcaire', good: true, explain: 'Le calcaire réagit avec le vinaigre (bulles de dioxyde de carbone).' },
  { label: '🍬 Sucre dans l\'eau', good: false, explain: 'C\'est une dissolution : le sucre est toujours là, dispersé dans l\'eau.' },
  { label: '🧊 Un glaçon qui fond', good: false, explain: 'Fusion = changement d\'état : c\'est toujours de l\'eau.' },
  { label: '♨️ De l\'eau qui bout', good: false, explain: 'Ébullition = changement d\'état (liquide → gaz) : toujours de l\'eau.' },
  { label: '🍫 Du chocolat qui fond', good: false, explain: 'Fusion : le chocolat passe de solide à liquide, sans nouvelle espèce.' },
  { label: '🧂 Du sel dissous dans l\'eau', good: false, explain: 'Dissolution : le sel est toujours présent (goût salé).' },
  { label: '🪞 De la buée sur le miroir', good: false, explain: 'La vapeur d\'eau se liquéfie : changement d\'état.' },
  { label: '🍹 Sirop mélangé à l\'eau', good: false, explain: 'Simple mélange homogène, aucune nouvelle espèce.' },
  { label: '🧈 Du beurre qui fond', good: false, explain: 'Fusion : changement d\'état.' },
  { label: '👕 Du linge qui sèche', good: false, explain: 'L\'eau s\'évapore : changement d\'état.' },
  { label: '✂️ Du papier découpé', good: false, explain: 'On change la forme, pas la nature de la matière.' },
  { label: '🟤 Filtrer de l\'eau boueuse', good: false, explain: 'Une séparation des constituants d\'un mélange, pas une transformation.' },
];

const DISSOLUTION_QUIZ = [
  { kind: 'mcq', prompt: 'On dissout du sucre dans l\'eau. Le sucre est…', choices: ['le soluté', 'le solvant', 'la solution', 'le filtrat'], answer: 0,
    explain: 'Le <b>soluté</b> est l\'espèce qui se dissout (le sucre). Le <b>solvant</b> est le liquide qui dissout (l\'eau). Le mélange obtenu est la <b>solution</b>.' },
  { kind: 'mcq', prompt: 'On dissout du sel dans l\'eau. L\'eau est…', choices: ['le solvant', 'le soluté', 'le résidu', 'le distillat'], answer: 0,
    explain: 'Le liquide qui dissout est le <b>solvant</b>.' },
  { kind: 'mcq', prompt: 'Le mélange obtenu en dissolvant un soluté dans un solvant s\'appelle…', choices: ['une solution', 'un corps pur', 'un résidu', 'une suspension'], answer: 0,
    explain: 'Soluté + solvant → <b>solution</b> (un mélange homogène).' },
  { kind: 'mcq', prompt: 'Quand on ne peut plus dissoudre de sel dans l\'eau, on dit que la solution est…', choices: ['saturée', 'pure', 'hétérogène dès le départ', 'évaporée'], answer: 0,
    explain: 'Une quantité de solvant ne peut dissoudre qu\'une quantité limitée de soluté : la solution est alors <b>saturée</b> (le surplus reste au fond).' },
  { kind: 'mcq', prompt: 'Le sable dans l\'eau est…', choices: ['insoluble', 'soluble', 'un solvant', 'une solution'], answer: 0,
    explain: 'Le sable ne se dissout pas dans l\'eau : il est <b>insoluble</b>.' },
  { kind: 'mcq', prompt: 'Quelle phrase est correcte ?', choices: ['Le sucre se dissout dans l\'eau.', 'Le sucre fond dans l\'eau.', 'Le sucre s\'évapore dans l\'eau.', 'Le sucre disparaît : il n\'existe plus.'], answer: 0,
    explain: '« Fondre » veut dire passer de l\'état solide à l\'état liquide sous l\'effet de la chaleur (fusion). Dans l\'eau, le sucre <b>se dissout</b>.' },
  { kind: 'mcq', prompt: 'Deux expériences font des bulles. A : l’eau bout et le gaz recueilli redonne de l’eau liquide en refroidissant. B : le vinaigre réagit avec le calcaire et le gaz recueilli est du dioxyde de carbone. Dans quel cas les observations indiquent-elles la formation d’une nouvelle espèce ?', choices: ['Dans B seulement', 'Dans A seulement', 'Dans A et B', 'Dans aucun des deux'], answer: 0,
    explain: 'Dans A, c’est toujours de l’eau : seul l’état change. Dans B, les réactifs produisent du dioxyde de carbone. Les bulles seules ne permettent pas de trancher.' },
  { kind: 'mcq', prompt: 'Lors d\'une dissolution, la masse totale…', choices: ['se conserve', 'diminue car le soluté disparaît', 'augmente toujours', 'devient nulle'], answer: 0,
    explain: 'Rien ne disparaît : <b>masse de la solution = masse du solvant + masse du soluté</b>.' },
  { kind: 'mcq', prompt: 'Une espèce est dite « soluble » dans l\'eau si…', choices: ['elle peut s\'y dissoudre', 'elle flotte sur l\'eau', 'elle tombe au fond', 'elle change de couleur'], answer: 0,
    explain: '<b>Soluble</b> = qui peut se dissoudre dans un solvant. Le sel et le sucre sont solubles dans l\'eau ; le sable et l\'huile sont insolubles.' },
];

function massQuestion() {
  const water = [150, 200, 250, 300, 500][Math.floor(Math.random() * 5)];
  const solute = [5, 10, 12, 15, 20, 25, 30][Math.floor(Math.random() * 7)];
  const what = ['sucre', 'sel'][Math.floor(Math.random() * 2)];
  if (Math.random() < 0.5) {
    return { kind: 'num', unit: 'g', topic: 'Dissolution', prompt: `On dissout complètement ${solute} g de ${what} dans ${water} g d'eau. Quelle est la masse de la solution obtenue ?`,
      answer: water + solute, explain: `La masse se conserve lors d'une dissolution : ${water} + ${solute} = <b>${water + solute} g</b>.` };
  }
  return { kind: 'num', unit: 'g', topic: 'Dissolution', prompt: `Un verre contient ${water} g d'eau. Après avoir dissous du ${what}, la solution pèse ${water + solute} g. Quelle masse de ${what} a-t-on dissoute ?`,
    answer: solute, explain: `Masse du soluté = masse de la solution − masse du solvant : ${water + solute} − ${water} = <b>${solute} g</b>.` };
}

export default {
  id: 'pc-ch2',
  subject: 'pc',
  title: 'Chapitre 2 – Mélanges, séparations et transformations',
  detail: 'Le labo de l’application simule les observations : en classe, on manipule le matériel, on mesure et on note les résultats réels. Le montage détaillé de distillation est un complément.',
  short: 'Ch. 2',
  lessons: [
    {
      id: 'pc2-tri', title: 'Le grand tri des mélanges', icon: 'chapters', engine: 'sort', topic: 'Corps pur et mélanges',
      params: { bins: BINS, items: MIXES, perRound: 8, prompt: 'Corps pur, mélange homogène ou hétérogène ? Range chaque carte !' },
    },
    {
      id: 'pc2-sep', title: 'Méthodes de séparation', icon: 'flask', engine: 'quiz', topic: 'Séparer les constituants d\'un mélange',
      params: { questions: SEPARATION_QUIZ, count: 7 },
    },
    {
      id: 'pc2-order', title: 'Les étapes dans l\'ordre', icon: 'chapters', engine: 'order', topic: 'Séparer les constituants d\'un mélange',
      params: { sequences: SEQUENCES, count: 3 },
    },
    {
      id: 'pc2-distill', title: 'Complément – Schéma de la distillation', icon: 'flame', engine: 'mix', topic: 'Distillation', exam: false,
      params: { parts: [
        { engine: 'diagram', params: {
          title: 'Légende le montage de distillation',
          viewBox: '0 50 520 290',
          svg: DISTILLATION_SVG,
          spots: [
            { x: 45, y: 287, answer: 'Chauffe-ballon' },
            { x: 90, y: 215, answer: 'Ballon contenant l\'eau salée' },
            { x: 110, y: 90, answer: 'Thermomètre' },
            { x: 290, y: 200, answer: 'Réfrigérant' },
            { x: 378, y: 285, answer: 'Entrée de l\'eau froide' },
            { x: 205, y: 120, answer: 'Sortie de l\'eau (tiède)' },
            { x: 432, y: 315, answer: 'Distillat (eau pure)' },
          ],
          extraLabels: ['Papier filtre', 'Entonnoir'],
          explain: '<br>On chauffe le mélange (chauffe-ballon). La vapeur monte, le thermomètre indique sa température, puis elle se <b>liquéfie</b> dans le réfrigérant refroidi par de l\'eau froide qui entre par le bas et ressort par le haut. Le distillat est recueilli dans l\'erlenmeyer.',
        } },
        { engine: 'order', params: { sequences: DISTILLATION_STEPS, count: 1 } },
        { engine: 'quiz', params: { questions: DISTILLATION_QUIZ, count: 2 } },
      ] },
    },
    {
      id: 'pc2-lab', title: 'Labo simulé : que se passe-t-il ?', icon: 'flask', engine: 'lab', topic: 'Dissolution et transformation chimique',
      params: { experiments: LAB, count: 5 },
    },
    {
      id: 'pc2-catch', title: 'Trier les transformations', icon: 'basket', engine: 'sort', topic: 'Transformation chimique ou non ?',
      params: classification('Range chaque situation : de nouvelles espèces chimiques se forment-elles ?', TRANSFORMATION_CARDS, 14, 'Transformation chimique', 'Pas de nouvelle espèce (dissolution, mélange, changement d’état…)'),
    },
    {
      id: 'pc2-dissol', title: 'Le dico de la dissolution', icon: 'flask', engine: 'quiz', topic: 'Dissolution',
      params: { questions: DISSOLUTION_QUIZ, generate: massQuestion, generateRatio: 0.3, count: 8 },
    },
    {
      id: 'pc2-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Mélanges et transformations (révision)', boss: true,
      params: {
        parts: [
          { engine: 'sort', params: { bins: BINS, items: MIXES, perRound: 4 } },
          { engine: 'quiz', params: { questions: [...SEPARATION_QUIZ, ...DISSOLUTION_QUIZ], generate: massQuestion, generateRatio: 0.2, count: 5 } },
          { engine: 'lab', params: { experiments: LAB, count: 2 } },
        ],
      },
    },
  ],
};
