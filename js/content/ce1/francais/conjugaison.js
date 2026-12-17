import { chapter, lesson, question, silent } from './format.js';

const present = [
  ['Je … une chanson.', 'chanter', 'chante', 'chantes', 'chantent', 'Avec « je », on écrit « chante » : la fin est -e.'],
  ['Tu … une fleur.', 'dessiner', 'dessines', 'dessine', 'dessinent', 'Avec « tu », on écrit « dessines » : la fin est -es.'],
  ['Mina … son sac.', 'porter', 'porte', 'portes', 'portent', 'Mina peut être remplacée par « elle » : elle porte.'],
  ['Nous … la cour.', 'traverser', 'traversons', 'traversez', 'traversent', 'Avec « nous », le verbe se termine par -ons.'],
  ['Vous … vos affaires.', 'ranger', 'rangez', 'rangent', 'rangeons', 'Avec « vous », on écrit « rangez » : la fin est -ez.'],
  ['Les enfants … dans la cour.', 'jouer', 'jouent', 'joue', 'joues', 'Ils jouent : le verbe porte la fin -ent, même si on ne l’entend pas.'],
  ['Je … dans le jardin.', 'être', 'suis', 'es', 'est', 'Avec « je », le verbe être s’écrit « suis ».'],
  ['Tu … à la maison.', 'être', 'es', 'est', 'êtes', 'On écrit « tu es », sans t.'],
  ['Le jardin … en fleurs.', 'être', 'est', 'sont', 'êtes', '« Le jardin » peut être remplacé par « il » : il est.'],
  ['Nous … prêts.', 'être', 'sommes', 'sont', 'êtes', 'Le verbe être au présent s’écrit « nous sommes ».'],
  ['Vous … encore dehors.', 'être', 'êtes', 'sommes', 'sont', 'Avec « vous », le verbe être s’écrit « êtes ».'],
  ['Mes bottes … dans l’entrée.', 'être', 'sont', 'est', 'sommes', '« Mes bottes » peut être remplacé par « elles » : elles sont.'],
  ['J’… une bille.', 'avoir', 'ai', 'as', 'a', 'Le verbe avoir donne « j’ai » au présent.'],
  ['Tu … un vélo.', 'avoir', 'as', 'a', 'ai', 'On écrit « tu as » avec un s.'],
  ['Elles … un chat.', 'avoir', 'ont', 'a', 'avez', 'Avec « elles », le verbe avoir s’écrit « ont ».'],
  ['Nous … deux ballons.', 'avoir', 'avons', 'avez', 'ont', 'Avec « nous », le verbe avoir s’écrit « avons ».'],
  ['Vous … un chien.', 'avoir', 'avez', 'avons', 'ont', 'Avec « vous », le verbe avoir s’écrit « avez ».'],
  ['Jade … un bonnet.', 'avoir', 'a', 'as', 'ont', 'Jade peut être remplacée par « elle » : elle a.'],
];

