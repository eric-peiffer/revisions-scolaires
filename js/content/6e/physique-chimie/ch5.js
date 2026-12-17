// Physique-chimie – Chapitre 5 : l'énergie (sources, formes, convertisseurs, chaînes d'énergie, économies).
// Hand-written question banks.
import { classification } from '../classify.js';

/* ---------- 1. Sources d'énergie ---------- */
const SOURCE_BINS = [
  { id: 'renouv', label: 'Renouvelable', icon: '♻️', desc: 'se renouvelle naturellement à l\'échelle humaine' },
  { id: 'non', label: 'Non renouvelable', icon: '⛽', desc: 'stock limité, qui s\'épuise' },
];

const SOURCES = [
  { label: 'Le Soleil (énergie solaire)', icon: '☀️', bin: 'renouv', explain: 'Le Soleil brille chaque jour, pour encore des milliards d\'années : source <b>renouvelable</b>.' },
  { label: 'Le vent (énergie éolienne)', icon: '🌬️', bin: 'renouv', explain: 'Le vent souffle encore et encore : source <b>renouvelable</b>.' },
  { label: 'L\'eau d\'une rivière ou d\'un barrage (hydraulique)', icon: '🏞️', bin: 'renouv', explain: 'La pluie remplit sans cesse les rivières : source <b>renouvelable</b>.' },
  { label: 'Les marées', icon: '🌊', bin: 'renouv', explain: 'Les marées se répètent sous l\'influence de la Lune et du Soleil : c\'est une source <b>renouvelable</b>.' },
  { label: 'Le bois des forêts (biomasse)', icon: '🪵', bin: 'renouv', explain: 'Les arbres repoussent : si on ne coupe pas plus de bois que la forêt n\'en produit, le bois est une source <b>renouvelable</b> (la biomasse).' },
  { label: 'La chaleur du sous-sol (géothermie)', icon: '🌋', bin: 'renouv', explain: 'L\'intérieur de la Terre est chaud en permanence : la géothermie est <b>renouvelable</b>.' },
  { label: 'Les déchets végétaux qui donnent du biogaz', icon: '🌾', bin: 'renouv', explain: 'Les déchets de plantes et d\'animaux se renouvellent chaque année : biomasse, <b>renouvelable</b>.' },
  { label: 'Les vagues', icon: '🏄', bin: 'renouv', explain: 'Le vent crée des vagues sans arrêt : source <b>renouvelable</b>.' },
  { label: 'Le pétrole', icon: '🛢️', bin: 'non', explain: 'Le pétrole a mis des millions d\'années à se former : quand on l\'utilise, il ne se reforme pas à notre échelle. <b>Non renouvelable</b>.' },
  { label: 'Le charbon', icon: '⚫', bin: 'non', explain: 'Le charbon vient de plantes enfouies il y a des millions d\'années : stock limité, <b>non renouvelable</b>.' },
  { label: 'Le gaz naturel', icon: '🔥', bin: 'non', explain: 'Comme le pétrole, il s\'est formé très lentement sous terre : <b>non renouvelable</b>.' },
  { label: 'L\'uranium (centrales nucléaires)', icon: '☢️', bin: 'non', explain: 'L\'uranium est un élément extrait de minerais. Le stock exploitable est limité : c\'est une source <b>non renouvelable</b>.' },
  { label: 'L\'essence', icon: '⛽', bin: 'non', explain: 'L\'essence est fabriquée à partir du pétrole : <b>non renouvelable</b>.' },
  { label: 'Le gazole (diesel)', icon: '🚚', bin: 'non', explain: 'Le gazole vient aussi du pétrole : <b>non renouvelable</b>.' },
  { label: 'Le fioul de la chaudière', icon: '🏠', bin: 'non', explain: 'Le fioul est tiré du pétrole : <b>non renouvelable</b>.' },
  { label: 'Le gaz d\'une bouteille de butane', icon: '🏕️', bin: 'non', explain: 'Le butane est extrait du pétrole et du gaz naturel : <b>non renouvelable</b>.' },
];

