import { mcq } from '../../engines/util.js';
import { chapter, quiz, sort } from './format.js';

const francais = (...args) => chapter('francais', ...args);
const reading = 'Comprendre un texte court';
const docs = [
  ['Le pot oublié', 'Lundi, Noor pose un pot près de la fenêtre. Elle y a semé deux graines. Vendredi, elle voit une petite tige. Elle appelle Pablo pour lui montrer sa découverte.', [
    ['Où Noor pose-t-elle le pot ?', ['Près de la fenêtre', 'Sous la table', 'Dans le jardin'], 'La première phrase indique le lieu : « près de la fenêtre ».'],
    ['Combien de graines Noor a-t-elle semées ?', ['Deux', 'Une', 'Trois'], '« Elle y a semé deux graines » donne la réponse.'],
    ['Qu’est-ce qui a changé entre lundi et vendredi ?', ['Une tige est apparue', 'Le pot a changé de place', 'Pablo a semé des graines'], 'Au début, il n’y a que les graines. Vendredi, Noor voit une tige.'],
  ]],
  ['Pour la sortie', 'Jeudi, le car partira à neuf heures. Prenez un goûter et une gourde. Si la pluie continue, nous visiterons le musée au lieu de pique-niquer au parc.', [
    ['À quelle heure le car partira-t-il ?', ['À neuf heures', 'À onze heures', 'À midi'], 'La première phrase annonce l’heure du départ.'],
    ['Qu’est-ce qu’il faut apporter avec le goûter ?', ['Une gourde', 'Un carnet', 'Un parapluie'], 'La deuxième phrase énumère deux affaires : le goûter et la gourde.'],
    ['Où la classe ira-t-elle si la pluie continue ?', ['Au musée', 'Au parc', 'Au stade'], '« Si la pluie continue » annonce la condition pour aller au musée.'],
  ]],
  ['Sur le pas de la porte', 'Éloi ferme sa veste. Ses bottes laissent une trace mouillée dans l’entrée. Il secoue son parapluie avant de le poser près du tapis.', [
    ['Que pose Éloi près du tapis ?', ['Son parapluie', 'Ses bottes', 'Sa veste'], '« Le poser » renvoie au parapluie nommé juste avant.'],
    ['Quels indices évoquent la pluie ?', ['La trace mouillée et le parapluie', 'Le tapis et la veste fermée', 'Le prénom et la porte'], 'La trace mouillée et le parapluie permettent de deviner qu’il pleut ou qu’il vient de pleuvoir.'],
    ['Quand secoue-t-il son parapluie ?', ['Avant de le poser', 'Après l’avoir posé', 'Avant de fermer sa veste'], 'Le mot « avant » indique l’ordre : secouer, puis poser.'],
  ]],
  ['Le mot sur la table', 'Cher Malo, ta sœur et moi sommes parties à la bibliothèque. Ton dessin est sur l’étagère. Nous reviendrons pour le goûter. Maman.', [
    ['Qui a signé le mot ?', ['Maman', 'Malo', 'La sœur de Malo'], 'La signature est à la fin : « Maman ».'],
    ['À qui s’adresse le mot ?', ['À Malo', 'À la bibliothécaire', 'À la sœur de Malo'], '« Cher Malo » indique le destinataire.'],
    ['Qu’est-ce que Malo peut chercher sur l’étagère ?', ['Son dessin', 'Son goûter', 'Un livre emprunté'], '« Ton dessin est sur l’étagère » donne à Malo le lieu où chercher.'],
  ]],
  ['La course des nuages', 'On devait courir dehors. Pourtant, de gros nuages noirs s’approchent. La maîtresse fait rentrer tout le monde et propose un jeu dans le gymnase.', [
    ['Où le jeu aura-t-il lieu ?', ['Dans le gymnase', 'Dans la cour', 'À la bibliothèque'], 'La dernière phrase donne le nouveau lieu.'],
    ['Pourquoi la maîtresse change-t-elle le plan ?', ['Les nuages annoncent peut-être la pluie', 'La course est déjà finie', 'La cour est trop petite'], 'On relie l’arrivée des nuages noirs à la décision de rentrer.'],
    ['Quel mot signale que le plan change ?', ['Pourtant', 'Dehors', 'Tout'], '« Pourtant » oppose la course dehors à ce qui se passe ensuite.'],
  ]],
];

