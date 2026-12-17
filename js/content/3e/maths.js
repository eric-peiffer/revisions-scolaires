import { chapter, document, order, question as q, quiz } from './outils.js';
import { algorithmesLessons, fonctionsLessons, geometrieLessons } from './maths-interactif.js';

const maths = (id, title, short, detail, activities) => chapter('maths', `maths-${id}`, title, short, detail, activities);
const num = (prompt, answer, explain) => ({ kind: 'num', prompt, answer, explain });
const graph = `<svg viewBox="0 0 260 172" width="260" height="172" style="max-width:100%;height:auto" role="img"
    aria-label="Droite passant par les points (0 ; moins 1), (1 ; 0), (2 ; 1), (3 ; 2), (4 ; 3) et (5 ; 4).">
  <path d="M37 9H229M37 34H229M37 59H229M37 84H229M37 134H229M37 159H229
    M37 9V159M101 9V159M133 9V159M165 9V159M197 9V159M229 9V159" stroke="currentColor" opacity=".25" fill="none"/>
  <path d="M37 109H242l-6-4m6 4-6 4M69 159V4l-4 6m4-6 4 6" stroke="currentColor" fill="none"/>
  <path d="M37 159L229 9" stroke="currentColor" stroke-width="3" fill="none"/>
  <g fill="currentColor" font-size="12" font-family="sans-serif" aria-hidden="true">
    <text x="247" y="113">x</text><text x="76" y="13">y</text><text x="57" y="122">0</text>
    <text x="99" y="123">1</text><text x="131" y="123">2</text><text x="163" y="123">3</text>
    <text x="195" y="123">4</text><text x="227" y="123">5</text>
    <text x="53" y="163">−2</text><text x="53" y="138">−1</text><text x="57" y="88">1</text>
    <text x="57" y="63">2</text><text x="57" y="38">3</text><text x="57" y="13">4</text>
  </g>
</svg>`;

