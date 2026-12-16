# Vibrations sur iPhone et application installée

## Ce que Safari sait faire

- **Android** : `navigator.vibrate` joue les motifs de l’application. **iPhone** : WebKit
  [n’implémente pas cette API](https://w3c.github.io/vibration/reports/implementation.html).
  [Safari 17.4](https://developer.apple.com/documentation/safari-release-notes/safari-17_4-release-notes#Forms)
  introduit `<input type="checkbox" switch>` ; le [glissement du curseur](https://github.com/apple-oss-distributions/WebKit/blob/WebKit-7618.1.15.10.11/Source/WebCore/html/CheckboxInputType.cpp)
  pouvait déjà demander une impulsion. [Safari iOS 18](https://webkit.org/blog/15865/webkit-features-in-safari-18-0/#html)
  ajoute le retour au toucher. C’est une petite impulsion système, sans réglage de durée ni d’intensité pour le site.
- **iOS 26.5 et versions suivantes** : le
  [correctif WebKit 309082](https://github.com/WebKit/WebKit/commit/fc1ef83eae10068fe468587d959e868041ddfe03)
  transmet au switch la provenance du clic. Un `label.click()` exécuté par JavaScript produit donc un clic
  non fiable, **même dans le gestionnaire synchrone d’un vrai toucher**. `input.click()` ou une écriture dans
  `checked` ne donnent pas d’impulsion non plus. Le chemin du clic dans
  [`CheckboxSwitch.cpp`](https://github.com/WebKit/WebKit/blob/main/Source/WebCore/html/CheckboxSwitch.cpp)
  exige un geste WebKit en cours ; `navigator.userActivation.isActive` ne suffit pas. Avant le correctif, ce
  jeton pouvait parfois traverser un [timer](https://github.com/WebKit/WebKit/blob/d5dc50e/Source/WebCore/page/DOMTimer.cpp) ;
  ni un délai, ni `await`, ni `pointerdown` ne rendent un clic synthétique fiable.
- **Cible du toucher** : il faut toucher le switch lui-même ou son
  [label associé](https://github.com/WebKit/WebKit/blob/main/Source/WebCore/html/HTMLLabelElement.cpp).
  La cible peut être transparente, mais doit rester touchable : `display:none`, `visibility:hidden` ou une
  position hors écran la rendent inaccessible. Avec un label touchable, **le switch associé peut être
  masqué** : [`ios-haptics` 3.3.0](https://github.com/tijnjh/ios-haptics/blob/98ef933b2a664dba808f6bc77ddd9ecdc8e91a4a/src/index.ts#L15-L49)
  utilise `visibility:hidden` pour laisser défiler la page. La demande d’impulsion est distincte du rendu
  de l’animation dans WebKit. Pas de matrice vérifiée par version pour `display:none` sur le switch relayé.

## Démos et bibliothèques

| Démo | Technique et niveau de preuve |
|---|---|
| [ios-haptics (CodePen)](https://codepen.io/tijnjh/pen/KwpgPqB) | La démo superpose le switch et n’enchaîne pas de tics. Le paquet MIT 3.3.0 expose `hapticTrigger` : un **label** transparent préserve le défilement. Son [mainteneur confirme un essai positif sur iOS 27](https://github.com/tijnjh/ios-haptics/pull/13#issuecomment-5781484987). |
| [browser-haptic](https://playground-neon-gamma.vercel.app/) | Le [`attach()` publié en source](https://github.com/KemalEmirhan/browser-haptic/blob/main/src/haptic.ts) utilise le label transparent et relaie aussi l’action applicative. |
| [Switch natif de WebKit](https://codepen.io/jensimmons/full/GReLKWg) | Témoin : toucher directement l’interrupteur natif. |
| [Fathom](https://fathom-mocha.vercel.app/) | Switch transparent touché directement. L’auteur [rapporte un succès sur iPhone physique sous iOS 26.5](https://github.com/m1ckc3s/project-fathom#readme) ; la démo publique répondait 404 lors de la recherche. |
| [tappt](https://tappt.mxerf.com/) | Le [mainteneur a testé `attach()` sur Safari 26.6.1](https://github.com/mxerf/tappt/pull/5). Le [playground en ligne](https://tappt.mxerf.com/app.js) ne chargeait pas cette méthode lors de la recherche. |

### Comment les anciens motifs étaient joués

- [`ios-haptics` 0.1.5, code et README](https://github.com/tijnjh/ios-haptics/tree/f5272ef943a42c107bb80abf4a5d6ffd9367af21) :
  `confirm()` déclenche un tic immédiatement puis à 120 ms ; `error()` à 0, 120 et 240 ms.
  Chaque appel monte un nouveau label masqué avec son switch, appelle `label.click()`, puis retire le label.
  Le mainteneur situe l’ancien contournement entre iOS 17.4 et 26.4 ; aucun essai en mode autonome n’a été trouvé pour ces séquences.
- [`web-haptics` 0.0.6](https://github.com/lochie/web-haptics/blob/web-haptics%400.0.6/packages/web-haptics/src/lib/web-haptics/index.ts)
  appelle `label.click()` une première fois de façon synchrone, puis cadence les suivants via `requestAnimationFrame` ;
  [rupture signalée sur iOS 26.5](https://github.com/lochie/web-haptics/issues/41).
- Sur WebKit corrigé, remplacer les délais par des clics synchrones ou plusieurs switches ne donne pas plusieurs tics :
  le [test de régression](https://github.com/WebKit/WebKit/commit/fc1ef83eae10068fe468587d959e868041ddfe03.patch)
  appelle précisément `label.click()` dans le gestionnaire d’un vrai clic et vérifie l’absence d’impulsion.
  [iOS 27.2 conserve le test de confiance du clic](https://raw.githubusercontent.com/WebKit/WebKit/7dc13736dc3c83fcb8bb837c0c681eaa3da8b16c/LayoutTests/fast/forms/label/label-click-event-dispatch-untrusted-expected.txt).
  Un [glissement réel du curseur](https://github.com/WebKit/WebKit/blob/main/Source/WebCore/html/CheckboxSwitch.cpp)
  peut faire rebasculer le switch pendant le suivi du doigt. C’est une des méthodes d’[ios-vibrator-pro-max](https://github.com/samdenty/ios-vibrator-pro-max) ;
  la méthode pour les impulsions différées du paquet reste fondée sur `label.click()`.
  [`playHaptics`](https://github.com/WebKit/standards-positions/issues/747) reste une proposition.

[`@capacitor/haptics`](https://capacitorjs.com/docs/apis/haptics) dispose d’un
[pont UIKit/Core Haptics](https://github.com/ionic-team/capacitor-haptics/blob/main/ios/Sources/HapticsPlugin/Haptics.swift)
dans une app iOS native empaquetée ; sa [version web](https://github.com/ionic-team/capacitor-haptics/blob/main/src/web.ts)
repose sur `navigator.vibrate`, y compris quand le site est installé.

## Choix pour Révisions scolaires

Sur iPhone, l’app réserve le **tic système** aux gestes de réponse et de validation, dont **Vérifier**.
Le doigt touche un label transparent ; WebKit transmet son clic au switch natif partagé. Le bouton
agit une seule fois après le clic du switch, donc une correction asynchrone ou un bouton qui disparaît
n’interrompt pas le déclenchement. Bonne et mauvaise réponse ont le même tic. Les actions ordinaires
comme les chiffres du pavé restent silencieuses. La célébration iOS reste visuelle et sonore (si le son
est activé) : l’affichage du résultat ne permet pas de lancer l’impulsion seul. Le clavier garde l’action
du bouton sans tic attendu. Le banc permet de comparer deux vrais touchers.

Sur Android, `navigator.vibrate` reçoit un motif complet en un appel pendant l’activation utilisateur.
Durées en millisecondes, en alternant vibration et pause : toucher `8`, bonne réponse `18`,
mauvaise réponse `[24, 65, 24]`, victoire `[22, 50, 22, 110, 40]`. Le banc ajoute 350 ms de pause
entre les deux motifs de réponse. Sans support détecté, le jeu fonctionne sans vibration.

## Vérification en mode autonome, après publication

[WebKit décrit le mode autonome sur iPhone](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/#every-site-can-be-a-web-app-on-ios-and-ipados).
Le chemin haptique inspecté ne dépend pas du mode d’affichage. Le tic simple a été ressenti par
l’utilisateur dans l’app installée ; le retour sur les boutons de validation de cette version reste
à vérifier. Le mode autonome n’ajoute pas de pont natif :

1. Dans Safari, ouvrir [le banc d’essai](https://eric-peiffer.github.io/revisions-scolaires/?test=1#/haptique).
   Toucher l’interrupteur témoin et les quatre gros boutons. Dans **Comparer**, toucher successivement
   **Bonne réponse** puis **Mauvaise réponse** : le tic attendu est le même, le bouton **Toucher** reste silencieux.
2. Dans Safari, choisir **Partager → Sur l’écran d’accueil** et laisser **Ouvrir comme app web** activé
   si proposé. Relancer **Révisions test** depuis son icône. Vérifier « MODE TEST » et
   « Mode : application installée », puis refaire les mêmes touchers. Dans une leçon, envoyer une
   mauvaise réponse via **Vérifier** : un tic au toucher et une seule correction à l’écran. Noter la
   version d’iOS et ce qui est ressenti en Safari et dans l’app installée.
3. Après ce premier lancement connecté, passer en mode avion et rouvrir l’app de test. Vérifier que le
   banc d’essai et une leçon chargent. Au prochain déploiement, rouvrir l’app connectée et essayer
   **Nouvelle version — Actualiser** si la session précédente est restée ouverte.

Le manifeste de test lance directement `?test=1#/haptique`, avec une identité distincte. La progression
de l’élève reste sur son profil habituel. Le cache de publication contient les fichiers de l’application,
pas la progression ni les réponses.
