// Core utilities: state persistence, sound, confetti, mascot, helpers.
import { migrateStorage, removeOutdatedCe2Reviews, removeOutdatedMathReviews, removeOutdatedSixthGradeReviews, removeOutdatedThirdGradeReviews, removeRetiredTechnology } from './storage.js';
import { removeOutdatedFifthGradeReviews } from './content/5e/obsolete-reviews.js';
import { haptic } from './haptics.js';
import { animalSVG, characterById, outfitById, outfitLabel, outfitSVG, STARTER_MASCOT } from './mascots.js';

// Test profile: any URL with ?test (e.g. http://host:8642/?test=1#/exam) reads and writes its own
// storage key and never touches the child's real progress. Hash routing keeps the query string.
export const TEST_MODE = (() => {
  try { return new URLSearchParams(location.search).has('test'); } catch { return false; }
})();
// storage key per namespace; data of the former "Révisions 6e" app is migrated once (see storage.js)
const STORE_KEY = (() => {
  let storage = null;
  try { storage = globalThis.localStorage; } catch { /* access denied (private mode, sandbox) */ }
  return migrateStorage(storage || { getItem: () => null, setItem() {} }, TEST_MODE).key;
})();

const DEFAULT_STATE = {
  level: null,        // chosen school year (id in registry LEVELS); null = ask on first launch
  xp: 0,
  mascotId: STARTER_MASCOT.id,
  outfitId: null,      // null is the character's classic appearance
  revisionDays: [],    // distinct local dates with a completed regular lesson or review session
  stars: {},          // levelId -> best stars (0..3)
  plays: {},          // levelId -> number of rounds played
  badges: [],         // badge ids
  muted: false,
  theme: 'auto',
  resume: {},         // school year -> most recently opened lesson id
  review: [],         // generic review items (see runner.js renderQ)
  streak: { count: 0, last: null }, // daily streak
  stats: { answered: 0, correct: 0, bestCombo: 0, exams: [], reviewDone: 0 },
};

/**
 * Saved progress of any former version + defaults for fields added since. Settings that no longer
 * exist are dropped: `haptics` (vibrations used to have an on/off toggle; they are now always on).
 */
const DROPPED_KEYS = ['haptics', 'mascotLevel']; // mascotLevel was only used in the unpublished XP prototype
export function normalizeState(s) {
  s = s && typeof s === 'object' ? { ...s } : {};
  DROPPED_KEYS.forEach((k) => delete s[k]);
  const progress = removeRetiredTechnology({ ...structuredClone(DEFAULT_STATE), ...s, stats: { ...DEFAULT_STATE.stats, ...(s.stats || {}) } });
  progress.review = removeOutdatedCe2Reviews(removeOutdatedMathReviews(progress.review));
  progress.review = removeOutdatedFifthGradeReviews(progress.review);
  progress.review = removeOutdatedSixthGradeReviews(progress.review);
  progress.review = removeOutdatedThirdGradeReviews(progress.review);
  // The old streak includes challenges, and activity totals have no qualifying dates.
  progress.revisionDays = Array.isArray(progress.revisionDays)
    ? [...new Set(progress.revisionDays.filter((day) => typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day)))]
    : [];
  const days = progress.revisionDays.length;
  // The old single selection stored Loupio's outfit in mascotId.
  const outfit = outfitById(Object.hasOwn(s, 'outfitId') ? s.outfitId : s.mascotId);
  progress.outfitId = isUnlocked(outfit, days) ? outfit.id : null;
  if (!isUnlocked(characterById(progress.mascotId), days)) progress.mascotId = STARTER_MASCOT.id;
  return progress;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return normalizeState(JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export const state = loadState();

export function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* storage full or disabled */ }
}

export function resetProgress() {
  const { revisionDays, mascotId, outfitId } = state;
  localStorage.setItem(STORE_KEY, JSON.stringify({ revisionDays, mascotId, outfitId }));
  location.reload();
}

