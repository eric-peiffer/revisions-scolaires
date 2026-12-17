import { chapter, listenLesson, oralItems } from './activites.js';

const ANIMAUX = oralItems(['De quel animal parle-t-on ?',
  ['🐱 Un chat', ['A cat.', 'I have a cat.', "It's a little cat.", 'I like cats.'], '« Cat » veut dire « chat ». « I have a cat. » : « J’ai un chat. »'],
  ['🐶 Un chien', ['A dog.', 'I have a dog.', "It's a little dog.", 'I like dogs.'], '« Dog » veut dire « chien ».'],
  ['🐰 Un lapin', ['A rabbit.', 'I have a rabbit.', "It's a little rabbit.", 'I like rabbits.'], '« Rabbit » veut dire « lapin ».'],
  ['🐠 Un poisson', ['A fish.', 'I have a fish.', "It's a little fish.", 'Look at the fish!'], '« Fish » veut dire « poisson ».'],
]);

const MIMER = oralItems(
  ['Quel mouvement peux-tu mimer ?',
    ['Sauter', ['Jump!', 'Can you jump?', 'I can jump.', 'Jump like a rabbit!'], '« Jump » veut dire « sauter ». Fais un petit saut !'],
    ['Marcher', ['Walk!', 'Can you walk?', 'I can walk.', 'Walk slowly!'], '« Walk » veut dire « marcher ». Fais deux pas !'],
    ['Courir', ['Run!', 'Can you run?', 'I can run.', 'Run like a dog!'], '« Run » veut dire « courir ». Mime la course sur place !'],
  ],
  ['Quelle partie de ton corps dois-tu toucher ?',
    ['La tête', ['Touch your head!', 'Can you touch your head?'], '« Head », c’est la tête. Touche ta tête !'],
    ['Le nez', ['Touch your nose!', 'Can you touch your nose?'], '« Nose », c’est le nez. Répète « Touch your nose! » en touchant ton nez.'],
    ['Les orteils', ['Touch your toes!', 'Can you touch your toes?'], '« Toes », ce sont les orteils, les doigts de pied. À deux, l’un donne la consigne et l’autre mime.'],
  ],
);

// Short excerpts from traditional English-language nursery rhymes:
// Twinkle, Twinkle, Little Star; Incy Wincy Spider; Row, Row, Row Your Boat.
const COMPTINES = oralItems(
  ['Que peux-tu dessiner pour illustrer cet extrait ?',
    ['⭐ Une étoile', ['Little star.', 'Twinkle, twinkle, little star.'], '« Little star » : « petite étoile ». Répète « Twinkle, twinkle, little star » en tapant doucement dans tes mains.'],
    ['🕷️ Une araignée', ['Incy Wincy Spider.', 'The spider climbed up the spout again.'], '« Spider », c’est l’araignée de la comptine « Incy Wincy Spider ». Redis « spider ».'],
    ['🛶 Un bateau', ['Your boat.', 'Row, row, row your boat.'], '« Boat », c’est un bateau. Redis « Row, row, row your boat » en mimant les rames.'],
  ],
  ['Que décrit le début de l’extrait ?',
    ['🌧️ Il pleut', ['Down came the rain.', 'Down came the rain and washed the spider out.'], '« Rain » veut dire « pluie ». Redis « Down came the rain » en faisant tomber tes doigts comme des gouttes.'],
    ['☀️ Le soleil sort', ['Out came the sun.', 'Out came the sun and dried up all the rain.'], 'L’extrait commence par « Out came the sun » : le soleil sort. La suite dit qu’il sèche la pluie.'],
    ['⬆️ Quelque chose est très haut', ['Up above the world so high.'], '« So high » veut dire « si haut ». Dans la comptine, c’est l’étoile qui est tout en haut. Redis la phrase en pointant le ciel.'],
  ],
  ['Qu’entends-tu dans la comptine ?',
    ['Un diamant dans le ciel', ['A diamond in the sky.', 'Like a diamond in the sky.'], '« Sky » veut dire « ciel ». Dans la comptine, l’étoile brille comme un diamant dans le ciel.'],
    ['Doucement sur l’eau', ['Gently down the stream.', 'Row your boat gently down the stream.'], '« Gently » veut dire « doucement ». Le bateau avance doucement sur le ruisseau.'],
    ['Joyeusement', ['Merrily, merrily, merrily, merrily.'], '« Merrily » veut dire « joyeusement ». Redis-le quatre fois au même rythme.'],
  ],
);

export default chapter('univers', 'Jouer et chanter', 'L’univers enfantin', 'music', [
  listenLesson('animaux', 'Les animaux familiers', 'leaf', ANIMAUX),
  listenLesson('mimer', 'Bouger et mimer', 'play', MIMER),
  listenLesson('comptines', 'Les comptines anglaises', 'music', COMPTINES),
]);
