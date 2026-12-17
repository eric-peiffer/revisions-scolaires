import { chapter, lesson, question } from '../outils.js';

const questions = [
  question('Quel nombre est le plus grand ?', '−2,5', ['−5,2', '−2,9', '−3'],
    'Sur la droite graduée, −2,5 est le plus à droite. Entre deux négatifs, le plus proche de 0 est le plus grand.'),
  question('Il fait −3 °C. La température baisse de 5 °C. Quelle est la nouvelle température ?', '−8 °C', ['−2 °C', '+2 °C', '+8 °C'],
    'Une baisse de 5 correspond à ajouter −5 : −3 + (−5) = −8.'),
  {
    kind: 'num', prompt: 'Calcule : −4 − (−7).', answer: 3,
    explain: 'Soustraire un nombre revient à ajouter son opposé : −4 − (−7) = −4 + 7 = 3.',
  },
  question('Quel nombre peut-on écrire sous la forme 15/20 ?', '3/4', ['1/4', '3/5', '5/6'],
    'Diviser le numérateur et le dénominateur par le même nombre non nul ne change pas la fraction : 15 ÷ 5 = 3 et 20 ÷ 5 = 4.'),
  question('Calcule : 5/6 − 1/3.', '1/2', ['2/3', '4/9', '5/9'],
    'On écrit 1/3 = 2/6. La différence vaut 3/6, soit 1/2.'),
  question('Calcule : 1/4 + 2/3.', '11/12', ['3/7', '3/12', '7/12'],
    'On exprime les deux fractions en douzièmes : 3/12 + 8/12 = 11/12.'),
  {
    kind: 'num', prompt: 'Parmi 30 élèves, les 2/5 viennent à vélo. Combien d’élèves cela fait-il ?', answer: 12,
    explain: 'Un cinquième de 30, c’est 30 ÷ 5 = 6. Deux cinquièmes font donc 2 × 6 = 12.',
  },
  {
    kind: 'num', prompt: 'Que vaut 4³ ?', answer: 64,
    explain: 'Le cube de 4 est le produit de trois facteurs égaux à 4 : 4 × 4 × 4 = 64.',
  },
  question('Que vaut 6² + 2 ?', '38', ['14', '40', '64'],
    'On calcule d’abord le carré : 6² = 6 × 6 = 36. Puis on ajoute 2.'),
  question('Que vaut 3x + 4 lorsque x = −2 ?', '−2', ['10', '−10', '5'],
    '3x signifie 3 × x. Avec x = −2, cela donne 3 × (−2) + 4 = −6 + 4 = −2.'),
  question('Un rectangle mesure x cm de large et 7 cm de long. Quelle expression donne son périmètre en cm ?', '2x + 14', ['7x', '2x + 7', 'x + 14'],
    'On compte deux largeurs et deux longueurs : x + x + 7 + 7 = 2x + 14.'),
  question('Quel nombre vérifie l’égalité 2x + 1 = 9 ?', '4', ['5', '8', '9'],
    'Pour x = 4, le membre de gauche vaut 2 × 4 + 1 = 9, comme celui de droite.'),
];

const bins = [
  { id: 'negative', label: 'Strictement négatif' },
  { id: 'zero', label: 'Égal à zéro' },
  { id: 'positive', label: 'Strictement positif' },
];

const items = [
  { label: '−7 + 3', bin: 'negative', explain: 'On part de −7 et on avance de 3 vers la droite : on arrive à −4.' },
  { label: '−2 + (−5)', bin: 'negative', explain: 'Ajouter −5 revient à reculer de 5 : −2 − 5 = −7.' },
  { label: '3 − 4,5', bin: 'negative', explain: 'En retirant 4,5 à 3, on passe 0 et il reste 1,5 à retirer : le résultat est −1,5.' },
  { label: '1/5 − 3/5', bin: 'negative', explain: 'Les dénominateurs sont égaux : on obtient (1 − 3)/5 = −2/5.' },
  { label: '−4,5 + 4,5', bin: 'zero', explain: 'Deux nombres opposés ont pour somme 0.' },
  { label: '−8 − (−8)', bin: 'zero', explain: 'On retire un nombre à lui-même : le résultat est 0.' },
  { label: '1/2 − 2/4', bin: 'zero', explain: 'Les deux fractions sont égales : 1/2 = 2/4.' },
  { label: '−3 − (−9)', bin: 'positive', explain: 'Soustraire −9, c’est ajouter 9 : −3 + 9 = 6.' },
  { label: '3² − 5', bin: 'positive', explain: 'On calcule 3² = 9 avant la soustraction. 9 − 5 = 4.' },
  { label: '5/8 − 1/2', bin: 'positive', explain: 'La moitié vaut 4/8. Il reste 5/8 − 4/8 = 1/8.' },
];

export default chapter('maths', 'maths-nombres', 'Nombres et calculs', 'Nombres', [
  lesson('maths-nombres-calculs', 'Relatifs, fractions et expressions', 'calculator', 'quiz', { questions, count: 8 }),
  lesson('maths-nombres-signes', 'Quel signe a le résultat ?', 'chapters', 'sort', {
    prompt: 'Classe chaque calcul selon le signe de son résultat.',
    recallPrompt: 'Quel est le signe du résultat de ce calcul ?',
    bins,
    items,
    perRound: 7,
  }),
], 'Comparer et calculer avec des nombres relatifs et des fractions ; utiliser carrés, cubes et expressions littérales.');
