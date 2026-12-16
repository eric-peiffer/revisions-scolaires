// Engine "shifter" (glisse-nombre): slide the digits in a place-value table to multiply/divide by 10, 100, 1000, 0,1...
// params: { generate: () => ({x, op: '×'|'÷', p: 10|100|1000|0.1|0.01|0.001}), count?: number, typedEvery?: number, topic? }
import { icon } from '../icons.js';
import { el, sfx, fmt, clean, pick } from '../core.js';

const COLS = ['dizaines de mille', 'milliers', 'centaines', 'dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes', 'dix-millièmes'];
const VALUES = ['10 000', '1 000', '100', '10', '1', '0,1', '0,01', '0,001', '0,0001'];
const UNIT = 4;
const SCALE = 1e4; // integer representation: value × 10^4 fits 9 columns

const shiftOf = (op, p) => Math.round(Math.log10(op === '×' ? p : 1 / p)); // + = left

const pWord = (p) => fmt(p);
export function shiftExplain(x, op, p) {
  const s = shiftOf(op, p);
  const n = Math.abs(s);
  const dir = s > 0 ? 'gauche' : 'droite';
  const bigger = s > 0 ? 'plus grande' : 'plus petite';
  let extra = '';
  if (p < 1) {
    const inv = Math.round(1 / p);
    extra = ` Attention : ${op} ${pWord(p)} revient à ${op === '×' ? '÷' : '×'} ${fmt(inv)} !`;
  }
  return `${op} ${pWord(p)} : chaque chiffre prend une valeur ${fmt(10 ** n)} fois ${bigger}, donc il glisse de <b>${n} rang${n > 1 ? 's' : ''} vers la ${dir}</b> (la virgule reste fixe, on complète par des 0 si besoin).${extra} Donc ${fmt(x)} ${op} ${pWord(p)} = <b>${fmt(clean(x * 10 ** s))}</b>.`;
}

const question = ({ x, op, p }, topic) => ({ kind: 'num', topic, prompt: `Calcule de tête : <b>${fmt(x)} ${op} ${fmt(p)}</b> = ?`, answer: clean(x * 10 ** shiftOf(op, p)), explain: shiftExplain(x, op, p) });

function tableHTML(value, origShift, x) {
  const V = Math.round(value * SCALE);
  const X = Math.round(x * SCALE);
  const digitAt = (N, c) => Math.floor(N / 10 ** (8 - c)) % 10;
  // significant span of the original number, shifted
  let L0 = 8, R0 = 0;
  for (let c = 0; c < 9; c++) if (digitAt(X, c)) { L0 = Math.min(L0, c); R0 = Math.max(R0, c); }
  const L = L0 - origShift, R = R0 - origShift;
  const left = Math.min(L, UNIT), right = Math.max(R, UNIT);
  let h = `<table class="gtable"><tr>${COLS.map((c, i) => `<th title="${c}"><span class="full">${c}</span><span class="abbr">${VALUES[i]}</span></th>`).join('')}</tr><tr>`;
  for (let c = 0; c < 9; c++) {
    const show = c >= left && c <= right;
    const isOrig = c >= L && c <= R;
    h += `<td class="${c === UNIT ? 'unit' : ''} ${show && !isOrig ? 'zero' : ''} ${c > UNIT ? 'dec' : ''}">${show ? digitAt(V, c) : ''}</td>`;
  }
  return h + '</tr></table>';
}

export default {
  defaultTotal: (p) => p.count || 8,
  async play(stage, api, params) {
    const every = params.typedEvery || 3;
    for (let n = 0; n < (params.count || 8); n++) {
      api.check();
      const g = params.generate();
      if ((n + 1) % every === 0) { await api.ask(question(g, api.lesson.topic)); continue; }
      const { x, op, p } = g;
      const target = shiftOf(op, p);
      let s = 0;
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in center">
        <div class="question">Fais glisser les chiffres : <span class="hl-op">${fmt(x)} ${op} ${fmt(p)}</span></div>
        <p class="muted" style="margin-top:-.4rem">La virgule (en rouge, après les unités) ne bouge pas : ce sont les chiffres qui glissent !</p>
        <div class="glisseur"></div>
        <div class="big-arrows"><button class="btn warn la" aria-label="Glisser à gauche">${icon('back')}</button><button class="btn warn ra" aria-label="Glisser à droite">${icon('arrow')}</button></div>
        <div class="live" style="font-size:1.5rem;font-weight:bold;margin:.6rem 0"></div>
        <button class="btn big check" data-haptic-touch>Valider</button>
      </div>`);
      stage.appendChild(box);
      const tableZone = box.querySelector('.glisseur');
      const live = box.querySelector('.live');
      const X = Math.round(x * SCALE);
      let L0 = 8, R0 = 0;
      for (let c = 0; c < 9; c++) if (Math.floor(X / 10 ** (8 - c)) % 10) { L0 = Math.min(L0, c); R0 = Math.max(R0, c); }
      const draw = () => {
        const v = clean(x * 10 ** s);
        tableZone.innerHTML = tableHTML(v, s, x);
        tableZone.querySelectorAll('td').forEach((td) => td.classList.add('moving'));
        live.innerHTML = `${fmt(x)} → <span style="color:var(--primary)">${fmt(v)}</span>`;
      };
      draw();
      box.querySelector('.la').onclick = () => { if (L0 - (s + 1) >= 0) { s++; sfx.tick(); draw(); } };
      box.querySelector('.ra').onclick = () => { if (R0 - (s - 1) <= 8) { s--; sfx.tick(); draw(); } };
      await new Promise((r) => (box.querySelector('.check').onclick = r));
      box.querySelectorAll('button').forEach((b) => (b.disabled = true));
      const ok = s === target;
      await api.answer(ok, shiftExplain(x, op, p), question(g, api.lesson.topic), { keep: !ok });
    }
  },
  sample: (params) => question(params.generate(), params.topic),
};
