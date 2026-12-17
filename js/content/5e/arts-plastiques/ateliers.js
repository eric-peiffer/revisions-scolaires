// Original schematic views, not reproductions of artworks.
const boat = `<path d="M37 67h46l-9 12H46z" fill="#613923" />
  <path d="M59 66V34l19 32z" fill="#ffe279" stroke="#613923" stroke-width="2" />`;
const port = `<rect width="120" height="90" fill="#c8e9f4" />
  <path d="M0 56h120v34H0z" fill="#79b8cf" />
  <path d="M0 56V33h16v23m72 0V44h15v12m2 0V26h15v30" fill="#653f34" />`;

function frame(viewBox, description, drawing) {
  return `<svg role="img" aria-label="${description}" viewBox="${viewBox}" style="height:3.2em;max-width:100%">${drawing}</svg>`;
}

const frames = [
  {
    description: 'Un bateau entier, au milieu du port et de ses maisons',
    image: frame('0 0 120 90', 'Le bateau entier et les maisons du port', port + boat),
    term: 'Plan large',
    explain: 'Le bateau occupe peu de place : le cadre laisse voir le décor qui l’entoure.',
  },
  {
    description: 'Une grande voile : la coque et le port sont coupés',
    image: frame('55 33 26 34', 'La voile occupe presque toute l’image',
      `<rect x="55" y="33" width="26" height="34" fill="#c8e9f4" />${boat}`),
    term: 'Gros plan',
    explain: 'Un détail remplit le cadre. La voile prend toute l’importance et le décor disparaît.',
  },
  {
    description: 'Un sillage traverse le cadre, sans bateau visible',
    image: frame('0 0 120 90', 'Une trace blanche dans l’eau rejoint le bord droit',
      `<rect width="120" height="90" fill="#376b85" />
       <path d="M9 35q65 2 111 42M23 76q47-11 97 1" stroke="#fff" stroke-width="4" fill="none" />`),
    term: 'Bateau hors champ',
    explain: 'Le sillage suggère le bateau, même si ce qui le produit reste en dehors du cadre.',
  },
];

export const cadrages = {
  prompt: 'Même port, trois images. Associe chaque image à ce que le cadre montre ou laisse imaginer.',
  recallPrompt: 'Qu’est-ce que ce cadre montre ou laisse imaginer ?',
  pairs: frames.map(({ description, image, term, explain }) => ({
    a: image, aText: description, aVisual: image, b: term, bText: term, explain,
  })),
};

export const traces = {
  prompt: 'Pour le carnet d’atelier, classe les essais selon ce qui a produit la trace.',
  recallPrompt: 'Quel geste a produit la trace : déposer, retirer ou déformer ?',
  bins: [
    { id: 'ajout', label: 'Dépôt de matière' },
    { id: 'retrait', label: 'Retrait de matière' },
    { id: 'empreinte', label: 'Déformation du support' },
  ],
  items: [
    { label: 'Un pinceau sec dépose de la craie sur du papier noir.', bin: 'ajout', explain: 'Les grains clairs restent sur le papier : de la matière a été déposée.' },
    { label: 'Une pointe sans encre découvre le jaune qui se trouvait sous une couche bleue.', bin: 'retrait', explain: 'La ligne jaune était sous le bleu. La pointe l’a révélée en retirant de la peinture bleue.' },
    { label: 'Un bouchon pressé sur l’argile souple laisse un creux rond, sans en emporter.', bin: 'empreinte', explain: 'L’argile est déplacée par la pression. Sa surface prend la forme du bouchon.' },
    { label: 'Une gomme enlève une partie du fusain et laisse une traînée pâle.', bin: 'retrait', explain: 'La gomme retire du fusain. Elle ne pose pas une matière claire par-dessus.' },
    { label: 'Un outil sans encre soulève des points de relief en pressant l’envers du papier.', bin: 'empreinte', explain: 'La pression déforme le papier : ce sont les reliefs qui accrochent la lumière.' },
    { label: 'Une éponge chargée d’encre laisse des taches sur le carton.', bin: 'ajout', explain: 'L’éponge transmet de l’encre au carton. Sa texture règle la forme des taches.' },
  ],
};

export const galerie = {
  title: 'Une installation se découvre en trois temps. Légende ce que permet chaque emplacement.',
  viewBox: '0 0 440 250',
  svg: `<title>Plan fictif d’une exposition</title>
    <desc>Le trajet part de l’entrée en bas à gauche. Le repère 1 est face à l’ensemble, le repère 2 est dans l’alcôve à droite, le repère 3 est devant une table de formes aimantées près de la sortie.</desc>
    <rect width="440" height="250" fill="#fffdf5" />
    <path d="M20 214V28H420V214H331 M285 214H96 M54 214H20 M287 28V107H302 M358 107H420" fill="none" stroke="#26364a" stroke-width="5" />
    <path d="M75 224V108H235V130H324V78H345 M342 78V130H357V196H305V222" fill="none" stroke="#64748b" stroke-width="3" stroke-dasharray="6 5" />
    <path d="M42 54h158m170 8v33m-83 70h40" stroke="#875516" stroke-width="10" stroke-linecap="round" />
    <g fill="#26364a" font-family="system-ui, sans-serif" font-size="16" text-anchor="middle">
      <text x="122" y="83">Ensemble mural</text><text x="353" y="49">Alcôve</text>
      <text x="304" y="151">Table aimantée</text>
      <text x="75" y="245">Entrée</text><text x="307" y="245">Sortie</text>
    </g>`,
  spots: [
    { x: 122, y: 108, cue: 'face au grand panneau', answer: 'Voir l’ensemble avec du recul' },
    { x: 334, y: 78, cue: 'dans le renfoncement à droite', answer: 'Observer un détail dans l’alcôve' },
    { x: 305, y: 196, cue: 'près de la sortie', answer: 'Déplacer des formes sur la table' },
  ],
  explain: 'Le parcours ménage une vue d’ensemble, puis une observation de près, puis un geste du public. Changer leur ordre changerait la découverte de l’installation.',
};
