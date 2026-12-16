// The collection is shared by all school years. Each milestone has one fixed reward.
export const STARTER_MASCOT = { id: 'loupio', name: 'Loupio', days: 0 };

const FIRST_REWARDS = [
  STARTER_MASCOT,
  { id: 'pistache', name: 'Pistache', days: 2, species: 'le lapin' },
  { id: 'loupio-japon', name: 'Vagues du Japon', days: 5, outfit: true },
  { id: 'loupio-france', name: 'Balade en France', days: 9, outfit: true, headwear: true },
  { id: 'miette', name: 'Miette', days: 14, species: 'la renarde' },
  { id: 'bulle', name: 'Bulle', days: 21, species: 'la grenouille' },
  { id: 'plico', name: 'Plico', days: 28, species: 'le manchot' },
  { id: 'spirouette', name: 'Spirouette', days: 35, species: 'l’escargot' },
  { id: 'plumette', name: 'Plumette', days: 42, species: 'la chouette' },
];

// These numbers and the three-cut rotation are permanent: never shift an existing reward.
const FIRST_GENERATED_DAY = 49;
const CUTS = [
  { name: 'Nœud papillon', slot: 'collar' },
  { name: 'Cape', slot: 'cape' },
  { name: 'Toque', slot: 'head' },
];
const CHARACTERS = FIRST_REWARDS.filter((reward) => !reward.outfit);
const THEMED_REWARDS = FIRST_REWARDS.filter((reward) => reward.outfit);
export const CLASSIC_OUTFIT = { id: null, name: 'Classique' };

export function unlockedCharacters(days) {
  return CHARACTERS.filter((character) => character.days <= days);
}

export function outfitCountAt(days) {
  return THEMED_REWARDS.filter((outfit) => outfit.days <= days).length
    + Math.max(0, Math.floor((days - FIRST_GENERATED_DAY) / 7) + 1);
}

export function outfitAt(index) {
  return THEMED_REWARDS[index] || mascotAt(FIRST_REWARDS.length + index - THEMED_REWARDS.length);
}

export function mascotIndexAt(days) {
  if (days >= 14) return Math.floor(days / 7) + 2;
  return FIRST_REWARDS.findLastIndex((mascot) => mascot.days <= days);
}

function generatedOutfit(days) {
  const index = (days - FIRST_GENERATED_DAY) / 7;
  const { name, slot } = CUTS[index % CUTS.length];
  return { id: `loupio-tenue-${days}`, name: `${name} n° ${index + 1}`, days, outfit: true, index, headwear: slot === 'head' };
}

export function mascotAt(index) {
  return FIRST_REWARDS[index] || generatedOutfit((index - 2) * 7);
}

export function mascotById(id) {
  const fixed = FIRST_REWARDS.find((mascot) => mascot.id === id);
  if (fixed) return fixed;
  const match = typeof id === 'string' && /^loupio-tenue-([1-9]\d*)$/.exec(id);
  if (!match) return undefined;
  const days = Number(match[1]);
  if (Number.isSafeInteger(days) && days >= FIRST_GENERATED_DAY && days % 7 === 0) return generatedOutfit(days);
}

export function characterById(id) {
  return CHARACTERS.find((character) => character.id === id);
}

export function outfitById(id) {
  const reward = mascotById(id);
  return reward?.outfit ? reward : undefined;
}

export function outfitLabel(outfit) {
  return outfit ? `, tenue ${outfit.name}` : '';
}

// Original SVG artwork. Reuse the outside contours in the locked silhouettes.
const RABBIT_EARS = 'M34 59 C15 30 25 -2 38 6 Q52 11 50 53 M72 55 C70 12 86 0 94 13 Q104 27 82 59';
const BERET = 'M37 33 Q36 17 55 14 L58 9 Q62 8 63 13 Q83 12 90 23 L82 32 Q61 28 37 33Z';
const FAN = 'M19 97 L3 79 Q1 69 11 62 Q23 58 30 68Z';

