// SVT – Chapitre 4 : développement et reproduction (cycles de vie, plantes à fleurs, reproduction sexuée
// et asexuée, puberté). Hand-written question bank, factual and age-appropriate (cycle 3).

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });

// ---------- 1. Cycles de vie et métamorphoses ----------

const CYCLES = [
  { title: '🐸 Le cycle de vie de la grenouille', steps: ['Œuf (dans l\'eau)', 'Têtard sans pattes', 'Têtard avec pattes arrière', 'Têtard à 4 pattes, la queue régresse', 'Grenouille adulte'],
    explain: "Le têtard ne ressemble pas à l'adulte : il se transforme, c'est une <b>métamorphose</b>." },
  { title: '🦋 Le cycle de vie du papillon', steps: ['Œuf', 'Chenille', 'Chrysalide', 'Papillon adulte'],
    explain: "La chenille mange et grandit, puis se transforme dans la chrysalide : <b>métamorphose</b> complète." },
  { title: '🐞 Le cycle de vie de la coccinelle', steps: ['Œuf', 'Larve', 'Nymphe', 'Coccinelle adulte'],
    explain: "La larve de coccinelle ne lui ressemble pas du tout : <b>développement indirect</b> avec métamorphose." },
  { title: '🦟 Le cycle de vie d’un moustique', steps: ['Œuf', 'Larve aquatique', 'Nymphe aquatique', 'Moustique adulte (vole)'],
    explain: "La larve et la nymphe vivent dans l'eau, l'adulte dans l'air : <b>métamorphose</b>." },
  { title: '🪰 Le cycle de vie de la mouche', steps: ['Œuf', 'Asticot (larve)', 'Pupe', 'Mouche adulte'],
    explain: "L'asticot est la larve de la mouche : <b>métamorphose</b> complète." },
  { title: '🐔 Le développement de la poule', steps: ['Œuf fécondé couvé', 'Poussin', 'Jeune poule', 'Poule adulte'],
    explain: "Le poussin ressemble déjà à l'adulte en plus petit : <b>développement direct</b>, sans métamorphose." },
  { title: '🧒 Le développement de l\'être humain', steps: ['Bébé', 'Enfant', 'Adolescent (puberté)', 'Adulte'],
    explain: "Le bébé grandit sans se métamorphoser : <b>développement direct</b>." },
  { title: '🌻 Le cycle de vie d\'une plante à fleurs', steps: ['Graine', 'Germination', 'Jeune plante (plantule)', 'Plante adulte en fleurs', 'Fruit contenant des graines'],
    explain: "Les nouvelles graines pourront germer à leur tour : le cycle recommence." },
  { title: '🪲 Le cycle de vie du hanneton', steps: ['Œuf (dans le sol)', 'Larve (ver blanc)', 'Nymphe', 'Hanneton adulte'],
    explain: "La larve vit plusieurs années dans le sol avant la <b>métamorphose</b>." },
];

const CYCLE_QUIZ = [
  Q('Qu\'est-ce qu\'une métamorphose ?', ['Une transformation importante du corps entre la larve et l\'adulte', 'Le fait de grandir sans changer de forme', 'Une maladie', 'La ponte des œufs'],
    "Pendant la <b>métamorphose</b>, la forme du corps change complètement (têtard → grenouille, chenille → papillon)."),
  Q('Chez quel animal le développement est-il direct ?', ['Le chat', 'La grenouille', 'Le papillon', 'La coccinelle'],
    "Le chaton ressemble déjà à un chat adulte : <b>développement direct</b>, sans larve."),
  Q('Comment appelle-t-on le jeune de la grenouille ?', ['Le têtard', 'La chenille', 'L\'asticot', 'La nymphe'],
    "Le <b>têtard</b> vit dans l'eau et respire avec des branchies, puis se métamorphose."),
  Q('Dans la chrysalide, la chenille…', ['se transforme en papillon', 'dort sans changer', 'pond des œufs', 'mange des feuilles'],
    "Dans la <b>chrysalide</b>, le corps de la chenille se réorganise complètement en papillon."),
  Q('La chenille et le papillon appartiennent…', ['à la même espèce, à deux étapes de la vie', 'à deux espèces différentes', 'à aucune espèce', 'au groupe des vers'],
    "Ce sont deux <b>stades</b> de vie du même animal."),
  Q('Pourquoi la larve et l\'adulte ne se font-ils pas concurrence chez la grenouille ?', ['Ils ne mangent pas la même chose et ne vivent pas au même endroit', 'Car la larve ne mange pas', 'Car l\'adulte ne mange pas', 'Car ils se battent'],
    "Le têtard broute des algues dans l'eau ; la grenouille chasse des insectes : <b>milieux et nourritures différents</b>."),
  Q('Comment s\'appellent les étapes successives de la vie d\'un être vivant ?', ['Son cycle de vie', 'Son réseau trophique', 'Sa chaîne alimentaire', 'Sa classification'],
    "Naissance, croissance, reproduction, mort : c'est le <b>cycle de vie</b>."),
  Q('Chez le criquet, le jeune ressemble à l\'adulte mais sans ailes. Il grandit…', ['par mues successives', 'en restant dans une chrysalide', 'sans jamais changer', 'en devenant un têtard'],
    "Comme son squelette externe ne grandit pas, il <b>mue</b> : il change d'enveloppe plusieurs fois."),
];

