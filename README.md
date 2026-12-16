# Révisions scolaires 🐺

Application de révision ludique, du CP à la Terminale, avec Loupio, le louveteau qui explique chaque correction.
Au premier lancement, l’élève choisit sa classe (modifiable dans **Profil → Réglages**). Les parcours **CE1**, **CE2**, **6e**, **5e** et **3e** sont disponibles ; les autres classes sont affichées « bientôt ».
100 % statique (HTML, CSS, JavaScript), **utilisable hors ligne** après la première visite. Les liens optionnels vers certaines œuvres s’ouvrent en ligne. La progression est enregistrée dans le navigateur (localStorage).

**En ligne :** https://eric-peiffer.github.io/revisions-scolaires/ (profil de test : https://eric-peiffer.github.io/revisions-scolaires/?test=1)

## Lancer

```bash
./start.sh          # port 8642 par défaut, ou ./start.sh 9000
```

Le script affiche l'adresse à ouvrir sur la tablette ou le téléphone du même réseau Wi-Fi, par exemple `http://192.168.1.20:8642/`.
Python vient de `nix` (rien n'est installé sur la machine). Sans nix : `python3 serve.py 8642` (serveur sans cache, pour que la tablette reçoive toujours la dernière version).

### Profil de test

Ajouter `?test=1` à l'adresse (`http://192.168.1.20:8642/?test=1#/exam`) : un badge « MODE TEST » s'affiche et la progression est enregistrée à part (clé `revisions-scolaires.test.v1`). La progression de l'enfant (clé `revisions-scolaires.v1`) n'est ni lue ni modifiée. Les tests automatiques utilisent ce profil.
Le [banc d’essai des vibrations](https://eric-peiffer.github.io/revisions-scolaires/?test=1#/haptique)
est réservé à ce profil. L’installer depuis cette page ajoute une app **Révisions test**, distincte de l’app habituelle.
Le [banc d’essai des voix](https://eric-peiffer.github.io/revisions-scolaires/?test=1#/voix)
permet d’écouter des extraits de la voix Emma et de comparer les voix anglaises et françaises proposées par l’appareil.

### Installer et jouer hors ligne

Sur iPhone ou iPad : dans Safari, **Partager → Sur l’écran d’accueil**, puis laisser **Ouvrir comme app web**
activé si proposé. Lancer l’app une première fois avec Internet pour télécharger les leçons, puis les jouer hors ligne.
Si une mise à jour est prête pendant que l’app est ouverte, **Nouvelle version — Actualiser** permet
de l’appliquer après la leçon. Si toutes les fenêtres de l’app sont fermées, le navigateur peut l’appliquer au prochain lancement.
Sur iPhone, toucher une réponse ou « Vérifier » peut donner une petite impulsion système ; voir
[la recherche et le protocole de vérification](docs/haptique-ios.md).

## Contenu

Organisation : **classe → matière → chapitre → leçon** (du CP à la Terminale).

En **CE1**, cinq matières : français, mathématiques, Questionner le monde, EMC et anglais. Les consignes
et corrections peuvent être lues en français avec la voix de l’appareil, via le bouton haut-parleur.
Le texte et les cibles sont agrandis ; les défis se jouent sans chrono ni perte de cœurs.
Sources officielles et plan des chapitres : [programme CE1 2026–2027](docs/programme-ce1.md).

En **CE2**, les mêmes cinq matières et le profil jeune lecteur : [programme, leçons et limites de couverture 2026–2027](docs/programme-ce2.md).

En **6e**, le [programme officiel 2026–2027](docs/programme-6e.md) se décline ainsi :

- **Mathématiques (9 chapitres)** : nombres entiers et décimaux (droite graduée interactive) ; fractions ; droites, cercle et médiatrice ; angles (rapporteur à double graduation : lire et construire) ; triangles, quadrilatères et symétrie axiale (quadrillage à colorier) ; calculs posés et priorités (ch. 6) ; longueurs, périmètres, aires, volumes, durées ; proportionnalité et pourcentages ; données, probabilités et programmation par blocs (robot). Questions générées au hasard.
- **Physique-chimie (6 chapitres)** : états de la matière, masse et volume ; mélanges et séparations (ch. 2) ; sécurité et liquides non miscibles (ch. 3) ; mouvements et vitesse ; énergie ; signaux, lumière, ombres et circuit électrique.
- **SVT (5 chapitres)** : le vivant et sa classification en groupes emboîtés ; se nourrir ; nutrition des végétaux et chaînes alimentaires ; développement et reproduction ; la planète Terre et l'environnement.
- **Histoire-Géo-EMC (10 chapitres)** : Hist. 1-3 (débuts de l'humanité, Néolithique, premières écritures ; cités grecques, Rome, monothéisme juif ; Empire romain, chrétiens, Chine des Han) ; Géo. 1-4 (métropoles, espaces de faible densité, littoraux, monde habité) ; EMC 1-3 (représenter les autres, laïcité à l'école, vie privée). Frises, cartes schématiques, documents.
- **Français (6 chapitres)** : classes de mots ; fonctions ; conjugaison (deux chapitres, tableaux générés) ; accords et homophones ; lecture des cinq entrées littéraires de 6e.
- **Anglais (5 unités, une par axe culturel)** : écoute, dictées et corrections avec la voix britannique Emma, disponible hors ligne ; phrases à construire, mots à taper et consignes en français.
- **Éducation musicale** : décrire des sons, écouter des extraits de synthèse hors ligne avec repères accessibles, réviser les notions du chant et lire des fiches d'œuvres.
- **Arts plastiques** : représentation, fabrication, matériaux, espace et œuvres ; repères d'histoire des arts dans les deux disciplines artistiques.

Chaque chapitre se termine par un **Défi du chapitre**, et chaque réponse est expliquée par Loupio.

En **5e**, les [sources et le périmètre 2026–2027](docs/programme-5e.md) détaillent le parcours : technologie du cycle 4, anglais LVA et espagnol LVB, et repères pour réviser aussi les matières pratiques.

En **3e**, les [sources, le périmètre 2026–2027 et les repères du DNB](docs/programme-3e.md) détaillent les douze matières. L'EPS est une aide à la révision, hors contrôle blanc.

Depuis **Matières**, ouvre un chapitre ou reprends avec « Continuer où j’en étais ». Une question ratée revient en fin de leçon jusqu’à être réussie ; au collège, les cœurs ne comptent que dans le « Défi du chapitre ». La barre du bas donne aussi accès aux **Révisions** (questions ratées de la classe), au **contrôle blanc noté sur 20** et au **Profil** (XP, étoiles, série, badges et réglages).

Les réglages proposent le thème **Auto**, **Clair** ou **Sombre** et permettent de couper le son. Les vibrations sont toujours actives sur les téléphones compatibles.

Tout se joue au doigt : glisser-déposer tactile, gros boutons, pavé numérique intégré (avec la virgule), portrait et paysage.

## Ajouter un chapitre, une matière ou une classe

Un fichier de données + deux lignes dans le registre, sans toucher aux jeux : voir [docs/AJOUTER-UN-CHAPITRE.md](docs/AJOUTER-UN-CHAPITRE.md).

## Progression et migration

La progression est enregistrée par identifiant de leçon sous la clé `revisions-scolaires.v1`, avec la classe choisie.
Au premier lancement de cette version, la progression de l'ancienne appli « Révisions 6e » (clé `revisions6e.v1`) est
recopiée telle quelle (XP, étoiles, badges, révisions, série) et la classe est réglée sur 6e : rien n'est perdu,
et l'ancienne clé est conservée en sauvegarde. Voir `js/storage.js` et `tests/migration.test.mjs`.
Après le retrait du parcours de technologie en 6e, ses leçons et questions à revoir disparaissent de la progression affichée. Les XP, badges et résultats de contrôles déjà obtenus sont conservés.

## Tests

```bash
node tests/content.test.mjs   # contenu : réponses, générateurs, divisions, priorités…
node tests/migration.test.mjs # reprise de la progression de « Révisions 6e »
node tests/haptics.test.mjs  # vibrations (faux navigateurs Android, iOS, sans support)
node tests/speech.test.mjs   # sélection des voix et chargement différé
node tests/pwa.test.mjs      # installation et mise à jour du cache, navigation hors ligne simulée
node tests/pwa.test.mjs HEAD # même test sur le cache complet généré pour ce commit, sans publier
./tests/run-dom.sh            # joue chaque leçon au toucher dans un DOM simulé (jsdom), 0 erreur attendue
./tests/run-e2e.sh            # idem dans un vrai Chromium (Playwright), téléphone/tablette/ordinateur
```

Les outils viennent de `nix` ; jsdom est installé dans un dossier temporaire, jamais globalement.

## Publier une mise à jour (GitHub Pages)

Le site est servi par GitHub Pages depuis la branche `main` du dépôt public `eric-peiffer/revisions-scolaires` (racine, fichier `.nojekyll`).
L'historique local n'est **jamais** poussé tel quel : il contient l'identité locale de la machine. Pour publier :

```bash
git commit ...                      # travailler et commiter normalement sur master
./publish.sh "Nouveau chapitre 7"   # un seul commit, signé eric-peiffer <…@users.noreply.github.com>
```

`publish.sh` prend l'arborescence de `master`, génère la liste du cache hors ligne et sa version à partir de cette arborescence, puis crée un commit avec l'adresse noreply GitHub au-dessus de la branche locale `publish`. Il vérifie que tout l'historique publié n'utilise que des adresses noreply, puis pousse `publish` vers `main`. Pages se redéploie tout seul en une minute environ. Ne jamais faire `git push` de `master`.
Le service worker précache HTML, styles, icônes et modules de toutes les leçons en un lot ; une version
incomplète ne remplace pas l’ancienne. `./start.sh` sert les fichiers sources sans ce cache de publication.

## Organisation

```
index.html, css/style.css
js/app.js          accueil (parcours), contrôle blanc, révisions, badges
js/runner.js       déroulé d'une leçon : reprise des erreurs, cœurs (défis), combo, mascotte, écran de fin
js/haptics.js      vibrations (navigator.vibrate ; toucher un label relié à un switch natif sur iOS 18+)
js/pwa.js          installation du service worker, mise à jour sur demande
service-worker.js cache hors ligne versionné lors de la publication
js/core.js         sons, confettis, mascotte Loupio (SVG, 6 humeurs), glisser-déposer, profil de test
js/progress.js     XP, étoiles, série, badges (localStorage)
js/keypad.js       pavé numérique à l'écran
js/engines/        les mini-jeux génériques
js/content/        le contenu : registry.js + un fichier par chapitre
```