/* ---------------- random helpers ---------------- */
export const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const sample = (arr, n) => shuffle(arr).slice(0, n);

/** Round away floating point noise. */
export const clean = (x) => (Number.isInteger(x) ? x : Math.abs(x) < 1e6 ? Math.round(x * 1e9) / 1e9 : parseFloat(x.toPrecision(15)));

/** French number formatting: comma decimal separator, space thousands separator. */
export function fmt(x) {
  x = clean(x);
  const neg = x < 0;
  const [int, dec] = Math.abs(x).toString().includes('e')
    ? Math.abs(x).toFixed(10).replace(/0+$/, '').replace(/\.$/, '').split('.')
    : Math.abs(x).toString().split('.');
  const intS = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (neg ? '−' : '') + intS + (dec ? ',' + dec : '');
}

/** Parse a number typed by a child: accepts comma or dot, spaces. Returns NaN if invalid. */
export function parseNum(s) {
  if (typeof s !== 'string') return NaN;
  const t = s.trim().replace(/[\s  ]/g, '').replace(',', '.').replace('−', '-');
  if (!/^-?\d*\.?\d+$|^-?\d+\.?$/.test(t)) return NaN;
  return parseFloat(t);
}

export const el = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------- sound (WebAudio synthesis) ---------------- */
let actx = null;
function ctx() {
  if (!actx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
  }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}

export function tone(freq, start, dur, type = 'sine', vol = 0.18) {
  const c = ctx();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, c.currentTime + start);
  g.gain.setValueAtTime(0.0001, c.currentTime + start);
  g.gain.exponentialRampToValueAtTime(vol, c.currentTime + start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + start);
  o.stop(c.currentTime + start + dur + 0.05);
  return o;
}

// every sound that answers a child's action also gives its haptic: always on, even when the sound
// is muted (no setting; haptics.js does nothing on devices without support)
const buzz = (kind) => haptic(kind);
export const sfx = {
  click() { buzz('tap'); if (!state.muted) tone(660, 0, 0.06, 'triangle', 0.08); },
  good(combo = 0) {
    buzz('good');
    if (state.muted) return;
    const base = 523 * Math.pow(1.06, Math.min(combo, 12));
    tone(base, 0, 0.12, 'triangle');
    tone(base * 1.26, 0.09, 0.12, 'triangle');
    tone(base * 1.5, 0.18, 0.2, 'triangle');
  },
  bad() {
    buzz('bad');
    if (state.muted) return;
    tone(220, 0, 0.18, 'sawtooth', 0.08);
    tone(165, 0.15, 0.3, 'sawtooth', 0.08);
  },
  pop() { if (!state.muted) tone(880 + Math.random() * 300, 0, 0.08, 'sine', 0.12); },
  win() {
    buzz('win');
    if (state.muted) return;
    [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.22, 'square', 0.07));
  },
  badge() {
    buzz('win');
    if (state.muted) return;
    [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.08, 0.25, 'triangle', 0.12));
  },
  tick() { if (!state.muted) tone(1200, 0, 0.03, 'square', 0.03); },
};

/* ---------------- confetti ---------------- */
let confettiParts = [];
let confettiRunning = false;
export function confetti(amount = 120) {
  if (globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.getElementById('confetti');
  if (!cv) return;
  const c2 = cv.getContext('2d');
  cv.width = innerWidth;
  cv.height = innerHeight;
  const colors = ['#6c5ce7', '#00b894', '#fdcb6e', '#e17055', '#0984e3', '#fd79a8', '#55efc4'];
  for (let i = 0; i < amount; i++) {
    confettiParts.push({
      x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight / 3,
      vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 12 - 4,
      r: Math.random() * 6 + 4, c: pick(colors), a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4, life: 160,
    });
  }
  if (confettiRunning) return;
  confettiRunning = true;
  const step = () => {
    c2.clearRect(0, 0, cv.width, cv.height);
    confettiParts.forEach((p) => {
      p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.a += p.va; p.life--;
      c2.save(); c2.translate(p.x, p.y); c2.rotate(p.a); c2.fillStyle = p.c;
      c2.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); c2.restore();
    });
    confettiParts = confettiParts.filter((p) => p.life > 0 && p.y < cv.height + 20);
    if (confettiParts.length) requestAnimationFrame(step);
    else { confettiRunning = false; c2.clearRect(0, 0, cv.width, cv.height); }
  };
  requestAnimationFrame(step);
}

