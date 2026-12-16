# Ajouter un chapitre, une matière ou une classe

Les jeux (les « moteurs ») sont génériques. Le contenu est rangé en quatre étages :
**classe (niveau) → matière → chapitre → leçon**. On ne touche à aucun moteur.

```
js/content/registry.js                 ← liste de TOUTES les classes (CP … Tle), dans l'ordre
js/content/<classe>/index.js           ← les matières d'une classe et leurs chapitres
js/content/<classe>/<matière>/<ch>.js  ← un fichier par chapitre (questions + leçons)
js/content/_modele/chapitre-modele.js  ← modèle de chapitre à copier
js/content/_modele/niveau-modele.js    ← modèle de classe (index.js) à copier
js/engines/                            ← les mini-jeux (à ne pas modifier)
```

Identifiants des classes : `cp`, `ce1`, `ce2`, `cm1`, `cm2`, `6e`, `5e`, `4e`, `3e`, `2de`, `1re`, `tle`.
Une classe sans contenu s'affiche « bientôt » (grisée) dans le choix de la classe ; elle devient
sélectionnable dès qu'une de ses matières a au moins un chapitre.

> ⚠️ Les identifiants de leçon (`id`) doivent être **uniques dans toute l'application**, toutes classes
> confondues : la progression (étoiles) est enregistrée par identifiant de leçon. Préfixez-les par la
> classe, par exemple `5e-m1-quiz`. Ne renommez jamais l'`id` d'une leçon existante : ses étoiles seraient perdues.

## Ajouter un chapitre (4 étapes)

1. **Copier le modèle**
   `cp js/content/_modele/chapitre-modele.js js/content/6e/maths/ch7.js`
2. **Remplir** l'identifiant, le titre, les questions et la liste des leçons (voir l'exemple plus bas).
3. **Enregistrer** le chapitre dans le fichier de sa classe, `js/content/6e/index.js` :
   ```js
   import mathsCh7 from './maths/ch7.js';        // en haut du fichier
   // …
   chapters: [mathsCh6, mathsCh7],               // dans la matière « maths »
   ```
4. **Vérifier** : `node tests/content.test.mjs` (identifiants uniques, moteurs connus, réponses valides), puis rechargez la page : le chapitre apparaît sur le parcours, et ses questions entrent automatiquement dans le **contrôle blanc** (de cette classe) et les **révisions**.

Un chapitre peut définir un `detail` affiché au-dessus de ses leçons (par exemple une consigne à réaliser hors écran). Pour une leçon de rappel ou de complément à exclure du contrôle blanc, ajoutez `exam: false`.

## Ajouter une matière à une classe

Dans `js/content/<classe>/index.js`, ajoutez un objet à la liste :

```js
{ id: 'francais', name: 'Français', icon: 'book', color: '#e17055', colorDark: '#b3553f', chapters: [francaisCh1] },
```

`id` unique dans la classe ; `color` / `colorDark` teintent les cartes. L’icône est un nom du [registre SVG](../js/icons.js).
Une carte apparaît sur l’accueil de cette classe.

## Ajouter une classe (niveau)

1. Créer le dossier et son `index.js` à partir du modèle :
   `mkdir -p js/content/5e/maths && cp js/content/_modele/niveau-modele.js js/content/5e/index.js`
2. Ajouter au moins un chapitre (section précédente), par exemple `js/content/5e/maths/ch1.js`, et l'importer dans `js/content/5e/index.js`.
3. Dans `js/content/registry.js`, importer la classe et la brancher sur sa ligne de `LEVELS` :
   ```js
   import cinquieme from './5e/index.js';          // en haut du fichier
   // …
   { id: '5e', name: '5e', long: 'Cinquième', cycle: 'Collège', subjects: cinquieme },
   ```
4. Vérifier : `node tests/content.test.mjs`, puis recharger : la tuile « 5e » n’est plus grisée dans le choix de la classe (Profil → Réglages → Changer de classe).

Un niveau peut définir un `profile` dans le registre. Le CE1 combine `largeText` (texte et cibles plus grands),
`readAloud: 'fr-FR'` (bouton de lecture des questions et corrections), `untimed` (jeux rapides convertis en QCM,
temps masqué) et `gentleFeedback` (retours doux, défis sans perte de cœurs). Un niveau sans profil conserve les réglages habituels.

## Une leçon

