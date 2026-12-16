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
| [ios-haptics (CodePen)](https://codepen.io/tijnjh/pen/KwpgPqB) | La démo superpose le switch ; le paquet MIT récent superpose un **label** pour préserver le défilement. Son [mainteneur confirme un essai positif sur iOS 27](https://github.com/tijnjh/ios-haptics/pull/13#issuecomment-5781484987). |
| [browser-haptic](https://playground-neon-gamma.vercel.app/) | Le [`attach()` publié en source](https://github.com/KemalEmirhan/browser-haptic/blob/main/src/haptic.ts) utilise le label transparent et relaie aussi l’action applicative. |
| [Switch natif de WebKit](https://codepen.io/jensimmons/full/GReLKWg) | Témoin : toucher directement l’interrupteur natif. |
| [Fathom](https://fathom-mocha.vercel.app/) | Switch transparent touché directement. L’auteur [rapporte un succès sur iPhone physique sous iOS 26.5](https://github.com/m1ckc3s/project-fathom#readme) ; la démo publique répondait 404 lors de la recherche. |
| [tappt](https://tappt.mxerf.com/) | Le [mainteneur a testé `attach()` sur Safari 26.6.1](https://github.com/mxerf/tappt/pull/5). Le [playground en ligne](https://tappt.mxerf.com/app.js) ne chargeait pas cette méthode lors de la recherche. |

[`web-haptics` 0.0.6](https://registry.npmjs.org/web-haptics/latest) utilise encore le
[`label.click()` programmatique](https://github.com/lochie/web-haptics/blob/web-haptics%400.0.6/packages/web-haptics/src/lib/web-haptics/index.ts)
en l’absence de `navigator.vibrate` ; [rupture signalée sur iOS 26.5](https://github.com/lochie/web-haptics/issues/41).
[`@capacitor/haptics`](https://capacitorjs.com/docs/apis/haptics) dispose d’un
[pont UIKit/Core Haptics](https://github.com/ionic-team/capacitor-haptics/blob/main/ios/Sources/HapticsPlugin/Haptics.swift)
dans une app iOS native empaquetée ; sa [version web](https://github.com/ionic-team/capacitor-haptics/blob/main/src/web.ts)
repose sur `navigator.vibrate`, y compris quand le site est installé.

## Choix pour Révisions scolaires

L’ancien switch était bien associé à son label, mais seul JavaScript touchait ce label. C’est le point
bloquant sur iOS récent, indépendamment du son, du placement hors écran et des délais du jeu.
Comme `ios-haptics`, l’app fait toucher un **label transparent**, au-dessus du bouton. WebKit transmet
alors le clic au switch natif partagé, qui est caché et reste monté. Le bouton exécute son action une
fois, après réception du clic par le switch : même un bouton qui disparaît aussitôt peut donner un tic.
Pas de dépendance externe. Le clavier conserve l’action du bouton, sans tic iOS promis. Les glissers,
validations asynchrones et fins de leçon ne peuvent pas lancer d’impulsion iOS autonome.

## Vérification en mode autonome, après publication

[WebKit décrit le mode autonome sur iPhone](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/#every-site-can-be-a-web-app-on-ios-and-ipados).
Le chemin haptique inspecté n’a pas de condition liée au mode d’affichage, mais aucun essai public trouvé
ne documente explicitement un tic ressenti sur iOS 26.5+ **dans une PWA lancée depuis son icône**.
Le mode autonome n’ajoute pas de pont natif. La confirmation reste à faire sur l’iPhone concerné :

1. Dans Safari, ouvrir [le banc d’essai](https://eric-peiffer.github.io/revisions-scolaires/?test=1#/haptique).
   Toucher l’interrupteur témoin, puis les quatre gros boutons. Comparer avec WebKit ou browser-haptic.
2. Dans Safari, choisir **Partager → Sur l’écran d’accueil** et laisser **Ouvrir comme app web** activé
   si proposé. Relancer **Révisions test** depuis son icône. Vérifier « MODE TEST » et
   « Mode : application installée », puis refaire les mêmes touchers. Les quatre boutons peuvent donner
   le même tic. Noter la version d’iOS et ce qui est ressenti en Safari et dans l’app installée.
3. Après ce premier lancement connecté, passer en mode avion et rouvrir l’app de test. Vérifier que le
   banc d’essai et une leçon chargent. Au prochain déploiement, rouvrir l’app connectée et essayer
   **Nouvelle version — Actualiser** si la session précédente est restée ouverte.

Le manifeste de test lance directement `?test=1#/haptique`, avec une identité distincte. La progression
de l’élève reste sur son profil habituel. Le cache de publication contient les fichiers de l’application,
pas la progression ni les réponses.
