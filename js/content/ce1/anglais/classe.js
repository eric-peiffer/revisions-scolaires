import { chapter, listenLesson, oralItems } from './activites.js';

const CONSIGNES = oralItems(
  ['Que dois-tu faire ?',
    ['Se lever', ['Stand up!', 'Stand up, please.', 'Everybody, stand up!'], '« Stand up! » : lève-toi. Tu peux faire le geste.'],
    ['S’asseoir', ['Sit down!', 'Sit down, please.', 'Everybody, sit down!'], '« Sit down! » : assieds-toi.'],
    ['Lever la main', ['Hands up!', 'Put your hand up!', 'Put your hand up, please.'], 'Dans la classe, « Put your hand up! » veut dire « Lève la main ! ».'],
  ],
  ['Que dois-tu faire ?',
    ['Écouter', ['Listen!', 'Listen, please.', 'Listen to me.'], '« Listen! » : écoute. Montre ton oreille !'],
    ['Regarder', ['Look!', 'Look, please.', 'Look at me.'], '« Look! » : regarde. Montre tes yeux !'],
    ['Répéter', ['Repeat!', 'Repeat, please.', 'Repeat after me.'], '« Repeat after me. » : répète après moi.'],
  ],
  ['Que dois-tu faire avec le livre ?',
    ['Ouvrir le livre', ['Open your book, please.', 'Open your books!'], 'Écoute « open » : il faut ouvrir le livre.'],
    ['Fermer le livre', ['Close your book!', 'Close your books, please.'], 'Écoute « close » : il faut fermer le livre.'],
    ['Montrer son livre', ['Show me your book, please.', 'Show me your books!'], '« Show me » : « Montre-moi ». Ici, il faut montrer son livre.'],
  ],
);

const MATERIEL = oralItems(['Quel objet entends-tu ?',
  ['📖 Un livre', ['A book.', "Here's a book.", 'Show me your book.', 'Open your book.'], '« Book » veut dire « livre ». Pour l’ouvrir, on dit « Open your book. ».'],
  ['✏️ Un crayon', ['A pencil.', "It's a pencil.", 'Show me your pencil.', 'Take a pencil.'], '« Pencil » veut dire « crayon ».'],
  ['🎒 Un cartable', ['A school bag.', "Here's my school bag.", 'Show me your school bag.', 'Open your school bag.'], 'Écoute « school bag » : c’est le sac de l’école, le cartable.'],
  ['📏 Une règle', ['A ruler.', "It's a ruler.", 'Show me your ruler.', 'Take a ruler.'], '« Ruler » veut dire « règle », celle qui sert à tracer un trait.'],
]);

function swatch(color, name) {
  return `<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" focusable="false" style="vertical-align:middle">
    <rect x="1" y="1" width="20" height="20" rx="4" fill="${color}" stroke="#222"/>
  </svg> ${name}`;
}

const COULEURS = oralItems(['Quelle couleur entends-tu ?',
  [swatch('#e53d46', 'Rouge'), ['Red.', 'Show me red.', 'A red pencil.', 'A red school bag.'], '« Red », c’est rouge. « A red pencil » : un crayon rouge.'],
  [swatch('#2677d9', 'Bleu'), ['Blue.', 'Show me blue.', 'A blue pencil.', 'A blue school bag.'], '« Blue », c’est bleu. « A blue school bag » : un cartable bleu.'],
  [swatch('#27864c', 'Vert'), ['Green.', 'Show me green.', 'A green book.', 'A green pencil.'], '« Green », c’est vert. « A green book » : un livre vert.'],
  [swatch('#f6d448', 'Jaune'), ['Yellow.', 'Show me yellow.', 'A yellow ruler.', 'A yellow book.'], '« Yellow », c’est jaune. « A yellow ruler » : une règle jaune.'],
]);

const ECHANGES = oralItems(
  ['Que demande la personne ?',
    ['De l’aide', ['Help, please.', 'Can you help me, please?', 'Please help me.'], 'Écoute « help » : on demande de l’aide.'],
    ['Un crayon', ['A pencil, please.', 'Can I have a pencil, please?', 'Please give me a pencil.'], 'Écoute « pencil ». À deux, jouez la scène : « A pencil, please. » — « Here you are. ».'],
    ['Une règle', ['A ruler, please.', 'Can I have a ruler, please?', 'Please give me a ruler.'], 'On dit « A ruler, please. » pour demander une règle poliment.'],
  ],
  ['Dans un échange en classe, à quoi sert cette phrase ?',
    ['Donner quelque chose', ['Here you are.', 'Here you go.'], 'On peut dire « Here you are. » en tendant un objet : « Tiens ! ».'],
    ['Remercier', ['Thanks for your help!', 'Thank you for the pencil!'], 'Écoute « thanks » ou « thank you » : la personne dit merci.'],
    ['Dire « De rien ! »', ["You're welcome!", "Oh, you're welcome!"], 'À deux, l’un dit « Thank you! » et l’autre répond « You’re welcome! ».'],
  ],
);

export default chapter('classe', 'Dans ma classe', 'La classe', 'school', [
  listenLesson('consignes', 'Écouter les consignes', 'sound', CONSIGNES),
  listenLesson('materiel', 'Dans le cartable', 'book', MATERIEL),
  listenLesson('couleurs', 'Reconnaître les couleurs', 'shapes', COULEURS),
  listenLesson('echanges', 'Demander poliment', 'chat', ECHANGES),
]);