```js
{ id: 'ch7-quiz', title: 'Les fractions', icon: 'calculator', engine: 'quiz', topic: 'Fractions',
  params: { questions: QUESTIONS, count: 6 } }
```

| Champ | Rôle |
|---|---|
| `id` | identifiant unique (sert à mémoriser les étoiles) |
| `title`, `icon` | titre et icône de la carte. Choisir un nom dans [js/icons.js](../js/icons.js). Un chapitre peut préciser sa propre `icon` ; sinon, `chapters` est utilisé. |
| `engine` | le mini-jeu utilisé (liste ci-dessous) |
| `topic` | la notion : affichée dans les « points à revoir » du contrôle blanc |
| `params` | les données du jeu |
| `boss: true` | (facultatif) carte « Défi final » en fin de chapitre ; seul type de leçon avec des cœurs (5 erreurs = défi perdu, à retenter). Dans les autres leçons, chaque question ratée revient en fin de leçon jusqu'à être réussie : la question de révision du moteur (`mcq` ou `num`) doit donc être jouable seule. |

## Format d'une question

```js
{ kind: 'mcq', prompt: 'Texte (HTML autorisé)', choices: ['Bonne', 'Fausse', 'Fausse'], answer: 0, explain: 'Pourquoi.' }
{ kind: 'num', prompt: 'Combien… ?', answer: 12.5, unit: 'cm', explain: 'Pourquoi.' }
```

- `answer` = position de la bonne réponse dans `choices` (les choix sont mélangés à l'écran).
- Les nombres décimaux s'écrivent avec un point dans le code (`12.5`) ; l'élève tape une virgule (`12,5`) sur le pavé numérique.
- **Toujours** une explication `explain` : c'est ce que dit Loupio, la mascotte, après une erreur (il reste affiché jusqu'au bouton « Continuer »).
- `visual` (facultatif) : un dessin SVG affiché au-dessus de la question.
- Mise en scène d'une situation (EMC) : `prompt: '<div class="scenario">🧒 Léa…</div>Que doit-elle faire ?'`.
- Bouton « écouter » dans n'importe quelle question : `sayButton('a red apple', 'en-GB')` (`js/speech.js`).
- Pour les profils avec lecture de la consigne, entourer d’un attribut `data-no-read` les mots dont l’élève
  doit trouver lui-même le son ou l’orthographe, ou les extraits lus par un bouton dans une autre langue.
- Pour faire écouter de courtes notes de synthèse dans un QCM, ajouter au `prompt`
  `soundExample([[262, 0.18], [0, 0.35], [523, 0.48]], 'Un son bas, une pause, puis un son plus haut et plus long.')`
  (`js/sound-example.js` : `[fréquence en hertz, durée en secondes]`, fréquence `0` pour un silence).
  L'extrait est joué au toucher, hors ligne ; le repère (texte ou dessin accessible) permet de répondre sans le son.

## Les mini-jeux disponibles

