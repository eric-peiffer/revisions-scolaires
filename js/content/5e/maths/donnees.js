import { chapter, lesson, question } from '../outils.js';

const docs = [
  {
    title: 'Les trajets vers le collège',
    text: `<p>Chaque élève de la classe a indiqué un seul moyen de transport.</p>
      <table class="ptable">
        <tr><th scope="row">Transport</th><th scope="col">Marche</th><th scope="col">Bus</th><th scope="col">Vélo</th></tr>
        <tr><th scope="row">Effectif</th><td>12</td><td>8</td><td>5</td></tr>
      </table>`,
    questions: [
      question('Quel est l’effectif total ?', '25', ['12', '20', '3'],
        'Chaque élève est compté une seule fois. On additionne les trois effectifs : 12 + 8 + 5 = 25.'),
      question('Quelle est la fréquence des trajets à vélo ?', '20 %', ['5 %', '25 %', '80 %'],
        'Il y a 5 cyclistes sur 25 élèves : 5 ÷ 25 = 0,20, soit 20 %.'),
      question('Quel est l’effectif des élèves qui ne prennent pas le bus ?', '17', ['8', '13', '20'],
        'On peut additionner les marcheurs et les cyclistes, 12 + 5, ou retirer les 8 usagers du bus à l’effectif total de 25.'),
      question('Quelle est la fréquence des trajets en bus sous forme de fraction ?', '8/25', ['8/12', '25/8', '8/17'],
        'La fréquence est l’effectif du groupe divisé par l’effectif total : ici, 8 élèves sur 25.'),
    ],
  },
  {
    title: 'Des mesures de température',
    text: '<p>À midi, une station relève 8 °C lundi, 12 °C mardi, 10 °C mercredi, 16 °C jeudi et 14 °C vendredi.</p>',
    questions: [
      question('Quelle est la moyenne des cinq températures ?', '12 °C', ['10 °C', '14 °C', '60 °C'],
        'La somme vaut 60 °C. On partage cette somme en cinq parts égales : 60 ÷ 5 = 12 °C.'),
      question('Quelle température a été mesurée le jour le plus chaud ?', '16 °C', ['8 °C', '12 °C', '14 °C'],
        '16 °C est la plus grande mesure de la série. Elle a été relevée jeudi.'),
      question('Combien de jours la mesure est-elle strictement supérieure à 12 °C ?', '2', ['1', '3', '4'],
        'Seuls jeudi (16 °C) et vendredi (14 °C) dépassent 12 °C. Mardi vaut exactement 12 °C et ne compte pas.'),
      question('En ajoutant une mesure de 12 °C le samedi, que devient la moyenne de la série ?', 'Elle reste à 12 °C.', ['Elle augmente.', 'Elle diminue.'],
        'La nouvelle mesure est égale à la moyenne initiale. La somme devient 72 °C et 72 ÷ 6 vaut encore 12 °C.'),
    ],
  },
  {
    title: 'Un tirage dans un sac',
    text: '<p>Un sac contient 4 jetons rouges, 3 bleus et 1 jaune. Les jetons sont identiques au toucher. On mélange et on tire un jeton au hasard.</p>',
    questions: [
      question('Quelle est la probabilité de tirer un jeton bleu ?', '3/8', ['1/3', '3/5', '5/8'],
        'Les 8 jetons sont équiprobables. Parmi eux, seuls les 3 bleus réalisent l’événement.'),
      question('Quelle est la probabilité de ne pas tirer un jeton rouge ?', '1/2', ['1/3', '1/8', '3/8'],
        'Les jetons bleus et jaunes sont favorables : 3 + 1 = 4 jetons sur 8, soit 1/2.'),
      question('Quelle couleur a le moins de chances d’être tirée parmi les couleurs présentes ?', 'Jaune', ['Rouge', 'Bleu', 'Les trois se valent'],
        'Un seul jeton jaune est présent, contre trois bleus et quatre rouges. Les couleurs ne sont pas équiprobables.'),
      question('Pour une nouvelle expérience, on retire le jeton jaune avant de tirer. Quelle est alors la probabilité de tirer un jeton rouge ?', '4/7', ['4/8', '3/7', '1/4'],
        'Le nombre de jetons rouges reste 4, mais il n’y a plus que 7 jetons possibles.'),
    ],
  },
];

const bins = [
  { id: 'certain', label: 'Certain (probabilité 1)' },
  { id: 'possible', label: 'Possible mais non certain' },
  { id: 'impossible', label: 'Impossible (probabilité 0)' },
];

const items = [
  { label: 'Dé ordinaire à six faces : obtenir un nombre inférieur à 7.', bin: 'certain', explain: 'Toutes les faces numérotées de 1 à 6 conviennent.' },
  { label: 'Dé ordinaire à six faces : obtenir un nombre pair.', bin: 'possible', explain: 'Les résultats 2, 4 et 6 conviennent ; les résultats 1, 3 et 5 ne conviennent pas.' },
  { label: 'Dé ordinaire à six faces : obtenir un nombre négatif.', bin: 'impossible', explain: 'Aucune des faces numérotées de 1 à 6 ne porte un nombre négatif.' },
  { label: 'Dé ordinaire à six faces : obtenir exactement 6.', bin: 'possible', explain: 'Une seule face convient parmi les six. Le résultat 6 peut sortir, sans que ce soit garanti.' },
  { label: 'Roue avec des secteurs rouges et bleus seulement : tomber sur du vert.', bin: 'impossible', explain: 'La roue ne possède aucun secteur vert.' },
  { label: 'Roue avec des secteurs rouges et jaunes seulement : tomber sur du rouge ou du jaune.', bin: 'certain', explain: 'Les deux couleurs citées couvrent tous les secteurs.' },
  { label: 'Roue avec un secteur blanc et trois secteurs noirs : tomber sur le blanc.', bin: 'possible', explain: 'On peut atteindre le secteur blanc, mais aussi un secteur noir.' },
  { label: 'Un jeton tiré parmi trois jetons bleus : ne pas obtenir de jeton rouge.', bin: 'certain', explain: 'Quel que soit le jeton tiré, il est bleu, donc pas rouge.' },
  { label: 'Un jeton tiré parmi deux jetons bleus et un rouge : tirer un jeton rouge.', bin: 'possible', explain: 'Le jeton rouge peut être tiré, mais il existe aussi deux issues bleues.' },
  { label: 'Un billet tiré parmi des billets numérotés de 20 à 40 : tirer le numéro 19.', bin: 'impossible', explain: 'La numérotation commence à 20, donc il n’y a pas de billet 19.' },
];

export default chapter('maths', 'maths-donnees', 'Données et probabilités', 'Données', [
  lesson('maths-donnees-documents', 'Lire des données et calculer', 'chart', 'doc', { docs, count: 3 }),
  lesson('maths-donnees-hasard', 'Certain ou impossible ?', 'target', 'sort', {
    prompt: 'Classe les événements selon leurs chances de se produire.',
    recallPrompt: 'Cet événement est-il certain, possible mais non certain, ou impossible ?',
    bins,
    items,
    perRound: 7,
  }),
], 'Calculer des effectifs, des fréquences, une moyenne simple et des probabilités dans des situations familières.');