/* ---------------- mascot ---------------- */
function isUnlocked(reward, days) {
  return Boolean(reward && reward.days <= days);
}

export function chooseMascot(id) {
  if (!isUnlocked(characterById(id), state.revisionDays.length)) return false;
  state.mascotId = id;
  save();
  return true;
}

export function chooseOutfit(id) {
  if (id !== null && !isUnlocked(outfitById(id), state.revisionDays.length)) return false;
  state.outfitId = id;
  save();
  return true;
}

export function mascotName() {
  return characterById(state.mascotId).name;
}

export function mascotSVG(mood = 'happy', id, outfitId = id === undefined ? state.outfitId : null) {
  const mascot = characterById(id ?? state.mascotId) || STARTER_MASCOT;
  const outfit = outfitById(outfitId);
  return mascot.species ? animalSVG(mood, mascot, outfit) : wolfSVG(mood, outfit);
}

/**
 * Loupio, the wolf cub. Moods: neutral, happy, sad, think, party (celebration: crouch-and-hop),
 * howl (lesson complete: head up, « Aouuu ! »), sleep (lying down, curled up).
 * Parts are grouped (.wolf > .tail, .body, .head > .eyes, .ear) so CSS animates them like a wolf:
 * tail wag, ear flick, head tilt, blinking, soft breathing. No bouncing.
 */