| `engine` | Jeu | `params` principaux |
|---|---|---|
| `quiz` | QCM ou réponse numérique, expliqués | `questions`, `generate`, `count`, `generateRatio` |
| `shooter` | défi chrono : toucher la bonne bulle | `questions` ou `generate` (QCM), `count`, `seconds` |
| `sort` | ranger des cartes dans des bacs (glisser ou toucher) | `bins`, `items`, `perRound` |
| `order` | remettre des étapes dans l'ordre | `sequences: [{title, steps, explain}]`, `count` |
| `memory` | memory de paires | `pairs: [{a, b, explain}]`, `perGame` |
| `catch` | attraper les bonnes cartes qui tombent | `goal`, `items: [{label, good, explain}]`, `yes`, `no` |
| `lab` | expérience animée + interprétation | `experiments` |
| `hunt` | chercher les dangers dans une scène | `scenes` |
| `diagram` | légender un schéma SVG | `svg`, `viewBox`, `spots`, `extraLabels` |
| `tube` | empiler des liquides non miscibles | `liquids`, `sets` |
| `posed-mult` / `posed-div` | opérations posées pas à pas | `rounds: [() => ({a, b})]` ou `({a, d, mode})` |
| `priorities` | priorités opératoires pas à pas | `generate: () => '3 + 4 × 5'` |
| `shifter` | glisse-nombre ×/÷ 10, 100, 1 000… | `generate` |
| `nest` | classer en groupes emboîtés (SVT) | `root: {id, label, children}`, `items: [{label, group, explain}]` |
| `numberline` | placer un nombre sur une droite graduée | `generate: () => ({prompt, ticks, labels, target, answerText, wrongTexts, explain})` |
| `protractor` | construire un angle au rapporteur | `generate: () => ({angle, base: 'right'\|'left'})` |
| `grid` | symétrie axiale sur quadrillage | `generate: () => ({cols, rows, axis: {type: 'v'\|'h'\|'d', at}, given})` |
| `frise` | placer un événement sur une frise chronologique (années négatives = av. J.-C.) | `from`, `to`, `step`, `events: [{label, year, date?, explain}]`, `count` |
| `map` | retrouver un lieu sur une carte SVG schématique | `title`, `svg`, `viewBox`, `places: [{name, x, y, explain}]`, `count` |
| `doc` | analyser un court document (texte, chiffres…) par des QCM | `docs: [{title, source, text, questions}]`, `count` |
| `tagger` | toucher le ou les mots demandés dans une phrase (nature, fonction) | `items: [{sentence: 'Le [chat] dort.', ask, explain, wrong?}]`, `count` |
| `conjug` | taper un tableau de conjugaison (barre de lettres accentuées) | `generate: () => genTable({tenses, verbs})` (voir `js/content/6e/francais/conjugaison.js`), `count` |
| `dictee` | taper le mot manquant d'une phrase (lue à voix haute si possible) | `items: [{text: 'Ils [jouaient].', hint?, wrong, explain}]`, `lang`, `accents`, `count` |
| `builder` | construire une phrase en touchant les mots dans l'ordre | `items: [{prompt, answer, alts?, extra?, explain}]`, `lang`, `count` |
| `listen` | compréhension orale (synthèse vocale ; texte affiché si l'appareil n'a pas de voix) | `items: [{say, choices, answer, explain}]`, `lang: 'en-GB'`, `count` |
| `mix` | enchaîner plusieurs jeux (défi) | `parts: [{engine, params}]` |

Le format exact de chaque jeu est décrit en commentaire en haut de `js/engines/<jeu>.js`, et les chapitres existants (`js/content/6e/maths/ch6.js`, `js/content/6e/physique-chimie/ch2.js`, `ch3.js`) servent d'exemples complets.

## Exemple complet : un mini-chapitre « Les angles »

Fichier `js/content/6e/maths/ch7.js` :

```js
const QUESTIONS = [
  { kind: 'mcq', prompt: 'Un angle droit mesure…', choices: ['90°', '180°', '45°', '100°'], answer: 0,
    explain: 'Un angle droit mesure <b>90°</b>, comme le coin d\'une feuille.' },
  { kind: 'mcq', prompt: 'Un angle de 120° est…', choices: ['obtus', 'aigu', 'droit', 'plat'], answer: 0,
    explain: 'Entre 90° et 180°, l\'angle est <b>obtus</b>.' },
];

export default {
  id: 'maths-ch7', subject: 'maths', title: 'Chapitre 7 – Les angles', short: 'Ch. 7',
  lessons: [
    { id: 'm7-quiz', title: 'Quiz des angles', icon: 'ruler', engine: 'quiz', topic: 'Angles',
      params: { questions: QUESTIONS, count: 4 } },
    { id: 'm7-tri', title: 'Aigu ou obtus ?', icon: 'chapters', engine: 'sort', topic: 'Angles',
      params: {
        bins: [{ id: 'aigu', label: 'Aigu', icon: '🔺' }, { id: 'obtus', label: 'Obtus', icon: '🔻' }],
        items: [
          { label: '30°', bin: 'aigu', explain: '30° < 90° : aigu.' },
          { label: '150°', bin: 'obtus', explain: '150° est entre 90° et 180° : obtus.' },
          { label: '89°', bin: 'aigu', explain: '89° < 90° : aigu.' },
          { label: '91°', bin: 'obtus', explain: '91° > 90° : obtus.' },
        ],
        perRound: 4,
      } },
  ],
};
```

Puis dans `js/content/6e/index.js` : `import mathsCh7 from './maths/ch7.js';` et `chapters: [mathsCh6, mathsCh7]`. C'est tout.

## En cas de problème

Au démarrage, l'application vérifie le contenu et écrit les erreurs dans la console du navigateur (identifiant en double, moteur inconnu, classe ou matière invalide…). `node tests/content.test.mjs` fait la même vérification et teste en plus 200 tirages de chaque leçon.
