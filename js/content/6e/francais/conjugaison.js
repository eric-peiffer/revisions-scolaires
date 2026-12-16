// French conjugation for 6e (programme de français du cycle 3, BO n°16 du 17 avril 2025):
// présent, imparfait, futur, passé simple, passé composé, plus-que-parfait, impératif présent,
// conditionnel présent of être, avoir, the 1st and 2nd groups (with the stem changes manger, commencer,
// appeler, acheter) and aller, faire, dire, venir, pouvoir, voir, vouloir, prendre.
// Used by the « conjug » tables and the conjugation quizzes; checked by tests/content.test.mjs.

export const PRONOUNS = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
export const TENSES = {
  present: 'présent',
  imparfait: 'imparfait',
  futur: 'futur',
  'passe-simple': 'passé simple',
  'passe-compose': 'passé composé',
  'plus-que-parfait': 'plus-que-parfait',
  imperatif: 'impératif présent',
  conditionnel: 'conditionnel présent',
};

const END = {
  present1: ['e', 'es', 'e', 'ons', 'ez', 'ent'],
  present2: ['is', 'is', 'it', 'issons', 'issez', 'issent'],
  imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'],
  futur: ['ai', 'as', 'a', 'ons', 'ez', 'ont'],
  ps1: ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'],
  ps2: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'],
};

// Irregular verbs: présent, imparfait stem, futur stem, passé simple, participe passé, auxiliaire, impératif (tu, nous, vous).
const IRREG = {
  'être': { present: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], imp: 'ét', fut: 'ser', ps: ['fus', 'fus', 'fut', 'fûmes', 'fûtes', 'furent'], pp: 'été', aux: 'avoir', imper: ['sois', 'soyons', 'soyez'] },
  avoir: { present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], imp: 'av', fut: 'aur', ps: ['eus', 'eus', 'eut', 'eûmes', 'eûtes', 'eurent'], pp: 'eu', aux: 'avoir', imper: ['aie', 'ayons', 'ayez'] },
  aller: { present: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], imp: 'all', fut: 'ir', ps: ['allai', 'allas', 'alla', 'allâmes', 'allâtes', 'allèrent'], pp: 'allé', aux: 'être', imper: ['va', 'allons', 'allez'] },
  faire: { present: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], imp: 'fais', fut: 'fer', ps: ['fis', 'fis', 'fit', 'fîmes', 'fîtes', 'firent'], pp: 'fait', aux: 'avoir', imper: ['fais', 'faisons', 'faites'] },
  dire: { present: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], imp: 'dis', fut: 'dir', ps: ['dis', 'dis', 'dit', 'dîmes', 'dîtes', 'dirent'], pp: 'dit', aux: 'avoir', imper: ['dis', 'disons', 'dites'] },
  venir: { present: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], imp: 'ven', fut: 'viendr', ps: ['vins', 'vins', 'vint', 'vînmes', 'vîntes', 'vinrent'], pp: 'venu', aux: 'être', imper: ['viens', 'venons', 'venez'] },
  pouvoir: { present: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], imp: 'pouv', fut: 'pourr', ps: ['pus', 'pus', 'put', 'pûmes', 'pûtes', 'purent'], pp: 'pu', aux: 'avoir', imper: null },
  voir: { present: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], imp: 'voy', fut: 'verr', ps: ['vis', 'vis', 'vit', 'vîmes', 'vîtes', 'virent'], pp: 'vu', aux: 'avoir', imper: ['vois', 'voyons', 'voyez'] },
  vouloir: { present: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], imp: 'voul', fut: 'voudr', ps: ['voulus', 'voulus', 'voulut', 'voulûmes', 'voulûtes', 'voulurent'], pp: 'voulu', aux: 'avoir', imper: ['veuille', 'veuillons', 'veuillez'] },
  prendre: { present: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], imp: 'pren', fut: 'prendr', ps: ['pris', 'pris', 'prit', 'prîmes', 'prîtes', 'prirent'], pp: 'pris', aux: 'avoir', imper: ['prends', 'prenons', 'prenez'] },
};