export default [
  maths('nombres', 'Divisibilité, fractions et puissances', 'Nombres',
    'Décompose les entiers en facteurs premiers pour comparer leurs diviseurs. Dans une écriture scientifique, le nombre qui multiplie la puissance de dix est compris entre 1 inclus et 10 exclu pour une grandeur positive.', [
      quiz('maths-nombres-calcul', 'Automatismes sur les nombres', [
        q('Décompose 84 en facteurs premiers.', '2² × 3 × 7', ['2 × 3 × 7', '2² × 21', '2³ × 3 × 7'], '84 = 4 × 21. Or 4 = 2² et 21 = 3 × 7.'),
        q('Quelle est la fraction irréductible égale à 42/56 ?', '3/4', ['2/3', '4/3', '7/8'], 'Divise le numérateur et le dénominateur par 14. Les entiers 3 et 4 sont premiers entre eux.'),
        q('Donne l’écriture scientifique de 0,000072.', '7,2 × 10⁻⁵', ['7,2 × 10⁻⁴', '7,2 × 10⁵', '72 × 10⁻⁶'], '7,2 est dans l’intervalle attendu. En le divisant par 100 000, on obtient 0,000072.'),
        num('Combien vaut √144 ?', 12, '12 et −12 ont tous deux pour carré 144. Le symbole √ désigne la racine carrée positive ou nulle : √144 = 12.'),
        q('Que vaut 10² × 10⁻⁵ ?', '10⁻³', ['10⁻¹⁰', '10⁷', '10³'], 'Quand on multiplie deux puissances de même base, on additionne les exposants : 2 + (−5) = −3.'),
        q('Quel résultat donne −2/3 + 5/6 ?', '1/6', ['3/2', '1/3', '7/6'], 'Mets tout au dénominateur 6 : −4/6 + 5/6 = 1/6.'),
      ]),
      document('maths-nombres-paniers', 'Répartir sans reste', [{
        title: 'Paniers solidaires', source: 'Problème d’entraînement.',
        text: 'On répartit les 84 pommes et les 60 poires dans des paniers tous identiques, sans laisser de fruit de côté. Chaque panier reçoit le même nombre de pommes et le même nombre de poires que les autres.',
        questions: [
          num('Quel est le plus grand nombre de paniers possible ?', 12, '84 = 2² × 3 × 7 et 60 = 2² × 3 × 5. Le plus grand diviseur commun est 2² × 3 = 12.'),
          num('Avec ce maximum de paniers, combien de poires contient chaque panier ?', 5, 'Le maximum est 12 paniers. On répartit 60 poires : 60 ÷ 12 = 5.'),
          q('Pourquoi 14 paniers sont-ils impossibles ?', '14 ne divise pas 60', ['14 ne divise pas 84', '14 ne divise ni 84 ni 60', '14 divise les deux quantités'], '84 = 14 × 6, mais 60 = 14 × 4 + 4 : il resterait 4 poires. Le nombre de paniers doit diviser les deux quantités.'),
        ],
      }]),
    ]),
  maths('algebre', 'Calcul littéral et équations', 'Équations',
    'Développe pour supprimer des parenthèses ; factorise pour faire apparaître un produit. Dans une équation, appliquer la même opération réversible des deux côtés conserve les solutions.', [
      quiz('maths-algebre-expressions', 'Transformer et résoudre', [
        q('Développe (x − 3)(x + 5).', 'x² + 2x − 15', ['x² + 8x − 15', 'x² − 2x + 15', 'x² − 15'], 'Les quatre produits sont x², 5x, −3x et −15. Les termes en x donnent 2x.'),
        q('Factorise 6x² − 9x par 3x.', '3x(2x − 3)', ['3x(2x − 9)', '3x(2x + 3)', '3x(6x − 3)'], 'En redistribuant 3x, on retrouve 6x² et −9x.'),
        q('Comment factoriser x² − 25 ?', '(x − 5)(x + 5)', ['(x − 5)²', '(x + 25)(x − 1)', '(x − 5)(x + 1)'], 'C’est une différence de carrés : x² − 5² = (x − 5)(x + 5).'),
        num('Résous 7x − 4 = 3x + 12. Combien vaut x ?', 4, 'Soustrais 3x aux deux membres, ajoute 4 : 4x = 16. Divise par 4.'),
        q('Quelles sont les solutions de (2x + 6)(x − 4) = 0 ?', '−3 et 4', ['3 et 4', '−3 et −4', '−6 et 4'], 'Un produit de deux nombres est nul exactement quand au moins un facteur est nul. L’équation 2x + 6 = 0 donne x = −3, et x − 4 = 0 donne x = 4.'),
        q('Quel nombre vérifie 5x + 3 = −7 ?', '−2', ['2', '−10', '−4/5'], 'Après soustraction de 3, 5x = −10. Il faut encore diviser par 5.'),
      ]),
      order('maths-algebre-demarches', 'Ordonner une résolution', [{
        title: 'Développer d’abord pour résoudre 3(x − 2) = 15',
        steps: ['Écrire 3x − 6 = 15', 'Ajouter 6 aux deux membres', 'Lire 3x = 21', 'Diviser par 3 et obtenir x = 7'],
        explain: 'Cette méthode passe par le développement. On peut aussi commencer en divisant les deux membres de l’équation initiale par 3.',
      }, {
        title: 'Utiliser un produit nul pour résoudre x² − 4x = 0',
        steps: ['Repérer x comme facteur commun', 'Écrire x(x − 4) = 0', 'Résoudre x = 0 ou x − 4 = 0', 'Conclure que les solutions sont 0 et 4'],
        explain: 'Diviser directement par x ferait perdre la solution x = 0.',
      }]),
    ]),
  maths('fonctions', 'Fonctions et variations de grandeurs', 'Fonctions',
    'Une fonction associe à chaque nombre de départ une seule image. Plusieurs nombres peuvent avoir la même image. Une fonction affine est de la forme ax + b ; si b = 0, elle est linéaire.', [
      quiz('maths-fonctions-images', 'Images, antécédents et modèles', [
        num('Soit f(x) = 4x − 1. Quelle est l’image de 7 ?', 27, 'On remplace x par 7 : 4 × 7 − 1 = 27.'),
        num('Soit g(x) = 2x + 5. Quel nombre a pour image 17 ?', 6, 'On cherche l’antécédent : 2x + 5 = 17, donc 2x = 12 et x = 6.'),
        q('Pour h(x) = x², quels sont tous les antécédents de 9 ?', '−3 et 3', ['3 seulement', '−9 et 9', '81 seulement'], 'Les carrés de 3 et de −3 valent 9. On cherche ici tous les antécédents.'),
        q('Quelle fonction traduit une situation de proportionnalité ?', 'x ↦ 2,5x', ['x ↦ 2,5x + 1', 'x ↦ x²', 'x ↦ 2,5'], 'Une situation proportionnelle se modélise par x ↦ ax, avec un coefficient a constant.'),
        num('Un prix de 75 € augmente de 12 %. Quel est le nouveau prix en euros ?', 84, 'Multiplier par 1,12 ajoute 12 % du prix initial : 75 × 1,12 = 84.'),
      ]),
      document('maths-fonctions-tarifs', 'Comparer deux tarifs', [{
        title: 'Une location de vélos', source: 'Tarifs fictifs.',
        text: 'Tarif A : 7 € par heure sans frais fixes. Tarif B : 12 € de frais fixes, puis 4 € par heure. On note h la durée de la location en heures.',
        questions: [
          q('Quelle expression donne le montant du tarif B ?', '12 + 4h', ['(12 + 4)h', '12h + 4', '4h'], 'On paie 12 € une seule fois, puis 4h euros pour h heures.'),
          num('Pour combien d’heures les deux montants sont-ils égaux ?', 4, 'L’égalité 7h = 12 + 4h donne 3h = 12, donc h = 4.'),
          q('Pour une location de 6 heures, quel tarif est le moins cher ?', 'B, à 36 €', ['A, à 42 €', 'B, à 24 €', 'Les deux valent 36 €'], 'A coûte 7 × 6 = 42 € et B coûte 12 + 4 × 6 = 36 €.'),
          q('On trace les deux tarifs avec la durée en abscisse et le prix en ordonnée. Les droites se coupent en (4 ; 28). Que signifie ce point ?', 'Pour 4 h de location, A et B coûtent tous les deux 28 €',
            ['Chaque heure coûte 4 € avec les deux tarifs', 'Pour 28 h de location, les deux tarifs coûtent 4 €', 'Le tarif B devient gratuit après 4 h'],
            'L’abscisse 4 est une durée en heures, l’ordonnée 28 un prix en euros. Au point commun, la même durée donne le même prix : 7 × 4 = 28 et 12 + 4 × 4 = 28.'),
          q('D’après ce croisement, pour quelles durées le tarif B est-il le moins cher ?', 'Pour plus de 4 h', ['Pour moins de 4 h', 'Seulement pour 4 h', 'Pour toutes les durées, car 4 € par heure est moins cher que 7 €'],
            'Avant 4 h, les frais fixes de B pèsent : pour 1 h, A coûte 7 € et B 16 €. Après 4 h, B augmente moins vite (4 € par heure contre 7 €) : sa droite passe sous celle de A.'),
        ],
      }]),
      document('maths-fonctions-graphe', 'Lire une droite dans un repère', [{
        title: 'Graphique d’une fonction f', text: graph,
        questions: [
          num('Quelle est l’image de 4 ?', 3, 'Pars de 4 sur l’axe horizontal, monte jusqu’à la droite et lis 3 sur l’axe vertical.'),
          num('Quel est l’antécédent de 2 ?', 3, 'Pars de 2 sur l’axe vertical, rejoins la droite horizontalement et lis 3 sur l’axe des abscisses.'),
          q('Cette droite représente-t-elle une situation proportionnelle ?', 'Non, elle ne passe pas par l’origine',
            ['Oui, toutes les droites représentent une proportionnalité', 'Oui, elle rencontre l’axe horizontal', 'Non, les images doivent toujours être positives'],
            'Une situation proportionnelle est représentée par une droite passant par (0 ; 0). Ici, f(0) = −1.'),
        ],
      }]),
      ...fonctionsLessons,
    ]),
  maths('geometrie', 'Thalès, trigonométrie et agrandissements', 'Géométrie',
    'Avant de calculer, écris les hypothèses : triangle rectangle pour les rapports trigonométriques, alignements et parallélisme pour le théorème de Thalès.', [
      quiz('maths-geometrie-outils', 'Choisir le bon rapport', [
        num('ABC est rectangle en A, avec AB = 9 cm et AC = 12 cm. Quelle est la longueur BC en cm ?', 15, 'BC est l’hypoténuse. BC² = 9² + 12² = 225, donc BC = 15.'),
        q('Dans ABC rectangle en A, quel rapport vaut sin(B) ?', 'AC/BC', ['AB/BC', 'AC/AB', 'BC/AC'], 'Le sinus compare le côté opposé à l’angle B (AC) à l’hypoténuse (BC).'),
        q('Dans ABC rectangle en A, quel rapport vaut tan(C) ?', 'AB/AC', ['AC/AB', 'AB/BC', 'AC/BC'], 'La tangente compare le côté opposé à C (AB) au côté adjacent qui n’est pas l’hypoténuse (AC).'),
        num('Une figure de 16 cm² subit une homothétie de rapport −2. Quelle est l’aire de l’image, en cm² ?', 64, 'Les longueurs sont multipliées par 2 et les aires par 2² : 16 × 4 = 64 cm². Le centre reste fixe ; pour tout autre point, son image est de l’autre côté du centre.'),
        q('Un plan parallèle aux bases d’un cylindre droit plein le coupe entre ses bases. Quelle est la forme de la section ?', 'Un disque', ['Un cercle', 'Un rectangle', 'Une ellipse pleine'], 'Le cercle de même rayon que les bases forme le bord de la section. La section du cylindre plein comprend aussi l’intérieur : c’est un disque.'),
        q('Quel effet une rotation a-t-elle sur les longueurs ?', 'Elles sont conservées', ['Elles doublent si l’angle vaut 180°', 'Elles diminuent si l’angle est aigu', 'Seule la distance au centre est conservée'], 'Une rotation conserve la distance entre deux points quelconques, pas seulement la distance au centre.'),
      ]),
      document('maths-geometrie-papillon', 'Calculer avec Thalès, puis tester le parallélisme', [{
        title: 'Droites croisées en O', source: 'Deux configurations sur les mêmes alignements.',
        text: 'A, O, C sont alignés dans cet ordre. B, O, D sont alignés dans cet ordre sur une autre droite. OA = 4 cm, OC = 6 cm et OB = 5 cm.',
        questions: [
          q('Si (AB) et (CD) sont parallèles, quelle égalité permet de calculer OD ?', '4/6 = 5/OD', ['4/5 = OD/6', '6/4 = 5/OD', '4/OD = 5/6'], 'Les rapports ont le même sens : OA/OC et OB/OD, en prenant d’abord une longueur du triangle OAB puis sa correspondante dans OCD.'),
          num('Sachant que (AB) et (CD) sont parallèles, trouve OD en cm.', 7.5, 'Par Thalès, OD = 5 × 6 ÷ 4 = 7,5 cm.'),
          q('Avec les mêmes alignements et les longueurs du document, supposons maintenant que OD vaut 8 cm. Les droites (AB) et (CD) sont-elles parallèles ?', 'Non, ces droites ne sont pas parallèles', ['Oui, par la réciproque de Thalès', 'Oui, car A, O, C et B, O, D sont alignés dans le même ordre', 'Le parallélisme est impossible à déterminer avec les longueurs'], '4/6 ≠ 5/8. Si les droites étaient parallèles, Thalès imposerait l’égalité : elles ne le sont donc pas. C’est la contraposée du théorème.'),
        ],
      }]),
      ...geometrieLessons,
    ]),
  maths('donnees', 'Statistiques et probabilités', 'Données',
    'Trie la série pour trouver la médiane. Pour une moyenne, utilise toutes les valeurs. En probabilités, modélise les issues et précise si on remet ou non le jeton avant un second tirage.', [
      quiz('maths-donnees-calcul', 'Calculer et interpréter', [
        num('Calcule la médiane de la série 3 ; 17 ; 6 ; 4 ; 12.', 6, 'Après tri : 3 ; 4 ; 6 ; 12 ; 17. La troisième des cinq valeurs est la médiane.'),
        num('Calcule la moyenne de la série 5 ; 9 ; 10 ; 12.', 9, 'La somme vaut 36. En divisant par 4 on obtient 9.'),
        num('Un sac contient 3 jetons bleus et 7 jaunes. On tire un jeton au hasard. Quel est le pourcentage de chances de ne pas tirer un bleu ?', 70, 'Le seul autre résultat est jaune : 7 chances sur 10, soit 70 %.'),
        q('Avec deux pièces équilibrées lancées indépendamment, quelle est la probabilité d’avoir deux piles ?', '1/4', ['1/2', '1/3', '3/4'], 'Les quatre couples équiprobables sont pile-pile, pile-face, face-pile, face-face. Un seul convient.'),
        q('Un sac contient un jeton rouge et un vert. On tire deux fois sans remise. Quelle est la probabilité d’obtenir deux rouges ?', '0', ['1/4', '1/2', '1'], 'Il n’existe qu’un jeton rouge. Après l’avoir tiré, il ne reste que le vert.'),
      ]),
      document('maths-donnees-releves', 'Lire des effectifs', [{
        title: 'Temps de trajet de dix élèves', source: 'Relevés fictifs.',
        text: 'Quatre élèves mettent 10 min, un élève met 20 min et cinq élèves mettent 30 min.',
        questions: [
          num('Quelle est la moyenne des temps de trajet en minutes ?', 21, 'La somme pondérée est 4 × 10 + 1 × 20 + 5 × 30 = 210. On la divise par 10.'),
          num('Quelle est la médiane si on prend la moyenne des deux valeurs centrales ?', 25, 'Les rangs 5 et 6 valent respectivement 20 et 30. Leur moyenne vaut 25.'),
          num('Quelle est l’étendue de ces durées en minutes ?', 20, 'L’étendue est la différence entre le maximum et le minimum : 30 − 10 = 20 min.'),
        ],
      }]),
    ]),
  maths('algorithmes', 'Algorithmes, boucles et conditions', 'Algorithmes',
    'Suis une variable étape par étape et note sa valeur à chaque tour. Vérifie les cas à la frontière quand une condition compare la variable à un seuil.', [
      quiz('maths-algorithmes-variables', 'Suivre un programme', [
        num('On initialise s à 2. On répète trois fois « ajouter 4 à s ». Quelle est sa valeur finale ?', 14, 'Les valeurs successives de s sont 2, 6, 10 et 14.'),
        num('On initialise n à 3. Tant que n est inférieur à 20, on le double. Quelle est sa valeur à la sortie ?', 24, 'Les valeurs sont 3, 6, 12, 24. À 12, le test « n < 20 » est encore vrai : on fait un tour de plus. À 24, la condition devient fausse et la boucle s’arrête. S’arrêter à 12 oublierait ce dernier tour.'),
        num('On initialise n à 1. Tant que n est strictement inférieur à 50, on multiplie n par 3. Combien de tours la boucle effectue-t-elle ?', 4, 'Les valeurs sont 1, 3, 9, 27, 81. Le test est vrai pour 1, 3, 9 et 27 : quatre tours. Pour 81, il est faux : la boucle s’arrête sans cinquième tour. On compte les tours, pas la valeur de départ.'),
        q('Au début d’un tour, x = 4 et y = 3. Le programme fait « y ← y + 2 », puis « x ← x + y ». Une trace indique x = 7. Quelle erreur explique ce résultat ?', 'Elle a utilisé y = 3 au lieu de y = 5.', ['Elle a ajouté 2 aux deux variables.', 'Elle a utilisé y = 5 et la valeur initiale de x.'], 'La première ligne affecte 5 à y. La deuxième utilise déjà 5 : x vaut donc 4 + 5 = 9. On obtiendrait 7 en gardant l’ancienne valeur de y.'),
        q('Le programme affiche « long » si la durée est strictement supérieure à 30 min et « court » sinon. Que donne une durée de 30 min ?', 'court', ['long', 'Aucun affichage', 'Les deux affichages'], '« Strictement supérieure » exclut 30. On exécute donc la branche « sinon ».'),
        q('Dans une boucle qui trace un hexagone régulier, de combien faut-il tourner après chaque côté ?', 'Tourner de 60°', ['Tourner de 120°', 'Tourner de 90°', 'Tourner de 30°'], 'Le déplacement effectue un tour complet en six virages extérieurs identiques : 360 ÷ 6 = 60°.'),
        num('Le programme prend x = 5, remplace x par 2x + 1, puis recommence une seule fois cette opération. Quel nombre affiche-t-il ?', 23, 'La première mise à jour donne 11. On utilise cette nouvelle valeur : 2 × 11 + 1 = 23.'),
      ]),
      order('maths-algorithmes-blocs', 'Assembler les étapes', [{
        title: 'Trouver le plus petit multiple de 7 supérieur ou égal à 40 par additions',
        steps: ['Initialiser n à 0', 'Tant que n est strictement inférieur à 40, ajouter 7 à n', 'À la sortie de la boucle, afficher n'],
        explain: 'On reste sur des multiples de 7. Le premier qui fait échouer le test est 42.',
      }, {
        title: 'Calculer la durée en minutes à partir d’une durée donnée en heures et minutes',
        steps: ['Saisir les heures et les minutes', 'Multiplier les heures par 60', 'Ajouter les minutes restantes au résultat', 'Afficher le total en minutes'],
        explain: 'La conversion des heures est nécessaire pour additionner deux valeurs exprimées dans la même unité.',
      }]),
      ...algorithmesLessons,
    ]),
];
