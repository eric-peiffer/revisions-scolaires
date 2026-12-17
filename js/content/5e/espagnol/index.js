import { chapter, lesson, question } from '../outils.js';

const subject = 'espagnol';

function reading(id, title, source, text, questions) {
  return lesson(`es-${id}-lecture`, 'Lire et comprendre', 'file', 'doc', {
    docs: [{ title, source, text: `<span lang="es-MX">${text}</span>`, questions }],
  });
}

function sentences(id, items) {
  return lesson(`es-${id}-phrases`, 'Construire des phrases', 'chat', 'builder', {
    items: items.map(([prompt, answer, explain, wrong]) => ({
      prompt, answer, explain, recall: question(prompt, answer, wrong, explain),
    })),
  });
}

export default [
  chapter(subject, 'es-portraits', 'Retratos – Espagnol LVB (A1+)', 'Portraits', [
    reading('portraits', 'Frida Kahlo y la Casa Azul', 'D’après le Museo Frida Kahlo, La Casa Azul.', `
      Frida Kahlo es una pintora mexicana. Pinta muchos autorretratos: se pinta a sí misma.
      La Casa Azul, en Coyoacán, es la casa de Frida. Hoy es un museo.
    `, [
      question('¿De qué país es Frida Kahlo?', 'De México', ['De España', 'De Chile'],
        '« Mexicana » désigne une femme du Mexique ; le nom du pays s’écrit « México ».'),
      question('¿A quién pinta Frida en un autorretrato?', 'A sí misma', ['A otra artista', 'A una visitante del museo'],
        '« Se pinta a sí misma » signifie « elle se peint elle-même » : c’est le principe d’un autoportrait.'),
      question('Que peut-on visiter à la Casa Azul aujourd’hui ?', 'Un musée', ['Une école', 'Un théâtre'],
        '« Hoy » = aujourd’hui. La dernière phrase dit « Hoy es un museo ».'),
    ]),
    sentences('portraits', [
      ['Traduis : Je m’appelle Lucía.', 'Me llamo Lucía.', '« Me llamo » signifie « je m’appelle ». On peut omettre « yo » : « llamo » indique déjà la personne.', ['Me llama Lucía.', 'Se llama Lucía.']],
      ['Traduis : J’ai douze ans.', 'Tengo doce años.', 'Pour l’âge, on emploie « tener » (avoir) : « tengo » = j’ai. « Doce » signifie douze.', ['Tiene doce años.', 'Tengo dos años.']],
      ['Traduis : Frida est mexicaine.', 'Frida es mexicana.', 'Pour donner la nationalité, on dit « es » (verbe « ser »). « Mexicana » s’accorde avec Frida.', ['Frida está mexicana.', 'Frida es mexicano.']],
    ]),
  ], 'Le parcours de l’application est l’espagnol en LVB (cible A1+) et propose des activités écrites sur les six axes. Présente ton autoportrait : prénom, âge et une chose que tu aimes.'),

  chapter(subject, 'es-quotidien', 'Un día en Oaxaca', 'Quotidien', [
    reading('quotidien', 'El sábado de Sofía', 'Message fictif.', `
      Vivo en Oaxaca. El sábado desayuno a las ocho. Por la mañana voy al mercado con mi abuela.
      Por la tarde, si llueve, leo en casa. En verano llueve a menudo.
    `, [
      question('¿A qué hora desayuna Sofía el sábado?', 'A las ocho', ['A las siete', 'A las nueve'],
        '« Desayuno » signifie « je prends mon petit déjeuner ». « A las ocho » indique huit heures.'),
      question('¿Adónde va Sofía por la mañana?', 'Al mercado', ['A la escuela', 'Al parque'],
        '« Voy al mercado » = je vais au marché. « Al » réunit « a » (à) et « el » (le).'),
      question('Que fait Sofía quand il pleut l’après-midi ?', 'Elle lit chez elle.', ['Elle va au marché.', 'Elle joue dehors.'],
        '« Si llueve » = s’il pleut ; « leo en casa » = je lis chez moi.'),
    ]),
    sentences('quotidien', [
      ['Traduis : J’habite à Oaxaca.', 'Vivo en Oaxaca.', '« Vivo » = j’habite et « en » introduit le nom de la ville.', ['Vive en Oaxaca.', 'Vivo a Oaxaca.']],
      ['Traduis : Le marché ouvre à huit heures.', 'El mercado abre a las ocho.', '« Abre » = ouvre. Pour indiquer une heure, on dit « a las ocho ».', ['El mercado cierra a las ocho.', 'El mercado abre a la ocho.']],
      ['Commence par « En verano » : En été, il pleut.', 'En verano, llueve.', '« En verano » = en été. On dit « llueve » sans ajouter de pronom sujet.', ['En verano, llueven.', 'En verano, llover.']],
    ]),
  ], 'Écris à Sofía une phrase sur ton samedi et une phrase sur le temps qu’il fait chez toi.'),

  chapter(subject, 'es-ecole-loisirs', 'Después de clase', 'École et loisirs', [
    reading('ecole-loisirs', 'Actividades en una escuela de Guadalajara', 'Affiche fictive.', `
      <b>Lunes:</b> taller de dibujo en la biblioteca, a las tres.<br>
      <b>Miércoles:</b> fútbol en el patio, a las cuatro. Trae una botella de agua.<br>
      <b>Viernes:</b> club de música en el salón tres, a las tres.
    `, [
      question('¿Dónde es el taller de dibujo?', 'En la biblioteca', ['En el patio', 'En el salón tres'],
        'La ligne du lundi associe « taller de dibujo » (atelier de dessin) et « biblioteca » (bibliothèque).'),
      question('¿Qué hay que traer para jugar al fútbol?', 'Una botella de agua', ['Un libro', 'Una guitarra'],
        '« Trae » est une consigne : apporte. « Una botella de agua » signifie une bouteille d’eau.'),
      question('¿Qué día es el club de música?', 'El viernes', ['El lunes', 'El miércoles'],
        '« Viernes » signifie vendredi. « Lunes » désigne le lundi et « miércoles » le mercredi.'),
    ]),
    sentences('ecole-loisirs', [
      ['Traduis : J’aime dessiner.', 'Me gusta dibujar.', 'Pour une activité que l’on aime, « me gusta » est suivi de l’infinitif : « dibujar ».', ['Me gustan dibujar.', 'Te gusta dibujar.']],
      ['Traduis avec « quiero » : Je veux jouer au football.', 'Quiero jugar al fútbol.', 'Après « quiero » (je veux), « jugar » reste à l’infinitif. Jouer au football se dit « jugar al fútbol ».', ['Quiero juego al fútbol.', 'Quiero jugar con el balón.']],
      ['Traduis : Où est la bibliothèque ?', '¿Dónde está la biblioteca?', 'On emploie « está » pour localiser un bâtiment, et « es » pour indiquer où a lieu un événement : « ¿Dónde es el taller? »', ['¿Dónde es la biblioteca?', '¿Cómo es la biblioteca?']],
    ]),
  ], 'Choisis une activité de l’affiche et écris à un camarade le jour, l’heure et le lieu.'),

  chapter(subject, 'es-reel-imaginaire', 'Un ajolote extraordinario', 'Réel et imaginaire', [
    reading('reel-imaginaire', 'Del canal al cuento', 'Première phrase d’après l’UNAM (Laboratorio de Restauración Ecológica) ; scène inventée.', `
      <b>En la realidad:</b> el ajolote es un animal acuático que vive en los canales de Xochimilco, en Ciudad de México.<br>
      <b>En el cuento:</b> Ana ve un ajolote en un canal. El animal habla: « Hola, Ana. ¡Tengo una casa debajo del agua! »
    `, [
      question('¿Dónde vive el ajolote en la realidad?', 'En los canales de Xochimilco', ['En el desierto', 'En las montañas'],
        '« Acuático » indique qu’il vit dans l’eau. La phrase de départ situe son habitat dans les canaux de Xochimilco.'),
      question('Dans le conte, qu’est-ce qui relève de l’imaginaire ?', 'L’axolotl parle à Ana.', ['Ana voit un canal.', 'L’axolotl vit dans l’eau.'],
        '« El animal habla » : l’animal parle. Les canaux de Xochimilco et les axolotls existent réellement.'),
      question('¿Dónde está la casa del ajolote del cuento?', 'Debajo del agua', ['Cerca de la escuela', 'Encima del puente'],
        '« Debajo de » = sous ; « del agua » ici réunit « de » et « el agua ».'),
    ]),
    sentences('reel-imaginaire', [
      ['Traduis : Ana voit un animal.', 'Ana ve un animal.', '« Ve » vient du verbe « ver » (voir). « Un animal » est le complément.', ['Ana veo un animal.', 'Un animal ve a Ana.']],
      ['Traduis : Il y a un canal.', 'Hay un canal.', '« Hay » signifie « il y a », au singulier comme au pluriel.', ['Hay un río.', 'No hay un canal.']],
      ['Traduis : L’animal parle avec Ana.', 'El animal habla con Ana.', '« Habla » signifie « il ou elle parle ». « Con » signifie « avec ».', ['El animal habla de Ana.', 'El animal hablan con Ana.']],
    ]),
  ], 'Invente ce que répond Ana à l’axolotl : écris une courte question en espagnol.'),

  chapter(subject, 'es-langues-lieux-histoires', 'Palabras que viajan', 'Langues et histoires', [
    reading('langues-lieux-histoires', 'Del náhuatl al español', 'D’après le Diccionario de la lengua española, entrées « tomate » et « aguacate ».', `
      En México se hablan muchas lenguas. El náhuatl es una de ellas.
      En español, las palabras <i>tomate</i> y <i>aguacate</i> vienen del náhuatl.
      En francés se dice <i lang="fr">tomate</i> y <i lang="fr">avocat</i>.
    `, [
      question('De quelle langue vient le mot espagnol « aguacate » ?', 'Du nahuatl', ['Du français', 'De l’anglais'],
        '« Vienen del náhuatl » signifie « viennent du nahuatl », langue autochtone encore parlée au Mexique.'),
      question('¿Cómo se dice « avocat » (le fruit) en español según el texto?', 'Aguacate', ['Tomate', 'Náhuatl'],
        'Le document donne « aguacate » en espagnol, puis « avocat » en français.'),
      question('Quel mot s’écrit de la même façon en espagnol et en français dans le document ?', 'Tomate', ['Aguacate', 'Avocat'],
        'L’orthographe de « tomate » est la même dans les deux langues. Les mots peuvent circuler d’une langue à une autre.'),
    ]),
    sentences('langues-lieux-histoires', [
      ['Traduis : Je parle espagnol.', 'Hablo español.', '« Hablo » indique « je parle ». Le nom de la langue s’écrit avec une minuscule.', ['Habla español.', 'Hablo francés.']],
      ['Traduis : Le nahuatl est une langue.', 'El náhuatl es una lengua.', 'En espagnol, on dit « el náhuatl » comme on dit « le nahuatl » en français.', ['El náhuatl está una lengua.', 'El náhuatl es una ciudad.']],
      ['Traduis : Comment dit-on « tomate » ?', '¿Cómo se dice «tomate»?', '« Cómo se dice » sert à demander comment un mot se dit dans une autre langue.', ['¿Cómo se escribe «tomate»?', '¿Qué significa «tomate»?']],
    ]),
  ], 'Note deux mots du document et explique à un camarade dans quelles langues il les trouve.'),

  chapter(subject, 'es-mexique', 'De viaje por México', 'Mexique', [
    reading('mexique', 'Tres postales de México', 'Cartes postales fictives ; repères géographiques : INEGI et UNESCO (Chichén Itzá).', `
      <b>Ciudad de México:</b> estoy en la capital del país. Visito el centro histórico.<br>
      <b>Yucatán:</b> estoy en Chichén Itzá, un sitio maya. ¡La pirámide es enorme!<br>
      <b>Guadalajara:</b> estoy en el estado de Jalisco. Escucho música de mariachi en una plaza.
    `, [
      question('¿Cuál es la capital de México?', 'Ciudad de México', ['Guadalajara', 'Chichén Itzá'],
        'La première carte postale dit « la capital del país ». « Ciudad de México » nomme la ville et « México » le pays.'),
      question('¿Dónde está Chichén Itzá?', 'En Yucatán', ['En Jalisco', 'En Ciudad de México'],
        'La deuxième carte place Chichén Itzá dans l’État du Yucatán. C’est un ancien site maya.'),
      question('¿Qué escucha la persona en una plaza de Guadalajara?', 'Música de mariachi', ['Una clase de español', 'El ruido del mar'],
        '« Escucho » signifie « j’écoute ». Le mariachi est une tradition musicale mexicaine particulièrement associée au Jalisco.'),
    ]),
    sentences('mexique', [
      ['Traduis : Guadalajara est dans le Jalisco.', 'Guadalajara está en Jalisco.', '« Está en » sert à situer une ville dans un État.', ['Guadalajara está cerca de Jalisco.', 'Guadalajara es en Jalisco.']],
      ['Traduis : Nous visitons une pyramide.', 'Visitamos una pirámide.', 'La terminaison « -amos » correspond ici à « nosotros ». « Pirámide » est féminin.', ['Visitan una pirámide.', 'Visitamos un pirámide.']],
      ['Traduis : J’écoute de la musique.', 'Escucho música.', '« Escucho » signifie « j’écoute » ; « música » prend un accent.', ['Escucha música.', 'Escucho musica.']],
    ]),
  ], 'Axe obligatoire : le Mexique. Choisis l’un des trois lieux et écris deux phrases pour une carte postale : où tu es et ce que tu y vois ou entends.'),
];