function wolfSVG(mood, outfit) {
  const FUR = '#8fa8c8', LINE = '#5b7494', LIGHT = '#f3f6fb', INK = '#2d3436', PINK = '#f7b8c8';
  const openEye = (cx, dx = 0, dy = 0) => `<circle cx="${cx}" cy="56" r="9.5" fill="#fff" stroke="${LINE}" stroke-width="1.5"/>
    <circle cx="${cx + dx}" cy="${56 + dy}" r="6" fill="${INK}"/><circle cx="${cx + dx + 2}" cy="${53.5 + dy}" r="2.2" fill="#fff"/>`;
  const smileEye = (cx) => `<path d="M${cx - 8} 59 q8 -10 16 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const sleepEye = (cx) => `<path d="M${cx - 8} 56 q8 7 16 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const eyes = {
    neutral: openEye(46) + openEye(74),
    happy: openEye(46, 0, -1) + openEye(74, 0, -1),
    sad: openEye(46, 0, 2) + openEye(74, 0, 2),
    think: openEye(46, 3, -3) + openEye(74, 3, -3),
    party: smileEye(46) + smileEye(74),
    howl: sleepEye(46) + sleepEye(74),
    sleep: sleepEye(46) + sleepEye(74),
  }[mood] || openEye(46) + openEye(74);
  const brows = {
    sad: `<path d="M37 44 L52 40 M83 44 L68 40" stroke="${LINE}" stroke-width="3.5" stroke-linecap="round"/>`,
    think: `<path d="M38 43 L52 43 M68 39 L82 42" stroke="${LINE}" stroke-width="3.5" stroke-linecap="round"/>`,
  }[mood] || '';
  const tongue = `<path d="M56 80 q4 7 8 0 z" fill="#ff7675"/>`;
  const mouth = {
    neutral: `<path d="M60 72 v3 M54 76 q3 3 6 0 q3 3 6 0" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
    happy: `<path d="M60 72 v3 M51 76 q9 9 18 0" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>${tongue}`,
    sad: `<path d="M60 72 v3 M53 82 q7 -6 14 0" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
    think: `<path d="M60 72 v3 M55 79 q6 -1 11 -3" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
    party: `<path d="M49 75 q11 16 22 0 z" fill="#c0392b" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M55 82 q5 5 10 0 z" fill="#ff7675"/>`,
    howl: `<ellipse cx="60" cy="80" rx="6" ry="7.5" fill="#c0392b" stroke="${INK}" stroke-width="2.5"/>`,
    sleep: `<ellipse cx="60" cy="78" rx="3" ry="2.4" fill="${INK}"/>`,
  }[mood] || '';
  const hat = mood === 'party' && !outfit?.headwear ? `<g class="hat"><path d="M47 22 L60 -6 L73 22 Z" fill="#fd79a8" stroke="#e84393" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="-6" r="4" fill="#fdcb6e"/></g>` : '';
  const extra = {
    party: `<circle cx="14" cy="20" r="3" fill="#fdcb6e"/><circle cx="106" cy="14" r="3" fill="#55efc4"/><rect x="100" y="40" width="5" height="5" fill="#a29bfe" transform="rotate(20 102 42)"/><rect x="10" y="44" width="5" height="5" fill="#ff7675" transform="rotate(-20 12 46)"/>`,
    think: '<circle cx="100" cy="30" r="3.5" fill="#fff" stroke="#b2bec3"/><circle cx="108" cy="17" r="5.5" fill="#fff" stroke="#b2bec3"/>',
    howl: `<text class="howl-txt" x="118" y="4" text-anchor="end" font-size="15" font-weight="bold" font-family="Trebuchet MS, sans-serif" fill="${LINE}">Aouuu !</text>`,
    sleep: `<g class="zzz" fill="${LINE}" font-family="Trebuchet MS, sans-serif" font-weight="bold"><text x="78" y="62" font-size="13">z</text><text x="88" y="48" font-size="17">z</text></g>`,
  }[mood] || '';
  const ear = (side) => {
    const m = side === 'l' ? 1 : -1, x = (v) => 60 - m * (60 - v);
    return `<g class="ear ear-${side}"><path d="M${x(29)} 40 L${x(25)} 6 L${x(53)} 25 Z" fill="${FUR}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x(33)} 33 L${x(31)} 15 L${x(46)} 26 Z" fill="${PINK}"/></g>`;
  };
  const cheek = mood === 'sleep' ? .25 : .45;
  const head = `${ear('l')}${ear('r')}
      <path d="M27 60 L15 76 L33 74 Z M93 60 L105 76 L87 74 Z" fill="${FUR}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="60" cy="58" r="34" fill="${FUR}" stroke="${LINE}" stroke-width="3"/>
      <path d="M60 30 q-6 12 0 22 q6 -10 0 -22 z" fill="${LIGHT}" opacity=".8"/>
      <ellipse cx="60" cy="77" rx="19" ry="14" fill="${LIGHT}"/>
      <circle cx="33" cy="72" r="5" fill="#ff7675" opacity="${cheek}"/><circle cx="87" cy="72" r="5" fill="#ff7675" opacity="${cheek}"/>
      <g class="eyes">${eyes}</g>${brows}
      <path d="M53 67 Q60 63 67 67 Q60 75 53 67 Z" fill="${INK}"/>
        ${mouth}${outfitSVG(outfit)}${hat}`;
  const open = `<svg class="mascot mood-${mood}" viewBox="0 -12 120 144" role="img" aria-label="${STARTER_MASCOT.name}, le louveteau${outfitLabel(outfit)}${mood === 'sleep' ? ' qui dort' : mood === 'howl' ? ' qui hurle de joie' : ''}">`;
  if (mood === 'sleep') {
    // lying down, curled up: long low body, tail wrapped around the front, head resting on the paws
    return `${open}
    <ellipse cx="62" cy="128" rx="48" ry="5" fill="rgba(0,0,0,.12)"/>
    <g class="wolf">
      <g class="body"><path d="M24 124 Q22 92 66 90 Q108 90 106 118 Q104 126 90 126 L30 126 Q24 126 24 124 Z" fill="${FUR}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M70 96 q14 2 18 12" stroke="${LINE}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/></g>
      <g class="tail"><path d="M104 116 Q114 128 92 130 L46 130 Q36 129 38 124 Q60 126 86 122 Q100 120 104 116 Z" fill="${FUR}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M38 124 Q44 129 54 129 Q46 126 44 124 Z" fill="${LIGHT}"/></g>
      <ellipse cx="22" cy="125" rx="9" ry="5" fill="${LIGHT}" stroke="${LINE}" stroke-width="2.5"/><ellipse cx="40" cy="126" rx="9" ry="5" fill="${LIGHT}" stroke="${LINE}" stroke-width="2.5"/>
      <g class="head" transform="translate(36 98) scale(.72) rotate(-10) translate(-60 -58)">${head}</g>
    </g>${extra}
  </svg>`;
  }
  return `${open}
    <ellipse cx="60" cy="128" rx="30" ry="5" fill="rgba(0,0,0,.12)"/>
    <g class="wolf">
      <g class="tail"><path d="M80 114 Q106 116 108 88 Q100 98 84 104 Z" fill="${FUR}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M104 98 Q108 92 108 88 Q102 95 98 97 Z" fill="${LIGHT}"/></g>
      <g class="body"><ellipse cx="60" cy="108" rx="25" ry="18" fill="${FUR}" stroke="${LINE}" stroke-width="3"/>
        <ellipse cx="60" cy="111" rx="14" ry="11" fill="${LIGHT}"/></g>
      <g class="paws"><ellipse class="paw-l" cx="47" cy="124" rx="8" ry="5" fill="${LIGHT}" stroke="${LINE}" stroke-width="2.5"/><ellipse class="paw-r" cx="73" cy="124" rx="8" ry="5" fill="${LIGHT}" stroke="${LINE}" stroke-width="2.5"/></g>
      <g class="head">${head}</g>
    </g>${extra}
  </svg>`;
}