const THEMED_OUTFITS = {
  'loupio-japon': {
    fan: `<path d="${FAN}" fill="#f3cb8b" stroke="#755246" stroke-width="2.5"/>
      <path d="M19 92 L9 74 M19 92 L14 67 M19 92 L23 68" fill="none" stroke="#a27153" stroke-width="1.5"/>`,
    collar: `<path d="M33 84 Q60 95 87 84 L91 96 Q60 110 29 96Z" fill="#353c78" stroke="#252953" stroke-width="2.5"/>
      <path d="M36 93 q5 -6 10 2 q6 -6 12 2 q6 -7 12 -2 q6 -7 12 -3
        M43 99 q6 -6 12 2 q6 -6 12 0 q6 -8 12 -5" fill="none" stroke="#bce3f4" stroke-width="1.6" stroke-linecap="round"/>`,
  },
  'loupio-france': {
    head: `<path d="${BERET}" fill="#354a8c" stroke="#27345f" stroke-width="2.5"/>
      <path d="M43 24 Q53 16 70 17" fill="none" stroke="#91a4dd" stroke-width="2.5" stroke-linecap="round"/>`,
    collar: `<path d="M35 85 Q60 94 85 85 L87 95 Q79 99 72 99 L78 110 L66 113 L59 102 Q47 102 32 96Z" fill="#f9f0e2" stroke="#874050" stroke-width="2.5"/>
      <path d="M36 90 Q60 100 83 90 M65 100 L72 109" fill="none" stroke="#c74a61" stroke-width="2.5"/>
      <path d="M40 95 Q54 101 66 98" fill="none" stroke="#354a8c" stroke-width="2.5"/>`,
  },
};

const CUT_SHAPES = [
  'M59 99 Q26 81 26 91 L26 106 Q36 114 59 102 Q86 114 94 106 L94 91 Q94 81 59 99Z',
  'M35 88 Q60 98 85 88 L100 115 Q77 128 60 111 Q43 128 20 115Z',
  'M31 38 L29 19 Q24 4 38 3 Q42 -9 58 -7 Q75 -12 82 -2 Q97 0 94 13 L89 36Z',
];
function generatedOutfitParts(index) {
  const cut = index % CUT_SHAPES.length;
  const hue = (index * 137.507764 + 327) % 360;
  const color = `hsl(${hue}, 72%, 76%)`;
  const labelY = cut === 2 ? 19 : 105;
  return { [CUTS[cut].slot]: `<g stroke="#51405e" stroke-width="2.5">
    <path d="${CUT_SHAPES[cut]}" fill="${color}"/>
    ${cut === 2 ? '<path d="M37 18v12m46-12v11" fill="none" stroke-linecap="round"/>' : ''}
    <ellipse cx="60" cy="${labelY - 3}" rx="15" ry="7" fill="#fff3db"/>
    <text x="60" y="${labelY}" text-anchor="middle" fill="#302644" stroke="none" font-size="9" font-weight="bold">${index + 1}</text>
  </g>` };
}

// Fit each piece separately to leave ears, flippers, eye bumps and the spiral visible.
const OUTFIT_FITS = {
  pistache: {
    head: 'translate(20 18) scale(.65) rotate(-8 60 32)',
    collar: 'translate(17 22) scale(.72 .85)',
    cape: 'translate(12 22) scale(.8 .82)',
    fan: 'translate(5 26) scale(.9)',
  },
  miette: {
    head: 'translate(12 14) scale(.76) rotate(9 60 32)',
    collar: 'translate(14 18) scale(.77 .9)',
    cape: 'translate(14 25) scale(.76 .8)',
    fan: 'translate(4 24) scale(.93)',
  },
  bulle: {
    head: 'translate(30 21) scale(.5) rotate(-7 60 32)',
    collar: 'translate(10 40) scale(.83 .68)',
    cape: 'translate(13 44) scale(.78 .61)',
    fan: 'translate(2 31) scale(.85)',
  },
  plico: {
    head: 'translate(20 11) scale(.76) rotate(13 60 32)',
    collar: 'translate(20 18) scale(.67 .9)',
    cape: 'translate(18 22) scale(.7 .83)',
    fan: 'translate(8 28) scale(.92)',
  },
  spirouette: {
    head: 'translate(30 22) scale(.52) rotate(8 60 32)',
    collar: 'translate(10 40) scale(.64 .66) rotate(10 60 96)',
    cape: 'translate(12 44) scale(.64 .62) rotate(10 60 98)',
    fan: 'translate(12 37) scale(.8) rotate(-13 19 92)',
  },
  plumette: {
    head: 'translate(22 16) scale(.68) rotate(-12 60 32)',
    collar: 'translate(19 25) scale(.68 .83)',
    cape: 'translate(18 22) scale(.7 .82)',
    fan: 'translate(6 32) scale(.87)',
  },
};