const imperfect = [
  ['Quand j’étais petit, je … dans cette rue.', 'habiter', 'habitais', 'habitait', 'habite', '« Quand j’étais petit » situe la scène dans le passé. À l’imparfait, avec « je », le verbe finit par -ais.'],
  ['Avant, tu … chaque matin.', 'chanter', 'chantais', 'chantait', 'chanteras', 'À l’imparfait, avec « tu », le verbe finit par -ais.'],
  ['Quand je suis entré, elle … sur le tapis.', 'jouer', 'jouait', 'jouais', 'joue', 'Elle était déjà en train de jouer. À l’imparfait, avec « elle », le verbe finit par -ait.'],
  ['Avant, nous … dans la cour.', 'jouer', 'jouions', 'jouaient', 'jouons', 'On écrit « nous jouions » : la fin est -ions.'],
  ['Avant, vous … vos cahiers ici.', 'poser', 'posiez', 'posions', 'poserez', '« Vous posiez » est la forme de l’imparfait en -iez.'],
  ['Hier, elles … près du lac.', 'marcher', 'marchaient', 'marchait', 'marchent', 'Avec « elles », l’imparfait se termine par -aient.'],
  ['L’an dernier, j’… en CP.', 'être', 'étais', 'était', 'suis', 'Avant, j’étais : la fin de l’imparfait avec « je » est -ais.'],
  ['Hier, tu … dans le train.', 'être', 'étais', 'était', 'seras', '« Tu étais » est le verbe être à l’imparfait.'],
  ['Autrefois, Mina … souvent en retard.', 'être', 'était', 'étais', 'est', 'Mina, c’est « elle ». Pour cette habitude du passé, l’imparfait « était » se termine par -ait.'],
  ['Hier, nous … au gymnase.', 'être', 'étions', 'étaient', 'sommes', 'On écrit « nous étions » quand on conjugue être à l’imparfait.'],
  ['L’été dernier, vous … à la mer.', 'être', 'étiez', 'étions', 'serez', '« Vous étiez » est la forme de l’imparfait pour « vous ».'],
  ['Avant, elles … dans la même classe.', 'être', 'étaient', 'était', 'sont', '« Elles étaient » se termine par -aient.'],
  ['Autrefois, j’… un chien.', 'avoir', 'avais', 'avait', 'ai', 'À l’imparfait : j’avais, avec -ais.'],
  ['Avant, il … un chat.', 'avoir', 'avait', 'avais', 'a', 'À l’imparfait : il avait, avec -ait.'],
  ['Hier, ils … des bottes.', 'avoir', 'avaient', 'avait', 'ont', 'À l’imparfait : ils avaient, avec -aient.'],
];

const future = [
  ['Demain, je … le jardin.', 'arroser', 'arroserai', 'arroseras', 'arrose', 'Avec « je », on ajoute -ai à « arroser ».'],
  ['Demain, tu … ta chambre.', 'ranger', 'rangeras', 'rangera', 'ranges', 'Avec « tu », on ajoute -as à « ranger ».'],
  ['Plus tard, elle … son manteau.', 'porter', 'portera', 'porteras', 'porte', 'Avec « elle », on ajoute -a à « porter ».'],
  ['Demain, nous … avec la classe.', 'chanter', 'chanterons', 'chanteront', 'chantons', 'Le futur de « nous » finit par -ons après « chanter ».'],
  ['Demain, vous … dans le jardin.', 'jouer', 'jouerez', 'jouerons', 'jouez', 'Le futur de « vous » finit par -ez après « jouer ».'],
  ['La semaine prochaine, les élèves … le musée.', 'visiter', 'visiteront', 'visiterons', 'visitent', '« Les élèves » se remplace par « ils ». Au futur, avec « ils », on écrit « visiter » + -ont.'],
  ['Demain, je … à l’heure.', 'être', 'serai', 'seras', 'suis', 'Au futur, le verbe être avec « je » donne « je serai ».'],
  ['Demain, tu … à la maison.', 'être', 'seras', 'sera', 'es', 'On écrit « tu seras » pour parler de demain.'],
  ['Ce soir, elle … chez papi.', 'être', 'sera', 'seras', 'est', 'Pour « elle », être au futur donne « sera ».'],
  ['Bientôt, nous … à la gare.', 'être', 'serons', 'seront', 'sommes', '« Nous serons » est la forme au futur.'],
  ['Demain, vous … les premiers.', 'être', 'serez', 'serons', 'êtes', 'Avec « vous », être au futur donne « serez ».'],
  ['Demain, les livres … sur l’étagère.', 'être', 'seront', 'sera', 'sont', 'Les livres, ce sont « ils » : ils seront.'],
  ['Plus tard, j’… un vélo.', 'avoir', 'aurai', 'auras', 'ai', 'Au futur, avoir s’écrit « j’aurai ».'],
  ['Demain, il … son sac.', 'avoir', 'aura', 'auras', 'a', 'Pour « il », avoir au futur donne « aura ».'],
  ['Bientôt, elles … leurs billets.', 'avoir', 'auront', 'aurons', 'ont', 'Avec « elles », on écrit « auront » au futur.'],
];

