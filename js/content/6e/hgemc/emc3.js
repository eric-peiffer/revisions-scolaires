// EMC 6e – Séquence 3 : Le droit à la vie privée
// (programme d'EMC, arrêté du 29 mai 2024, BO n°24 du 13 juin 2024).
import { classification } from '../classify.js';

const Q = (prompt, choices, explain) => ({ kind: 'mcq', prompt, choices, answer: 0, explain });
/** Situation: a short scenario, then the question. */
const S = (scene, ask, choices, explain) => Q(`<div class="scenario">${scene}</div>${ask}`, choices, explain);

// ---------- 1. Ma vie privée, mes données ----------

const DONNEES_BINS = [
  { id: 'perso', label: 'Donnée personnelle', icon: '🔐', desc: 'concerne une personne identifiable' },
  { id: 'pas', label: 'Pas personnelle', icon: '🌐', desc: 'ne se rapporte à aucune personne identifiée ou identifiable' },
];

const DONNEES_ITEMS = [
  { label: 'Mon nom et mon prénom', icon: '🪪', bin: 'perso', explain: "Ils permettent de m'<b>identifier</b> directement : donnée personnelle." },
  { label: 'Mon adresse', icon: '🏠', bin: 'perso', explain: "Elle dit où j'habite : <b>donnée personnelle</b>, à protéger." },
  { label: 'Mon numéro de téléphone', icon: '📞', bin: 'perso', explain: "On peut me joindre avec : <b>donnée personnelle</b>." },
  { label: 'Une photo de mon visage', icon: '🤳', bin: 'perso', explain: "Mon visage permet de me reconnaître : <b>donnée personnelle</b>." },
  { label: 'Ma date de naissance', icon: '🎂', bin: 'perso', explain: "Elle aide à m'identifier : <b>donnée personnelle</b>." },
  { label: 'Mon adresse e-mail', icon: '📧', bin: 'perso', explain: "Elle me relie à un compte : <b>donnée personnelle</b>." },
  { label: 'Ma position GPS en direct', icon: '📍', bin: 'perso', explain: "Elle dit où je suis : <b>donnée personnelle</b>, très sensible." },
  { label: 'Mon empreinte digitale', icon: '👆', bin: 'perso', explain: "Elle est unique : c'est une <b>donnée personnelle</b>." },
  { label: 'Le nom de mon collège et ma classe', icon: '🏫', bin: 'perso', explain: "Avec d'autres infos, cela permet de me retrouver : <b>donnée personnelle</b>." },
  { label: 'La capitale de la France', icon: '🗼', bin: 'pas', explain: "Une connaissance générale : elle ne dit <b>rien sur moi</b>." },
  { label: 'La météo de demain', icon: '🌦️', bin: 'pas', explain: "Une information publique, qui ne m'identifie pas." },
  { label: 'La recette des crêpes', icon: '🥞', bin: 'pas', explain: "Une information générale : <b>pas personnelle</b>." },
  { label: 'Le nombre de jours dans une année', icon: '📅', bin: 'pas', explain: "Un fait connu de tous : <b>pas personnel</b>." },
  { label: 'Le titre d\'un film au cinéma', icon: '🎬', bin: 'pas', explain: "Une information publique, qui ne dit rien sur moi." },
  { label: 'Les horaires de la piscine municipale', icon: '🏊', bin: 'pas', explain: "Une information publique : <b>pas personnelle</b>." },
];