// ---------- 2. Reproduction des plantes à fleurs ----------

const FLOWER_SVG = `
  <rect x="145" y="225" width="10" height="65" fill="#27ae60"/>
  <path d="M135 215 C80 210 40 120 70 70 C100 90 130 160 140 210 Z" fill="#fd79a8" stroke="#e84393" stroke-width="2"/>
  <path d="M165 215 C220 210 260 120 230 70 C200 90 170 160 160 210 Z" fill="#fd79a8" stroke="#e84393" stroke-width="2"/>
  <path d="M125 222 Q95 232 78 206 Q105 200 132 214 Z" fill="#27ae60"/>
  <path d="M175 222 Q205 232 222 206 Q195 200 168 214 Z" fill="#27ae60"/>
  <ellipse cx="150" cy="222" rx="30" ry="9" fill="#2ecc71"/>
  <path d="M132 214 L112 120 M168 214 L188 120" stroke="#e67e22" stroke-width="3"/>
  <ellipse cx="110" cy="110" rx="9" ry="13" fill="#f1c40f" stroke="#e67e22" stroke-width="2"/>
  <ellipse cx="190" cy="110" rx="9" ry="13" fill="#f1c40f" stroke="#e67e22" stroke-width="2"/>
  <g fill="#f9ca24"><circle cx="99" cy="94" r="3"/><circle cx="94" cy="104" r="3"/><circle cx="121" cy="92" r="3"/><circle cx="201" cy="94" r="3"/></g>
  <rect x="146" y="95" width="8" height="72" fill="#a3e4a0" stroke="#27ae60"/>
  <ellipse cx="150" cy="91" rx="14" ry="7" fill="#6ab04c"/>
  <ellipse cx="150" cy="190" rx="22" ry="28" fill="#a3e4a0" stroke="#27ae60" stroke-width="2"/>
  <g fill="#fff" stroke="#27ae60" stroke-width="2"><circle cx="143" cy="182" r="5"/><circle cx="157" cy="182" r="5"/><circle cx="150" cy="199" r="5"/></g>
  <path d="M42 52 L72 90 M52 236 L92 212 M248 52 L196 100 M150 46 L150 83 M246 200 L173 192 M56 166 L138 181" stroke="#2d3436" stroke-width="1.5"/>`;

const FLOWER_SEQUENCES = [
  { title: '🌸 De la fleur à la nouvelle plante', steps: ['Pollinisation : le pollen arrive sur le pistil', 'Fécondation de l\'ovule', 'L\'ovaire devient un fruit, l\'ovule une graine', 'Dissémination de la graine', 'Germination d\'une nouvelle plante'],
    explain: "Pollinisation → fécondation → fruit et graine → dissémination → <b>germination</b>." },
  { title: '🌱 La germination d\'un haricot', steps: ['Graine sèche semée dans le sol humide', 'La graine gonfle d\'eau', 'La racine sort', 'La tige et les premières feuilles sortent', 'La plantule fabrique sa matière à la lumière'],
    explain: "La graine utilise d'abord ses <b>réserves</b>, puis la jeune plante devient autonome grâce à la lumière." },
];

