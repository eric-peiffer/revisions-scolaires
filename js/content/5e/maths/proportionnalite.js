import { chapter, lesson, question } from '../outils.js';

const tableau = `<table class="ptable">
  <tr><th scope="row">Farine (g)</th><td>200</td><td>300</td><td>500</td></tr>
  <tr><th scope="row">Sucre (g)</th><td>80</td><td>120</td><td>?</td></tr>
</table>`;

const graphique = `<svg class="fig" viewBox="0 0 270 215" role="img"
    aria-label="Le graphique représente la masse en kilogrammes en abscisse et le prix en euros en ordonnée. La droite passe par les points (0 ; 0), (1 ; 2), (2 ; 4), (3 ; 6) et (4 ; 8)."
    xmlns="http://www.w3.org/2000/svg">
  <rect width="270" height="215" fill="white"/>
  <path d="M45 42H205 M45 74H205 M45 106H205 M45 138H205 M85 42V170 M125 42V170 M165 42V170 M205 42V170"
    stroke="#b2bec3" fill="none"/>
  <path d="M45 170H233 l-6 -4 m6 4 l-6 4 M45 170V29 l-4 6 m4 -6 l4 6"
    stroke="#262238" stroke-width="1.5" fill="none"/>
  <path d="M45 170L205 42" stroke="#075985" stroke-width="2.5"/>
  <g fill="#075985">
    <circle cx="45" cy="170" r="3.5"/><circle cx="85" cy="138" r="3.5"/><circle cx="125" cy="106" r="3.5"/>
    <circle cx="165" cy="74" r="3.5"/><circle cx="205" cy="42" r="3.5"/>
  </g>
  <g fill="#262238" font-size="12">
    <text x="17" y="22">Prix (€)</text><text x="185" y="204">Masse (kg)</text>
    <text x="33" y="184">0</text><text x="82" y="184">1</text><text x="122" y="184">2</text>
    <text x="162" y="184">3</text><text x="202" y="184">4</text>
    <text x="32" y="142">2</text><text x="32" y="110">4</text><text x="32" y="78">6</text><text x="32" y="46">8</text>
  </g>
</svg>`;

const questions = [
  question('La recette garde les mêmes proportions. Quelle masse de sucre complète le tableau ?', '200 g', ['160 g', '250 g', '380 g'],
    '500 g = 200 g + 300 g. On additionne donc les masses de sucre correspondantes : 80 g + 120 g = 200 g.', tableau),
  question('Dans cette recette, par quel nombre multiplie-t-on la masse de farine pour obtenir la masse de sucre ?', '0,4', ['2,5', '0,6', '1,5'],
    'Le coefficient se calcule dans le sens farine → sucre : 80 ÷ 200 = 0,4. On retrouve le même coefficient avec 120 ÷ 300.', tableau),
  question('Sur ce graphique, quel prix correspond à une masse de 3 kg ?', '6 €', ['3 €', '4 €', '8 €'],
    'Depuis 3 sur l’axe horizontal, monte jusqu’au point de la droite, puis lis 6 sur l’axe vertical.', graphique),
  question('Quel indice graphique montre que le prix est proportionnel à la masse ?', 'C’est une droite qui passe par l’origine.', ['Le prix augmente.', 'La masse et le prix ont des unités différentes.', 'Le point pour 4 kg est le plus haut.'],
    'La droite passe par l’origine. Ici, on retrouve le même rapport pour toute masse non nulle : 2 ÷ 1 = 4 ÷ 2 = 6 ÷ 3 = 8 ÷ 4, soit 2 € par kilogramme.', graphique),
  question('Un casque à 50 € est soldé à −20 %. Quel est son nouveau prix ?', '40 €', ['10 €', '30 €', '48 €'],
    'La remise est de 20/100 × 50 € = 10 €. Le prix payé vaut 50 € − 10 € = 40 €.'),
  question('Sur 80 votants, 12 choisissent le projet A. Quel pourcentage des votants cela représente-t-il ?', '15 %', ['12 %', '8 %', '20 %'],
    'La part vaut 12/80 = 0,15, soit 15 sur 100 : 15 %.'),
  question('Sur une carte à l’échelle 1 : 25 000, un chemin mesure 4 cm. Quelle est sa longueur réelle ?', '1 km', ['100 m', '4 km', '25 km'],
    '1 cm représente 25 000 cm, soit 250 m. Alors 4 cm représentent 4 × 250 m = 1 000 m, soit 1 km.'),
  question('La distance réelle entre deux points est de 300 m. Combien mesure-t-elle sur un plan à l’échelle 1 : 5 000 ?', '6 cm', ['0,6 cm', '15 cm', '60 cm'],
    '1 cm sur le plan représente 5 000 cm, soit 50 m en réalité. 300 ÷ 50 = 6 : la distance sur le plan vaut 6 cm.'),
  question('Un club demande 4 € d’inscription puis 3 € par séance. Quelle expression donne le prix à payer en fonction du nombre n de séances ?', '4 + 3n', ['7n', '3 + 4n', '3n'],
    'La part fixe est 4 € et la part qui dépend du nombre n de séances est 3n € : on additionne les deux.'),
  question('Un carré a un côté de longueur c cm. Quel calcul donne son périmètre en centimètres ?', '4 × c', ['c × c', '2 × c', 'c + 4'],
    'Le contour du carré comporte quatre côtés de longueur c : c + c + c + c = 4 × c. Le produit c × c donne son aire en cm².'),
  question('Une cuve contient 10 L au départ. On y ajoute 5 L chaque minute. Combien contient-elle au bout de 3 minutes ?', '25 L', ['15 L', '30 L', '45 L'],
    'Le volume dépend du temps : après t minutes, il vaut 10 + 5t litres. Ici : 10 + 5 × 3 = 25.'),
];

