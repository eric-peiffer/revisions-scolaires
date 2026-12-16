import { chapter, lesson, question, silent } from './format.js';

const sounds = [
  ['une <b>ch</b>aise', 'chat', 'cadeau', 'gilet', 'Les lettres ch font ici le même son que dans chat.'],
  ['un p<b>ou</b>let', 'roue', 'robe', 'ruban', 'Les lettres ou se lisent ensemble, comme dans roue.'],
  ['une p<b>oi</b>re', 'voiture', 'ville', 'vélo', 'On entend oi dans poire et voiture.'],
  ['un ball<b>on</b>', 'pont', 'pain', 'panne', 'Dans ballon et pont, on fait un seul son.'],
  ['la pl<b>ui</b>e', 'huit', 'haut', 'outil', 'Les lettres ui forment le même son dans pluie et huit.'],
  ['un lap<b>in</b>', 'matin', 'maman', 'melon', 'Lapin et matin finissent par le même son.'],
  ['une d<b>en</b>t', 'manteau', 'miette', 'minute', 'Dans dent et manteau, en et an écrivent le même son.'],
  ['un barr<b>eau</b>', 'vélo', 'poule', 'papa', 'Eau et o peuvent écrire le même son, comme dans barreau et vélo.'],
  ['un chal<b>et</b>', 'forêt', 'lune', 'souris', 'Et dans chalet et ê dans forêt écrivent ici le même son.'],
  ['un <b>ph</b>are', 'farine', 'pelote', 'haricot', 'Dans phare, ph fait le même son que le f au début de farine.'],
  ['un <b>gn</b>ou', 'montagne', 'manteau', 'magasin', 'Gn se lit comme dans montagne.'],
  ['une f<b>eu</b>ille', 'peur', 'père', 'poire', 'On entend le même son dans feuille et peur.'],
  ['un rév<b>eil</b>', 'soleil', 'sali', 'salade', 'Réveil et soleil finissent par le même son.'],
  ['une gren<b>ouille</b>', 'fouille', 'forme', 'file', 'Ouille se lit comme à la fin de fouille.'],
  ['un p<b>an</b>da', 'vent', 'vélo', 'lune', 'An dans panda et en dans vent écrivent le même son.'],
].map(([word, right, first, second, explain]) =>
  question(`Lis ${silent(`« ${word} »`)}. Dans quel autre mot entends-tu le son des lettres en gras ?`,
    silent(right), [silent(first), silent(second)], explain));