// 1st group: regular, être-auxiliary ones, and stem changes (variations de radical).
const G1 = ['chanter', 'parler', 'jouer', 'marcher', 'aimer', 'regarder', 'danser', 'travailler', 'écouter', 'arriver', 'tomber', 'rester', 'manger', 'nager', 'commencer', 'lancer', 'appeler', 'acheter'];
const G1_ETRE = new Set(['arriver', 'tomber', 'rester']);
const G2 = ['finir', 'choisir', 'grandir', 'réussir', 'obéir', 'remplir', 'rougir'];

export const VERBS = { irregular: Object.keys(IRREG), group1: G1, group2: G2, all: [...Object.keys(IRREG), ...G1, ...G2] };
export const groupOf = (v) => (G1.includes(v) || v === 'aller' ? (v === 'aller' ? 3 : 1) : G2.includes(v) ? 2 : IRREG[v] ? (v === 'être' || v === 'avoir' ? 0 : 3) : null);

/** Stem of a 1st group verb before the ending `e` (variations de radical) or before a/o. */
function g1Stem(v, end) {
  const base = v.slice(0, -2);
  const first = end[0];
  if (/^(e|es|ent)$/.test(end)) { // a mute e follows
    if (v === 'appeler') return 'appell';
    if (v === 'acheter') return 'achèt';
  }
  if (first === 'a' || first === 'â' || first === 'o') {
    if (base.endsWith('g')) return base + 'e';
    if (base.endsWith('c')) return base.slice(0, -1) + 'ç';
  }
  return base;
}
const g1 = (v, end) => g1Stem(v, end) + end;

export const participle = (v) => (IRREG[v] ? IRREG[v].pp : G2.includes(v) ? v.slice(0, -2) + 'i' : v.slice(0, -2) + 'é');
export const auxOf = (v) => (IRREG[v] ? IRREG[v].aux : G1_ETRE.has(v) ? 'être' : 'avoir');

function futStem(v) {
  if (IRREG[v]) return IRREG[v].fut;
  if (G2.includes(v)) return v;
  if (v === 'appeler') return 'appeller';
  if (v === 'acheter') return 'achèter';
  return v;
}

/**
 * Conjugated form (without the pronoun) of verb `v` at person p (0 = je … 5 = ils).
 * Compound tenses agree in the masculine (il est allé, ils sont allés).
 * Impératif: p must be 1 (tu), 3 (nous) or 4 (vous); returns null otherwise or when the verb has none.
 */
export function conjugate(v, tense, p) {
  const ir = IRREG[v];
  const isG2 = G2.includes(v);
  switch (tense) {
    case 'present':
      if (ir) return ir.present[p];
      return isG2 ? v.slice(0, -2) + END.present2[p] : g1(v, END.present1[p]);
    case 'imparfait': {
      const e = END.imparfait[p];
      if (ir) return ir.imp + e;
      if (isG2) return v.slice(0, -2) + 'iss' + e;
      return g1(v, e);
    }
    case 'futur': return futStem(v) + END.futur[p];
    case 'conditionnel': return futStem(v) + END.imparfait[p];
    case 'passe-simple':
      if (ir) return ir.ps[p];
      return isG2 ? v.slice(0, -2) + END.ps2[p] : g1(v, END.ps1[p]);
    case 'passe-compose':
    case 'plus-que-parfait': {
      const aux = auxOf(v);
      const auxForm = conjugate(aux, tense === 'passe-compose' ? 'present' : 'imparfait', p);
      const pp = participle(v) + (aux === 'être' && p >= 3 ? 's' : '');
      return `${auxForm} ${pp}`;
    }
    case 'imperatif': {
      const k = [1, 3, 4].indexOf(p);
      if (k < 0) return null;
      if (ir) return ir.imper ? ir.imper[k] : null;
      if (isG2) return v.slice(0, -2) + ['is', 'issons', 'issez'][k];
      return g1(v, ['e', 'ons', 'ez'][k]);
    }
    default: throw new Error(`unknown tense ${tense}`);
  }
}

