import { chapitre, dessin, quiz, tri } from './outils.js';

const vases = dessin('Deux récipients : le premier est étroit, le second large. L’eau arrive plus haut dans le premier.', `
  <g fill="#4fc3f7"><path d="M37 50h53l-5 47H43Z"/><path d="M145 73h92l-7 24h-78Z"/></g>
  <g fill="none" stroke="#1c516c" stroke-width="4" stroke-linejoin="round">
    <path d="M34 22l9 76h42l9-76"/><path d="M135 44l17 54h78l17-54"/>
  </g>
`);

const etats = tri('ce1-q-matiere-etats', 'Solide ou liquide ?', 'drop', 'Solides et liquides',
  'Dans quel état est cette matière ?', ['Solide', 'Liquide'], [
    ['Un glaçon dur', 0, 'Un glaçon est de l’eau solide. Il garde sa forme quand on le pose.'],
    ['De l’eau du robinet', 1, 'Elle coule et prend la forme du récipient.'],
    ['Une bille en verre', 0, 'Même si elle roule, la bille reste ronde.'],
    ['Un galet', 0, 'Ce galet est un solide : son propre contour ne change pas si on le déplace.'],
    ['Du lait qui coule', 1, 'Le lait est liquide : on peut le verser dans un bol.'],
    ['De l’eau dans une flaque', 1, 'L’eau s’étale sur le sol et remplit les creux.'],
    ['Un flocon de neige', 0, 'La neige est faite de petits cristaux de glace solides.'],
    ['De l’huile dans une bouteille', 1, 'L’huile change de forme selon le récipient.'],
    ['Un bouchon en liège', 0, 'Le bouchon garde sa forme quand on le pose sur la table.'],
    ['Une règle en bois', 0, 'La règle garde sa forme si on la met dans un pot.'],
    ['Du sirop dans un verre', 1, 'Le sirop coule lentement, mais c’est bien un liquide.'],
    ['Du jus de pomme', 1, 'Le jus coule et prend la forme du verre.'],
    ['Un grain de sable', 0, 'Un seul grain de sable garde sa forme : c’est un petit solide.'],
    ['Des gouttes de rosée', 1, 'La rosée est faite de petites gouttes d’eau liquide.'],
    ['Un trombone', 0, 'Le trombone garde sa forme quand on le pose dans une boîte.'],
  ]);

const eau = quiz('ce1-q-matiere-eau', 'De l’eau à la glace', 'flask', 'Fusion et solidification', [
  ['Que devient un glaçon qui fond ?', ['De l’eau liquide', 'Une pierre', 'Du sel'], 'En fondant, la glace devient de l’eau liquide.'],
  ['Que devient l’eau d’un bac au congélateur ?', ['De la glace', 'Du sable', 'De l’air'], 'L’eau gèle : elle passe de l’état liquide à l’état solide.'],
  ['Où un glaçon fond-il plus vite ?', ['Dans une pièce chauffée', 'Dans un congélateur', 'Dans un sac de glace'], 'Le glaçon se réchauffe dans la pièce et fond.'],
  ['Quand la neige fond, que voit-on couler ?', ['De l’eau', 'De la fumée', 'De la craie'], 'La neige est de l’eau solide. En fondant, elle devient liquide.'],
  ['Que met-on dans le moule avant de faire des glaçons ?', ['De l’eau liquide', 'Du sel sec', 'De la terre'], 'L’eau du moule gèle au congélateur.'],
  ['L’eau gèle dans un moule en étoile. Quelle forme prend la glace ?', ['Une étoile', 'Une boule', 'Un anneau'], 'En gelant, l’eau garde la forme du moule.'],
  ['On veut comparer un glaçon au soleil et un à l’ombre. Lesquels choisir ?', ['Deux glaçons de même taille', 'Un tout petit et un très gros', 'Un glaçon et un caillou'], 'Deux glaçons de même taille permettent de mieux comparer l’effet du lieu.'],
  ['Une flaque a gelé. Qu’est-ce qui a changé ?', ['Son état : liquide puis solide', 'Sa matière : eau puis verre', 'Sa matière : eau puis pierre'], 'C’est toujours de l’eau. La glace est de l’eau solide.'],
  ['Que se passe-t-il juste avant que la glace fonde dans ta main ?', ['La glace se réchauffe', 'La main devient de la glace', 'L’eau se change en bois'], 'Ta main est plus chaude que la glace et la réchauffe.'],
  ['Sans en perdre, on verse la même eau dans le vase large. Qu’est-ce qui reste pareil ?', ['La quantité d’eau', 'La hauteur de l’eau', 'La forme prise par l’eau'], 'Le récipient change, mais on n’a ni ajouté ni retiré d’eau.', vases],
  ['De l’eau est dans une bouteille couchée. Que fait sa surface au repos ?', ['Elle reste horizontale', 'Elle suit le bouchon', 'Elle devient pointue'], 'Au repos, la surface libre de l’eau reste à plat.'],
  ['Comment savoir si un liquide a gelé ?', ['Il est devenu solide', 'Il a seulement changé de couleur', 'Il a seulement changé de place'], 'Quand l’eau gèle, elle devient solide et ne coule plus.'],
  ['Comment retrouver de l’eau liquide à partir de glaçons ?', ['Les laisser fondre', 'Les ranger au congélateur', 'Les couper en deux'], 'Même coupés en morceaux, les glaçons restent solides tant qu’ils ne fondent pas.'],
  ['Quelle expérience montre que l’eau gèle au froid ?', ['Mettre un peu d’eau au congélateur', 'Mettre un galet au congélateur', 'Remuer un verre d’eau sur la table'], 'Observe la même eau avant et après le passage au congélateur.'],
  ['Quel outil aide à comparer le froid de deux endroits ?', ['Un thermomètre', 'Un calendrier', 'Une règle'], 'Un thermomètre mesure la température.'],
]);