const FLOWER_QUIZ = [
  Q('Dans quel organe de la fleur se forme le pollen ?', ['Les étamines', 'Le pistil', 'Les sépales', 'Les pétales'],
    "Le <b>pollen</b> est fabriqué dans les anthères, au sommet des <b>étamines</b>."),
  Q('Où se trouvent les ovules ?', ['Dans l\'ovaire, à la base du pistil', 'Dans les étamines', 'Dans les pétales', 'Dans la tige'],
    "Les <b>ovules</b> sont dans l'<b>ovaire</b>, la partie renflée du pistil."),
  Q('Qu\'est-ce que la pollinisation ?', ['Le transport du pollen des étamines jusqu\'au pistil', 'La transformation de l\'ovaire en fruit', 'La sortie de la racine', 'La chute des pétales'],
    "La <b>pollinisation</b> est le transport du pollen vers le pistil d'une fleur de la même espèce."),
  Q('Quels animaux participent souvent à la pollinisation ?', ['Les insectes butineurs comme l\'abeille', 'Les vers de terre', 'Les poissons', 'Les taupes'],
    "En butinant le nectar, l'<b>abeille</b> se couvre de pollen et le dépose de fleur en fleur."),
  Q('Chez le noisetier, qu’est-ce qui transporte principalement le pollen d’une fleur à l’autre ?', ['Le vent', 'Les oiseaux', 'Les poissons', 'L\'eau de pluie'],
    "Chez le noisetier, le <b>vent</b> transporte le pollen libéré par les chatons mâles."),
  Q('Après la fécondation, l\'ovaire se transforme en…', ['fruit', 'pollen', 'racine', 'pétale'],
    "L'<b>ovaire</b> grossit et devient le <b>fruit</b>."),
  Q('Après la fécondation, l\'ovule se transforme en…', ['graine', 'fruit', 'étamine', 'sépale'],
    "Chaque <b>ovule</b> fécondé devient une <b>graine</b>, qui contient une future plante."),
  Q('Qu\'est-ce que la fécondation chez une plante à fleurs ?', ['L\'union d\'une cellule reproductrice du pollen et d\'une cellule reproductrice de l\'ovule', 'L\'ouverture de la fleur', 'L\'arrivée de la pluie', 'La chute des feuilles'],
    "La <b>fécondation</b> a lieu dans l'ovule : une cellule venue du pollen s'unit à une cellule de l'ovule."),
  Q('Une tomate coupée contient des petits pépins. Ce sont…', ['des graines', 'des ovaires', 'des étamines', 'des grains de pollen'],
    "La tomate est un fruit ; ses pépins sont des <b>graines</b>."),
  Q('Lequel est un fruit au sens des scientifiques ?', ['Le haricot vert (la gousse)', 'La carotte', 'La pomme de terre', 'La salade'],
    "La gousse vient de l'ovaire de la fleur et contient des graines : c'est un <b>fruit</b>. La carotte est une racine."),
  Q('De quoi une graine de haricot a-t-elle besoin pour germer ?', ['D\'eau, d\'une température adaptée et de dioxygène', 'De lumière forte seulement', 'De sel', 'D\'obscurité totale et de froid'],
    "La graine de haricot a besoin d'<b>eau</b>, d'une température adaptée et de <b>dioxygène</b>. Elle peut germer dans l'obscurité en utilisant ses réserves."),
  Q('Où la jeune plante trouve-t-elle sa nourriture juste après la germination ?', ['Dans les réserves de la graine', 'Dans le pollen', 'Dans les insectes', 'Dans les pétales'],
    "La graine contient des <b>réserves</b> nutritives, utilisées jusqu'à ce que les feuilles fabriquent la matière."),
  Q('Comment les fruits secs du pissenlit sont-ils dispersés ?', ['Par le vent, grâce à leur aigrette', 'Par les poissons', 'Ils ne quittent jamais la plante', 'Par la pluie qui monte'],
    "Chaque petit fruit contient une graine et porte une aigrette comme un parachute : <b>dissémination par le vent</b>."),
  Q('Un merle mange des cerises et rejette les noyaux plus loin. Il participe…', ['à la dissémination des graines', 'à la pollinisation', 'à la fécondation', 'à la germination'],
    "En rejetant les noyaux ailleurs, le merle <b>dissémine</b> les graines."),
  Q('À quoi servent surtout les pétales colorés ?', ['À attirer les insectes pollinisateurs', 'À fabriquer le pollen', 'À contenir les ovules', 'À puiser l\'eau'],
    "Leurs couleurs et leur parfum <b>attirent</b> les insectes, qui transportent le pollen."),
  Q('Quel est le rôle des sépales ?', ['Protéger la fleur en bouton', 'Fabriquer les graines', 'Produire le pollen', 'Absorber l\'eau'],
    "Les <b>sépales</b>, souvent verts, enveloppent et protègent le bouton floral."),
];

