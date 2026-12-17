// Engines "posed-mult" and "posed-div": column multiplication and long division, step by step.
// posed-mult params: { rounds: [() => ({a, b})], topic? }
// posed-div  params: { rounds: [() => ({a, d, mode: 'euclid'|'dec'})], topic? }
import { icon } from '../icons.js';
import { el, fmt, clean, parseNum, sfx, pick } from '../core.js';

/** Digit string (no comma) and number of decimals of a positive decimal. */
export function digitsOf(x) {
  const s = clean(x).toString();
  const [i, d = ''] = s.split('.');
  return { str: i + d, dec: d.length };
}

const cell = (text, cls = '') => `<div class="cell ${cls}">${text}</div>`;

/* ======================= multiplication ======================= */
export function multExplain(a, b) {
  const A = digitsOf(a), B = digitsOf(b);
  const Ai = parseInt(A.str, 10), Bi = parseInt(B.str, 10);
  const bd = String(Bi).split('').reverse();
  const parts = bd.map((d, i) => `${Ai} × ${d}${'0'.repeat(i)} = ${fmt(Ai * Number(d) * 10 ** i)}${i ? ` (on décale de ${i} rang${i > 1 ? 's' : ''} : on écrit ${i > 1 ? 'des 0' : 'un 0'} à droite)` : ''}`);
  let s = (A.dec + B.dec ? 'On calcule d\'abord sans les virgules : ' : '') + parts.join(' ; ');
  s += bd.length > 1 ? ` ; puis on additionne : <b>${fmt(Ai)} × ${fmt(Bi)} = ${fmt(Ai * Bi)}</b>.` : '.';
  const nd = A.dec + B.dec;
  if (nd) {
    s += `<br>Virgule : ${fmt(a)} a <b>${A.dec}</b> chiffre${A.dec > 1 ? 's' : ''} après la virgule et ${fmt(b)} en a <b>${B.dec}</b>, donc on place la virgule pour avoir au total <b>${nd}</b> chiffre${nd > 1 ? 's' : ''} après la virgule (en ajoutant des 0 à gauche si besoin) ; on peut ensuite enlever les 0 inutiles à droite : ${fmt(a)} × ${fmt(b)} = <b>${fmt(clean(a * b))}</b>.`;
    s += ' <i>(Pour la multiplication, on n\'aligne pas les virgules : on aligne les chiffres à droite.)</i>';
  }
  return s;
}

const multQ = ({ a, b, explain }, topic) => ({
  kind: 'num', topic, prompt: `Pose et calcule : ${fmt(a)} × ${fmt(b)} = ?`, answer: clean(a * b), explain: explain || multExplain(a, b),
});