const tricky = [
  ['gar<b>ç</b>on', '<b>s</b>ac', '<b>c</b>arte', '<b>z</b>èbre', 'Avec la cédille, le ç de garçon se lit comme le s de sac.'],
  ['<b>c</b>erise', '<b>s</b>oleil', '<b>c</b>adeau', '<b>z</b>éro', 'Devant e, le c de cerise se lit comme le s de soleil.'],
  ['<b>c</b>ube', '<b>c</b>arte', '<b>s</b>ac', '<b>z</b>èbre', 'Devant u, le c de cube se lit comme le c de carte.'],
  ['<b>g</b>ilet', '<b>j</b>upe', '<b>g</b>are', '<b>ch</b>at', 'Devant i, le g de gilet se lit comme le j de jupe.'],
  ['<b>g</b>irafe', '<b>j</b>ardin', '<b>g</b>orille', '<b>ch</b>èvre', 'Devant i, le g de girafe se lit comme le j de jardin.'],
  ['<b>g</b>omme', '<b>g</b>are', '<b>j</b>upe', '<b>ch</b>at', 'Devant o, le g de gomme se lit comme le g de gare.'],
  ['<b>gu</b>itare', '<b>g</b>alet', '<b>j</b>ardin', '<b>ch</b>èvre', 'Le u de guitare permet de garder le son du g de galet devant i.'],
  ['pi<b>ge</b>on', '<b>j</b>upe', '<b>g</b>are', '<b>ch</b>at', 'Le e de pigeon permet de lire le g comme le j de jupe devant o.'],
  ['ro<b>s</b>e', '<b>z</b>èbre', '<b>s</b>ac', '<b>ch</b>at', 'Entre o et e, le s de rose se lit comme le z de zèbre.'],
  ['poi<b>ss</b>on', '<b>s</b>oleil', '<b>z</b>éro', '<b>ch</b>èvre', 'Les deux s de poisson gardent le son du s de soleil.'],
  ['tré<b>s</b>or', '<b>z</b>éro', '<b>s</b>oleil', '<b>ch</b>èvre', 'Entre é et o, le s de trésor se lit comme le z de zéro.'],
  ['ta<b>ss</b>e', '<b>s</b>ac', '<b>z</b>èbre', '<b>ch</b>at', 'Les deux s de tasse se lisent comme le s de sac.'],
  ['<b>qu</b>i', '<b>c</b>adeau', '<b>s</b>oleil', '<b>ch</b>èvre', 'Les lettres qu de qui se lisent comme le c de cadeau.'],
  ['magi<b>c</b>ien', '<b>s</b>ac', '<b>c</b>arte', '<b>z</b>èbre', 'Devant i, le c de magicien se lit comme le s de sac.'],
  ['<b>ch</b>orale', '<b>c</b>adeau', '<b>s</b>oleil', '<b>j</b>ardin', 'Dans chorale, ch se lit comme le c de cadeau.'],
].map(([word, right, first, second, explain]) =>
  question(`Regarde le mot à lire : ${silent(`« ${word} »`)}. Choisis l’autre mot où les lettres en gras font le même son.`,
    silent(right), [silent(first), silent(second)], explain));

const phrasingRows = [
  ['Le petit lapin dort près du mur.', ['Le petit lapin', 'dort près du mur.'], ['Le petit', 'lapin dort près du mur.'], ['Le', 'petit lapin dort près du mur.'], 'Garde « le petit lapin » ensemble.'],
  ['Ma grande sœur lit dans la cour.', ['Ma grande sœur', 'lit dans la cour.'], ['Ma grande', 'sœur lit dans la cour.'], ['Ma', 'grande sœur lit dans la cour.'], 'Garde « ma grande sœur » ensemble.'],
  ['Les deux enfants jouent au ballon.', ['Les deux enfants', 'jouent au ballon.'], ['Les deux', 'enfants jouent au ballon.'], ['Les', 'deux enfants jouent au ballon.'], 'Ne coupe pas le groupe « les deux enfants ».'],
  ['Dans le jardin, un merle chante.', ['Dans le jardin,', 'un merle chante.'], ['Dans le', 'jardin, un merle chante.'], ['Dans', 'le jardin, un merle chante.'], 'La virgule indique une petite pause, après « jardin ».'],
  ['Après la pluie, le soleil revient.', ['Après la pluie,', 'le soleil revient.'], ['Après la', 'pluie, le soleil revient.'], ['Après', 'la pluie, le soleil revient.'], 'La virgule marque la fin du groupe « après la pluie ».'],
  ['Ce matin, papa prépare du pain.', ['Ce matin,', 'papa prépare du pain.'], ['Ce', 'matin, papa prépare du pain.'], ['Ce matin, papa prépare du', 'pain.'], 'Fais une petite pause après « ce matin ».'],
  ['Sous son lit, Noé trouve une chaussette.', ['Sous son lit,', 'Noé trouve une chaussette.'], ['Sous son', 'lit, Noé trouve une chaussette.'], ['Sous son lit, Noé trouve une', 'chaussette.'], 'La virgule est juste après « sous son lit ».'],
  ['La vieille tortue avance doucement.', ['La vieille tortue', 'avance doucement.'], ['La vieille', 'tortue avance doucement.'], ['La', 'vieille tortue avance doucement.'], 'Lis « la vieille tortue » d’un seul élan.'],
  ['Au bord de l’eau, Léa voit une grenouille.', ['Au bord de l’eau,', 'Léa voit une grenouille.'], ['Au bord de', 'l’eau, Léa voit une grenouille.'], ['Au bord', 'de l’eau, Léa voit une grenouille.'], 'Lis le lieu en entier, puis marque la virgule.'],
  ['Un grand chien noir garde la maison.', ['Un grand chien noir', 'garde la maison.'], ['Un grand', 'chien noir garde la maison.'], ['Un', 'grand chien noir garde la maison.'], 'Les quatre mots « un grand chien noir » vont ensemble.'],
  ['Pour la fête, Inès gonfle des ballons.', ['Pour la fête,', 'Inès gonfle des ballons.'], ['Pour la', 'fête, Inès gonfle des ballons.'], ['Pour', 'la fête, Inès gonfle des ballons.'], '« Pour la fête » explique pourquoi. Lis ce groupe ensemble.'],
  ['Chaque dimanche, Omar arrose ses plantes.', ['Chaque dimanche,', 'Omar arrose ses plantes.'], ['Chaque', 'dimanche, Omar arrose ses plantes.'], ['Chaque dimanche, Omar arrose ses', 'plantes.'], 'Marque la virgule après « chaque dimanche ».'],
  ['Le renard roux traverse le chemin.', ['Le renard roux', 'traverse le chemin.'], ['Le', 'renard roux traverse le chemin.'], ['Le renard', 'roux traverse le chemin.'], '« Roux » décrit le renard : garde-le dans le même groupe.'],
  ['Sami prend son vélo. Il sort.', ['Sami prend son vélo.', 'Il sort.'], ['Sami prend son', 'vélo. Il sort.'], ['Sami', 'prend son vélo. Il sort.'], 'Le point finit la première phrase. Arrête-toi avant « Il sort ».'],
  ['Le chat bondit. La souris file.', ['Le chat bondit.', 'La souris file.'], ['Le', 'chat bondit. La souris file.'], ['Le chat bondit. La', 'souris file.'], 'Fais une vraie pause au point, entre les deux phrases.'],
];