/** Accepted variants (feminine agreement with être: je suis allée, nous sommes allées…). */
export function alternatives(v, tense, p) {
  const f = conjugate(v, tense, p);
  if (!f || !/compose|parfait/.test(tense) || auxOf(v) !== 'être') return [];
  if (p === 2 || p === 5) return []; // il / ils: masculine only
  const [aux, pp] = f.split(' ');
  const base = participle(v);
  const vars = p >= 3 ? [base + 'es'] : [base + 'e'];
  if (p === 4) vars.push(base, base + 'e'); // vous de politesse
  return vars.filter((x) => x !== pp).map((x) => `${aux} ${x}`);
}

/** Pronoun as written before the form: j' before a vowel; impératif has no pronoun (shown in brackets). */
export function label(p, form, tense) {
  if (tense === 'imperatif') return `(${PRONOUNS[p]})`;
  if (p === 0 && /^[aeiouyéèêâîôh]/i.test(form)) return "j'";
  return PRONOUNS[p];
}

/** « au présent », « à l'imparfait » */
export const auTemps = (t) => (/^[aeiouéi]/.test(TENSES[t]) ? `à l'${TENSES[t]}` : `au ${TENSES[t]}`);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

const personsFor = (v, tense, only) => (tense === 'imperatif' ? [1, 3, 4] : [0, 1, 2, 3, 4, 5]).filter((p) => conjugate(v, tense, p) && (!only || tense === 'imperatif' || only.includes(p)));

/** Plausible wrong forms: same person in other tenses, other persons, infinitive / participle confusions. */
export function wrongForms(v, tense, p) {
  const right = conjugate(v, tense, p);
  const out = [];
  const others = { present: ['imparfait', 'futur', 'passe-simple'], imparfait: ['present', 'conditionnel', 'passe-simple'], futur: ['conditionnel', 'present', 'imparfait'],
    conditionnel: ['futur', 'imparfait', 'present'], 'passe-simple': ['imparfait', 'present', 'passe-compose'], 'passe-compose': ['plus-que-parfait', 'present', 'passe-simple'],
    'plus-que-parfait': ['passe-compose', 'imparfait', 'conditionnel'], imperatif: ['present'] }[tense];
  for (const t of others) { const f = conjugate(v, t, tense === 'imperatif' ? p : p); if (f) out.push(f); }
  for (const q of [0, 1, 2, 3, 4, 5]) if (q !== p && tense !== 'imperatif') out.push(conjugate(v, tense, q));
  if (tense === 'imperatif') { for (const q of [1, 3, 4]) if (q !== p) out.push(conjugate(v, 'imperatif', q)); out.push(conjugate(v, 'futur', p)); out.push(v); }
  if (/compose|parfait/.test(tense)) {
    const [aux] = right.split(' ');
    out.push(`${aux} ${v}`);
    const otherAux = auxOf(v) === 'être' ? 'avoir' : 'être';
    out.push(`${conjugate(otherAux, tense === 'passe-compose' ? 'present' : 'imparfait', p)} ${participle(v)}`);
  }
  const alts = alternatives(v, tense, p);
  return [...new Set(out)].filter((f) => f && f !== right && !alts.includes(f));
}

