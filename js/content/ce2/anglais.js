import { mcq } from '../../engines/util.js';
import { chapter, withPractice } from './format.js';

// Use only existing Emma clips; exact punctuation selects the bundled recording.
function listening(id, title, icon, ask, rows) {
  const items = rows.map(([say, correct, wrong1, wrong2, explain]) => ({
    say, ask, choices: [correct, wrong1, wrong2], answer: 0, explain,
  }));
  return { id, title, icon, topic: title, engine: 'listen', params: { count: 5, lang: 'en-GB', items } };
}

const child = listening('enfant', 'Comprendre la journée d’un enfant', 'user', 'Que dit la personne ?', [
  ['I brush my teeth.', 'Je me brosse les dents.', 'Je lave mon pull.', 'Je me coiffe.', '« Brush my teeth » : se brosser les dents.'],
  ["I get up at seven o'clock.", 'Je me lève à sept heures.', 'Je me couche à sept heures.', 'Je me lève à huit heures.', '« Get up » veut dire « se lever » ; « seven o’clock » indique sept heures pile.'],
  ['I have breakfast at half past seven.', 'Je prends mon petit-déjeuner à sept heures et demie.', 'Je dîne à sept heures et demie.', 'Je prends mon petit-déjeuner à sept heures.', '« Breakfast » signifie « petit-déjeuner » ; « half past seven », sept heures et demie.'],
  ['He goes to school by bus.', 'Il va à l’école en bus.', 'Il va à l’école à pied.', 'Il va au parc en bus.', '« By bus » précise le moyen de transport.'],
  ['I always walk to school.', 'Je vais toujours à l’école à pied.', 'Je vais à l’école en bus.', 'Je marche parfois jusqu’au parc.', '« Walk to school » : aller à l’école à pied ; « always » veut dire « toujours ».'],
  ['We go to bed at nine.', 'Nous allons nous coucher à neuf heures.', 'Nous allons jouer à neuf heures.', 'Nous nous levons à neuf heures.', '« Go to bed » veut dire « aller se coucher ».'],
  ['She can play the guitar.', 'Elle sait jouer de la guitare.', 'Elle sait jouer du piano.', 'Elle ne sait pas jouer de la guitare.', '« She can » introduit ce qu’elle sait faire ; on entend « guitar », guitare.'],
  ["I can't ride a horse.", 'Je ne sais pas monter à cheval.', 'Je sais monter à cheval.', 'Je ne sais pas nager.', '« Can’t » indique ce que la personne ne sait pas faire.'],
  ['My hobby is reading.', 'Mon loisir est la lecture.', 'Mon loisir est le dessin.', 'Mon sport préféré est la natation.', '« Reading » désigne la lecture et « hobby » une activité de loisir.'],
  ['My favourite day is Friday.', 'Mon jour préféré est le vendredi.', 'Mon jour préféré est le lundi.', 'Vendredi, je lis.', '« Favourite » signifie « préféré » ; « Friday », vendredi.'],
  ['I can play the drums.', 'Je sais jouer de la batterie.', 'Je sais jouer de la guitare.', 'Je sais jouer au tennis.', '« The drums » désigne ici la batterie.'],
  ['My sister gets up at eight.', 'Ma sœur se lève à huit heures.', 'Ma sœur se couche à huit heures.', 'Mon frère se lève à huit heures.', 'On entend « sister » pour sœur et « eight » pour huit.'],
  ['He watches cartoons on Saturday mornings.', 'Il regarde des dessins animés le samedi matin.', 'Il regarde un film le dimanche soir.', 'Il joue le samedi matin.', '« Cartoons » : dessins animés. « Saturday mornings » : le samedi matin, comme habitude.'],
  ['I play tennis on Saturdays.', 'Je joue au tennis le samedi.', 'Je joue au football le samedi.', 'Je joue au tennis le dimanche.', 'Le pluriel « Saturdays » signale une habitude le samedi.'],
  ['He goes swimming every Sunday.', 'Il va nager chaque dimanche.', 'Il va nager chaque samedi.', 'Il court chaque dimanche.', '« Every Sunday » signifie « chaque dimanche ».'],
]);

