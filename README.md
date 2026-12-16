# Révisions scolaires 🐺

Application de révision ludique, du CP à la Terminale, avec Loupio, le louveteau qui explique chaque correction.
Au premier lancement, l'élève choisit sa classe (modifiable ensuite depuis l'accueil, bouton « 🎒 Changer de classe »). Contenu disponible aujourd'hui : **6e**, mathématiques, physique-chimie, SVT, histoire-géographie-EMC, français et anglais ; les autres classes sont affichées « bientôt ».
100 % statique (HTML, CSS, JavaScript), **sans Internet** : rien n'est chargé depuis l'extérieur. La progression est enregistrée dans le navigateur (localStorage).

**En ligne :** https://eric-peiffer.github.io/revisions-scolaires/ (profil de test : https://eric-peiffer.github.io/revisions-scolaires/?test=1)

## Lancer

```bash
./start.sh          # port 8642 par défaut, ou ./start.sh 9000
```

Le script affiche l'adresse à ouvrir sur la tablette ou le téléphone du même réseau Wi-Fi, par exemple `http://192.168.1.20:8642/`.
Python vient de `nix` (rien n'est installé sur la machine). Sans nix : `python3 serve.py 8642` (serveur sans cache, pour que la tablette reçoive toujours la dernière version).

### Profil de test

Ajouter `?test=1` à l'adresse (`http://192.168.1.20:8642/?test=1#/exam`) : un badge « MODE TEST » s'affiche et la progression est enregistrée à part (clé `revisions-scolaires.test.v1`). La progression de l'enfant (clé `revisions-scolaires.v1`) n'est ni lue ni modifiée. Les tests automatiques utilisent ce profil.
Astuce : sur tablette, « Ajouter à l'écran d'accueil » donne une icône comme une appli.

## Contenu

Organisation : **classe → matière → chapitre → leçon** (du CP à la Terminale). Classe disponible : **6e**.


Programme officiel de 6e en vigueur en 2026-2027 (sources et plan détaillé : [docs/programme-6e.md](docs/programme-6e.md)). Technologie hors périmètre.

- **Mathématiques (9 chapitres)** : nombres entiers et décimaux (droite graduée interactive) ; fractions ; droites, cercle et médiatrice ; angles (rapporteur à double graduation : lire et construire) ; triangles, quadrilatères et symétrie axiale (quadrillage à colorier) ; calculs posés et priorités (ch. 6) ; longueurs, périmètres, aires, volumes, durées ; proportionnalité et pourcentages ; données, probabilités et programmation par blocs (robot). Questions générées au hasard.
- **Physique-chimie (6 chapitres)** : états de la matière, masse et volume ; mélanges et séparations (ch. 2) ; sécurité et liquides non miscibles (ch. 3) ; mouvements et vitesse ; énergie ; signaux, lumière, ombres et circuit électrique.
- **SVT (5 chapitres)** : le vivant et sa classification en groupes emboîtés ; se nourrir ; nutrition des végétaux et chaînes alimentaires ; développement et reproduction ; la planète Terre et l'environnement.
- **Histoire-Géo-EMC (10 chapitres)** : Hist. 1-3 (débuts de l'humanité, Néolithique, premières écritures ; cités grecques, Rome, monothéisme juif ; Empire romain, chrétiens, Chine des Han) ; Géo. 1-4 (métropoles, espaces de faible densité, littoraux, monde habité) ; EMC 1-3 (représenter les autres, laïcité à l'école, vie privée). Frises, cartes schématiques, documents.
- **Français (6 chapitres)** : classes de mots ; fonctions ; conjugaison (deux chapitres, tableaux générés) ; accords et homophones ; lecture des cinq entrées littéraires de 6e.
- **Anglais (5 unités, une par axe culturel)** : écoute avec la voix anglaise de l'appareil (texte affiché sinon), phrases à construire, mots à taper ; consignes en français.

Chaque chapitre se termine par un **Défi du chapitre**, et chaque réponse est expliquée par Loupio.

Autour : parcours de leçons (une question ratée revient en fin de leçon jusqu'à être réussie ; les cœurs ne comptent que dans le « Défi du chapitre »), XP et niveaux, étoiles, série de jours 🔥, combos, badges, sons (coupables 🔊), vibrations sur les téléphones compatibles (toujours actives, sans réglage), confettis, **contrôle blanc noté sur 20** avec points à revoir, et **Révisions 🔁** qui reprend les questions ratées.

Tout se joue au doigt : glisser-déposer tactile, gros boutons, pavé numérique intégré (avec la virgule), portrait et paysage.

## Ajouter un chapitre, une matière ou une classe

Un fichier de données + deux lignes dans le registre, sans toucher aux jeux : voir [docs/AJOUTER-UN-CHAPITRE.md](docs/AJOUTER-UN-CHAPITRE.md).

## Progression et migration

La progression est enregistrée par identifiant de leçon sous la clé `revisions-scolaires.v1`, avec la classe choisie.
Au premier lancement de cette version, la progression de l'ancienne appli « Révisions 6e » (clé `revisions6e.v1`) est
recopiée telle quelle (XP, étoiles, badges, révisions, série) et la classe est réglée sur 6e : rien n'est perdu,
et l'ancienne clé est conservée en sauvegarde. Voir `js/storage.js` et `tests/migration.test.mjs`.

## Tests

```bash
node tests/content.test.mjs   # contenu : réponses, générateurs, divisions, priorités…
node tests/migration.test.mjs # reprise de la progression de « Révisions 6e »
node tests/haptics.test.mjs  # vibrations (faux navigateurs Android, iOS, sans support)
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

`publish.sh` prend l'arborescence de `master`, crée un commit avec l'adresse noreply GitHub au-dessus de la branche locale `publish`, vérifie que tout l'historique publié n'utilise que des adresses noreply, puis pousse `publish` vers `main`. Pages se redéploie tout seul en une minute environ. Ne jamais faire `git push` de `master`.

## Organisation

```
index.html, css/style.css
js/app.js          accueil (parcours), contrôle blanc, révisions, badges
js/runner.js       déroulé d'une leçon : reprise des erreurs, cœurs (défis), combo, mascotte, écran de fin
js/haptics.js      vibrations (navigator.vibrate ; astuce du switch natif sur iOS 18+)
js/core.js         sons, confettis, mascotte Loupio (SVG, 6 humeurs), glisser-déposer, profil de test
js/progress.js     XP, étoiles, série, badges (localStorage)
js/keypad.js       pavé numérique à l'écran
js/engines/        les mini-jeux génériques
js/content/        le contenu : registry.js + un fichier par chapitre
```