// ---------- 3. Reproduction sexuée et asexuée ----------

const REPRO_BINS = [
  { id: 'sex', label: 'Reproduction sexuée', icon: '💞', desc: 'avec fécondation' },
  { id: 'asex', label: 'Reproduction asexuée', icon: '🌿', desc: 'sans fécondation' },
];

const REPRO_ITEMS = [
  { label: 'Stolons du fraisier', icon: '🍓', bin: 'asex', explain: "Les <b>stolons</b> sont des tiges rampantes qui forment de nouveaux fraisiers : un seul parent, sans fécondation." },
  { label: 'Tubercule de pomme de terre qui germe', icon: '🥔', bin: 'asex', explain: "Le <b>tubercule</b> est une tige souterraine de réserve : il redonne une plante sans fécondation." },
  { label: 'Bouture de géranium', icon: '🪴', bin: 'asex', explain: "Un morceau de tige planté forme des racines : c'est le <b>bouturage</b>." },
  { label: 'Marcottage d\'une branche de ronce', icon: '🌿', bin: 'asex', explain: "La branche, enterrée sans être coupée, fait des racines : c'est le <b>marcottage</b>." },
  { label: 'Bulbe de tulipe qui fait de petits bulbes', icon: '🌷', bin: 'asex', explain: "Les petits <b>bulbes</b> formés sous terre donnent de nouvelles tulipes : un seul parent." },
  { label: 'Bouture de saule dans l\'eau', icon: '🌳', bin: 'asex', explain: "Une branche de saule fait vite des racines : <b>bouturage</b>." },
  { label: 'Une bactérie qui se divise en deux', icon: '🦠', bin: 'asex', explain: "La bactérie se coupe en deux bactéries identiques : <b>reproduction asexuée</b>." },
  { label: 'Feuille de plante grasse qui fait des racines', icon: '🌵', bin: 'asex', explain: "Une seule feuille peut donner une nouvelle plante : <b>bouturage de feuille</b>." },
  { label: 'Formation du pépin après dépôt de pollen sur une fleur de pommier', icon: '🍎', bin: 'sex', explain: "Le pépin est une graine formée après l'union d'une cellule apportée par le pollen et d'une cellule dans l'ovule." },
  { label: 'Formation d’une graine de haricot à partir du pollen de la même fleur', icon: '🫘', bin: 'sex', explain: "Même avec le pollen de la même fleur, il y a union de deux cellules reproductrices : une <b>fécondation</b>." },
  { label: 'Formation de la graine à l’intérieur du noyau d’une pêche, sur l’arbre', icon: '🍑', bin: 'sex', explain: "La graine se forme après une <b>fécondation</b>. Si on la sème, son développement ensuite s’appelle la germination, pas la fécondation." },
  { label: 'Œufs de grenouille fécondés', icon: '🐸', bin: 'sex', explain: "Le mâle féconde les ovules pondus par la femelle : <b>deux parents</b>." },
  { label: 'Chatons nés d\'un chat et d\'une chatte', icon: '🐈', bin: 'sex', explain: "Un mâle et une femelle : reproduction <b>sexuée</b>." },
  { label: 'Poussin sorti d\'un œuf fécondé', icon: '🐣', bin: 'sex', explain: "L'œuf a été fécondé par un coq : reproduction <b>sexuée</b>." },
  { label: 'Saumons qui fraient dans la rivière', icon: '🐟', bin: 'sex', explain: "Le mâle dépose ses spermatozoïdes sur les ovules de la femelle : <b>fécondation</b>." },
  { label: 'Bébé humain', icon: '👶', bin: 'sex', explain: "Il est issu de la <b>fécondation</b> d'un ovule par un spermatozoïde : deux parents." },
];