/* ---------- 2. Formes d'énergie et convertisseurs ---------- */
const FORMS_QUIZ = [
  { kind: 'mcq', prompt: 'Sous quelle forme l\'énergie est-elle stockée dans une <b>pile</b> ?', choices: ['Chimique', 'Lumineuse', 'De mouvement', 'Thermique'], answer: 0,
    explain: 'Dans la pile, l\'énergie est stockée sous forme <b>chimique</b> : des substances réagissent pour produire de l\'électricité.' },
  { kind: 'mcq', prompt: 'Sous quelle forme est l\'énergie contenue dans nos <b>aliments</b> ?', choices: ['Chimique', 'Électrique', 'Lumineuse', 'De mouvement'], answer: 0,
    explain: 'Les aliments contiennent de l\'énergie <b>chimique</b>, que notre corps utilise pour vivre et bouger.' },
  { kind: 'mcq', prompt: 'Un ballon qui roule possède de l\'énergie…', choices: ['de mouvement (cinétique)', 'chimique', 'lumineuse', 'électrique'], answer: 0,
    explain: 'Tout objet qui bouge possède de l\'énergie <b>de mouvement</b>, aussi appelée énergie cinétique.' },
  { kind: 'mcq', prompt: 'Un panneau solaire photovoltaïque convertit l\'énergie…', choices: ['lumineuse en énergie électrique', 'électrique en énergie lumineuse', 'chimique en énergie thermique', 'thermique en énergie de mouvement'], answer: 0,
    explain: 'Il reçoit la <b>lumière</b> du Soleil et produit de l\'<b>électricité</b>.' },
  { kind: 'mcq', prompt: 'Une lampe allumée convertit l\'énergie électrique en énergie…', choices: ['lumineuse et thermique', 'chimique seulement', 'de mouvement', 'électrique'], answer: 0,
    explain: 'Elle éclaire (énergie <b>lumineuse</b>) mais elle chauffe aussi (énergie <b>thermique</b>) : une vieille ampoule allumée devient brûlante !' },
  { kind: 'mcq', prompt: 'Un moteur électrique (dans un ventilateur) convertit l\'énergie électrique en énergie…', choices: ['de mouvement', 'lumineuse', 'chimique', 'électrique'], answer: 0,
    explain: 'Le moteur fait tourner les pales : énergie électrique → énergie <b>de mouvement</b> (plus un peu de chaleur).' },
  { kind: 'mcq', prompt: 'Un radiateur électrique convertit l\'énergie électrique en énergie…', choices: ['thermique', 'lumineuse', 'de mouvement', 'chimique'], answer: 0,
    explain: 'Le radiateur sert à chauffer : électrique → <b>thermique</b>.' },
  { kind: 'mcq', prompt: 'Que fait l\'alternateur d\'une éolienne ?', choices: ['Il convertit l\'énergie de mouvement en énergie électrique', 'Il produit du vent', 'Il stocke l\'électricité', 'Il convertit l\'électricité en lumière'], answer: 0,
    explain: 'Les pales font tourner l\'<b>alternateur</b>, qui transforme ce mouvement en <b>électricité</b>.' },
  { kind: 'mcq', prompt: 'Une pile qui alimente une lampe convertit l\'énergie…', choices: ['chimique en énergie électrique', 'électrique en énergie chimique', 'lumineuse en énergie électrique', 'thermique en énergie chimique'], answer: 0,
    explain: 'La pile transforme son énergie <b>chimique</b> en énergie <b>électrique</b>.' },
  { kind: 'mcq', prompt: 'Quand je cours, mes muscles convertissent l\'énergie…', choices: ['chimique (des aliments) en énergie de mouvement', 'lumineuse en énergie chimique', 'électrique en énergie de mouvement', 'de mouvement en énergie chimique'], answer: 0,
    explain: 'Les muscles utilisent l\'énergie <b>chimique</b> des aliments pour produire du <b>mouvement</b> (et de la chaleur : on a chaud en courant !).' },
  { kind: 'mcq', prompt: 'Du bois qui brûle dans la cheminée libère de l\'énergie…', choices: ['thermique et lumineuse', 'électrique', 'de mouvement seulement', 'chimique seulement'], answer: 0,
    explain: 'La combustion transforme l\'énergie chimique du bois en <b>chaleur</b> et en <b>lumière</b> (les flammes).' },
  { kind: 'mcq', prompt: 'Le moteur d\'une voiture à essence convertit l\'énergie chimique du carburant surtout en énergie…', choices: ['de mouvement et thermique', 'lumineuse', 'électrique uniquement', 'chimique'], answer: 0,
    explain: 'L\'essence brûle dans le moteur : la voiture avance (<b>mouvement</b>) et le moteur chauffe beaucoup (<b>thermique</b>).' },
  { kind: 'mcq', prompt: 'L\'électricité est-elle une <b>source</b> d\'énergie ?', choices: ['Non, c\'est une forme d\'énergie produite à partir d\'une source', 'Oui, on la trouve dans la nature comme le pétrole', 'Oui, elle sort des prises toute seule', 'Non, ce n\'est pas de l\'énergie'], answer: 0,
    explain: 'L\'énergie <b>électrique</b> est produite dans des centrales à partir de sources (vent, eau, uranium, gaz…).' },
  { kind: 'mcq', prompt: 'Une lampe à DEL chauffe beaucoup moins qu\'une vieille ampoule à filament. Pour la même lumière, elle…', choices: ['consomme moins d\'énergie électrique', 'consomme plus d\'énergie électrique', 'ne consomme pas d\'énergie', 'produit de l\'énergie'], answer: 0,
    explain: 'Moins d\'énergie part en chaleur inutile : la DEL est plus <b>économe</b>.' },
  { kind: 'mcq', prompt: 'Lors d\'une conversion, l\'énergie…', choices: ['change de forme mais ne disparaît pas', 'disparaît complètement', 'est créée à partir de rien', 'reste toujours sous la même forme'], answer: 0,
    explain: 'L\'énergie ne se crée pas et ne disparaît pas : elle change de forme ou est transférée. Une partie peut être dissipée sous forme de chaleur dans l\'environnement.' },
  { kind: 'mcq', prompt: 'Quelle énergie de l\'eau retenue en hauteur dans un barrage peut être convertie quand elle descend ?', choices: ['L\'énergie de pesanteur', 'L\'énergie lumineuse', 'L\'énergie nucléaire', 'L\'énergie électrique'], answer: 0,
    explain: 'L\'eau retenue en hauteur possède de l\'<b>énergie de pesanteur</b>. Une partie se convertit en énergie de mouvement quand elle descend.' },
  { kind: 'mcq', prompt: 'Quelle forme d\'énergie est libérée par les noyaux d\'uranium dans un réacteur ?', choices: ['Nucléaire', 'Lumineuse', 'Électrique', 'De pesanteur'], answer: 0,
    explain: 'L\'énergie issue de transformations des noyaux des atomes est appelée <b>énergie nucléaire</b>.' },
  { kind: 'mcq', prompt: 'Un chauffe-eau solaire, sur un toit, convertit l\'énergie…', choices: ['lumineuse en énergie thermique', 'thermique en énergie électrique', 'électrique en énergie lumineuse', 'chimique en énergie lumineuse'], answer: 0,
    explain: 'Il capte la <b>lumière</b> du Soleil pour <b>chauffer</b> l\'eau : lumineuse → thermique.' },
];

