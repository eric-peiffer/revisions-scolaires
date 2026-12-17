import { chapter, lesson, question } from '../outils.js';

function bloc(instruction) {
  return `<div class="doc" style="padding:.25rem .55rem;margin:0 0 .2rem">${instruction}</div>`;
}

function boucle(repetitions, ...instructions) {
  return bloc(`Répéter ${repetitions} fois :
    <div style="margin:.2rem 0 0 .7rem">${instructions.map(bloc).join('')}</div>
    Fin de la boucle`);
}

function programme(...blocs) {
  return `<div style="display:inline-block;text-align:left">${blocs.join('')}</div>`;
}

const questions = [
  question('Le lutin est orienté vers le haut. Dans quel sens fait-il face à la fin de ce script ?', 'Vers la droite', ['Vers la gauche', 'Vers le haut', 'Vers le bas'],
    'Avancer ne change pas l’orientation. Un quart de tour à droite depuis le haut donne la droite.',
    programme(bloc('Quand le drapeau vert est cliqué'), bloc('Avancer de 3 pas'), bloc('Tourner à droite de 90°'))),
  question('Le lutin part de la case 0 sur une ligne et regarde vers les numéros croissants. Sur quelle case finit-il ?', '5', ['2', '3', '6'],
    'Il avance successivement de 2 cases, puis de 3 cases dans le même sens. Il finit en 0 + 2 + 3 = 5.',
    programme(bloc('Avancer de 2 cases'), bloc('Avancer de 3 cases'))),
  question('Combien de pas le lutin fait-il en tout ?', '12', ['4', '7', '16'],
    'Le bloc « avancer de 4 pas » est exécuté trois fois : 4 + 4 + 4 = 12.',
    programme(boucle(3, 'Avancer de 4 pas'))),
  question('Combien de fois le lutin tourne-t-il dans ce script ?', '4', ['1', '2', '8'],
    'La boucle répète tout son contenu. À chacun des quatre tours, le lutin avance une fois et tourne une fois.',
    programme(boucle(4, 'Avancer de 10 pas', 'Tourner à droite de 90°'))),
  question('Le stylo du lutin est baissé. Quelle figure le script trace-t-il ?', 'Un carré', ['Un triangle', 'Un rectangle non carré', 'Une ligne droite'],
    'Le lutin trace quatre côtés de même longueur, séparés par des quarts de tour. Il revient à son point de départ.',
    programme(boucle(4, 'Avancer de 30 pas', 'Tourner à droite de 90°'))),
  question('On veut terminer au bout d’une ligne de 18 pas en faisant toujours 3 pas par tour. Quel nombre faut-il mettre à la place du « ? » ?', '6', ['3', '9', '18'],
    'Chaque tour ajoute 3 pas. Il faut donc 18 ÷ 3 = 6 répétitions.',
    programme(boucle('?', 'Avancer de 3 pas'))),
  question('Quel nombre est affiché par le lutin à la fin ?', '8', ['2', '3', '6'],
    'Le compteur part de 2. La boucle le fait passer successivement à 4, puis 6, puis 8.',
    programme(bloc('Mettre compteur à 2'), boucle(3, 'Ajouter 2 à compteur'), bloc('Dire compteur'))),
  question('Quels nombres le lutin affiche-t-il dans l’ordre ?', '1, 2, 3', ['0, 1, 2', '3 seulement', '1, 1, 1'],
    'À chaque tour, le script ajoute 1 avant d’afficher le compteur. Les valeurs affichées sont 1, 2 et 3.',
    programme(bloc('Mettre compteur à 0'), boucle(3, 'Ajouter 1 à compteur', 'Dire compteur'))),
  question('Quels nombres le lutin affiche-t-il en exécutant ce script ?', 'Le lutin dit 3 une seule fois.', ['Le lutin dit 1, puis 2, puis 3.', 'Le lutin dit 0 une seule fois.', 'Le lutin dit 3 trois fois.'],
    'L’ajout de 1 se répète trois fois, mais le bloc « Dire compteur » est exécuté une seule fois, quand la boucle est terminée.',
    programme(bloc('Mettre compteur à 0'), boucle(3, 'Ajouter 1 à compteur'), bloc('Dire compteur'))),
  question('Ce script doit compter un point par tour, mais il finit avec un seul point. Comment le corriger ?', 'Mettre « Mettre score à 0 » avant la boucle.', ['Remplacer 4 par 1.', 'Déplacer « Ajouter 1 à score » après la boucle.', 'Mettre « Mettre score à 0 » après la boucle.'],
    'Si on remet le score à zéro à chaque tour, les points précédents sont perdus. Il faut l’initialiser une seule fois, avant les quatre ajouts.',
    programme(boucle(4, 'Mettre score à 0', 'Ajouter 1 à score'))),
  question('Tu cliques une fois sur le drapeau vert, puis tu appuies trois fois sur Espace. Combien de fois le lutin dit-il « Salut ! » ?', '3 fois', ['0 fois', '1 fois', '4 fois'],
    'Ce script se lance à chaque pression sur Espace. Le clic sur le drapeau ne déclenche pas ce script.',
    programme(bloc('Quand la touche espace est pressée'), bloc('Dire « Salut ! »'))),
  question('Le lutin doit faire quatre arrêts de même durée et passer 8 secondes en tout à attendre. Quel bloc manque ?', 'Attendre 2 secondes', ['Attendre 1 seconde', 'Attendre 4 secondes', 'Attendre 8 secondes'],
    'Le bloc manquant s’exécute quatre fois. Il faut donc attendre 8 ÷ 4 = 2 secondes à chaque tour.',
    programme(boucle(4, 'Avancer de 5 pas', 'Bloc manquant'))),
];