const classroom = listening('classe', 'Comprendre les consignes et les échanges en classe', 'school', 'Que demande ou que dit la personne ?', [
  ['Open your books!', 'Ouvrez vos livres !', 'Fermez vos livres !', 'Levez la main !', '« Open » veut dire « ouvrir ».'],
  ['Close your books, please.', 'Fermez vos livres, s’il vous plaît.', 'Ouvrez vos livres, s’il vous plaît.', 'Fermez vos cahiers, s’il vous plaît.', '« Close » veut dire « fermer », « books » désigne les livres et « please » marque la politesse.'],
  ['Put your hand up, please.', 'Lève la main, s’il te plaît.', 'Assieds-toi, s’il te plaît.', 'Montre ta règle, s’il te plaît.', '« Hand » désigne la main et « up » indique qu’on la lève.'],
  ['Everybody, sit down!', 'Tout le monde s’assoit !', 'Tout le monde se lève !', 'Tout le monde sort !', '« Everybody » signifie « tout le monde » et « sit down », « s’asseoir ».'],
  ['Everybody, stand up!', 'Tout le monde se lève !', 'Tout le monde s’assoit !', 'Tout le monde écoute !', '« Stand up » signifie « se lever ».'],
  ['Can I have a ruler, please?', 'Puis-je avoir une règle, s’il vous plaît ?', 'Puis-je avoir un livre, s’il vous plaît ?', 'Où est mon sac ?', '« Can I have…? » sert à demander un objet ; « ruler » veut dire « règle ».'],
  ['Can you help me, please?', 'Peux-tu m’aider, s’il te plaît ?', 'Puis-je m’asseoir, s’il te plaît ?', 'Où habites-tu ?', '« Help me » signifie « m’aider ».'],
  ['Repeat after me.', 'Répète après moi.', 'Écris après moi.', 'Ferme le livre.', '« Repeat » veut dire « répéter » ; « after me », « après moi ». Essaie avec quelqu’un.'],
  ["Don't eat in the classroom!", 'Ne mange pas dans la classe !', 'Mange dans la classe !', 'Ne marche pas dans la cour !', '« Don’t » rend la consigne négative. « Eat » signifie « manger ».'],
  ['We have maths on Wednesday.', 'Nous avons cours de maths le mercredi.', 'Nous avons sport le mercredi.', 'Nous avons cours de maths le mardi.', '« Maths » est le mot britannique pour les mathématiques ; « Wednesday » veut dire « mercredi ».'],
  ['How many children are there in your class?', 'Combien y a-t-il d’enfants dans ta classe ?', 'Quel âge as-tu ?', 'Combien de livres as-tu ?', '« How many…? » sert à demander combien il y en a.'],
  ['Show me your school bag.', 'Montre-moi ton cartable.', 'Montre-moi ton livre.', 'Ouvre ta trousse.', '« Show me » veut dire « montre-moi » ; « school bag », « cartable ».'],
  ['Take a pencil.', 'Prends un crayon.', 'Donne un stylo.', 'Prends une règle.', 'Ici, « take » veut dire « prendre » et « pencil », « crayon ».'],
  ['Thanks for your help!', 'Merci pour ton aide !', 'Peux-tu m’aider ?', 'Excuse-moi pour le retard !', '« Thanks for… » sert à remercier pour quelque chose.'],
  ["You're welcome!", 'De rien !', 'Merci beaucoup !', 'Excuse-moi !', 'On peut répondre « You’re welcome! » quand quelqu’un nous remercie.'],
]);

// Build a familiar instruction; the builder can play the same Emma clip as the listening round.
const classroomPractice = withPractice(classroom, 'builder', {
  count: 3,
  lang: 'en-GB',
  items: [
    ['Open your books!', 'Close', 'Tu veux que tes camarades ouvrent leurs livres. Que dis-tu ?', 'Close your books!', 'Open your bags!'],
    ['Close your books, please.', 'Open', 'La lecture est terminée. Demande à la classe de fermer les livres poliment.', 'Open your books, please.', 'Show me your books, please.'],
    ['Put your hand up, please.', 'down,', 'Tu veux que quelqu’un lève la main. Que dis-tu ?', 'Put your hand down, please.', 'Put your pencil down, please.'],
    ['Everybody, sit down!', 'stand', 'Tout le monde est debout. Demande à tout le monde de s’asseoir.', 'Everybody, stand up!', 'Everybody, come here!'],
    ['Everybody, stand up!', 'sit', 'Demande à toute la classe de se mettre debout.', 'Everybody, sit down!', 'Everybody, be quiet!'],
    ['Show me your school bag.', 'book.', 'Tu veux voir le cartable de ton camarade. Que lui dis-tu ?', 'Show me your book.', 'Open your school bag.'],
    ['Take a pencil.', 'ruler.', 'Il faut un crayon pour commencer le dessin. Quelle consigne donnes-tu ?', 'Take a ruler.', 'Take a book.'],
  ].map(([answer, decoy, situation, wrong1, wrong2]) => {
    const { choices, explain } = classroom.params.items.find((item) => item.say === answer);
    return {
      prompt: `Construis en anglais : <b>${choices[0]}</b>`,
      answer, extra: [decoy], explain,
      review: mcq(classroom.topic, situation, answer, [wrong1, wrong2], explain),
    };
  }),
});