const PRIVEE_QUIZ = [
  Q('Qu\'est-ce que la vie privée ?', ['Ce qui concerne ma vie personnelle et intime', 'Tout ce qui est sur Internet', 'Ce qu\'on fait au collège', 'Les règles du collège'],
    "La <b>vie privée</b> : ma famille, ma santé, mes amitiés, mes secrets… Chacun a droit à son respect."),
  S('📔 Le grand frère de Zoé lit son journal intime en cachette.', 'A-t-il le droit ?',
    ['Non : c\'est son intimité', 'Oui, c\'est son frère', 'Oui, s\'il ne dit rien'],
    "Le journal intime fait partie de l'<b>intimité</b> : le lire sans permission ne respecte pas la vie privée."),
  Q('Qu\'est-ce qu\'une donnée personnelle ?', ['Une information sur une personne identifiée ou identifiable', 'Un jeu vidéo', 'Un mot de passe de wifi public', 'Une information sur la météo'],
    "Une <b>donnée personnelle</b> concerne une personne identifiée ou qu'on peut reconnaître, directement ou en rapprochant plusieurs informations."),
  Q('Quel mot de passe est le plus sûr ?', ['Lune!Vélo7Tigre', '123456', 'motdepasse', 'Mon prénom'],
    "Un bon <b>mot de passe</b> est long et mélange lettres, chiffres et symboles, sans info facile à deviner."),
  S('🔑 Ton meilleur ami te demande ton mot de passe pour jouer sur ton compte.', 'Que fais-tu ?',
    ['Je le garde secret', 'Je le lui donne', 'Je le publie sur le groupe de classe'],
    "Un mot de passe reste <b>secret</b> : même un ami pourrait l'utiliser ou le répéter, volontairement ou non."),
  Q('Que fait la CNIL ?', ['Elle protège les données personnelles', 'Elle vend des téléphones', 'Elle crée des jeux vidéo', 'Elle élit les maires'],
    "La <b>CNIL</b> (Commission nationale de l'informatique et des libertés) veille au respect de nos données personnelles."),
  Q('Qu\'est-ce qu\'une trace numérique ?', ['Ce que je laisse sur Internet en naviguant', 'Une empreinte de chaussure', 'Un dessin au feutre', 'Une tache sur l\'écran'],
    "Recherches, likes, photos, commentaires… laissent des <b>traces numériques</b> difficiles à effacer."),
  S('💻 Malo a fini sur l\'ordinateur du CDI.', 'Que doit-il faire ?',
    ['Se déconnecter de son compte', 'Laisser sa session ouverte', 'Écrire son mot de passe sur un papier'],
    "Se <b>déconnecter</b> empêche quelqu'un d'autre d'utiliser son compte et ses données."),
];

const PRIVEE_PAIRS = [
  { a: '🔐 Donnée personnelle', b: 'Info sur une personne identifiable', explain: "Une <b>donnée personnelle</b> peut servir à te reconnaître (ton nom, par exemple), ou donner une information sur toi quand on sait déjà qui tu es." },
  { a: '👣 Trace numérique', b: 'Ce que je laisse en ligne', explain: "Chaque clic, like ou publication laisse une <b>trace numérique</b>." },
  { a: '🛡️ CNIL', b: 'Protège nos données', explain: "La <b>CNIL</b> veille au respect de nos données personnelles." },
  { a: '🎭 Pseudonyme', b: 'Nom inventé en ligne', explain: "Un <b>pseudonyme</b> évite de donner son vrai nom sur Internet." },
  { a: 'Majorité numérique (loi de 2023)', b: 'Seuil de 15 ans prévu par le texte', explain: "La loi de 2023 prévoyait qu'avant <b>15 ans</b>, il faudrait l'accord d'un parent ou d'un autre titulaire de l'autorité parentale pour s'inscrire sur un réseau social. Cette règle n'est pas entrée en vigueur." },
  { a: '☎️ 3018', b: 'Numéro contre le cyberharcèlement', explain: "Le <b>3018</b> est le numéro national, gratuit et anonyme, contre le harcèlement et le cyberharcèlement." },
];

// ---------- 2. Le droit à l'image ----------

const IMAGE_DOC = [
  {
    title: 'Code civil, article 9',
    text: '« Chacun a droit au <b>respect de sa vie privée</b>. »',
    source: 'Code civil, article 9 (extrait)',
    questions: [
      Q('D\'après l\'article 9 du Code civil, qui a droit au respect de sa vie privée ?', ['Chacun, enfants compris', 'Seulement les adultes', 'Seulement les personnes célèbres'],
        "« <b>Chacun</b> » : tout le monde, enfants compris, a droit au respect de sa vie privée."),
      Q('D\'après l\'article 9 du Code civil, publier sans accord la photo d\'un ami en pyjama…', ['ne respecte pas sa vie privée', 'est toujours permis', 'est obligatoire'],
        "Son <b>image</b> fait partie de sa vie privée : il faut son accord avant de la publier."),
      Q('Le droit au respect de la vie privée (article 9 du Code civil) protège notamment…', ['l\'image et les secrets de chacun', 'les dates des vacances scolaires', 'les horaires de bus'],
        "Il protège l'<b>image</b>, l'intimité, la santé, la famille… de chaque personne."),
    ],
  },
];