async function playMult(stage, api, round) {
  const { a, b, explain } = round;
  const topic = api.lesson.topic;
  const A = digitsOf(a), B = digitsOf(b);
  const Ai = parseInt(A.str, 10), Bi = parseInt(B.str, 10);
  // drop leading zero of a factor like 0,8 for the column layout
  const aS = String(Ai), bS = String(Bi);
  const prod = Ai * Bi;
  const bDigits = bS.split('').reverse().map(Number);
  const W = Math.max(String(prod).length, aS.length, bS.length + 1);
  const nd = A.dec + B.dec;

  const numLine = (str, dec, prefix = '') => {
    const cells = str.split('').map((c, i) => cell(c, 'given' + (dec && i === str.length - dec - 1 ? ' comma' : '')));
    const pad = W2 - str.length - (prefix ? 1 : 0);
    return `<div class="line">${cell('').repeat(Math.max(0, pad))}${prefix ? cell(prefix) : ''}${cells.join('')}</div>`;
  };
  const inputRow = (rowId, shift) => {
    let h = `<div class="line" data-row="${rowId}">`;
    for (let c = 0; c < W; c++) {
      h += c >= W - shift ? cell('0', 'shift') : `<div class="cell"><input class="d" maxlength="1" inputmode="numeric" autocomplete="off"></div>`;
    }
    return h + '</div>';
  };
  let carry = '<div class="line carryline">';
  for (let c = 0; c < W; c++) carry += `<div class="cell"><input class="d carry" maxlength="1" inputmode="numeric" title="retenue (brouillon)"></div>`;
  carry += '</div>';
  // when a factor is like 0,8 we show it as 0,8 but compute with 8: display the real writing
  const showA = A.str.length > aS.length && A.dec ? A.str : aS;
  const showB = B.str.length > bS.length && B.dec ? B.str : bS;
  const W2 = Math.max(W, showA.length, showB.length + 1);
  let html = `<div class="panel pop-in center">
    <div class="question">Pose la multiplication : <span class="hl-op">${fmt(a)} × ${fmt(b)}</span></div>
    <p class="muted" style="margin-top:-.4rem">Remplis de droite à gauche${bDigits.length > 1 ? ', une ligne par chiffre du bas, puis l\'addition' : ''}. Les petites cases du haut sont un brouillon pour les retenues.${nd ? ' On calcule sans s\'occuper des virgules, puis on les place à la fin.' : ''}</p>
    <div class="posed" style="--w:${W2}">${carry}${numLine(showA, A.dec)}${numLine(showB, B.dec, '×')}<div class="rule"></div>`;
  bDigits.forEach((d, i) => { html += inputRow('p' + i, i); });
  if (bDigits.length > 1) html += `<div class="rule"></div>${inputRow('sum', 0)}`;
  html += '</div>';
  if (nd) html += `<div class="step-box">${icon('eye')} Combien de chiffres après la virgule dans le résultat ? Écris le résultat final :
     <div class="row center" style="margin-top:.4rem"><b>${fmt(a)} × ${fmt(b)} =</b> <input class="num final" inputmode="decimal" autocomplete="off"></div></div>`;
  html += `<div class="row center" style="margin-top:.8rem"><button class="btn big check" data-haptic-touch>Vérifier</button></div></div>`;
  stage.innerHTML = '';
  const box = el(html);
  stage.appendChild(box);

  box.querySelectorAll('input.d').forEach((inp) => {
    inp.addEventListener('input', () => {
      inp.value = inp.value.replace(/\D/g, '').slice(-1);
      if (inp.value && !inp.classList.contains('carry')) {
        const ins = [...inp.closest('.line').querySelectorAll('input.d')];
        const k = ins.indexOf(inp);
        if (k > 0) ins[k - 1].focus();
      }
    });
  });
  const firstIns = box.querySelectorAll('[data-row="p0"] input.d');
  setTimeout(() => firstIns[firstIns.length - 1].focus({ preventScroll: true }), 60);

  const checkRow = (rowId, expected, shift) => {
    const ins = [...box.querySelectorAll(`[data-row="${rowId}"] input.d`)];
    const expStr = String(expected).padStart(W - shift, ' ');
    let ok = true;
    let leading = true;
    ins.forEach((inp, c) => {
      const e = expStr[c] === ' ' ? '' : expStr[c];
      const v = inp.value;
      let good = v === e;
      if (!good && e === '' && leading && (v === '' || v === '0')) good = true;
      if (v && v !== '0') leading = false;
      inp.classList.toggle('right', good && v !== '');
      inp.classList.toggle('wrong', !good);
      if (!good) ok = false;
    });
    return ok;
  };

  await new Promise((resolve) => {
    box.querySelector('.check').onclick = resolve;
    box.addEventListener('keydown', (e) => { if (e.key === 'Enter') resolve(); });
  });
  box.querySelector('.check').disabled = true;
  box.querySelectorAll('input').forEach((i) => (i.disabled = true));
  let ok = true;
  bDigits.forEach((d, i) => { if (!checkRow('p' + i, Ai * d, i)) ok = false; });
  if (bDigits.length > 1 && !checkRow('sum', prod, 0)) ok = false;
  if (nd) {
    const f = box.querySelector('.final');
    const good = Math.abs(parseNum(f.value) - clean(a * b)) < 1e-9;
    f.classList.add(good ? 'right' : 'wrong');
    if (!good) ok = false;
  }
  const review = multQ(round, topic);
  const feedback = ok && !explain ? `${fmt(a)} × ${fmt(b)} = <b>${fmt(a * b)}</b>` : review.explain;
  await api.answer(ok, feedback, review, { keep: !ok });
}