const stories = listening('histoires', 'Reconnaître les mots des contes et comptines', 'book', 'Que dit le passage ?', [
  ['Once upon a time, there were three little pigs.', 'Il était une fois trois petits cochons.', 'Il était une fois trois ours.', 'Hier, il y avait trois loups.', '« Once upon a time » est la formule « Il était une fois » ; « pigs » veut dire « cochons ».'],
  ['Once upon a time, there was a king.', 'Il était une fois un roi.', 'Il était une fois une reine.', 'Il était une fois un géant.', 'On reconnaît la formule du conte et le mot « king », roi.'],
  ['And they lived happily ever after.', 'Et ils vécurent heureux.', 'Et ils partirent dans la forêt.', 'Et ils rentrèrent tout de suite.', '« Happily ever after » est une formule de fin de conte : heureux pour toujours.'],
  ['Goldilocks ate the porridge.', 'Boucle d’or a mangé le porridge.', 'Boucle d’or a préparé le porridge.', 'Les ours ont mangé le porridge.', '« Goldilocks » est Boucle d’or et « ate » veut dire « a mangé ». Le porridge est une bouillie, souvent à base d’avoine.'],
  ['The three bears were in the forest.', 'Les trois ours étaient dans la forêt.', 'Les trois ours étaient dans le château.', 'Les trois cochons étaient dans la forêt.', '« Bears » veut dire « ours » et « forest », « forêt ».'],
  ['Grandma, what big eyes you have!', 'Grand-mère, comme tu as de grands yeux !', 'Grand-mère, comme tu as de grandes oreilles !', 'Grand-mère, où vas-tu ?', '« Eyes » signifie « yeux ». On reconnaît une réplique du Petit Chaperon rouge.'],
  ['Little Red Riding Hood has got a basket.', 'Le Petit Chaperon rouge a un panier.', 'Le Petit Chaperon rouge a un parapluie.', 'La grand-mère a un panier.', '« Basket » veut dire « panier » ; « Little Red Riding Hood » nomme le personnage.'],
  ['Jack climbs the beanstalk.', 'Jack grimpe le long de la tige du haricot géant.', 'Jack arrose le haricot.', 'Jack descend du château.', '« Climbs » veut dire « grimpe » ; « beanstalk » est la tige du haricot.'],
  ['The goose lays golden eggs.', 'L’oie pond des œufs d’or.', 'La poule mange des graines.', 'L’oie vole vers la forêt.', '« Goose » veut dire « oie » et « golden eggs », « œufs d’or ».'],
  ['The witch had a black cat.', 'La sorcière avait un chat noir.', 'La sorcière avait un chien noir.', 'La sorcière avait un chat blanc.', '« Witch » est la sorcière et « a black cat » un chat noir.'],
  ['Robin Hood was a brave archer.', 'Robin des Bois était un archer courageux.', 'Robin des Bois était un roi courageux.', 'Robin des Bois était un archer peureux.', '« Brave » signifie « courageux ». Robin Hood est un héros de récits anglais.'],
  ['Down came the rain.', 'La pluie est tombée.', 'Le soleil est sorti.', 'Le vent s’est levé.', '« Rain » veut dire « pluie ». Ce vers appartient à la comptine « Incy Wincy Spider ».'],
  ['Out came the sun.', 'Le soleil est sorti.', 'Le soleil s’est couché.', 'L’araignée est tombée.', '« Sun » veut dire « soleil ». Ce vers s’oppose au passage de la pluie.'],
  ['Row your boat gently down the stream.', 'Rame doucement en suivant le courant.', 'Rame vite en suivant le courant.', 'Rame doucement jusqu’à la mer.', '« Row » veut dire « ramer », « gently », « doucement » et « down the stream », en suivant le courant du ruisseau. Tu peux mimer la comptine.'],
  ['Like a diamond in the sky.', 'Comme un diamant dans le ciel.', 'Comme une pierre dans l’eau.', 'Comme un oiseau sur la terre.', '« Sky » veut dire « ciel » : c’est une image de la comptine « Twinkle, Twinkle, Little Star ».'],
]);

export default [
  chapter('anglais', 'comprendre', 'Comprendre en anglais : journée, classe et histoires', 'Écouter et comprendre', 'chat', [child, classroomPractice, stories]),
];
