# Une voix anglaise indépendante de l’iPhone

L’app utilisait `speechSynthesis` pour l’anglais de 6e et choisissait explicitement une voix anglaise
exposée par l’appareil. La [Web Speech API](https://webaudio.github.io/web-speech-api/#speechsynthesisvoice-attributes)
expose un nom et une langue déclarés ; « Daniel (en-GB) » ne suffit pas à expliquer la prononciation entendue. Un moteur qui produit
ses propres échantillons audio ne dépend pas de ce choix système.

## Moteurs qui tournent dans le navigateur

- **Piper avec `@diffusionstudio/vits-web`** : [code et documentation](https://github.com/diffusionstudio/vits-web),
  [démo](https://huggingface.co/spaces/diffusionstudio/vits-web). Le texte est synthétisé
  localement par ONNX Runtime Web. Le premier usage télécharge un modèle de voix ; la
  bibliothèque l’enregistre dans le stockage privé du site (OPFS). Safari iOS figure dans
  la [matrice WebAssembly d’ONNX Runtime](https://onnxruntime.ai/docs/get-started/with-javascript/web.html#supported-versions),
  sans garantie de temps de réponse pour le moteur complet dans une PWA installée.
  [Alba en-GB](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/alba/medium)
  représente environ 63 Mo pour le modèle seul. Épingler la version et vérifier la
  licence de la voix : [Alba officiel](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_GB/alba/medium/MODEL_CARD)
  et [le miroir par défaut](https://huggingface.co/diffusionstudio/piper-voices/blob/main/en/en_GB/alba/medium/MODEL_CARD)
  n’ont pas la même provenance. La version officielle actuelle exige Piper 1.5 ou supérieur ;
  sa compatibilité avec ce port n’a pas été vérifiée.
- **Kokoro via `kokoro-js`** : [démo Web](https://huggingface.co/spaces/Xenova/kokoro-web)
  et [modèle ONNX](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX), sous Apache 2.0.
  Il propose des voix britanniques, dont
  [Emma](https://cdn-uploads.huggingface.co/production/uploads/61b253b7ac5ecaae3d1efe0c/_fvGtKMttRI0cZVGqxMh8.wav)
  et [George](https://cdn-uploads.huggingface.co/production/uploads/61b253b7ac5ecaae3d1efe0c/y6VJbCESszLZGupPoqNkF.wav).
  Le modèle quantifié 8 bits documenté pèse 92,4 Mo, avant le moteur et les données de voix.
  Sur un iPhone 16 Pro dans Safari, [un autre projet rapporte des pauses de 5 à 16 secondes](https://github.com/KealJones/tilde#what-it-gets-you)
  entre phrases avec ce modèle en WebAssembly. Ce n’est pas une mesure de cette PWA.
- **eSpeak NG** : [moteur GPL-3.0 ou ultérieure](https://github.com/espeak-ng/espeak-ng),
  compact, avec synthèse par formants. Le projet indique lui-même que son rendu est moins
  naturel qu’une synthèse dérivée d’enregistrements humains. Le [port navigateur officiel](https://github.com/espeak-ng/espeak-ng/tree/master/emscripten)
  utilise Emscripten mais son [Makefile](https://github.com/espeak-ng/espeak-ng/blob/master/emscripten/Makefile)
  désactive WebAssembly ; [un port tiers](https://github.com/ianmarmour/espeak-ng.js) fournit du WASM.

## Choix pour Révisions scolaires

Les phrases sont déjà connues : 168 textes en 6e (écoute, dictées et corrections) et
201 en CE1 (écoute), dont 7 communs. Les 362 **MP3 prégénérés** avec Emma sont dans
`js/audio/emma/`. Le cache PWA les inclut ; l’app lit le même audio sur tous les
appareils sans télécharger le modèle. Pour les textes non enregistrés, `js/speech.js`
continue d’utiliser la voix système correspondant à la langue.

La [documentation Safari](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/Using_HTML5_Audio_Video/Device-SpecificConsiderations/Device-SpecificConsiderations.html)
documente le MP3 et la lecture au toucher. Pour le hors-ligne, vérifier la lecture en
mode avion depuis l’icône de la PWA et la gestion des requêtes partielles du
[cache de médias](https://developer.chrome.com/docs/workbox/serving-cached-audio-and-video).
Kokoro peut produire les clips localement lors de la préparation ; [Polly Neural](https://docs.aws.amazon.com/polly/latest/dg/neural-voices.html)
est une autre option pour la préparation (en ligne), avec des voix britanniques et
[des fichiers dont AWS autorise la redistribution](https://aws.amazon.com/polly/).
Un moteur embarqué serait surtout utile pour du texte inédit à lire à la volée.

## Préparation des clips Emma

`scripts/english-audio-texts.mjs` extrait le texte à prononcer depuis les leçons de CE1 et de 6e.
`scripts/generate-emma-audio.py` utilise Kokoro 1.0, les phonèmes britanniques
(`en-gb`), la voix `bf_emma` et un débit de 0,9. Il prend un dossier local contenant
`config.json`, `kokoro-v1_0.pth` et `bf_emma.pt` de la
[révision épinglée du modèle](https://huggingface.co/hexgrad/Kokoro-82M/tree/f3ff3571791e39611d31c381e3a41a3af07b4987),
puis écrit les MP3 et leur index `clips.js` dans le dossier de sortie demandé. Ajouter
`--reuse-from js/audio/emma` pour conserver les fichiers existants lors d’un ajout de phrases.
La génération nécessite Node.js, Python avec Kokoro (paquet Nix `python313Packages.kokoro`)
et FFmpeg avec `libmp3lame`. Le script vérifie les empreintes des poids et de la voix ;
il ne télécharge rien.