const REPRO_QUIZ = [
  Q('Qu\'est-ce que la fécondation ?', ['L\'union d\'une cellule reproductrice mâle et d\'une cellule reproductrice femelle', 'La division d\'une bactérie', 'Le fait de planter une bouture', 'La sortie d\'un stolon'],
    "La <b>fécondation</b> réunit deux cellules reproductrices. Chez les humains, ce sont le spermatozoïde et l'ovule ; chez les plantes à fleurs, une cellule apportée par le pollen s'unit à une cellule située dans l'ovule."),
  Q('Une fleur forme une graine après l’union de deux cellules reproductrices provenant de la même plante. De quel mode de reproduction s’agit-il ?', ['Sexuée : il y a eu fécondation', 'Asexuée : il n’y a qu’une plante de départ', 'Impossible à déterminer sans observer la germination'],
    "Reproduction <b>sexuée</b> = fécondation. Chez certaines plantes, les cellules reproductrices peuvent venir du même individu."),
  Q('Les fraisiers obtenus par stolons sont…', ['identiques au plant de départ', 'tous différents', 'des graines', 'issus de fécondation'],
    "Un seul parent, pas de fécondation : les nouveaux plants sont des <b>copies</b> du fraisier de départ."),
  Q('Pourquoi les jardiniers utilisent-ils le bouturage ?', ['Pour obtenir rapidement des plantes identiques à la plante mère', 'Pour créer une nouvelle variété', 'Pour faire des graines', 'Pour polliniser'],
    "Le <b>bouturage</b> est rapide et donne des plantes identiques à celle qu'on aime."),
  Q('Pourquoi deux frères ou deux sœurs peuvent-ils se ressembler sans être identiques ?', ['Ils héritent généralement de combinaisons différentes de leurs parents', 'Ils héritent toujours exactement des mêmes caractères', 'Ils héritent seulement de leur mère', 'Ils héritent seulement de leur père'],
    "Chaque enfant reçoit des informations des deux parents. Elles se combinent généralement différemment, sauf par exemple chez les vrais jumeaux issus de la même cellule-œuf."),
  Q('Lequel est un exemple de reproduction asexuée chez le géranium ?', ['Faire pousser une plante à partir d’une bouture', 'L’union des cellules reproductrices', 'Former une graine après fécondation', 'Transporter le pollen vers une autre fleur'],
    "Le <b>bouturage</b> se fait sans fleur ni fécondation."),
  Q('Une plante peut-elle se reproduire des deux façons ?', ['Oui, le fraisier fait des graines et des stolons', 'Non, jamais', 'Seulement les arbres', 'Seulement en hiver'],
    "Le fraisier a des fleurs (graines, <b>sexuée</b>) et des stolons (<b>asexuée</b>). La pomme de terre aussi : fleurs et tubercules."),
  Q('Chez les animaux, les cellules reproductrices femelles s\'appellent…', ['les ovules', 'les spermatozoïdes', 'les grains de pollen', 'les stolons'],
    "Les <b>ovules</b> sont produits par les ovaires ; les spermatozoïdes par les testicules."),
  Q('Où se produit normalement la fécondation chez les humains ?', ['À l’intérieur du corps, dans une trompe', 'Dans l’utérus', 'Dans un ovaire', 'À l’extérieur du corps'],
    "Un spermatozoïde et un ovule peuvent s'unir dans une <b>trompe</b> : c'est une fécondation interne."),
  Q('Pourquoi dit-on que les humains sont vivipares ?', ['Le futur bébé se développe dans l’utérus avant sa naissance', 'Le bébé sort d’un œuf pondu', 'Le bébé grandit dans un ovaire', 'Le développement commence à la naissance'],
    "Après la fécondation, l'embryon s'implante dans l'<b>utérus</b>. Il s'y développe jusqu'à la naissance : c'est la viviparité."),
];

// ---------- 4. Puberté ----------

const PUB_BINS = [
  { id: 'f', label: 'Habituel surtout chez les filles', icon: '👧' },
  { id: 'g', label: 'Habituel surtout chez les garçons', icon: '👦' },
  { id: 'deux', label: 'Courant chez les deux', icon: '🧑‍🤝‍🧑' },
];