const sequences = [
  {
    title: 'Faire passer le robot par la porte. Elle est deux cases devant lui ; la sortie est trois cases à droite de la porte. À l’arrivée, le robot doit dire « Fini ! ».',
    steps: ['Avancer de 2 cases', 'Tourner à droite de 90°', 'Avancer de 3 cases', 'Dire « Fini ! »'],
    explain: 'Le robot se place à la porte avant de changer de direction. Il peut annoncer la fin seulement après avoir atteint la sortie.',
    recall: question('La porte est deux cases devant le robot. La sortie est trois cases à droite de la porte. Le robot avance de deux cases et tourne à gauche. Où arrive-t-il s’il avance encore de trois cases ?',
      'Trois cases à gauche de la porte.', ['À la sortie.', 'Trois cases devant la porte.', 'À la porte.'],
      'Le robot atteint la porte après les deux premières cases. Il part ensuite à gauche, à l’opposé de la sortie.'),
  },
  {
    title: 'Calculer le prix de trois places identiques à partir du prix unitaire, puis l’afficher.',
    steps: ['Demander le prix d’une place et attendre', 'Mettre prix à la réponse', 'Mettre total à 3 × prix', 'Dire total'],
    explain: 'Le calcul utilise le prix saisi. Le total est calculé avant d’être affiché.',
    recall: question('La variable prix vaut encore 4 avant ce script. On saisit 6 en réponse à la question. Quel nombre le lutin affiche-t-il ?',
      '12', ['6', '18', '4'],
      'Le total est calculé avant que prix ne prenne la valeur 6. Il garde donc le résultat de 3 × 4, soit 12.',
      programme(bloc('Demander le prix d’une place et attendre'), bloc('Mettre total à 3 × prix'), bloc('Mettre prix à la réponse'), bloc('Dire total'))),
  },
  {
    title: 'Au drapeau vert, dessiner un seul segment de 30 pas et empêcher ensuite le lutin de laisser une autre trace.',
    steps: ['Quand le drapeau vert est cliqué', 'Abaisser le stylo', 'Avancer de 30 pas', 'Relever le stylo'],
    explain: 'Le stylo doit toucher la feuille pendant le déplacement, puis être relevé pour que les déplacements suivants ne tracent rien.',
    recall: question('Le lutin avance sans tourner et son stylo est relevé au départ. Combien de pas de trait laisse ce script ?',
      '20 pas de trait', ['30 pas de trait', '50 pas de trait', 'Aucun trait'],
      'Seuls les pas effectués avec le stylo baissé laissent une trace. Les 30 premiers pas ne tracent rien ; les 20 suivants tracent un segment.',
      programme(bloc('Avancer de 30 pas'), bloc('Abaisser le stylo'), bloc('Avancer de 20 pas'), bloc('Relever le stylo'))),
  },
  {
    title: 'Le lutin demande un nombre à transformer. Il annonce son double augmenté de 3.',
    steps: ['Demander un nombre et attendre', 'Mettre résultat à 2 × réponse', 'Ajouter 3 à résultat', 'Dire résultat'],
    explain: 'La réponse est obtenue avant le calcul. Pour obtenir le double augmenté de 3, on double le nombre avant d’ajouter 3.',
    recall: {
      kind: 'num', prompt: 'Le script doit doubler 4, puis ajouter 3. Par erreur, il ajoute 3 à 4 avant de doubler le résultat. Quel nombre affiche-t-il ?', answer: 14,
      explain: 'Le script défectueux calcule (4 + 3) × 2 = 14. Le résultat attendu était 4 × 2 + 3 = 11.',
    },
  },
  {
    title: 'Compter quatre sauts dans une boucle. Remettre le compteur à zéro au démarrage puis annoncer le total à la fin.',
    steps: ['Mettre compteur à 0', 'Répéter 4 fois « sauter puis ajouter 1 à compteur »', 'Dire compteur'],
    explain: 'Le compteur part de 0 et augmente une fois à chaque saut. Le dernier bloc affiche 4 une seule fois.',
    recall: question('Le lutin doit compter ses quatre sauts. À la fin, il affiche 0. Quelle modification répare le comptage ?',
      'Mettre « Ajouter 1 à compteur » dans la boucle, après « Sauter ».', ['Dire compteur avant la boucle.', 'Ajouter 1 à compteur une seule fois après la boucle.', 'Mettre compteur à 4 avant la boucle.'],
      'Il faut mettre à jour le compteur à chaque saut. Le fixer à 4 marcherait seulement pour quatre sauts, sans les compter.',
      programme(bloc('Mettre compteur à 0'), boucle(4, 'Sauter'), bloc('Dire compteur'))),
  },
];

export default chapter('maths', 'maths-algorithmique', 'Pensée informatique', 'Algorithmique', [
  lesson('maths-algorithmique-lire', 'Lire et corriger des scripts', 'play', 'quiz', { questions, count: 8 }),
  lesson('maths-algorithmique-blocs', 'Assembler les blocs', 'chapters', 'order', { sequences, count: 4 }),
], 'Suivre, assembler et corriger des suites d’instructions et des boucles ; utiliser un compteur et un événement de départ.');