/** Local date key YYYY-MM-DD (for the daily streak). */
export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/* ---------------- toast / floating XP ---------------- */
export function toast(html, ms = 2600) {
  const z = document.getElementById('toast-zone');
  const t = el(`<div class="toast">${html}</div>`);
  z.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

export function floatXP(text, x, y) {
  const f = el(`<div class="float-xp">${text}</div>`);
  f.style.left = (x ?? innerWidth / 2) + 'px';
  f.style.top = (y ?? innerHeight / 3) + 'px';
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1000);
}

/* ---------------- drag & drop (pointer events, touch friendly) ---------------- */
/**
 * Make `item` draggable onto elements matching `[data-drop]` within `root`.
 * onDrop(item, dropEl) is called on a drop; onTap(item) on a simple tap.
 */
export function makeDraggable(item, root, { onDrop, onTap }) {
  item.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    const startX = e.clientX, startY = e.clientY;
    let ghost = null;
    let over = null;
    const rect = item.getBoundingClientRect();
    const offX = e.clientX - rect.left, offY = e.clientY - rect.top;
    const move = (ev) => {
      const dx = ev.clientX - startX, dy = ev.clientY - startY;
      if (!ghost && Math.hypot(dx, dy) > 8) {
        ghost = item.cloneNode(true);
        ghost.classList.add('drag-ghost');
        ghost.style.width = rect.width + 'px';
        document.body.appendChild(ghost);
        item.style.opacity = '.35';
      }
      if (ghost) {
        ghost.style.left = ev.clientX - offX + 'px';
        ghost.style.top = ev.clientY - offY + 'px';
        const under = document.elementFromPoint(ev.clientX, ev.clientY);
        const d = under && under.closest('[data-drop]');
        const valid = d && root.contains(d) ? d : null;
        if (valid !== over) {
          over && over.classList.remove('over');
          over = valid;
          over && over.classList.add('over');
        }
      }
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      item.style.opacity = '';
      if (ghost) {
        ghost.remove();
        over && over.classList.remove('over');
        if (over) onDrop && onDrop(item, over);
      } else {
        onTap && onTap(item);
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  });
}