const explainFor = (v, tense) => {
  const g = groupOf(v);
  const grp = g === 1 ? 'verbe du 1er groupe' : g === 2 ? 'verbe du 2e groupe (-issons avec « nous » au présent)' : g === 0 ? 'auxiliaire, à connaître par cœur' : 'verbe du 3e groupe, à connaître par cœur';
  const rules = {
    present: v === 'manger' || v === 'nager' ? `on garde le <b>e</b> devant -ons pour garder le son [ʒ] : nous ${conjugate(v, 'present', 3)}.` : v === 'commencer' || v === 'lancer' ? `la cédille garde le son [s] devant -ons : nous ${conjugate(v, 'present', 3)}.` : v === 'appeler' ? 'deux <b>l</b> devant un e muet : j\'appelle, mais nous appelons.' : v === 'acheter' ? 'accent grave devant un e muet : j\'achète, mais nous achetons.' : g === 1 ? 'terminaisons -e, -es, -e, -ons, -ez, -ent.' : g === 2 ? 'terminaisons -is, -is, -it, -issons, -issez, -issent.' : '',
    imparfait: 'à l\'imparfait, les terminaisons sont toujours -ais, -ais, -ait, -ions, -iez, -aient.',
    futur: 'au futur : radical du futur + -ai, -as, -a, -ons, -ez, -ont' + (IRREG[v] ? ` (radical irrégulier « ${IRREG[v].fut}- »).` : ' (on part de l\'infinitif).'),
    conditionnel: 'conditionnel présent = radical du futur + terminaisons de l\'imparfait (-ais, -ais, -ait, -ions, -iez, -aient)' + (IRREG[v] ? ` : « ${IRREG[v].fut}- ».` : '.'),
    'passe-simple': g === 1 || v === 'aller' ? 'passé simple en -a : -ai, -as, -a, -âmes, -âtes, -èrent.' : g === 2 ? 'passé simple en -i : -is, -is, -it, -îmes, -îtes, -irent.' : 'passé simple irrégulier, à connaître.',
    'passe-compose': `passé composé = auxiliaire <b>${auxOf(v)}</b> au présent + participe passé <b>${participle(v)}</b>` + (auxOf(v) === 'être' ? ' (accordé avec le sujet).' : '.'),
    'plus-que-parfait': `plus-que-parfait = auxiliaire <b>${auxOf(v)}</b> à l'imparfait + participe passé <b>${participle(v)}</b>` + (auxOf(v) === 'être' ? ' (accordé avec le sujet).' : '.'),
    imperatif: 'à l\'impératif, 3 personnes seulement (tu, nous, vous), sans pronom sujet' + (g === 1 ? ' ; au 1er groupe, pas de -s à tu : « chante ! ».' : '.'),
  };
  return `<b>${v}</b> : ${grp}. ${rules[tense] || ''}`;
};

/** A table for the « conjug » engine. opts: { verbs?: [inf], tenses?: [tense], rows?: 3, persons?: [0..5] (e.g. [2, 5] = il, ils) } */
export function genTable(opts = {}) {
  for (;;) {
    const tense = pick(opts.tenses || ['present']);
    const v = pick(opts.verbs || VERBS.all);
    const persons = personsFor(v, tense, opts.persons);
    if (!persons.length) continue;
    const ps = shuffle(persons).slice(0, Math.min(opts.rows || 3, persons.length)).sort((a, b) => a - b);
    return {
      title: `<b>${v}</b> ${auTemps(tense)}`,
      rows: ps.map((p) => { const f = conjugate(v, tense, p); return { label: label(p, f, tense), answer: f, alts: alternatives(v, tense, p), wrong: wrongForms(v, tense, p) }; }),
      explain: explainFor(v, tense),
    };
  }
}

/** An MCQ « Conjugue … ». opts: { verbs?, tenses?, persons? } */
export function genConjQuestion(opts = {}) {
  for (;;) {
    const tense = pick(opts.tenses || ['present']);
    const v = pick(opts.verbs || VERBS.all);
    const persons = personsFor(v, tense, opts.persons);
    if (!persons.length) continue;
    const p = pick(persons);
    const f = conjugate(v, tense, p);
    const wrong = shuffle(wrongForms(v, tense, p)).slice(0, 3);
    if (wrong.length < 2) continue;
    const lab = label(p, f, tense);
    return {
      kind: 'mcq',
      prompt: `Conjugue <b>${v}</b> ${auTemps(tense)} :<br>${lab} …`,
      choices: [f, ...wrong],
      answer: 0,
      explain: `${lab === "j'" ? "j'" : lab + ' '}<b>${f}</b>. ${explainFor(v, tense)}`,
    };
  }
}