const IMAGE_QUIZ = [
  S('🧒 Léa veut publier une photo de classe où l\'on voit ses camarades.', 'Que doit-elle faire ?',
    ['Demander leur accord (et celui des parents)', 'La publier tout de suite', 'Flouter seulement son visage à elle'],
    "C'est le <b>droit à l'image</b> : chacun décide si sa photo peut être publiée. Pour un mineur, les parents donnent aussi leur accord."),
  S('😂 Hugo a filmé un camarade qui tombe à la cantine.', 'Peut-il partager la vidéo ?',
    ['Non : il faut l\'accord du camarade', 'Oui, c\'est drôle', 'Oui, si beaucoup de gens la likent'],
    "Partager une image qui <b>humilie</b> quelqu'un, sans son accord, ne respecte pas son droit à l'image."),
  S('📸 Inès voit une photo d\'elle publiée sans son accord.', 'Que peut-elle faire ?',
    ['Demander qu\'elle soit retirée', 'Rien, c\'est trop tard', 'Publier une photo pire de l\'autre'],
    "Elle peut demander le <b>retrait</b> de la photo, et en parler à un adulte. Ne pas se venger !"),
  Q('Qu\'est-ce que le droit à l\'image ?', ['Décider si on peut publier ma photo', 'Avoir le droit de photographier tout le monde', 'Acheter des images', 'Dessiner en classe'],
    "Le <b>droit à l'image</b> permet à chacun d'accepter ou de refuser la diffusion de sa photo."),
  S('🏖️ Tom veut publier ses photos de vacances où l\'on voit sa maison et son adresse.', 'Est-ce prudent ?',
    ['Non : cela révèle où il habite', 'Oui, sans risque', 'Oui, si la photo est belle'],
    "Une photo peut révéler des <b>données personnelles</b> (adresse, lieu) : mieux vaut les cacher."),
  S('🤳 Sami prend un selfie avec un ami et veut le publier.', 'Que doit-il faire avant ?',
    ['Demander l\'accord de son ami', 'Rien, c\'est son téléphone', 'Ajouter un filtre'],
    "Même sur un selfie, l'ami a son <b>droit à l'image</b> : on lui demande avant."),
  Q('Une photo publiée en ligne…', ['peut être copiée et rester longtemps', 'disparaît au bout d\'une heure', 'ne peut jamais être partagée', 'reste toujours privée'],
    "Une fois en ligne, une image peut être <b>copiée et partagée</b> : on ne la contrôle plus."),
  S('👨‍👩‍👧 Les parents de Clara veulent publier une photo d\'elle bébé dans son bain. Clara n\'est pas d\'accord.', 'Que dit la loi ?',
    ['Les parents doivent respecter la vie privée de Clara', 'Les parents font ce qu\'ils veulent', 'Clara n\'a aucun droit'],
    "Les parents protègent le <b>droit à l'image</b> de leur enfant et doivent tenir compte de son avis."),
  S('🎥 Un élève a filmé son professeur en classe et veut mettre la vidéo en ligne pour se moquer de lui.', 'Peut-il publier cette vidéo sans son accord ?',
    ['Non, le professeur a un droit à l\'image', 'Oui, pour s\'amuser', 'Oui, si la vidéo est courte'],
    "Le <b>droit à l'image</b> protège aussi le professeur : on ne diffuse pas cette vidéo sans son accord."),
];