const CONVERTER_PAIRS = [
  { a: '💡 Lampe', b: 'électrique ➜ lumineuse', explain: 'La <b>lampe</b> convertit l\'énergie électrique en lumière (et un peu de chaleur).' },
  { a: '🌀 Moteur électrique', b: 'électrique ➜ mouvement', explain: 'Le <b>moteur</b> fait tourner : électrique → mouvement.' },
  { a: '🔆 Panneau solaire photovoltaïque', b: 'lumineuse ➜ électrique', explain: 'Le <b>panneau photovoltaïque</b> fabrique de l\'électricité avec la lumière.' },
  { a: '🌬️ Éolienne', b: 'mouvement (du vent) ➜ électrique', explain: 'L\'<b>éolienne</b> utilise le mouvement du vent pour produire de l\'électricité.' },
  { a: '🔋 Pile', b: 'chimique ➜ électrique', explain: 'La <b>pile</b> transforme son énergie chimique en électricité.' },
  { a: '♨️ Radiateur électrique', b: 'électrique ➜ thermique', explain: 'Le <b>radiateur</b> chauffe la pièce avec l\'électricité.' },
  { a: '🦵 Muscles', b: 'chimique ➜ mouvement', explain: 'Les <b>muscles</b> utilisent l\'énergie des aliments pour bouger.' },
  { a: '🚿 Chauffe-eau solaire', b: 'lumineuse ➜ thermique', explain: 'Le <b>chauffe-eau solaire</b> chauffe l\'eau avec la lumière du Soleil.' },
  { a: '🕯️ Bougie', b: 'chimique ➜ thermique + lumineuse', explain: 'La <b>bougie</b> brûle : sa cire libère chaleur et lumière.' },
];