const phrasing = phrasingRows.map(([text, right, first, second, explain]) =>
  question(`Lis à voix haute : ${silent(`« ${text} »`)}<br>Où peux-tu couper ? Le signe / sépare les groupes.`,
    silent(right.join(' / ')), [silent(first.join(' / ')), silent(second.join(' / '))], explain));

const punctuation = [
  ['Où est passé mon bonnet ?', 'question', '« Où » demande un lieu ; le point d’interrogation le confirme.'],
  ['La lune brille dehors.', 'affirmation', 'Cette phrase raconte ce qu’on voit. Le point ferme la phrase.'],
  ['Quelle énorme flaque !', 'exclamation', 'Le point d’exclamation aide à faire entendre la surprise.'],
  ['Veux-tu un verre d’eau ?', 'question', 'On attend une réponse : le point d’interrogation aide à l’entendre.'],
  ['Oh, un arc-en-ciel !', 'exclamation', '« Oh » et le point d’exclamation marquent l’étonnement.'],
  ['Le goûter est prêt.', 'affirmation', 'Dis simplement que le goûter est prêt et arrête-toi au point.'],
  ['Qui frappe à la porte ?', 'question', '« Qui » sert ici à demander le nom d’une personne.'],
  ['Comme il fait froid !', 'exclamation', 'La phrase exprime une sensation forte. Mets-y le ton !'],
  ['Mina rentre à pied.', 'affirmation', 'Mina rentre à pied : c’est une information donnée, sans question.'],
  ['As-tu vu le hérisson ?', 'question', 'Le point d’interrogation signale qu’on demande quelque chose.'],
  ['Bravo, tu as réussi !', 'exclamation', 'Lis « bravo » avec joie, puis continue jusqu’au point d’exclamation.'],
  ['Les feuilles tombent.', 'affirmation', 'On décrit ce qui se passe. Fais une pause au point final.'],
  ['Combien de pommes reste-t-il ?', 'question', '« Combien » demande un nombre. La personne attend une réponse.'],
  ['Oh non, le vase est tombé !', 'exclamation', '« Oh non » montre une émotion : fais-la entendre.'],
  ['Le vent pousse les nuages.', 'affirmation', 'Cette phrase donne une information. Elle se termine par un point.'],
].map(([text, tone, explain]) => {
  const tones = { question: 'Je pose une question.', exclamation: 'Je lis avec émotion.', affirmation: 'Je donne calmement une information.' };
  return question(`Lis à voix haute : ${silent(`« ${text} »`)}<br>Quel ton convient à cette phrase ?`,
    tones[tone], Object.values(tones).filter((value) => value !== tones[tone]), explain);
});