const PUB_ITEMS = [
  { label: 'Poussée de croissance (on grandit vite)', bin: 'deux', explain: "Filles et garçons grandissent vite pendant la puberté : c'est la <b>poussée de croissance</b>." },
  { label: 'Poils sous les bras et au pubis', bin: 'deux', explain: "Les <b>poils</b> apparaissent chez les deux." },
  { label: 'Transpiration plus forte', bin: 'deux', explain: "Chez les deux, la sueur augmente : la toilette quotidienne devient importante (<b>hygiène</b>)." },
  { label: 'Boutons d\'acné possibles', bin: 'deux', explain: "La peau devient plus grasse chez <b>les deux</b> : des boutons peuvent apparaître." },
  { label: 'Les organes reproducteurs deviennent fonctionnels', bin: 'deux', explain: "Chez <b>les deux</b>, la puberté rend le corps capable, plus tard, d'avoir des enfants." },
  { label: 'Émotions qui changent vite', bin: 'deux', explain: "Les changements de la puberté peuvent rendre les <b>émotions</b> plus fortes, chez les deux." },
  { label: 'Les seins se développent', bin: 'f', explain: "Chez les <b>filles</b>, la poitrine se développe." },
  { label: 'Élargissement marqué des hanches par rapport aux épaules', bin: 'f', explain: "Ce changement de proportions est fréquent chez les filles. Les proportions varient d’une personne à l’autre." },
  { label: 'Premières règles', bin: 'f', explain: "Les règles sont un écoulement de sang par le vagin. Les premiers cycles sont souvent irréguliers." },
  { label: 'Les ovaires peuvent libérer un ovule', bin: 'f', explain: "La libération d'un ovule s'appelle l'<b>ovulation</b>. Elle ne se produit pas forcément à chaque cycle, notamment au début de la puberté." },
  { label: 'La voix mue et devient nettement plus grave', bin: 'g', explain: "Chez les <b>garçons</b>, la voix mue et devient beaucoup plus grave : elle peut « dérailler » pendant quelques mois. (La voix des filles change aussi un peu, mais bien moins.)" },
  { label: 'Élargissement marqué des épaules par rapport aux hanches', bin: 'g', explain: "Ce changement de proportions est fréquent chez les garçons. Les épaules peuvent aussi s’élargir chez les filles." },
  { label: 'Les testicules produisent des spermatozoïdes', bin: 'g', explain: "Les <b>testicules</b>, organes reproducteurs des garçons, commencent à produire des spermatozoïdes." },
  { label: 'Poils de barbe et moustache', bin: 'g', explain: "Chez les <b>garçons</b>, des poils poussent sur le visage." },
];

const PUB_QUIZ = [
  Q('Qu\'est-ce que la puberté ?', ['La période où le corps de l\'enfant se transforme en corps d\'adulte', 'Une maladie de l\'enfance', 'La naissance', 'La vieillesse'],
    "La <b>puberté</b> est la période de transformation du corps qui le rend capable, plus tard, de se reproduire."),
  Q('À quel âge commence en général la puberté ?', ['Entre 8 et 14 ans environ, variable selon chacun', 'À 2 ans', 'À 25 ans', 'Exactement à 12 ans pour tout le monde'],
    "Elle commence en général un peu plus tôt chez les filles, mais chaque personne a <b>son propre rythme</b> : c'est normal."),
  Q('Qui déclenche les changements de la puberté ?', ['Des messages chimiques (hormones) commandés par le cerveau', 'La nourriture', 'L\'école', 'Le soleil'],
    "Le cerveau envoie des <b>hormones</b> qui font travailler les ovaires ou les testicules ; ceux-ci produisent d'autres hormones qui transforment le corps."),
  Q('Quels sont les organes reproducteurs des filles qui produisent les ovules ?', ['Les ovaires', 'Les testicules', 'Les poumons', 'Les reins'],
    "Les <b>ovaires</b> produisent les ovules (cellules reproductrices femelles)."),
  Q('Quels sont les organes reproducteurs des garçons qui produisent les spermatozoïdes ?', ['Les testicules', 'Les ovaires', 'L\'estomac', 'Le cœur'],
    "Les <b>testicules</b> produisent les spermatozoïdes (cellules reproductrices mâles)."),
  Q('Deux élèves de 12 ans : l\'un a déjà beaucoup changé, l\'autre pas encore. C\'est…', ['normal : chacun a son rythme', 'grave', 'impossible', 'une maladie'],
    "La puberté ne commence pas au même âge pour tout le monde : <b>chacun son rythme</b>."),
  Q('Pourquoi faut-il se laver chaque jour à la puberté ?', ['La transpiration augmente et peut sentir', 'Pour grandir plus vite', 'Pour arrêter la puberté', 'Ce n\'est pas utile'],
    "La sueur augmente : une bonne <b>hygiène</b> quotidienne évite les odeurs et les irritations."),
  Q('Que montrent les premières règles chez une fille ?', ['Que ses ovaires ont commencé à fonctionner', 'Qu\'elle est malade', 'Qu\'elle a fini de grandir', 'Qu\'elle a un bébé'],
    "Les <b>règles</b> sont normales : elles montrent que l'appareil reproducteur fonctionne."),
  Q('Après la puberté, le corps…', ['peut produire des cellules reproductrices', 'ne grandit plus jamais d\'un coup', 'redevient celui d\'un enfant', 'perd ses organes reproducteurs'],
    "Ovaires et testicules produisent des <b>cellules reproductrices</b> : ovules et spermatozoïdes."),
  Q('La voix des garçons devient plus grave car…', ['le larynx (la « pomme d\'Adam ») grandit', 'ils crient plus', 'ils mangent plus', 'ils dorment moins'],
    "Le <b>larynx</b> et les cordes vocales grandissent : la voix <b>mue</b>."),
];