const comprehension = {
  id: 'comprendre', title: reading, topic: reading, icon: 'book', engine: 'doc',
  params: {
    count: 2,
    docs: docs.map(([title, text, rows]) => ({
      title, text, questions: rows.map(([prompt, choices, explain]) => mcq(reading, prompt, choices[0], choices.slice(1), explain)),
    })),
  },
};

const plan = [
  ['Une recette', 'Rince les pommes entières.', 'Coupe les pommes en quartiers.', 'Mets les quartiers dans le saladier.', 'Les pommes sont encore entières au rinçage ; il faut les couper avant de mettre les quartiers dans le saladier.'],
  ['Un récit de sortie', 'On monte dans le car.', 'On visite le musée.', 'On rentre à l’école.', 'On peut suivre le début, le milieu et la fin de la sortie.'],
  ['Une lettre', 'Chère Lou,', 'Merci pour ta carte.', 'À bientôt, Sami.', 'On s’adresse d’abord à Lou, puis on écrit le message et on signe.'],
  ['Un message de rendez-vous', 'Retrouvons-nous devant l’école.', 'Nous partirons de là à neuf heures.', 'À tout à l’heure !', '« De là » renvoie au lieu de rendez-vous. La formule « À tout à l’heure ! » clôt le message.'],
  ['Une sortie à vélo', 'D’abord, Inès sort son vélo.', 'Puis elle regonfle un pneu.', 'Enfin, elle part rouler.', 'Les mots « d’abord », « puis » et « enfin » donnent l’ordre.'],
  ['Le bol vide', 'Maya ouvre la cage.', 'Elle prend le bol vide.', 'Elle le remplit d’eau.', 'On présente Maya, puis le bol : « elle » et « le » renvoient à des mots déjà nommés.'],
  ['Un compte rendu d’observation', 'Nous avons planté trois graines.', 'Une semaine après, deux ont germé.', 'La troisième a germé plus tard.', 'On raconte les observations dans l’ordre où elles ont eu lieu.'],
  ['Une fin de récit', 'Le renard aperçoit le fromage.', 'Il fait tomber le fromage en secouant la branche.', 'Le fromage roule jusqu’à la souris.', 'Chaque événement prépare le suivant.'],
  ['Le dessin à légender', 'Trace un cercle.', 'Ajoute deux yeux dans le cercle.', 'Colorie l’œil droit.', 'Pour colorier l’œil, il faut d’abord qu’il soit dessiné.'],
  ['Le jeu de société', 'Distribuez quatre cartes à chacun.', 'Jouez chacun votre tour.', 'À la fin, comptez vos points.', 'La préparation précède la partie, et le score se calcule à la fin.'],
];

const writing = {
  id: 'ecrire', title: 'Organiser les phrases d’un texte', topic: 'Organiser un texte', icon: 'pen', engine: 'order',
  params: {
    count: 4,
    sequences: plan.map(([title, first, middle, last, explain]) => ({ title: `Mets ce texte dans l’ordre : ${title.toLowerCase()}.`, steps: [first, middle, last], explain })),
  },
};

const words = quiz('mots', 'Relier les mots', 'chapters', [
  ...[
    ['jardiner', 'jardinier', 'journal', 'arrosage', 'jardin'],
    ['dentiste', 'dentaire', 'dedans', 'brosse', 'dent'],
    ['chanter', 'chanteuse', 'changer', 'musicien', 'chant'],
    ['colorier', 'coloration', 'colline', 'peinture', 'color-'],
    ['laitier', 'laitage', 'laine', 'fromage', 'lait'],
    ['terrasse', 'terrain', 'terrible', 'balcon', 'terr-'],
  ].map(([word, related, similar, sameTopic, base]) => [`Quel mot est de la même famille que <b>${word}</b> ?`, [related, similar, sameTopic],
    `« ${word} » et « ${related} » partagent « ${base} » et une partie de leur sens.`]),
  ...[
    ['Ce vase est <b>fragile</b>.', 'délicat', 'solide', 'léger', 'Le vase demande des précautions : il peut se casser facilement.'],
    ['Sa réponse est <b>rapide</b>.', 'immédiate', 'lente', 'courte', 'La réponse arrive vite ; cela ne dit pas combien de mots elle contient.'],
    ['Noé est <b>joyeux</b> aujourd’hui.', 'gai', 'calme', 'triste', 'Noé est de bonne humeur. « Calme » ne nous dit pas s’il est content.'],
    ['Il faut <b>observer</b> cette feuille à la loupe.', 'examiner', 'découper', 'dessiner', '« Examiner », c’est regarder attentivement. La loupe aide à regarder les détails.'],
    ['Au conseil, Inès peut <b>parler</b>.', 's’exprimer', 'se taire', 'écouter', 'Inès peut dire ce qu’elle pense : elle peut s’exprimer.'],
  ].map(([sentence, synonym, wrong1, wrong2, explain]) =>
    [`${sentence}<br>Quel mot peut remplacer celui en gras sans changer l’idée principale ?`, [synonym, wrong1, wrong2], explain]),
  ...[
    ['repeindre', 'peindre de nouveau', 'arrêter de peindre', 'peindre à moitié', '« Re- » indique qu’on peint une nouvelle fois.'],
    ['défaire', 'enlever ce qui a été fait', 'faire deux fois', 'attendre avant de faire', '« Dé- » inverse ici l’action : défaire un nœud, c’est le dénouer.'],
    ['relire', 'lire une nouvelle fois', 'lire en silence', 'lire en courant', '« Re- » indique qu’on lit une nouvelle fois.'],
    ['incapable', 'qui ne peut pas faire quelque chose', 'qui ne veut pas le faire', 'qui sait déjà le faire', '« In- » marque la négation : « incapable » veut dire « pas capable ».'],
  ].map(([word, answer, wrong1, wrong2, explain]) => [`Que veut dire <b>${word}</b> ?`, [answer, wrong1, wrong2], explain]),
]);