export function outfitSVG(outfit, characterId) {
  if (!outfit) return '';
  const parts = outfit.index === undefined ? THEMED_OUTFITS[outfit.id] : generatedOutfitParts(outfit.index);
  const fit = OUTFIT_FITS[characterId];
  return `<g class="mascot-outfit" stroke-linejoin="round">${Object.entries(parts).map(([slot, art]) =>
    fit ? `<g transform="${fit[slot]}">${art}</g>` : art).join('')}</g>`;
}

const ANIMALS = {
  pistache: {
    fur: '#98d6a0',
    contour: `<path d="${RABBIT_EARS}"/>`,
    marks: '<path d="M36 17 Q45 30 42 45 Q30 34 36 17Z M87 18 Q92 31 80 46 Q80 27 87 18Z" fill="#ffc7cc"/>',
  },
  miette: {
    fur: '#ffac72',
    contour: '<path d="M75 112 Q105 116 108 85 Q129 115 102 127 H77Z M22 65 L18 22 Q37 25 50 48 M70 48 Q83 25 102 22 L98 65"/>',
    marks: '<path fill="#fff3db" d="M26 70 Q38 65 60 82 Q82 65 94 70 Q91 96 60 97 Q29 96 26 70Z"/>',
  },
  bulle: {
    fur: '#b4e17d',
    contour: '<ellipse cx="22" cy="111" rx="14" ry="9"/><ellipse cx="98" cy="111" rx="14" ry="9"/><circle cx="38" cy="44" r="15"/><circle cx="82" cy="44" r="15"/>',
    marks: '<path d="M26 79h5m58 0h5" stroke="#587050" stroke-width="3" stroke-linecap="round"/>',
  },
  plico: {
    fur: '#8c8ed1',
    contour: '<path d="M47 91 Q26 89 17 111 Q38 112 50 106 M73 91 Q92 89 103 111 Q82 112 70 106 M48 40 Q46 27 40 23 Q54 23 60 35 Q64 24 74 22 L71 40"/>',
    marks: '<path fill="#fff3db" d="M29 73 Q29 48 48 51 Q55 51 60 58 Q65 51 72 51 Q91 48 91 73 Q91 95 60 96 Q29 95 29 73Z"/><path fill="#ffb452" d="M49 77 Q60 72 71 77 L60 83Z"/>',
  },
  spirouette: {
    fur: '#c5a5e9',
    contour: '<circle cx="91" cy="100" r="23"/><path d="M38 52 L29 23 M79 52 L89 21"/><circle cx="28" cy="21" r="6"/><circle cx="90" cy="19" r="6"/>',
    marks: '<path d="M91 96 q8 -8 13 0 q5 8 -4 13 q-7 3 -8 -4" fill="none" stroke="#79569b" stroke-width="2.5" stroke-linecap="round"/>',
  },
  plumette: {
    fur: '#edb478',
    contour: '<path d="M28 66 Q19 50 22 29 L47 45 M73 45 L98 29 Q101 50 92 66 M40 94 Q14 94 18 115 Q38 114 47 103 M80 94 Q106 94 102 115 Q82 114 73 103"/>',
    marks: '<path fill="#fff3db" d="M60 58 Q49 43 34 55 Q20 67 34 81 Q47 92 60 82 Q73 92 86 81 Q100 67 86 55 Q71 43 60 58Z"/><path fill="#df785a" d="M55 76 H65 L60 84Z"/>',
  },
};

const animalFace = '<ellipse cx="60" cy="68" rx="37" ry="29"/>';
const animalBody = '<ellipse cx="60" cy="105" rx="25" ry="20"/>';
const animalPaws = '<ellipse cx="46" cy="120" rx="9" ry="5"/><ellipse cx="74" cy="120" rx="9" ry="5"/>';
const wolfOutline = `<ellipse cx="60" cy="106" rx="26" ry="23"/><path d="M82 106 Q100 100 108 88 Q108 115 82 115Z
  M16 76 L27 60 L25 6 L53 25 H67 L95 6 L93 60 L104 76 L89 74
  Q80 95 60 95 Q40 95 31 74Z"/>`;