const bins = [
  { id: 'proportional', label: 'Proportionnelles' },
  { id: 'not-proportional', label: 'Non proportionnelles' },
];

const items = [
  { label: 'Nombre d’entrées et prix total : chaque entrée coûte 4 €, sans frais fixes.', bin: 'proportional', explain: 'Le prix s’obtient en multipliant le nombre d’entrées par 4. Le coefficient est constant.' },
  { label: 'Durée d’un trajet et distance parcourue à vitesse constante.', bin: 'proportional', explain: 'À vitesse constante, doubler la durée double la distance. La vitesse est le coefficient de proportionnalité dans les unités choisies.' },
  { label: 'Longueur du côté et périmètre d’un carré.', bin: 'proportional', explain: 'Le périmètre est toujours 4 fois la longueur du côté.' },
  { label: 'Longueur sur un plan à l’échelle 1 : 100 et longueur réelle.', bin: 'proportional', explain: 'En gardant la même unité de longueur, on multiplie par 100 pour passer du plan à la réalité.' },
  { label: 'Quantités de lait et de farine quand on multiplie toutes les quantités d’une recette par le même nombre.', bin: 'proportional', explain: 'Le rapport entre les deux quantités reste le même quand on double ou réduit la recette.' },
  { label: 'Nombre de kilomètres à vélo et prix : 2 € au départ, puis 1 € par kilomètre.', bin: 'not-proportional', explain: 'Le coût à 0 km est déjà de 2 €. Le prix total ne peut pas être un simple multiple du nombre de kilomètres.' },
  { label: 'Longueur du côté et aire d’un carré.', bin: 'not-proportional', explain: 'Quand le côté double, l’aire est multipliée par 4. Ainsi, doubler une grandeur ne double pas l’autre.' },
  { label: 'Nombre de stylos et prix total : 1 € pour un stylo, 1,50 € pour deux.', bin: 'not-proportional', explain: 'Deux stylos devraient coûter 2 € si le prix était proportionnel au nombre de stylos.' },
  { label: 'Hauteur du petit frère de Léa : 1 m à 3 ans puis 1,20 m à 6 ans. Âge et hauteur.', bin: 'not-proportional', explain: 'L’âge double de 3 à 6 ans, mais la hauteur ne double pas : elle ne passe pas à 2 m.' },
  { label: 'Masse d’oranges et prix du lot : 3 € pour 1 kg, 5 € pour 2 kg.', bin: 'not-proportional', explain: 'Un prix proportionnel serait de 6 € pour 2 kg. Ici, le prix au kilo change.' },
];

export default chapter('maths', 'maths-proportionnalite', 'Proportionnalité et fonctions', 'Proportionnalité', [
  lesson('maths-proportionnalite-representations', 'Tableaux, graphiques et problèmes', 'chart', 'quiz', { questions, count: 8 }),
  lesson('maths-proportionnalite-reconnaitre', 'Est-ce proportionnel ?', 'chapters', 'sort', {
    prompt: 'Les deux grandeurs de chaque carte sont-elles proportionnelles ?',
    recallPrompt: 'Les deux grandeurs de cette situation sont-elles proportionnelles ?',
    bins,
    items,
    perRound: 7,
  }),
], 'Reconnaître la proportionnalité, utiliser pourcentages et échelles, lire un tableau ou un graphique, exprimer une grandeur en fonction d’une autre.');
