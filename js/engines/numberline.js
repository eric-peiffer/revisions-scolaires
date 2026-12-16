// Engine "numberline" (droite graduée): tap the tick where a number belongs.
// params: { generate: () => Spec, count?: number, topic? }
// Spec (all positions are tick INDEXES, so decimals and fractions stay exact):
//   { prompt, ticks: n (number of intervals, ≤ 20), labels: {index: text}, target: index,
//     answerText: string, wrongTexts: [3 strings] (for the review question), explain, reviewPrompt?,
//     big?: [indexes drawn as long ticks] }
import { icon } from '../icons.js';
import { el, sfx } from '../core.js';

const X0 = 24, X1 = 336, Y = 52;
const xOf = (spec, i) => X0 + ((X1 - X0) * i) / spec.ticks;

/** SVG of the line; `mark` = tick index of a point named `markName`, `good` = index shown in green. */
export function lineSVG(spec, { mark = null, markName = 'A', good = null } = {}) {
  const big = new Set(spec.big || Object.keys(spec.labels || {}).map(Number));
  let s = `<svg class="nline" viewBox="0 0 360 96" xmlns="http://www.w3.org/2000/svg">
    <line x1="${X0 - 12}" y1="${Y}" x2="${X1 + 14}" y2="${Y}" stroke="#2d3436" stroke-width="2.5"/>
    <path d="M${X1 + 14} ${Y} l-9 -5 v10 z" fill="#2d3436"/>`;
  for (let i = 0; i <= spec.ticks; i++) {
    const x = xOf(spec, i), h = big.has(i) ? 11 : 6;
    s += `<line x1="${x}" y1="${Y - h}" x2="${x}" y2="${Y + h}" stroke="#2d3436" stroke-width="${big.has(i) ? 2.5 : 1.5}"/>`;
  }
  for (const [i, t] of Object.entries(spec.labels || {})) s += `<text x="${xOf(spec, Number(i))}" y="${Y + 32}" text-anchor="middle" font-size="15" font-weight="bold" fill="#2d3436">${t}</text>`;
  if (good !== null) s += `<circle cx="${xOf(spec, good)}" cy="${Y}" r="7" fill="#08684e"/>`;
  if (mark !== null) {
    const x = xOf(spec, mark);
    s += `<g class="nl-mark"><path d="M${x} ${Y - 3} l-7 -14 h14 z" fill="#a53d33"/><text x="${x}" y="${Y - 22}" text-anchor="middle" font-size="16" font-weight="bold" fill="#a53d33">${markName}</text></g>`;
  }
  return s;
}

export default {
  defaultTotal: (p) => p.count || 5,
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (let k = 0; k < (params.count || 5); k++) {
      api.check();
      const spec = params.generate();
      let sel = null;
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        <div class="question">${spec.prompt}</div>
        <p class="muted" style="margin-top:-.4rem">${api.profile?.largeText ? 'Touche un trait, puis vérifie.' : 'Touche la graduation, ajuste avec les flèches, puis vérifie.'}</p>
        <div class="nl-wrap"></div>
        <div class="row center" style="margin-top:.6rem">
          <button class="btn secondary nl-move" data-d="-1" aria-label="Graduation précédente">${icon('back')}</button>
          <button class="btn big nl-check" data-haptic-touch disabled>Vérifier</button>
          <button class="btn secondary nl-move" data-d="1" aria-label="Graduation suivante">${icon('arrow')}</button>
        </div></div>`);
      stage.appendChild(box);
      const wrap = box.querySelector('.nl-wrap');
      const check = box.querySelector('.nl-check');
      const draw = (opts = {}) => {
        const w = (X1 - X0) / spec.ticks;
        wrap.innerHTML = lineSVG(spec, { mark: sel, ...opts }).replace('</svg>', '')
          + Array.from({ length: spec.ticks + 1 }, (_, i) => `<rect class="nl-hit" data-i="${i}" x="${xOf(spec, i) - w / 2}" y="0" width="${w}" height="96" fill="transparent"/>`).join('') + '</svg>';
        wrap.querySelectorAll('.nl-hit').forEach((r) => r.addEventListener('click', () => { if (check.dataset.done) return; sfx.click(); sel = Number(r.dataset.i); check.disabled = false; draw(); }));
      };
      draw();
      box.querySelectorAll('.nl-move').forEach((b) => (b.onclick = () => {
        if (check.dataset.done) return;
        sel = Math.max(0, Math.min(spec.ticks, (sel ?? Math.round(spec.ticks / 2)) + Number(b.dataset.d)));
        check.disabled = false; sfx.click(); draw();
      }));
      await new Promise((r) => (check.onclick = r));
      check.dataset.done = '1';
      check.disabled = true;
      box.querySelectorAll('.nl-move').forEach((b) => (b.disabled = true));
      const ok = sel === spec.target;
      draw({ good: spec.target });
      await api.answer(ok, `${ok ? '' : 'Le point vert montre la bonne place. '}${spec.explain}`, this.question(spec, topic), { keep: !ok });
    }
  },
  question(spec, topic) {
    return { kind: 'mcq', topic, prompt: spec.reviewPrompt || 'Quelle est l\'abscisse du point A ?', visual: lineSVG(spec, { mark: spec.target }),
      choices: [spec.answerText, ...spec.wrongTexts], answer: 0, explain: spec.explain };
  },
  sample(params) { return this.question(params.generate(), params.topic); },
};