const syntax = {
  id: 'phrase', title: 'Trouver le sujet, le verbe ou un complément', icon: 'target', topic: 'Les groupes de la phrase', engine: 'tagger',
  params: {
    count: 6,
    items: [
      ['Le soleil', 'réchauffe', 'la cour'], ['Notre équipe', 'range', 'les ballons'], ['Les abeilles', 'butinent', 'les fleurs'],
      ['Mila', 'dessine', 'un dragon'], ['Ton voisin', 'porte', 'un panier'], ['Deux lapins', 'grignotent', 'des carottes'],
      ['Mes cousines', 'préparent', 'une tarte'], ['Les enfants', 'inventent', 'une chanson'], ['La pluie', 'mouille', 'le chemin'],
      ['Karim', 'cherche', 'son livre'], ['Une souris', 'traverse', 'la cuisine'], ['Ces arbres', 'abritent', 'des oiseaux'],
      ['La maîtresse', 'lit', 'une histoire'], ['Ma sœur', 'écoute', 'la radio'], ['Le jardinier', 'arrose', 'les tulipes'],
    ].map((groups, index) => {
      const target = index % 3;
      const role = ['sujet', 'verbe', 'complément'][target];
      const [subject, verb, complement] = groups;
      return {
         ask: `Touche ${target === 2 ? 'le groupe complément' : `le ${role}`}.`,
         sentence: `${groups.map((group, i) => i === target ? `[${group}]` : group).join(' ')}.`,
         wrong: groups.filter((_, i) => i !== target),
        explain: [
           `Qui ${verb} ${complement} ? « ${subject} ». Ce groupe est le sujet du verbe « ${verb} ».`,
          `« ${verb} » est le verbe. Pour le retrouver, change le moment : « Hier… », « Demain… ».`,
          `« ${complement} » complète l’information donnée par le sujet et le verbe « ${verb} ».`,
        ][target],
      };
    }),
  },
};