const compoundPast = [
  ['Hier, j’… chez Mamie.', 'être', 'ai été', 'as été', 'étais', 'Avec « je », être au passé composé s’écrit « j’ai été ».'],
  ['Tu … très patient pendant le jeu.', 'être', 'as été', 'a été', 'seras', 'Au passé composé, « tu as été » se construit avec « as » suivi de « été ».'],
  ['Lina … la première à répondre.', 'être', 'a été', 'as été', 'sera', 'Lina peut être remplacée par « elle » : elle a été.'],
  ['Nous … ensemble toute la journée.', 'être', 'avons été', 'avez été', 'étions', 'Avec « nous », utilise « avons » devant « été ».'],
  ['Vous … en retard ce matin.', 'être', 'avez été', 'avons été', 'êtes été', '« Vous avez été » se construit avec avoir au présent et « été ».'],
  ['Les enfants … contents de la surprise.', 'être', 'ont été', 'a été', 'étaient', 'On peut dire « ils ont été contents » : « ont » s’accorde avec « ils ».'],
  ['Ce matin, j’… peur du tonnerre.', 'avoir', 'ai eu', 'as eu', 'avais', 'Avec « je », avoir au passé composé s’écrit « j’ai eu ».'],
  ['Hier, tu … de la chance.', 'avoir', 'as eu', 'a eu', 'auras', 'On écrit « tu as eu » : « as » va avec « tu ».'],
  ['Mina … un livre pour son anniversaire.', 'avoir', 'a eu', 'as eu', 'avait', 'Mina, c’est « elle » : elle a eu un livre.'],
  ['Nous … une idée pour le spectacle.', 'avoir', 'avons eu', 'avons avoir', 'avez eu', '« Avons eu » se construit avec « avons » suivi de « eu ».'],
  ['Vous … un bon goûter.', 'avoir', 'avez eu', 'avez eus', 'avons eu', 'On écrit « vous avez eu », avec « avez » puis « eu » sans s ici.'],
  ['Les élèves … du temps pour finir.', 'avoir', 'ont eu', 'a eu', 'auront', 'Les élèves, ce sont « ils » : ils ont eu.'],
  ['Hier, j’… avec la classe.', 'chanter', 'ai chanté', 'ai chanter', 'avais chanté', 'Après « ai », écris « chanté », avec é à la fin.'],
  ['Samedi, vous … au parc.', 'jouer', 'avez joué', 'avons joué', 'jouerez', 'Au passé composé, « vous avez joué » s’écrit en deux mots après « vous ».'],
  ['Hier, les deux filles … dans la cour.', 'danser', 'ont dansé', 'a dansé', 'ont danser', 'Les deux filles, ce sont « elles » : elles ont dansé.'],
  ['Hier, Paul … à l’heure.', 'arriver', 'est arrivé', 'a arrivé', 'arrivait', 'Pour « arriver », on utilise ici être : Paul est arrivé.'],
  ['Lina … de sa chaise.', 'tomber', 'est tombée', 'a tombé', 'est tombé', 'Pour « tomber », on utilise ici être : Lina est tombée. Avec être, on ajoute ici un e car Lina est une fille.'],
  ['Nous … par le chemin du parc.', 'marcher', 'avons marché', 'sommes marché', 'marchons', 'Le passé composé de « marcher » se construit avec avoir : nous avons marché.'],
];

function forms(rows, tense) {
  return rows.map(([text, verb, right, first, second, explain]) =>
    question(`Complète ${tense} avec le verbe <b>${verb}</b>.<br>« ${text} »`,
      silent(right), [silent(first), silent(second)], explain));
}