const THEMED_CONTOURS = {
  'loupio-japon': `<path d="${FAN}"/>`,
  'loupio-france': `<path d="${BERET} M57 92 L75 97 L80 114 L66 117Z"/>`,
};

export function mascotSilhouette({ id, index }) {
  const animal = ANIMALS[id];
  const accessory = index === undefined ? THEMED_CONTOURS[id] : `<path d="${CUT_SHAPES[index % CUT_SHAPES.length]}"/>`;
  const contour = animal ? `${animal.contour}${animalFace}${animalBody}${animalPaws}` : `${wolfOutline}${accessory || ''}`;
  return `<svg class="mascot" viewBox="0 -12 120 144" aria-hidden="true">
    <g fill="currentColor" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round">${contour}</g>
  </svg>`;
}

export function animalSVG(mood, { id, name, species }, outfit) {
  const animal = ANIMALS[id];
  const celebration = mood === 'party' || mood === 'howl';
  const lids = mood === 'sleep' ? 'M37 65q8 8 16 0m14 0q8 8 16 0' : 'M37 67q8 -11 16 0m14 0q8 -11 16 0';
  const eyes = celebration || mood === 'sleep'
    ? `<path d="${lids}" fill="none" stroke="#302644" stroke-width="4" stroke-linecap="round"/>`
    : [45, 75].map((x) => `<circle cx="${x}" cy="65" r="9" fill="#fff"/>
        <circle cx="${x + (mood === 'think' ? 3 : 0)}" cy="${mood === 'sad' ? 68 : 65}" r="5" fill="#302644"/>
        <circle cx="${x + (mood === 'think' ? 4 : 1)}" cy="${mood === 'sad' ? 66 : 63}" r="1.7" fill="#fff"/>`).join('');
  const mouths = {
    neutral: 'M54 85 Q60 91 66 85', happy: 'M51 83 Q60 101 69 83Z',
    sad: 'M54 88 Q60 81 66 88', think: 'M56 88 L65 85', sleep: 'M58 87q2 -3 4 0q-2 3 -4 0',
  };
  const expression = {
    sad: '<path d="M37 54l13 -5m33 5l-13 -5" fill="none" stroke="#51405e" stroke-width="3" stroke-linecap="round"/>',
    think: '<circle cx="99" cy="35" r="3" fill="#c7a1ec"/><circle cx="107" cy="25" r="5" fill="#c7a1ec"/>',
    sleep: '<text class="zzz" x="101" y="46" font-size="16" font-weight="bold" fill="#51405e">z</text>',
  }[mood] || '';
  return `<svg class="mascot mood-${mood}" viewBox="0 -12 120 144" role="img" aria-label="${name}, ${species}${outfitLabel(outfit)}">
    <ellipse cx="60" cy="127" rx="31" ry="4" fill="rgba(0,0,0,.15)"/>
    <g fill="${animal.fur}" stroke="#51405e" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      ${animalBody}${animal.contour}${animalPaws}${animalFace}
    </g>
    ${animal.marks}
    <g fill="#e96b88" opacity=".62"><ellipse cx="34" cy="78" rx="5" ry="3"/><ellipse cx="86" cy="78" rx="5" ry="3"/></g>
    ${eyes}
    <path d="${celebration ? mouths.happy : mouths[mood] || mouths.neutral}" fill="${celebration || mood === 'happy' ? '#c65972' : 'none'}" stroke="#302644" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    ${id === 'pistache' && (celebration || mood === 'happy') ? '<path fill="#fff3db" d="M55 84H65L64 90H56Z"/><path d="M60 84v6" stroke="#674b55" stroke-width="1.4"/>' : ''}
    ${outfitSVG(outfit, id)}
    ${expression}
    ${celebration && !outfit?.headwear ? '<path d="M49 42 L61 14 L73 42 Z" fill="#fac5e2" stroke="#815181" stroke-width="2"/><circle cx="61" cy="14" r="4" fill="#f3bf64"/>' : ''}
  </svg>`;
}