const agreement = quiz('accords', 'Accorder le groupe du nom', 'pen', [
  ['On aperçoit des … dans la ruelle.', 'des', 'chats noirs', 'chat noirs', 'chats noir'],
  ['Lina porte une … au bal.', 'une', 'jupe verte', 'jupes verte', 'jupe vert'],
  ['On nourrit les … dans la cour.', 'les', 'petites poules', 'petite poules', 'petites poule'],
  ['Près du mur pousse un …', 'un', 'grand arbre', 'grande arbre', 'grands arbre'],
  ['Ils butent contre une …', 'une', 'porte fermée', 'porte fermé', 'portes fermées'],
  ['On déroule des … pour la fête.', 'des', 'tapis rouges', 'tapis rouge', 'tapi rouges'],
  ['Le vent emporte la …', 'la', 'jolie plume', 'joli plume', 'jolies plume'],
  ['Le bus emprunte les …', 'les', 'routes larges', 'route larges', 'routes large'],
  ['Je ramasse des … au bord de l’eau.', 'des', 'cailloux ronds', 'caillous ronds', 'cailloux rond'],
  ['Écoute le … qui aboie.', 'le', 'petit chien', 'petits chien', 'petite chien'],
  ['On relit les … du grenier.', 'les', 'vieux journaux', 'vieux journals', 'vieille journaux'],
  ['Le jardin a des … au printemps.', 'des', 'fleurs blanches', 'fleurs blancs', 'fleur blanches'],
  ['On préfère préparer le repas dans une …', 'une', 'cuisine propre', 'cuisines propre', 'cuisine propres'],
  ['Le chat guette les …', 'les', 'souris grises', 'souris gris', 'souris grise'],
  ['On se retrouve à la … pour lire.', 'la', 'grande bibliothèque', 'grand bibliothèque', 'grandes bibliothèques'],
  ].map(([prompt, determiner, answer, ...wrong]) => {
    const clue = ['des', 'les'].includes(determiner) ? 'le pluriel' :
      ['une', 'la'].includes(determiner) ? 'le féminin singulier' : 'le masculin singulier';
    return [`Complète : <b>${prompt}</b>`, [answer, ...wrong],
      `« ${determiner} » indique ${clue}. On écrit « ${determiner} ${answer} » : l’adjectif s’accorde avec le nom.`];
  }));

const conjugation = sort('conjuguer', 'Reconnaître les temps du verbe', 'clock',
  'Classe chaque verbe écrit en gras.', ['Présent', 'Imparfait', 'Futur', 'Passé composé'], [
    ['Je <b>cherche</b> un livre.', 0, '« Je cherche » peut se dire pendant la recherche. Au futur, on dirait « je chercherai ».'],
    ['Vous <b>êtes</b> prêts.', 0, 'Pour dire qu’on est prêt maintenant, on dit « vous êtes prêts ». À l’imparfait, ce serait « vous étiez ».'],
    ['Elles <b>font</b> un dessin.', 0, '« Elles font » est la forme du présent de faire. Compare avec « elles faisaient » à l’imparfait.'],
    ['Tu <b>viens</b> avec nous.', 0, '« Tu viens » est la forme du présent ; « tu viendras » serait la forme du futur.'],
    ['Tu <b>jouais</b> dehors.', 1, '« Tu jouais » : avec tu, la terminaison de l’imparfait s’écrit -ais.'],
    ['Elle <b>avait</b> un vélo rouge.', 1, 'La terminaison « -ait » marque ici l’imparfait avec « elle ». Au présent : « elle a ».'],
    ['Nous <b>allions</b> à pied.', 1, '« Nous allions » : la terminaison -ions marque ici l’imparfait.'],
    ['Les oiseaux <b>chantaient</b>.', 1, '« Ils chantaient » : on écrit -aient à l’imparfait avec ils ou elles.'],
    ['Vous <b>irez</b> au marché.', 2, '« Vous irez » permet de parler d’une sortie à venir. « Vous allez » est la forme du présent.'],
    ['Il <b>sera</b> à l’heure.', 2, '« Il sera » permet de parler de ce qui va arriver. Au présent, on dit « il est ».'],
    ['Nous <b>finirons</b> le puzzle.', 2, '« Nous finirons » : la terminaison -ons s’accroche ici à finir pour former le futur.'],
    ['Je <b>prendrai</b> le bus.', 2, 'Regarde la terminaison « -ai » ajoutée à « prendr- » : c’est la forme du futur avec « je ».'],
    ['J’<b>ai écouté</b> une chanson.', 3, '« Ai » et « écouté » forment le passé composé, en deux mots.'],
    ['Vous <b>avez dit</b> bonjour.', 3, 'Le passé composé de « dire » se forme ici avec « avez » et « dit ». Au présent : « vous dites ».'],
    ['Elles <b>ont fait</b> un gâteau.', 3, '« Ont » et « fait » forment le passé composé : le gâteau est déjà fait.'],
    ['Tu <b>as choisi</b> une histoire.', 3, 'Le passé composé se forme ici avec « as » et « choisi », deux mots pour parler d’un choix déjà fait.'],
  ], (label) => `${label}<br>À quel temps est conjugué le verbe en gras ?`);

export default [
  francais('textes', 'Lire, écrire et enrichir son vocabulaire', 'Textes et mots', 'book', [comprehension, writing, words]),
  francais('phrase', 'La phrase, les accords et les temps', 'Étude de la langue', 'pen', [syntax, agreement, conjugation]),
];