export default {
  id: 'svt-ch4',
  subject: 'svt',
  title: 'Chapitre 4 – Développement et reproduction',
  short: 'Ch. 4',
  lessons: [
    {
      id: 'svt4-cycles', title: 'Cycles de vie et métamorphoses', icon: 'shapes', engine: 'mix', topic: 'Cycles de vie et métamorphoses',
      params: {
        parts: [
          { engine: 'order', params: { sequences: CYCLES, count: 3 } },
          { engine: 'quiz', params: { questions: CYCLE_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: 'svt4-fleur', title: 'Fleurs, fruits et graines', icon: 'leaf', engine: 'mix', topic: 'Reproduction des plantes à fleurs',
      params: {
        parts: [
          { engine: 'diagram', params: {
            title: 'Légende cette fleur coupée en deux',
            viewBox: '0 0 300 290',
            svg: FLOWER_SVG,
            spots: [
              { x: 30, y: 40, answer: 'Pétale' },
              { x: 40, y: 246, answer: 'Sépale' },
              { x: 260, y: 40, answer: 'Étamine (pollen)' },
              { x: 150, y: 30, answer: 'Pistil' },
              { x: 262, y: 200, answer: 'Ovaire' },
              { x: 40, y: 166, answer: 'Ovule' },
            ],
            extraLabels: ['Racine', 'Graine'],
            explain: '<br>Les <b>étamines</b> produisent le <b>pollen</b>. Le <b>pistil</b> contient à sa base l\'<b>ovaire</b>, qui renferme les <b>ovules</b>. Après la fécondation, l\'ovaire devient le fruit et les ovules deviennent les graines.',
          } },
          { engine: 'order', params: { sequences: FLOWER_SEQUENCES, count: 1 } },
          { engine: 'quiz', params: { questions: FLOWER_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: 'svt4-repro', title: 'Sexuée ou asexuée ?', icon: 'leaf', engine: 'mix', topic: 'Reproduction sexuée et asexuée',
      params: {
        parts: [
          { engine: 'sort', params: { bins: REPRO_BINS, items: REPRO_ITEMS, perRound: 6, prompt: 'Le nouvel individu provient-il d’une fécondation ?', questionPrompt: 'Ce mode de reproduction fait-il intervenir une fécondation ?' } },
          { engine: 'quiz', params: { questions: REPRO_QUIZ, count: 3 } },
        ],
      },
    },
    {
      id: 'svt4-puberte', title: 'La puberté', icon: 'user', engine: 'mix', topic: 'Puberté',
      params: {
        parts: [
          { engine: 'sort', params: { bins: PUB_BINS, items: PUB_ITEMS, perRound: 6, prompt: 'Chez qui observe-t-on le plus couramment ces changements de la puberté ?', questionPrompt: 'Chez qui ce changement est-il courant ? Le développement de chacun peut varier.' } },
          { engine: 'quiz', params: { questions: PUB_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: 'svt4-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', topic: 'Développement et reproduction (révision)', boss: true,
      params: {
        parts: [
          { engine: 'order', params: { sequences: CYCLES, count: 1 } },
          { engine: 'sort', params: { bins: REPRO_BINS, items: REPRO_ITEMS, perRound: 4, prompt: 'Le nouvel individu provient-il d’une fécondation ?', questionPrompt: 'Ce mode de reproduction fait-il intervenir une fécondation ?' } },
          { engine: 'quiz', params: { questions: [...CYCLE_QUIZ, ...FLOWER_QUIZ, ...REPRO_QUIZ, ...PUB_QUIZ], count: 5 } },
        ],
      },
    },
  ],
};