const verbParts = [
  ['Quel est l’infinitif du verbe en gras ?', 'Nina <b>dessine</b> un arbre.', 'dessiner', 'dessin', 'dessine', 'On peut dire « Nina va dessiner ». « Dessiner » est l’infinitif.'],
  ['Quel est l’infinitif du verbe en gras ?', 'Nous <b>chantons</b> ensemble.', 'chanter', 'chanteur', 'chantons', 'On peut dire « nous allons chanter ». « Chanter » est l’infinitif.'],
  ['Quel est l’infinitif du verbe en gras ?', 'Les chats <b>jouaient</b> dans la cour.', 'jouer', 'jouent', 'jeu', 'On dit « les chats aiment jouer ». « Jouer » est l’infinitif.'],
  ['Quel est l’infinitif du verbe en gras ?', 'Elles <b>sont</b> dans la cour.', 'être', 'sont', 'avoir', 'On peut dire « elles vont être dans la cour ». « Être » est l’infinitif.'],
  ['Quel est l’infinitif du verbe en gras ?', 'Vous <b>avez</b> des crayons.', 'avoir', 'avez', 'être', 'On peut dire « vous allez avoir des crayons ». « Avoir » est l’infinitif.'],
  ['Quel est le radical commun à ces trois formes ?', 'je chante · tu chantes · nous chantons', 'chant', 'chante', 'ons', 'Le début « chant » reste le même. C’est le radical.'],
  ['Quel est le radical commun à ces trois formes ?', 'je parle · tu parles · vous parlez', 'parl', 'parle', 'ez', 'Le début « parl » reste le même dans les trois formes.'],
  ['Quel est le radical commun à ces trois formes ?', 'je joue · nous jouons · elles jouent', 'jou', 'joue', 'ent', '« Jou » reste le même. « e », « ons » et « ent » sont les terminaisons.'],
  ['Quel est le radical commun à ces trois formes ?', 'il marche · vous marchez · elles marchaient', 'march', 'marche', 'aient', 'Le morceau « march » reste le même quand le verbe change.'],
  ['Quel est le radical commun à ces trois formes ?', 'elle danse · nous dansons · vous dansiez', 'dans', 'danse', 'iez', 'Le début « dans » est commun aux trois formes.'],
  ['Remplace « je » par « nous ». Quelle terminaison faut-il ajouter ?', 'Je chante. → Nous chant…', 'ons', 'ez', 'ont', 'Avec « nous » au présent, on écrit chant + ons. Ne confonds pas -ons avec -ont.'],
  ['Remplace « nous » par « vous » sans changer le temps.', 'Nous parlons. → Vous parl…', 'ez', 'ons', 'iez', 'Avec « vous » au présent, on écrit parl + ez. -iez conviendrait à l’imparfait : vous parliez.'],
  ['Remplace « elle » par « elles » sans changer le temps.', 'Elle joue. → Elles jou…', 'ent', 'e', 'es', 'Avec « elles » au présent, on écrit jou + ent : on n’entend pas le changement, mais on le voit à l’écrit.'],
  ['Remplace « je » par « tu » sans changer le temps.', 'Je lave. → Tu lav…', 'es', 'e', 'ent', 'Avec « tu » au présent, on écrit lav + es. Le s ne s’entend pas à la fin de « laves ».'],
  ['Remplace « tu » par « il » sans changer le temps.', 'Tu marchais. → Il march…', 'ait', 'ais', 'aient', 'À l’imparfait, -ais va avec « tu », -ait avec « il » et -aient avec « ils ». On peut entendre le même son dans les trois cas.'],
].map(([ask, text, right, first, second, explain]) =>
  question(`${ask}<br>${silent(`« ${text} »`)}`, silent(right), [silent(first), silent(second)], explain));

