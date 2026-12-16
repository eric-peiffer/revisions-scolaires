# Refonte de l’interface

## Constat

La page d’accueil affiche les actions et les réglages avant les matières. Un seul long zigzag enchaîne tous les chapitres de la matière active : les titres se repèrent mal et chaque leçon ouvre un panneau intermédiaire. Les écrans secondaires n’ont pas de navigation commune. Les émojis varient selon l’appareil et les surfaces sont prévues pour un fond clair.

Le site public a été consulté en profil de test. Le panneau a accepté le format 390 × 844, mais la capture a échoué (`UnknownVizError`) ; le constat s’appuie sur le DOM et le CSS.

## Navigation proposée

- **Matières** : carte par matière, nombre de leçons réussies et raccourci de reprise. Depuis un ancien profil, proposer d’abord une leçon non terminée dans un chapitre déjà entamé.
- **Matière → chapitre → leçon** : chapitres compacts avec progression, puis chemin vertical de cartes jouables. Le fil d’Ariane et le bouton de sortie ramènent au niveau attendu. La reprise relance la dernière leçon ouverte ; après réussite, elle propose la prochaine leçon non terminée de cette matière.
- **Révisions** : nombre de questions à revoir, fonctionnement et bouton de départ. Après une série, retour à la liste ou nouvelle série.
- **Contrôle** : format annoncé, chapitres regroupés par matière, correction et points à revoir après le contrôle.
- **Profil** : statistiques, accès aux badges et aux réglages. Le thème suit l’appareil en mode Auto ; Clair et Sombre sont mémorisés dans le profil.

La barre basse accompagne les écrans de consultation. En jeu, un bouton de sortie explicite libère la place pour la question et les commandes. Les icônes de l’interface utilisent un sprite SVG local ; les dessins pédagogiques conservent leurs couleurs sémantiques.
