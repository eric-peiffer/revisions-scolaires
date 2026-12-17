// Saved reviews contain complete question snapshots, including the original answer.
const obsoletePrompts = new Set([
  'Which club can lend you materials?',
  'Que peut-on dire de l’Angleterre et du Royaume-Uni ?',
  '¿Qué pinta Frida en un autorretrato?',
  'Que laisse entrevoir la dernière phrase ?',
  'Qui donne l’ordre d’apporter des pantoufles dans la phrase citée ?',
  'Que révèle le dénouement sur les accusations du loup ?',
  'Quel document permet de savoir à quelle heure le bus arrive ?',
  'Quel mot complète « Il nourrit les oiseaux tous les … » ?',
  'Quel est le type de « Pourquoi le batelier hésite-t-il ? » ?',
  'Dans « Nous rentrons parce que la nuit tombe », quelle proposition exprime la cause ?',
  '« Au bout du chemin surgissent trois silhouettes. »<br>Choisis tout le groupe sujet de « surgissent ».',
  'Quel décor témoigne d’un apport byzantin ?',
  'Quel type de relation le texte met-il en évidence ?',
  'Qu’est-ce qui organise le quotidien des moines ?',
  'Quelle mesure agit directement sur l’accès des familles les plus pauvres ?',
  'Quelle est l’origine du risque étudié ?',
  'Pourquoi la phrase sur la robotique est-elle un stéréotype ?',
  'Pourquoi la famille garde-t-elle ses courriels ?',
  'À quel risque ce dispositif répond-il principalement ?',
  'Deux droites parallèles sont coupées par une sécante. Un angle mesure 65°. Combien mesure l’angle alterne-interne qui lui correspond ?',
  'Quel type de figure forme la surface latérale d’un cylindre droit dans son patron ?',
  'En ajoutant une mesure de 12 °C le samedi, que devient la moyenne de la série ?',
  'On exprime le périmètre d’un carré en fonction de la longueur de son côté. Quelle est la donnée de départ ?',
  'Que change ce script où « Dire compteur » est placé après la boucle ?',
  'On veut dire « Salut ! » au clic sur le drapeau, sans attendre une autre action. Quel bloc doit commencer le script ?',
  'Le lutin doit attendre une seconde à chaque arrêt. Quel bloc manque après « avancer de 5 pas », à l’intérieur de la boucle ?',
  'Le volume est-il conservé lui aussi ?',
  'La lampe du circuit ci-dessous est éteinte. Que faut-il faire pour l’allumer ?',
  'Deux lampes sont branchées en dérivation, une sur chaque branche. Que se passe-t-il si on dévisse l’une ?',
  'Quel signal transmet l’information « porte fermée » lorsque seul un voyant rouge s’allume ?',
  'À secousses comparables, quelle commune risque le plus de dégâts ?',
  'Une chauve-souris et une souris ont des poils ; un pigeon a des plumes. Quel caractère rapproche ici souris et chauve-souris ?',
  'Comment évolue la fréquence respiratoire de cette personne ?',
  'Quel est le rôle du tube avec de l’eau seule ?',
  'Dans quel organe la plupart des nutriments passent-ils dans le sang ?',
  'Quelle mesure permet de comparer la durée réelle du trajet en bus et à vélo ?',
  'Si l’utilisateur a seulement besoin du total de pas, quel réglage limite les données collectées ?',
  'Quelle est la sortie visible du système pour l’usager ?',
  'Que permet surtout la maquette à interrupteurs et voyant ?',
  'Réservoir plein, mesure 31 : quelle réponse doit donner le prototype ?',
  'Un groupe colle du papier de verre autour d’une forme douce et arrondie. Qu’est-il le plus pertinent de comparer ?',
  'Une sculpture faite de fils projette une ombre très lisible quand la lampe vient de côté. Tu veux garder cette ombre à l’exposition. Que faut-il tester ?',
  'Dans deux versions d’une chanson, la même mélodie est jouée au même tempo : d’abord par une flûte, puis par un violoncelle. Quel critère permet de comparer la couleur des sons ?',
  'On entend un motif qui revient régulièrement à la basse, pendant que la mélodie change. Que faut-il suivre pour repérer l’ostinato ?',
  'Pour une création de quatre temps, un groupe répète « frappe, frappe, pause, frappe ». Comment inventer une réponse distincte qui garde la même pulsation ?',
  'Une scène est racontée au public quelques instants avant d’être jouée en musique. Quelle question permet de comparer les deux versions ?',
  'Au saut en longueur, le protocole de classe mesure les essais valides de la ligne d’appel à la trace la plus proche de cette ligne. Quels points doit utiliser l’observateur ?',
  'Ton groupe ne reconnaît plus les repères du terrain. Le protocole de la séance prévoit de s’arrêter et de prévenir l’enseignant par le moyen convenu. Que fais-tu ?',
  'Quel terme décrit les gestes du début, réalisés ensemble ?',
  'Quel relevé aide à vérifier si le nouveau placement facilite la circulation du ballon ?',
]);

const obsoleteAdaptations = [
  / : dans quelle catégorie \?$/,
  /<br>Quelle étape vient juste <b>après<\/b> :/,
  /<span class="muted">Quelle phrase est correcte \?<\/span>$/,
  /^Quelle carte va avec :/,
  / — que désigne le repère <b>[1-3]<\/b> \?$/,
  /^(À quelle heure se lève ton correspondant|À quelle heure prend-il son petit déjeuner|Comment va-t-il à l’école) \?<br>/,
];

export function removeOutdatedFifthGradeReviews(review) {
  return review.filter((question) => {
    if (question.level !== '5e') return true;
    if (question.lessonId && !String(question.lessonId).startsWith('5e-')) return true;
    const prompt = String(question.prompt);
    const docQuestion = prompt.split('<div class="doc-q">')[1]?.replace(/<\/div>$/, '');
    if (obsoletePrompts.has(docQuestion ?? prompt)) return false;
    return !obsoleteAdaptations.some((pattern) => pattern.test(prompt));
  });
}