const dictation = [
  ['Le chat boit du [lait].', 'Une vache en donne.', ['lai', 'lé'], 'Le mot « lait » finit par un t muet, qu’on entend dans « laitage ».'],
  ['Les enfants sont dans la [cour].', 'C’est l’endroit où l’on joue à la récréation.', ['cou', 'cours'], 'On écrit « cour » sans s quand c’est la cour de l’école.'],
  ['Le bébé veut [encore] un câlin.', 'Cela veut dire « une fois de plus ».', ['ancore', 'encor'], '« Encore » commence par en et finit par e.'],
  ['Le chat dort [sous] la chaise.', 'Il est en dessous de la chaise.', ['sou', 'sour'], '« Sous » se termine par un s qu’on ne prononce pas ici.'],
  ['Elle prend [toujours] son sac.', 'Elle le prend à chaque fois, sans exception.', ['toujour', 'tujours'], 'On retrouve « jours » dans « toujours », avec le s final.'],
  ['Nous irons au parc [demain].', 'C’est le jour qui vient après aujourd’hui.', ['demin', 'deman'], '« Demain » se termine comme « main ».'],
  ['Je me lave les mains [avant] de manger.', 'Le mot qu’on cherche est le contraire d’« après ».', ['avan', 'avent'], '« Avant » s’écrit avec an et un t muet.'],
  ['Léo pose son sac [dans] le coffre.', 'Le sac va à l’intérieur du coffre.', ['dan', 'd’en'], 'Ici, « dans » indique le lieu et se termine par un s. « D’en » s’emploie autrement, comme dans « j’essaie d’en prendre ».'],
  ['La souris mange un [fromage].', 'On le fabrique avec du lait, comme le camembert.', ['fromaje', 'fromaj'], 'À la fin de « fromage », ge donne le son de « village ».'],
  ['Le poisson nage dans la [mare].', 'C’est une petite étendue d’eau qui ne coule pas.', ['mar', 'marre'], '« Mare » s’écrit avec un seul r.'],
  ['Jade regarde les [étoiles].', 'Ce sont les petits points qui brillent dans le ciel la nuit.', ['etoiles', 'étoile'], 'On écrit « étoiles » avec é et un s, car il y en a plusieurs.'],
  ['La fourmi porte une [graine].', 'C’est ce que l’on sème pour faire pousser une plante.', ['grène', 'grenne'], 'Le son de « laine » s’écrit aussi ai dans « graine ».'],
  ['Il pose un bol sur la [table].', 'On y pose les assiettes pour manger.', ['tabl', 'tabe'], 'On écrit « table », avec un l suivi d’un e.'],
  ['Au zoo, Inès voit une [girafe].', 'C’est l’animal au très long cou et au pelage tacheté.', ['jirafe', 'giraf'], 'Devant i, le g de « girafe » se lit comme le j de « jardin ». Le mot finit par e.'],
  ['La poule boit de l’[eau].', 'La poule boit le même liquide que celui d’une rivière.', ['o', 'au'], 'Ici, le son o s’écrit avec les trois lettres eau.'],
].map(([text, hint, wrong, explain]) => ({ text, hint, wrong, explain }));

const compoundTiles = compoundPast.map(([text, verb, answer, first, second, explain]) => ({
  prompt: `Construis le verbe « ${verb} » au passé composé.<br>« ${text} »`,
  answer,
  extra: [...new Set(`${first} ${second}`.split(' '))].filter(word => !answer.split(' ').includes(word)),
  explain,
}));

const verbs = chapter('verbes', 6, 'Écrire les verbes et les mots', 'pen', [
  lesson('verbes-present', 'Les verbes au présent', 'clock', 'quiz', { questions: forms(present, 'au présent'), count: 6 }),
  lesson('verbes-imparfait', 'Les verbes à l’imparfait', 'clock', 'quiz', { questions: forms(imperfect, 'à l’imparfait'), count: 6 }),
  lesson('verbes-futur', 'Les verbes au futur', 'clock', 'quiz', { questions: forms(future, 'au futur'), count: 6 }),
  lesson('verbes-passe-compose', 'Les verbes au passé composé', 'clock', 'quiz', { questions: forms(compoundPast, 'au passé composé'), count: 6 }),
  lesson('verbes-parties', 'Infinitif, radical et terminaison', 'chapters', 'quiz', { questions: verbParts, count: 6 }),
  lesson('verbes-dictee', 'Dictée : un mot à la fois', 'sound', 'dictee', { items: dictation, lang: 'fr-FR', count: 5 }),
]);

export default {
  ...verbs,
  lessons: verbs.lessons.map(entry => entry.id === 'ce1-f-verbes-passe-compose'
    ? { ...entry, engine: 'mix', params: { parts: [
      { engine: 'builder', params: { items: compoundTiles, count: 3 } },
      { engine: entry.engine, params: entry.params },
    ] } }
    : entry),
};