/* ---------- 3. Chaînes d'énergie ---------- */
const CHAINS = [
  { title: 'Une lampe de poche', steps: ['🔋 La pile stocke de l\'énergie chimique', 'Elle fournit de l\'énergie électrique', 'Les fils conduisent le courant jusqu\'à la lampe', '💡 La lampe convertit l\'énergie électrique en énergie lumineuse'],
    explain: 'Pile (réservoir d\'énergie chimique) → énergie <b>électrique</b> → lampe (convertisseur) → énergie <b>lumineuse</b>.' },
  { title: 'Une éolienne qui chauffe une maison', steps: ['🌬️ Le vent fait tourner les pales', 'L\'alternateur convertit ce mouvement en énergie électrique', 'Les câbles transportent l\'électricité jusqu\'à la maison', '♨️ Le radiateur la convertit en énergie thermique'],
    explain: 'Vent (mouvement) → alternateur → énergie <b>électrique</b> → radiateur → énergie <b>thermique</b>.' },
  { title: 'Un barrage hydraulique', steps: ['🏞️ L\'eau est retenue derrière le barrage', 'L\'eau descend dans une conduite et prend de la vitesse', 'L\'eau qui coule fait tourner une turbine reliée à un alternateur', '⚡ L\'alternateur produit de l\'énergie électrique'],
    explain: 'Le mouvement de l\'eau fait tourner la turbine et l\'<b>alternateur</b>, qui produit l\'électricité.' },
  { title: 'Une lampe solaire de jardin', steps: ['☀️ Le Soleil éclaire le jardin dans la journée', 'Le petit panneau solaire convertit l\'énergie lumineuse en énergie électrique', 'La batterie stocke cette énergie sous forme chimique', '🌙 Le soir, la batterie alimente la lampe qui éclaire'],
    explain: 'Lumière → panneau → électricité → batterie (stockage chimique) → lampe → lumière la nuit.' },
  { title: 'Le phare d\'un vélo à dynamo', steps: ['🍎 Le cycliste mange : ses aliments contiennent de l\'énergie chimique', 'Ses muscles produisent de l\'énergie de mouvement', 'La roue qui tourne entraîne la dynamo', '💡 La dynamo produit de l\'électricité pour le phare'],
    explain: 'Énergie chimique (aliments) → mouvement (muscles) → électrique (dynamo) → lumineuse (phare).' },
  { title: 'Une voiture à essence', steps: ['⛽ On remplit le réservoir d\'essence (énergie chimique)', 'L\'essence brûle dans le moteur', 'Le moteur convertit l\'énergie chimique en énergie de mouvement (et en chaleur)', '🚗 Les roues tournent : la voiture avance'],
    explain: 'Essence (chimique) → moteur → <b>mouvement</b>… et beaucoup de chaleur perdue.' },
];