const IMAGE_CARDS = [
  { label: '🙋 Demander l\'accord avant de publier', good: true, explain: "Demander l'<b>accord</b>, c'est respecter le droit à l'image." },
  { label: '🔒 Mettre son compte en privé', good: true, explain: "Un compte <b>privé</b> limite qui voit tes photos." },
  { label: '🎭 Utiliser un pseudonyme', good: true, explain: "Un <b>pseudonyme</b> protège ta vraie identité." },
  { label: '🙈 Cacher son adresse sur une photo', good: true, explain: "Tu protèges tes <b>données personnelles</b>." },
  { label: '🗑️ Supprimer une photo si on te le demande', good: true, explain: "Chacun peut demander le <b>retrait</b> de sa photo." },
  { label: '🤔 Réfléchir avant de poster', good: true, explain: "Ce qui est en ligne peut <b>rester longtemps</b> : on réfléchit d'abord." },
  { label: '📤 Publier la photo d\'un ami sans lui demander', good: false, explain: "Sans son accord, c'est contraire à son <b>droit à l'image</b>." },
  { label: '📍 Partager sa position en direct à tous', good: false, explain: "Ta position est une <b>donnée personnelle</b> sensible." },
  { label: '😂 Diffuser une vidéo humiliante', good: false, explain: "Humilier quelqu'un en ligne peut être du <b>cyberharcèlement</b>." },
  { label: '🔑 Donner son mot de passe à un copain', good: false, explain: "Un mot de passe reste <b>secret</b>." },
  { label: '🏠 Écrire son adresse en commentaire', good: false, explain: "N'importe qui pourrait la lire : c'est une <b>donnée personnelle</b>." },
  { label: '🎥 Filmer quelqu\'un en cachette pour le poster', good: false, explain: "Filmer et diffuser sans accord viole le <b>droit à l'image</b>." },
];

// ---------- 3. Réseaux sociaux et cyberharcèlement ----------

const CYBER_SEQ = [
  {
    title: 'Remets dans l’ordre : demander l’accord sur la version précise d’une photo avant de la publier 📸',
    steps: [
      'Préparer la photo à partager : repérer les personnes et masquer les informations privées',
      'Présenter cette version aux personnes et leur préciser qui pourra la voir',
      'Demander et obtenir leur accord pour cette photo et ce public',
      'Publier la version acceptée auprès du public convenu',
    ],
    explain: "L’accord porte sur la version montrée et sur le public annoncé. Si l’accord manque ou si l’on veut changer la photo ou le public, on attend avant de publier.",
  },
];

const CYBER_DOC = [
  {
    title: 'Déclaration des droits de l\'homme et du citoyen (1789), article 11',
    text: '« La libre communication des pensées et des opinions est un des droits les plus précieux de l\'homme : tout citoyen peut donc parler, écrire, imprimer librement, <b>sauf à répondre de l\'abus de cette liberté</b> dans les cas déterminés par la loi. »',
    source: 'DDHC, 26 août 1789, article 11',
    questions: [
      Q('D\'après l\'article 11 de la Déclaration de 1789, peut-on tout écrire en ligne sans conséquence ?', ['Non, on répond des abus devant la loi', 'Oui, la liberté n\'a pas de limite', 'Oui, sous un pseudonyme'],
        "La liberté d'expression est précieuse, mais on doit « <b>répondre de l'abus</b> » : insultes et harcèlement sont punis."),
      Q('D\'après l\'article 11 de la Déclaration de 1789, la libre communication des opinions est…', ['un des droits les plus précieux', 'interdite', 'réservée aux journalistes'],
        "C'est la <b>liberté d'expression</b>, l'un des droits les plus précieux de l'Homme."),
    ],
  },
];