const rereading = [
  ['Dans le pré, les chevaux lèvent la tête. Le fermier ouvre la barrière. Ils traversent le chemin et vont boire à la mare.', 'Où les chevaux vont-ils boire ?', 'À la mare', 'Dans le pré', 'Près du fermier', 'Marque les points. La dernière phrase dit où les chevaux boivent.'],
  ['La nuit tombe sur le village. Mina ferme ses volets, mais elle entend des pas dehors. C’est son père qui rentre du travail.', 'Qui rentre du travail ?', 'Le père de Mina', 'La mère de Mina', 'Un voisin', 'Fais une petite pause à la virgule après « volets ». Relis la dernière phrase.'],
  ['Un jour de pluie, Maya et Noé construisent une cabane sous la table. Ils y mettent deux coussins et une lampe. « On lit une histoire ? », propose Maya.', 'Que propose Maya ?', 'De lire une histoire', 'D’éteindre la lampe', 'De sortir sous la pluie', 'Lis la dernière phrase avec le ton de la question.'],
  ['Le vent emporte une feuille rouge. Elle tourne dans l’air, passe au-dessus du mur et se pose sur le sac de Léo.', 'Où la feuille se pose-t-elle ?', 'Sur le sac de Léo', 'Sur le mur', 'Dans une flaque', 'Lis les actions l’une après l’autre. La dernière est « se pose sur le sac de Léo ».'],
  ['Aujourd’hui, Sami apporte une boîte dans la cour. Il l’ouvre doucement. Deux petites coccinelles sortent sur sa main, puis s’envolent.', 'Qu’est-ce qui sort de la boîte ?', 'Deux coccinelles', 'Deux papillons', 'Une abeille', 'Garde ensemble les mots « deux petites coccinelles ».'],
  ['Les enfants se promènent au bord de l’eau. Tout à coup, un poisson saute devant eux. « Oh, quel bond ! » crie Zoé.', 'Qui crie ?', 'Zoé', 'Le poisson', 'Sami', 'Fais entendre la surprise entre les guillemets, puis lis « crie Zoé ».'],
  ['La tortue avance sur le chemin, sans se presser. Arrivée devant une feuille de salade, elle s’arrête. Elle croque le bord de la feuille.', 'Pourquoi la tortue s’arrête-t-elle ?', 'Pour manger la feuille', 'Pour rentrer chez elle', 'Pour traverser le chemin', 'Les virgules t’aident à grouper les mots. La dernière phrase montre ce que fait la tortue.'],
  ['En rentrant de l’école, Ali pose ses bottes près de la porte. Ses pieds sont trempés. Vite, il enfile des chaussettes sèches.', 'Qu’enfile Ali ?', 'Des chaussettes sèches', 'Un bonnet', 'Ses bottes mouillées', 'Fais une petite pause après « Vite ». Garde « des chaussettes sèches » ensemble.'],
  ['À l’aube, la montagne est couverte de brume. Quand le soleil monte dans le ciel, on voit apparaître des arbres, puis le sommet.', 'Que voit-on apparaître en dernier ?', 'Le sommet', 'Les arbres', 'La brume', 'Fais entendre le dernier groupe après la virgule : « puis le sommet ».'],
  ['Le train ralentit à l’entrée de la gare. Sur le quai, une femme agite la main. Lina l’aperçoit et court prendre sa valise.', 'Quel objet Lina va-t-elle prendre ?', 'Sa valise', 'Son livre', 'Son parapluie', 'Relis la dernière phrase en continu jusqu’au point, sans couper « sa valise ».'],
  ['« Où est la lune ? » demande Anis. Un gros nuage cache le ciel. Anis attend un peu et, bientôt, il voit une petite lumière ronde derrière le toit.', 'Qu’est-ce qui cache d’abord la lune ?', 'Un gros nuage', 'La lumière ronde', 'Le train', 'Après la question, relis la phrase qui commence par « Un gros nuage ».'],
  ['Sur le trottoir, un chat roux avance à petits pas. Il s’arrête devant une porte bleue. La porte s’ouvre et le chat se faufile à l’intérieur.', 'De quelle couleur est la porte ?', 'Bleue', 'Rousse', 'Verte', '« Une porte bleue » forme un groupe. « Roux » décrit le chat.'],
  ['Mardi, notre classe a planté des graines dans trois pots. Nous les avons arrosées tous les jours. Voici déjà une petite pousse verte !', 'Dans quoi sont les graines ?', 'Dans trois pots', 'Dans six bols', 'Dans le jardin', 'La première phrase donne le lieu. Lis la dernière avec le ton de la surprise.'],
  ['Dans son refuge, le hérisson se cache le jour. Le soir, quand la lumière baisse, il sort chercher à manger. Puis il retourne dormir sous la haie.', 'Quand le hérisson sort-il ?', 'Le soir', 'Le matin', 'Au milieu de la journée', 'Groupe « quand la lumière baisse » entre les deux virgules.'],
  ['À la fête, Jade voit des rubans et des ballons de toutes les couleurs. Tout le monde danse. Jade ne connaît pas les pas, mais sa sœur les lui montre.', 'Qui montre les pas à Jade ?', 'Sa sœur', 'Son père', 'Son amie Mina', 'À la virgule après « les pas », marque une pause avant « mais sa sœur ».'],
].map(([text, ask, right, first, second, explain]) =>
  question(`Entraîne-toi à lire à voix haute. Relis le texte à ton rythme, en gardant les groupes de mots ensemble. Puis réponds à la question sur le texte.<br>${silent(`« ${text} »`)}<br>${ask}`,
    right, [first, second], explain));

const phrasingTags = phrasingRows.map(([text, [group], , , explain]) => ({
  sentence: `[${group}]${text.slice(group.length)}`,
  ask: group.endsWith(',') ? 'Touche les mots avant la virgule.'
    : group.endsWith('.') ? 'Touche les mots avant le premier point.'
      : 'Touche tous les mots du sujet.',
  explain,
}));

export default chapter('lecture', 1, 'Décoder et lire à voix haute', 'book', [
  lesson('lecture-sons', 'Lettres et sons', 'sound', 'quiz', { questions: sounds, count: 6 }),
  lesson('lecture-lettres', 'Les lettres qui changent de son', 'eye', 'quiz', { questions: tricky, count: 6 }),
  lesson('lecture-groupes', 'Lire par groupes de mots', 'book', 'quiz', { questions: phrasing, count: 6 }),
  lesson('lecture-ton', 'Lire avec le bon ton', 'chat', 'quiz', { questions: punctuation, count: 6 }),
  lesson('lecture-relire', 'S’entraîner à relire à voix haute', 'review', 'quiz', { questions: rereading, count: 5 }),
], [
  lesson('lecture-groupes-jeu', 'Garde les mots ensemble', 'book', 'tagger', { items: phrasingTags, count: 5 }),
]);