const CHAIN_QUIZ = [
  { kind: 'mcq', prompt: 'Dans un moulin à café électrique, quelle pièce convertit l’énergie électrique en mouvement pour entraîner les lames ?',
    choices: ['Le moteur', 'L’interrupteur', 'Le bac à café'], answer: 0,
    explain: 'Le moteur convertit l’énergie électrique en mouvement. L’interrupteur commande la mise en marche ; le bac recueille le café moulu.' },
  { kind: 'mcq', prompt: 'Dans une chaîne d\'énergie, dans quel ordre trouve-t-on les éléments ?', choices: ['Source → convertisseur → utilisation', 'Utilisation → source → convertisseur', 'Convertisseur → utilisation → source', 'Source → utilisation → convertisseur'], answer: 0,
    explain: 'On part de la <b>source</b> (ou du réservoir), puis un <b>convertisseur</b> change la forme de l\'énergie pour l\'<b>utilisation</b>.' },
  { kind: 'mcq', prompt: 'Dans une lampe de poche, quel élément est le réservoir d\'énergie ?', choices: ['La pile', 'La lampe', 'L\'interrupteur', 'Les fils'], answer: 0,
    explain: 'La <b>pile</b> stocke l\'énergie (sous forme chimique) ; la lampe la convertit.' },
  { kind: 'mcq', prompt: 'Une lampe et un radiateur électriques réchauffent l’air. Pour lequel ce réchauffement est-il l’effet recherché ?', choices: ['Le radiateur seulement', 'La lampe seulement', 'Les deux, puisque les deux réchauffent l’air', 'Aucun, puisque chauffer fait disparaître l’énergie'], answer: 0,
    explain: 'Le radiateur sert à chauffer. Dans une lampe destinée à éclairer, l’énergie qui réchauffe l’air se dissipe : elle est transférée à l’environnement, pas détruite.' },
  { kind: 'mcq', prompt: 'Quelle forme d\'énergie une éolienne reçoit-elle du vent ?', choices: ['De l\'énergie de mouvement', 'De l\'énergie lumineuse', 'De l\'énergie chimique', 'De l\'énergie électrique'], answer: 0,
    explain: 'Le vent, c\'est de l\'air qui <b>bouge</b> : il apporte de l\'énergie de mouvement.' },
  { kind: 'mcq', prompt: 'Le cycliste s\'arrête : le phare alimenté par la dynamo s\'éteint. Pourquoi ?', choices: ['La roue ne tourne plus, la dynamo ne produit plus d\'électricité', 'Le phare est cassé', 'La pile du phare est vide', 'Il fait jour'], answer: 0,
    explain: 'La dynamo convertit le <b>mouvement</b> de la roue en électricité : plus de mouvement, plus d\'électricité.' },
  { kind: 'mcq', prompt: 'Quand on recharge la batterie d\'un téléphone, l\'énergie électrique est stockée sous forme…', choices: ['chimique', 'lumineuse', 'de mouvement', 'thermique'], answer: 0,
    explain: 'La batterie stocke l\'énergie sous forme <b>chimique</b>, puis la rend sous forme électrique.' },
  { kind: 'mcq', prompt: 'Dans une centrale au charbon, la combustion du charbon produit d\'abord de l\'énergie…', choices: ['thermique (elle chauffe de l\'eau)', 'lumineuse', 'électrique directement', 'chimique'], answer: 0,
    explain: 'Le charbon brûle et <b>chauffe</b> de l\'eau ; la vapeur fait ensuite tourner une turbine et un alternateur.' },
  { kind: 'mcq', prompt: 'Quelle est la source d\'énergie d\'une centrale nucléaire ?', choices: ['L\'uranium', 'Le vent', 'Le Soleil', 'Le charbon'], answer: 0,
    explain: 'Les centrales nucléaires utilisent l\'<b>uranium</b>, une source non renouvelable.' },
  { kind: 'mcq', prompt: 'Dans la chaîne « Soleil → panneau photovoltaïque → lampe », quel est le convertisseur qui produit l\'électricité ?', choices: ['Le panneau photovoltaïque', 'Le Soleil', 'La lampe', 'Il n\'y en a pas'], answer: 0,
    explain: 'Le <b>panneau photovoltaïque</b> convertit la lumière en électricité ; la lampe, elle, convertit l\'électricité en lumière.' },
  { kind: 'mcq', prompt: 'Qu\'ont en commun une éolienne, un barrage et une dynamo de vélo ?', choices: ['Un alternateur qui convertit un mouvement en électricité', 'Ils utilisent tous du pétrole', 'Ils fonctionnent tous avec une pile', 'Ils produisent tous de la lumière directement'], answer: 0,
    explain: 'Tous font tourner un <b>alternateur</b> (la dynamo en est un petit) : mouvement → électricité.' },
];