export const posedMult = {
  defaultTotal: (p) => p.rounds.length,
  async play(stage, api, params) {
    for (const gen of params.rounds) { api.check(); await playMult(stage, api, gen()); }
  },
  sample(params) { return multQ(pick(params.rounds)(), params.topic); },
};

/* ======================= division ======================= */
/**
 * Long division. mode 'euclid' stops after the integer part; 'dec' goes on until the remainder is 0.
 */
export function longDivision(dividend, d, mode) {
  const { str, dec } = digitsOf(dividend);
  const digits = str.split('').map(Number);
  const commaPos = digits.length - dec; // number of integer digits
  const steps = [];
  let k = 1;
  let partial = digits[0];
  while (partial < d && k < commaPos) { partial = partial * 10 + digits[k]; k++; }
  let end = k - 1;
  for (let guard = 0; guard < 20; guard++) {
    const q = Math.floor(partial / d);
    const prod = q * d;
    const rem = partial - prod;
    const more = mode === 'dec' && (end + 1 < digits.length || rem !== 0);
    steps.push({ partial, q, prod, rem, end, commaAfter: end === commaPos - 1 && more });
    const next = end + 1;
    if (mode === 'euclid' && next >= commaPos) break;
    if (mode === 'dec' && !more) break;
    if (next >= digits.length) digits.push(0);
    partial = rem * 10 + digits[next];
    end = next;
  }
  return { steps, digits, commaPos, dec };
}

export function divExplain(a, d, mode) {
  const ld = longDivision(a, d, mode);
  const lines = ld.steps.map((s) => `Dans <b>${s.partial}</b>, combien de fois ${d} ? <b>${s.q}</b> fois (${d} × ${s.q} = ${s.prod}${s.q < 9 ? ` ; ${d} × ${s.q + 1} = ${d * (s.q + 1)} serait trop grand` : ''}). Reste : ${s.partial} − ${s.prod} = <b>${s.rem}</b>.${s.commaAfter ? ' On passe aux dixièmes : on place la <b>virgule</b> au quotient.' : ''}`);
  const concl = mode === 'euclid'
    ? `Donc <b>${a} = ${d} × ${Math.floor(a / d)} + ${a % d}</b> : quotient ${Math.floor(a / d)}, reste ${a % d} (le reste est toujours plus petit que le diviseur ${d}).`
    : `Donc <b>${fmt(a)} ÷ ${d} = ${fmt(a / d)}</b>. Vérification : ${d} × ${fmt(a / d)} = ${fmt(a)}.`;
  return `<ol style="margin:.3rem 0;padding-left:1.2rem">${lines.map((l) => `<li>${l}</li>`).join('')}</ol>${concl}`;
}

function divQ(a, d, mode, topic) {
  if (mode === 'euclid') {
    const q = Math.floor(a / d), r = a % d;
    const alt = r + 1 < d ? r + 1 : r - 1;
    return {
      kind: 'mcq', topic, prompt: `Division euclidienne de ${a} par ${d} : quel est le quotient q et le reste r ?`,
      choices: [`q = ${q} ; r = ${r}`, `q = ${q + 1} ; r = ${r}`, `q = ${q - 1} ; r = ${r + d}`, `q = ${q} ; r = ${alt}`],
      answer: 0, explain: divExplain(a, d, mode),
    };
  }
  return { kind: 'num', topic, prompt: `Pose et calcule : ${fmt(a)} ÷ ${d} = ?`, answer: clean(a / d), explain: divExplain(a, d, mode) };
}

