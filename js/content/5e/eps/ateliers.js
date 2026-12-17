import { question } from '../outils.js';

export const conduiteDanse = [
  {
    title: 'Recompose la danse « Le vent » : une entrée commune, deux traversées sans croisement et une fin lisible.',
    steps: [
      'Les quatre danseurs ouvrent les bras ensemble, sur place.',
      'Le premier duo traverse la diagonale ; le second reste au départ.',
      'La diagonale dégagée, le second duo la traverse à son tour.',
      'Les quatre danseurs tiennent la pose finale.',
    ],
    explain: 'L’unisson ouvre la danse. Le départ décalé évite le croisement des duos ; l’arrêt commun rend la fin lisible.',
    recall: question('Les deux traversées doivent se suivre sans croisement. Dans quel cas le deuxième duo peut-il partir ?',
      'Quand le premier a entièrement libéré la diagonale.', ['Quand le premier atteint le milieu de la diagonale.', 'Au même signal que le premier duo.'],
      'Le deuxième duo emprunte la même diagonale. Attendre qu’elle soit libre évite le croisement.'),
  },
  {
    title: 'Recompose la danse « L’écho ». A lance le geste, B et C se le transmettent. Une reprise à l’unisson clôt cette composition.',
    steps: [
      'A dessine un grand cercle du bras tandis que les autres restent immobiles.',
      'Quand A s’arrête, B reprend le même cercle à sa place.',
      'Quand B s’arrête, C reprend le cercle en l’agrandissant.',
      'Au signal convenu, A, B et C dessinent ensemble un dernier cercle.',
    ],
    explain: 'Le geste passe de l’un à l’autre avec un décalage. À la fin, les trois le reprennent au même moment : c’est l’unisson.',
    recall: question('A fait un cercle du bras, puis B reproduit le même cercle. C commence avant que B ait fini. Comment rendre la transmission du geste plus lisible ?',
      'Faire attendre C jusqu’à la fin du cercle de B.', ['Faire partir C en même temps que B.', 'Faire que C tourne le dos à B et démarre sans signal.'],
      'Les gestes doivent se répondre l’un après l’autre. C doit attendre la fin du geste de B pour que le public perçoive le relais.'),
  },
];

export const couloirs = {
  title: 'Sur ce terrain fictif, le porteur ne peut pas marcher avec le ballon. Légende ses trois trajectoires possibles avant qu’il joue.',
  viewBox: '0 0 440 280',
  svg: `<title>Terrain vu du dessus</title>
    <desc>Le trajet 1 va du porteur à Lina sans rencontrer de défenseur. Le trajet 2 va du porteur à Sami en passant par un défenseur. Le trajet 3 va du porteur à la cible en passant par un autre défenseur.</desc>
    <rect x="12" y="13" width="416" height="254" rx="8" fill="#f3f6e4" stroke="#435e40" stroke-width="3" />
    <path d="M92 150 345 58 M92 150 348 220 M92 150H405" fill="none" stroke="#283d57" stroke-width="3" stroke-dasharray="6 4" />
    <g fill="#e1edfd" stroke="#283d57" stroke-width="3">
      <circle cx="92" cy="150" r="13" /><circle cx="345" cy="58" r="13" /><circle cx="348" cy="220" r="13" />
    </g>
    <g fill="#ffd7a3" stroke="#673821" stroke-width="3">
      <rect x="250" y="180" width="27" height="27" rx="4" />
      <rect x="289" y="136" width="27" height="27" rx="4" />
    </g>
    <circle cx="83" cy="144" r="6" fill="#283d57" />
    <path d="M405 126v48" stroke="#283d57" stroke-width="6" />
    <g fill="#17283c" font-family="system-ui, sans-serif" font-size="16" text-anchor="middle">
      <text x="78" y="182">Porteur</text><text x="345" y="35">Lina</text>
      <text x="348" y="249">Sami</text><text x="382" y="113">Cible</text>
      <text x="304" y="126">Défenseur</text><text x="264" y="228">Défenseur</text>
    </g>`,
  spots: [
    { x: 204, y: 109, cue: 'porteur → Lina', answer: 'Trajet direct dégagé' },
    { x: 190, y: 177, cue: 'porteur → Sami', answer: 'Passe interceptable' },
    { x: 220, y: 150, cue: 'porteur → cible', answer: 'Tir direct barré' },
  ],
  explain: 'Le porteur peut passer à Lina. Un défenseur est sur le trajet vers Sami ; un autre barre le tir. Se démarquer, c’est ouvrir un trajet de passe que le porteur peut utiliser.',
};