const CYBER_QUIZ = [
  Q("La règle de la loi de 2023 sur l'inscription aux réseaux sociaux avant 15 ans est-elle entrée en vigueur ?",
    ["Non, le décret qui devait fixer la date n'a pas été publié", "Oui, dès le vote de la loi", "Oui, dès la rentrée 2026"],
    "La loi de 2023 prévoyait l'accord parental avant <b>15 ans</b>. Cette règle n'est pas entrée en vigueur. En 2026, une autre loi a été votée, mais le Conseil constitutionnel a censuré son article qui interdisait l'accès aux réseaux sociaux aux moins de 15 ans."),
  S('💬 Sur le groupe de classe, des élèves envoient chaque jour des moqueries à Nathan.', 'Comment appelle-t-on cela ?',
    ['Du cyberharcèlement', 'Une simple blague', 'Une discussion normale'],
    "Des attaques <b>répétées</b> en ligne, c'est du <b>cyberharcèlement</b> : c'est un délit."),
  S('🔁 Sara reçoit une photo moqueuse d\'un camarade. On lui dit de la transférer.', 'Que doit-elle faire ?',
    ['Ne pas la relayer et prévenir un adulte', 'La transférer à tous', 'Ajouter un commentaire drôle'],
    "<b>Relayer</b> ou liker, c'est participer au harcèlement. On ne partage pas et on alerte un adulte."),
  Q('Quel numéro appeler en cas de harcèlement ou de cyberharcèlement ?', ['Le 3018', 'Le 18', 'Le 15', 'Le 112'],
    "Le <b>3018</b> est gratuit et anonyme : des professionnels écoutent et aident à faire retirer des contenus."),
  Q('Le cyberharcèlement est-il puni par la loi ?', ['Oui, c\'est un délit', 'Non, ce n\'est qu\'en ligne', 'Seulement pour les adultes'],
    "Le <b>harcèlement</b>, en ligne comme au collège, est un <b>délit</b> puni par la loi, même pour les mineurs."),
  S('😢 Théo reçoit des messages méchants d\'un inconnu.', 'Quelle est la première chose à faire ?',
    ['En parler à un adulte de confiance', 'Répondre avec des insultes', 'Garder le secret'],
    "Ne pas rester seul : <b>en parler</b> à un parent, un professeur, le CPE ou appeler le 3018."),
  S('👤 Un inconnu en ligne demande à Lina sa photo et son adresse.', 'Que doit-elle faire ?',
    ['Refuser et prévenir un adulte', 'Envoyer la photo', 'Donner seulement l\'adresse'],
    "On ne donne <b>jamais</b> de données personnelles à un inconnu : il peut mentir sur qui il est."),
  Q('Pourquoi beaucoup de réseaux sociaux imposent-ils un âge minimum ?', ['Pour protéger les plus jeunes', 'Pour vendre plus', 'Par hasard', 'Pour gêner les élèves'],
    "Un <b>âge minimum</b> protège les enfants des contenus et des contacts dangereux."),
  S('🙁 Tu vois qu\'un camarade est harcelé en ligne, mais ce n\'est pas toi la cible.', 'Que fais-tu ?',
    ['Je le soutiens et je préviens un adulte', 'Je ne dis rien', 'Je like les moqueries'],
    "Le <b>témoin</b> peut tout changer : soutenir la victime et alerter un adulte."),
  Q('Écrire des insultes sous un pseudonyme…', ['est aussi puni : on peut être retrouvé', 'n\'a aucune conséquence', 'est autorisé'],
    "Un pseudonyme ne rend pas <b>invisible</b> : la justice peut retrouver l'auteur des messages."),
  Q('Qui peut voir une publication sur un compte public ?', ['N\'importe qui', 'Seulement mes amis', 'Seulement mes parents', 'Personne'],
    "Sur un compte <b>public</b>, tout le monde peut voir, copier et partager tes publications."),
  S('🧑‍💻 Emma reçoit une demande d\'ami d\'un inconnu qui dit avoir 12 ans.', 'Que doit-elle faire ?',
    ['Ne pas accepter quelqu\'un qu\'elle ne connaît pas', 'Accepter, il a son âge', 'Lui envoyer son numéro'],
    "En ligne, on ne sait pas <b>qui est vraiment</b> derrière un profil : on n'accepte que des gens connus en vrai."),
];

// ---------- 4. Vrai ou fake news ? ----------