const air = quiz('ce1-q-matiere-air', 'L’air est là !', 'eye', 'Présence et effets de l’air', [
  ['Qu’est-ce qui remplit un verre sec, sans eau ni autre objet ?', ['De l’air', 'De l’eau cachée', 'Du sable invisible'], 'Le verre paraît vide, pourtant il contient de l’air.'],
  ['Que mets-tu dans un ballon en soufflant ?', ['De l’air', 'De la farine', 'De la lumière'], 'Tu souffles de l’air. Il prend de la place et gonfle le ballon.'],
  ['Quelle chose peut faire bouger les feuilles d’un arbre ?', ['Le vent', 'La couleur du ciel', 'L’ombre de l’arbre'], 'Le vent, c’est de l’air qui se déplace.'],
  ['Que contient la partie gonflée d’un sac fermé, sans liquide ?', ['De l’air', 'Une force sans matière', 'Du tissu'], 'L’air enfermé prend de la place dans le sac.'],
  ['Tu souffles sur une boule de papier. Que peut-elle faire ?', ['Rouler', 'Se transformer en eau', 'Devenir plus grosse'], 'Ton souffle pousse la boule : l’air en mouvement peut déplacer un objet léger.'],
  ['Un ballon gonflé et noué a un petit trou. Que perd-il ?', ['De l’air', 'De la lumière', 'Des grains de sable'], 'L’air s’échappe par le trou, le ballon se dégonfle.'],
  ['Que fait le vent dans une manche à air ?', ['Il la gonfle et l’oriente', 'Il la remplit d’eau', 'Il la rend transparente'], 'L’air en mouvement entre dans la manche et indique sa direction.'],
  ['Une pompe envoie quoi dans une chambre à air ?', ['De l’air', 'De la colle', 'De la terre'], 'La pompe pousse de l’air dans la chambre, qui se gonfle.'],
  ['On plonge un verre à l’envers, bien droit, dans l’eau. Pourquoi ne se remplit-il pas ?', ['Le verre contient de l’air piégé', 'L’eau ne touche pas l’ouverture', 'Le verre est déjà plein d’eau'], 'L’air piégé dans le verre prend de la place : l’eau ne peut pas le remplir.'],
  ['Un verre retourné dans l’eau piège de l’air. On l’incline : que contiennent les bulles ?', ['De l’air qui sort du verre', 'De l’air qui entre dans le verre', 'De l’eau qui sort du verre'], 'L’air s’échappe par l’ouverture du verre et remonte en bulles.'],
  ['Que sent-on devant un éventail en mouvement ?', ['De l’air qui bouge', 'De la pluie qui tombe', 'De l’eau qui gèle'], 'L’éventail met l’air en mouvement. On le sent sur la peau.'],
  ['Voit-on l’air propre en ouvrant la fenêtre ?', ['Non, mais on peut le sentir bouger', 'Oui, il est toujours blanc', 'Oui, il est toujours bleu'], 'L’air est invisible, mais ses effets peuvent se voir ou se sentir.'],
  ['La voile d’un bateau se gonfle. Qu’est-ce qui la pousse ?', ['Le vent', 'La peinture', 'La corde seule'], 'Le vent pousse la voile et peut faire avancer le bateau.'],
  ['Un sac en plastique gonflé occupe de la place. Que faire pour montrer que c’est l’air qui le gonfle ?', ['Ouvrir le sac et laisser sortir l’air', 'Retourner le sac fermé', 'Poser le sac fermé sur une autre table'], 'Une fois le sac ouvert, l’air peut sortir. Le sac prend alors moins de place.'],
  ['Que comparer pour tester l’effet d’un éventail sur un ruban ?', ['Le ruban avec puis sans éventail en marche', 'Deux rubans de couleur, sans éventail', 'Deux éventails sans ruban'], 'Avec le même ruban, on peut comparer l’effet de l’air quand l’éventail bouge ou reste immobile.'],
]);

export default chapitre('ce1-q-matiere', 'L’eau, l’air et la matière', 'La matière', 'drop', [etats, eau, air]);