async function playDiv(stage, api, a, d, mode) {
  const ld = longDivision(a, d, mode);
  const { steps } = ld;
  const origLen = digitsOf(a).str.length;
  stage.innerHTML = '';
  const box = el(`<div class="panel pop-in center">
    <div class="question">${mode === 'euclid' ? 'Division euclidienne' : 'Division décimale'} : <span class="hl-op">${fmt(a)} ÷ ${d}</span></div>
    <p class="muted" style="margin-top:-.4rem">${mode === 'euclid' ? 'Trouve chaque chiffre du quotient et le reste, étape par étape.' : 'Continue jusqu\'à obtenir un reste égal à 0 (on peut ajouter des zéros après la virgule).'}</p>
    <div class="potence"><div class="left"></div><div class="right"><div class="line divisor">${String(d).split('').map((c) => cell(c)).join('')}</div><div class="line quotient"></div></div></div>
    <div class="step-zone"></div>
  </div>`);
  stage.appendChild(box);
  const left = box.querySelector('.left');
  const qLine = box.querySelector('.quotient');
  const zone = box.querySelector('.step-zone');

  const render = (doneCount, current) => {
    const usedEnd = doneCount > 0 ? steps[doneCount - 1].end + (doneCount < steps.length ? 1 : 0) : steps[0].end;
    const shown = Math.max(origLen, usedEnd + 1);
    let h = '<div class="line" style="justify-content:flex-start">';
    for (let c = 0; c < shown; c++) {
      const comma = c === ld.commaPos - 1 && (ld.dec > 0 || shown > ld.commaPos);
      const inCurrent = doneCount === 0 && current && c <= steps[0].end;
      h += cell(ld.digits[c], (comma ? 'comma ' : '') + (c >= origLen ? 'shift' : 'given') + (inCurrent ? ' hl' : ''));
    }
    h += '</div>';
    const lineOf = (str, endCol, cls, extra, hl) => {
      let l = '<div class="line" style="justify-content:flex-start">';
      for (let c = 0; c <= endCol; c++) {
        const idx = c - (endCol - str.length + 1);
        if (idx >= 0) l += cell(str[idx], cls + (hl ? ' hl' : ''));
        else l += cell(c === endCol - str.length && cls === 'minus' ? '−' : '', cls);
      }
      if (extra !== '') l += cell(extra, 'down' + (hl ? ' hl' : ''));
      return l + '</div>';
    };
    for (let s = 0; s < doneCount; s++) {
      const st = steps[s];
      const next = steps[s + 1];
      const hl = current && s === doneCount - 1;
      h += lineOf(String(st.prod), st.end, 'minus', '', false);
      h += `<div class="rule" style="width:${(st.end + 1) * 1.6}em"></div>`;
      h += lineOf(String(st.rem), st.end, '', next ? String(ld.digits[st.end + 1]) : '', hl);
    }
    left.innerHTML = h;
    qLine.innerHTML = steps.slice(0, doneCount).map((s) => cell(s.q, s.commaAfter ? 'comma' : '')).join('');
  };

  let errors = 0;
  for (let s = 0; s < steps.length; s++) {
    api.check();
    const st = steps[s];
    render(s, true);
    zone.innerHTML = '';
    const sb = el(`<div class="step-box">
      <div>Étape ${s + 1} : dans <b class="partial">${st.partial}</b>, combien de fois <b>${d}</b> ?</div>
      <div class="row center" style="margin-top:.5rem">
        <label>Chiffre du quotient <input class="num qd" style="width:5rem" inputmode="numeric" autocomplete="off"></label>
        <label>Reste <input class="num rm" style="width:6rem" inputmode="numeric" autocomplete="off"></label>
        <button class="btn ok" data-haptic-touch>OK</button>
      </div><div class="hint" style="margin-top:.4rem"></div></div>`);
    zone.appendChild(sb);
    const qi = sb.querySelector('.qd'), ri = sb.querySelector('.rm');
    setTimeout(() => qi.focus({ preventScroll: true }), 30);
    qi.addEventListener('keydown', (e) => { if (e.key === 'Enter') ri.focus(); });
    await new Promise((resolve) => {
      const go = () => {
        const qv = parseNum(qi.value), rv = parseNum(ri.value);
        if (Number.isNaN(qv) || Number.isNaN(rv)) {
          [qi, ri].filter((i) => Number.isNaN(parseNum(i.value))).forEach((i) => { i.classList.add('wrong'); setTimeout(() => i.classList.remove('wrong'), 400); });
          (Number.isNaN(qv) ? qi : ri).focus({ preventScroll: true });
          return;
        }
        sb.querySelector('button').disabled = true;
        qi.disabled = ri.disabled = true;
        const okQ = qv === st.q, okR = rv === st.rem;
        qi.classList.add(okQ ? 'right' : 'wrong');
        ri.classList.add(okR ? 'right' : 'wrong');
        const hint = sb.querySelector('.hint');
        if (okQ && okR) {
          sfx.pop();
          hint.innerHTML = `${icon('check')} ${d} × ${st.q} = ${st.prod} et ${st.partial} − ${st.prod} = ${st.rem}.
            <div class="row center" style="margin-top:.4rem"><button class="btn ok">Étape suivante ${icon('arrow')}</button></div>`;
          hint.querySelector('button').onclick = resolve;
          hint.querySelector('button').focus({ preventScroll: true });
        } else {
          errors++;
          sfx.bad();
          hint.innerHTML = `${icon('bulb')} Il fallait <b>${st.q}</b>, car ${d} × ${st.q} = ${st.prod} ≤ ${st.partial}${st.q < 9 ? ` et ${d} × ${st.q + 1} = ${d * (st.q + 1)} > ${st.partial}` : ''}. Reste : ${st.partial} − ${st.prod} = <b>${st.rem}</b> (toujours plus petit que ${d}).
            <div class="row center" style="margin-top:.4rem"><button class="btn">Compris, on continue</button></div>`;
          hint.querySelector('button').onclick = resolve;
        }
      };
      sb.querySelector('button').onclick = go;
      ri.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    });
    if (st.commaAfter) {
      render(s + 1, false);
      zone.innerHTML = `<div class="step-box">La partie entière est finie. On abaisse le chiffre des <b>dixièmes</b>${ld.dec === 0 ? ' (un 0 ajouté après la virgule)' : ''} : on écrit la <b>virgule</b> au quotient !</div>`;
      zone.querySelector('.step-box').insertAdjacentHTML('beforeend', '<div class="row center" style="margin-top:.4rem"><button class="btn ok">J\'ai compris</button></div>');
      await new Promise((r) => (zone.querySelector('.step-box button').onclick = r));
    }
  }
  render(steps.length, false);
  const quotient = mode === 'euclid' ? Math.floor(a / d) : clean(a / d);
  const sumUp = mode === 'euclid' ? `${a} = ${d} × ${quotient} + ${a % d}` : `${fmt(a)} ÷ ${d} = ${fmt(quotient)}`;
  zone.innerHTML = `<div class="step-box" style="font-size:1.2rem">${icon('target')} <b>${sumUp}</b></div>`;
  const ok = errors === 0;
  await api.answer(ok, ok ? `Division parfaite : <b>${sumUp}</b>` : `Tu as fait ${errors} erreur${errors > 1 ? 's' : ''} d'étape. Récapitulatif : ${divExplain(a, d, mode)}`,
    divQ(a, d, mode, api.lesson.topic), { keep: true });
}

export const posedDiv = {
  defaultTotal: (p) => p.rounds.length,
  async play(stage, api, params) {
    for (const gen of params.rounds) { api.check(); const { a, d, mode } = gen(); await playDiv(stage, api, a, d, mode); }
  },
  sample(params) { const { a, d, mode } = pick(params.rounds)(); return divQ(a, d, mode, params.topic); },
};