const INFO_CARDS = [
  { label: '🔎 Vérifier qui a écrit l\'info', good: true, explain: "Connaître la <b>source</b> aide à savoir si on peut lui faire confiance." },
  { label: 'Comparer deux enquêtes et vérifier qu’elles ne reprennent pas la même annonce', good: true, explain: "<b>Croiser les sources</b> suppose qu’elles ne se recopient pas. Deux articles tirés d’une même dépêche ne font qu’une seule origine." },
  { label: '📅 Regarder la date de l\'info', good: true, explain: "Une vieille info partagée comme nouvelle peut <b>tromper</b>." },
  { label: '🖼️ Chercher d\'où vient une photo', good: true, explain: "Une photo peut être <b>sortie de son contexte</b> ou truquée." },
  { label: 'Lire l’article et voir si les faits rapportés soutiennent le titre', good: true, explain: "Un titre peut exagérer pour attirer les clics. Vérifier les faits cités aide à distinguer ce qu’on sait de ce que le titre affirme." },
  { label: '🙋 Demander à un adulte ou au prof', good: true, explain: "Un adulte peut t'aider à <b>vérifier</b> une info." },
  { label: '🔁 Partager une info sans la lire', good: false, explain: "Partager sans vérifier peut <b>propager</b> une fausse information." },
  { label: '👍 Croire une info parce qu\'elle a beaucoup de likes', good: false, explain: "Le nombre de likes ne prouve <b>pas</b> qu'une info est vraie." },
  { label: '😱 Transférer une alerte qui fait peur', good: false, explain: "Les fausses alertes jouent sur la <b>peur</b> : on vérifie d'abord." },
  { label: '📲 Croire un message « transfère à 10 amis »', good: false, explain: "Les chaînes de messages sont souvent des <b>canulars</b>." },
  { label: '🙈 Lire seulement le titre', good: false, explain: "Le titre peut <b>exagérer</b> : il faut lire l'article." },
  { label: '🎞️ Croire une vidéo sans connaître sa source', good: false, explain: "Une vidéo peut être <b>montée ou truquée</b>, même par une IA." },
];

const INFO_QUIZ = [
  Q('Qu\'est-ce qu\'une « fake news » ?', ['Une fausse information présentée comme vraie', 'Une info très récente', 'Un journal télévisé', 'Une info vérifiée'],
    "Une <b>fake news</b> (infox) est une fausse information, diffusée pour tromper, faire peur ou faire cliquer."),
  S('🦈 Une vidéo montre « un requin dans une rue inondée de Paris ». Elle a 2 millions de vues.', 'Que faire ?',
    ['Vérifier la source avant d\'y croire', 'La croire : beaucoup l\'ont vue', 'La partager vite'],
    "Beaucoup de vues ne prouvent rien : on <b>vérifie la source</b> et on <b>croise</b> avec des médias sérieux."),
  Q('Deux sites annoncent que le collège fermera demain. Tous les deux copient le même message anonyme. Quelle vérification apporterait une source indépendante ?', ['Chercher une annonce du collège sur l’ENT', 'Chercher un troisième site qui recopie le même message', 'Comparer le nombre de vues des deux sites'],
    "Les deux sites reprennent la même origine ; ils ne se confirment pas entre eux. Une annonce du collège apporte une source indépendante et directement concernée."),
  S('📢 Un message dit : « Demain, pas d\'école dans toute la France ! Partage vite ! »', 'Que fais-tu ?',
    ['Je vérifie sur le site du collège', 'Je le partage à tous', 'Je reste chez moi demain'],
    "On vérifie auprès d'une <b>source officielle</b> (collège, ENT) avant de croire et de partager."),
  Q('Quelle source est la plus fiable pour une info scientifique ?', ['Un site de scientifiques reconnus', 'Un commentaire anonyme', 'Une chaîne de messages', 'Une rumeur dans la cour'],
    "Une source <b>fiable</b> dit qui elle est, cite ses preuves et est reconnue pour son sérieux."),
  S('🖼️ Une photo montre un « monstre » sur une plage. Elle n\'a ni date ni auteur.', 'Que penser ?',
    ['Se méfier : pas de source, pas de date', 'C\'est forcément vrai', 'C\'est une preuve scientifique'],
    "Sans <b>auteur</b> ni <b>date</b>, une image n'est pas fiable : elle peut être truquée."),
  Q('Pourquoi certains créent-ils des fausses informations ?', ['Pour tromper, faire peur ou gagner de l\'argent', 'Pour informer honnêtement', 'Par obligation légale'],
    "Plus une fausse info choque, plus elle est partagée et rapporte des <b>clics</b> (donc de l'argent)."),
  S('🎭 Un site d\'humour publie une fausse info pour faire rire. Ton ami la croit vraie.', 'Que lui dis-tu ?',
    ['Que c\'est un site parodique, pour rire', 'Que c\'est vrai', 'De la partager'],
    "Certains sites sont <b>parodiques</b> : il faut savoir qui publie pour comprendre l'info."),
  Q('Avant de partager une information, il faut…', ['vérifier qu\'elle est vraie', 'compter les likes', 'regarder les couleurs', 'la partager vite'],
    "Partager, c'est être <b>responsable</b> : on vérifie avant, pour ne pas propager de fausses infos."),
  Q('Un média sérieux…', ['dit qui écrit et cite ses sources', 'ne donne jamais de date', 'cache le nom des auteurs', 'invente des témoins'],
    "Un média fiable indique l'<b>auteur</b>, la <b>date</b> et ses <b>sources</b>."),
];