/* ---------- 4. Économiser l'énergie ---------- */
const ECO_ITEMS = [
  { label: '💡 Éteindre la lumière en quittant la pièce', good: true, explain: 'Une lampe allumée dans une pièce vide <b>gaspille</b> de l\'électricité pour rien.' },
  { label: '🔌 Débrancher la console au lieu de la laisser en veille', good: true, explain: 'Un appareil en <b>veille</b> consomme encore de l\'électricité, jour et nuit.' },
  { label: '🌡️ Chauffer la chambre à 19 °C plutôt qu\'à 23 °C', good: true, explain: 'Chaque degré en moins fait <b>économiser</b> de l\'énergie de chauffage.' },
  { label: '🚿 Prendre une douche courte plutôt qu\'un bain', good: true, explain: 'Une douche courte utilise moins d\'eau chaude : moins d\'énergie pour la <b>chauffer</b>.' },
  { label: '🚲 Aller au collège à vélo ou à pied', good: true, explain: 'Pas de carburant brûlé : ce sont tes muscles qui fournissent l\'énergie !' },
  { label: '🍲 Mettre un couvercle sur la casserole', good: true, explain: 'Avec un couvercle, la chaleur reste dans la casserole : l\'eau chauffe plus vite, avec <b>moins d\'énergie</b>.' },
  { label: '💡 Remplacer les vieilles ampoules par des DEL', good: true, explain: 'Les DEL éclairent autant en consommant beaucoup <b>moins d\'électricité</b>.' },
  { label: '👕 Faire sécher le linge à l\'air libre', good: true, explain: 'Le vent et le Soleil font le travail : pas besoin d\'un sèche-linge électrique.' },
  { label: '🏠 Bien isoler les murs et le toit', good: true, explain: 'L\'<b>isolation</b> garde la chaleur à l\'intérieur l\'hiver : on chauffe moins.' },
  { label: '🚌 Prendre le bus plutôt que la voiture', good: true, explain: 'Un bus transporte beaucoup de personnes : moins de carburant par passager.' },
  { label: '🪟 Laisser la fenêtre ouverte avec le chauffage allumé', good: false, explain: 'La chaleur s\'enfuit dehors : c\'est du <b>gaspillage</b>.' },
  { label: '📺 Laisser la télé allumée sans la regarder', good: false, explain: 'Elle consomme de l\'électricité pour personne : <b>gaspillage</b>.' },
  { label: '🧊 Laisser la porte du frigo ouverte', good: false, explain: 'L\'air froid s\'échappe et le frigo doit travailler plus : <b>gaspillage</b>.' },
  { label: '🚗 Prendre la voiture pour faire 300 m', good: false, explain: 'Sur une si courte distance, la marche suffit : la voiture <b>gaspille</b> du carburant.' },
  { label: '🔌 Laisser le chargeur branché sans téléphone', good: false, explain: 'Un chargeur branché pour rien consomme un peu et chauffe : <b>gaspillage</b>.' },
  { label: '💡 Allumer toutes les lumières en plein jour', good: false, explain: 'La lumière du Soleil est gratuite : allumer les lampes est du <b>gaspillage</b>.' },
  { label: '🛁 Laisser couler l\'eau chaude en se brossant les dents', good: false, explain: 'Cette eau a été chauffée pour rien : <b>gaspillage</b> d\'eau et d\'énergie.' },
  { label: '🌡️ Mettre le chauffage à fond et ouvrir la porte', good: false, explain: 'La chaleur sort par la porte : double <b>gaspillage</b>.' },
];

export default {
  id: 'pc-ch5',
  subject: 'pc',
  title: 'Chapitre 5 – L\'énergie',
  short: 'Ch. 5',
  lessons: [
    {
      id: 'pc5-sources', title: 'Sources d\'énergie', icon: 'flame', engine: 'sort', topic: 'Sources d\'énergie',
      params: { bins: SOURCE_BINS, items: SOURCES, perRound: 8, prompt: 'Source d\'énergie renouvelable ou non renouvelable ? Range chaque carte !' },
    },
    {
      id: 'pc5-formes', title: 'Formes et convertisseurs', icon: 'review', engine: 'mix', topic: 'Formes d\'énergie et conversions',
      params: {
        parts: [
          { engine: 'memory', params: { pairs: CONVERTER_PAIRS, perGame: 5, prompt: 'Associe chaque convertisseur à sa conversion d\'énergie !' } },
          { engine: 'quiz', params: { questions: FORMS_QUIZ, count: 6 } },
        ],
      },
    },
    {
      id: 'pc5-chaine', title: 'Chaînes d\'énergie', icon: 'settings', engine: 'mix', topic: 'Chaînes d\'énergie',
      params: {
        parts: [
          { engine: 'order', params: { sequences: CHAINS, count: 2 } },
          { engine: 'quiz', params: { questions: CHAIN_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: 'pc5-eco', title: 'Chasse au gaspillage', icon: 'globe', engine: 'sort', topic: 'Économiser l\'énergie',
      params: classification('Classe les gestes selon leur effet sur la consommation d’énergie.', ECO_ITEMS, 12, 'Économise l’énergie', 'Gaspille l’énergie'),
    },
    {
      id: 'pc5-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'L\'énergie (révision)', boss: true,
      params: {
        parts: [
          { engine: 'sort', params: { bins: SOURCE_BINS, items: SOURCES, perRound: 4 } },
          { engine: 'memory', params: { pairs: CONVERTER_PAIRS, perGame: 4, prompt: 'Associe chaque convertisseur à sa conversion d\'énergie !' } },
          { engine: 'quiz', params: { questions: [...FORMS_QUIZ, ...CHAIN_QUIZ], count: 4 } },
          { engine: 'order', params: { sequences: CHAINS, count: 1 } },
        ],
      },
    },
  ],
};