export default {
  id: 'hgemc-emc3',
  subject: 'hgemc',
  title: 'EMC 3 – Le droit à la vie privée',
  short: 'EMC 3',
  lessons: [
    {
      id: '6e-emc3-donnees', title: 'Ma vie privée, mes données', icon: 'lock', engine: 'mix', topic: 'Vie privée et données personnelles',
      params: {
        parts: [
          { engine: 'sort', params: { bins: DONNEES_BINS, items: DONNEES_ITEMS, perRound: 6, prompt: 'Donnée personnelle ou pas ? Range chaque carte !' } },
          { engine: 'memory', params: { pairs: PRIVEE_PAIRS, perGame: 4, prompt: 'Associe chaque mot à sa définition !' } },
          { engine: 'quiz', params: { questions: PRIVEE_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-emc3-image', title: "Le droit à l'image", icon: 'file', engine: 'mix', topic: "Le droit à l'image",
      params: {
        parts: [
          { engine: 'sort', params: classification('Classe les décisions : protègent-elles l’image et la vie privée des personnes ?', IMAGE_CARDS, 8, 'Protège l’image ou la vie privée', 'Met en danger l’image ou la vie privée') },
          { engine: 'doc', params: { docs: IMAGE_DOC, count: 1 } },
          { engine: 'quiz', params: { questions: IMAGE_QUIZ, count: 4 } },
        ],
      },
    },
    {
      id: '6e-emc3-reseaux', title: 'Réseaux sociaux et cyberharcèlement', icon: 'lock', engine: 'mix', topic: 'Réseaux sociaux et cyberharcèlement',
      params: {
        parts: [
          { engine: 'order', params: { sequences: CYBER_SEQ, count: 1 } },
          { engine: 'doc', params: { docs: CYBER_DOC, count: 1 } },
          { engine: 'quiz', params: { questions: CYBER_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: '6e-emc3-infos', title: 'Vrai ou fake news ?', icon: 'file', engine: 'mix', topic: 'Vérifier une information',
      params: {
        parts: [
          { engine: 'sort', params: classification('Classe les démarches face à une information : permettent-elles de la vérifier ?', INFO_CARDS, 8, 'Aide à vérifier', 'N’aide pas à vérifier') },
          { engine: 'quiz', params: { questions: INFO_QUIZ, count: 5 } },
        ],
      },
    },
    {
      id: '6e-emc3-boss', title: 'Défi du chapitre', icon: 'trophy', engine: 'mix', boss: true, topic: 'Le droit à la vie privée (révision)',
      params: {
        parts: [
          { engine: 'sort', params: { bins: DONNEES_BINS, items: DONNEES_ITEMS, perRound: 4 } },
          { engine: 'memory', params: { pairs: PRIVEE_PAIRS, perGame: 4, prompt: 'Associe chaque mot à sa définition !' } },
          { engine: 'quiz', params: { questions: [...PRIVEE_QUIZ, ...IMAGE_QUIZ, ...CYBER_QUIZ, ...INFO_QUIZ], count: 5 } },
        ],
      },
    },
  ],
};
