// Engine "frise": place an event on a timeline (frise chronologique). Each round names one event;
// the child taps the right marker among a few lettered markers on the frise.
// params: { from: -3500, to: 500, step: 500, events: [{label, year, date?, explain}], count?, markers?: 4,
//           prompt?, topic? }
//   year < 0 = avant J.-C. (there is no year 0: the frise shows the birth of Jesus-Christ as the origin).
//   date: text shown for the event (default: computed from year, e.g. « 753 av. J.-C. »).
import { icon } from '../icons.js';
import { el, sfx, sample, shuffle } from '../core.js';
import { mcq } from './util.js';

export const yearText = (y) => (y < 0 ? `${-y} av. J.-C.` : `${y}`);
const dateOf = (e) => e.date || yearText(e.year);
const LETTERS = 'ABCDEF';
const W = 640, X0 = 30, X1 = 610, Y = 70;

function frise(p, marks, reveal = -1) {
  const x = (y) => X0 + ((y - p.from) / (p.to - p.from)) * (X1 - X0);
  const ticks = [];
  const first = Math.ceil(p.from / p.step) * p.step;
  for (let t = first; t <= p.to + 1e-9; t += p.step) ticks.push(t);
  const every = ticks.length > 9 ? 2 : 1;
  const tickSvg = ticks.map((t, i) => `<line x1="${x(t)}" y1="${Y - 8}" x2="${x(t)}" y2="${Y + 8}" stroke="#2d3436" stroke-width="2"/>`
    + (i % every === 0 ? `<text x="${x(t)}" y="${Y + 30}" font-size="15" text-anchor="middle" fill="#2d3436">${t === 0 ? '1' : t < 0 ? `−${-t}` : t}</text>` : '')).join('');
  const zero = p.from < 0 && p.to > 0 ? `<line x1="${x(0)}" y1="${Y - 22}" x2="${x(0)}" y2="${Y + 14}" stroke="#a53d33" stroke-width="3"/>
    <text x="${x(0)}" y="${Y + 52}" font-size="13" text-anchor="middle" fill="#a53d33">naissance de J.-C.</text>` : '';
  const m = marks.map((yr, i) => {
    const cx = x(yr);
    const cls = reveal === i ? 'fr-mark right' : 'fr-mark';
    return `<g class="${cls}" data-i="${i}" role="button" aria-label="repère ${LETTERS[i]}"><line x1="${cx}" y1="${Y}" x2="${cx}" y2="${Y - 34}" stroke="#6c5ce7" stroke-width="3"/>
      <circle cx="${cx}" cy="${Y - 44}" r="22" fill="transparent"/><circle class="dot" cx="${cx}" cy="${Y - 44}" r="15"/>
      <text x="${cx}" y="${Y - 44}" class="lt">${LETTERS[i]}</text></g>`;
  }).join('');
  return `<svg class="frise" viewBox="0 0 ${W} ${Y + 62}" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="fr-arrow" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2d3436"/></marker></defs>
    <line x1="${X0 - 14}" y1="${Y}" x2="${X1 + 22}" y2="${Y}" stroke="#2d3436" stroke-width="4" marker-end="url(#fr-arrow)"/>
    ${tickSvg}${zero}${m}</svg>`;
}

/** Markers: the event's year + other events' years, far enough apart to be tapped. */
function markersFor(p, ev) {
  const n = p.markers || 4;
  const minGap = (p.to - p.from) / 9;
  const chosen = [ev.year];
  for (const o of shuffle(p.events)) {
    if (chosen.length >= n) break;
    if (chosen.every((y) => Math.abs(y - o.year) >= minGap)) chosen.push(o.year);
  }
  for (let k = 0; chosen.length < n && k < 200; k++) {
    const y = Math.round(p.from + Math.random() * (p.to - p.from));
    if (chosen.every((c) => Math.abs(c - y) >= minGap)) chosen.push(y);
  }
  return chosen.sort((a, b) => a - b);
}

function question(p, ev, topic) {
  const others = shuffle(p.events.filter((o) => dateOf(o) !== dateOf(ev))).map(dateOf);
  return mcq(topic, `À quelle date place-t-on : <b>${ev.label}</b> ?`, dateOf(ev), [...new Set(others)].slice(0, 3), `${ev.label} : <b>${dateOf(ev)}</b>. ${ev.explain}`);
}

export default {
  defaultTotal: (p) => Math.min(p.count || 5, p.events.length),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (const ev of sample(params.events, Math.min(params.count || 5, params.events.length))) {
      api.check();
      const marks = markersFor(params, ev);
      const good = marks.indexOf(ev.year);
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        <div class="question">${params.prompt || 'Place l\'événement sur la frise !'}</div>
        <div class="fr-event">${icon('pin')} ${ev.label}</div>
        <p class="muted" style="margin:.2rem 0 .4rem">Touche le bon repère (A, B, C…) sur la frise.</p>
        <div class="center visual">${frise(params, marks)}</div>
      </div>`);
      stage.appendChild(box);
      const picked = await new Promise((r) => box.querySelectorAll('.fr-mark').forEach((g) => g.addEventListener('click', () => r(Number(g.dataset.i)), { once: true })));
      sfx.click();
      const ok = picked === good;
      box.querySelector('.visual').innerHTML = frise(params, marks, good);
      const svg = box.querySelector('svg.frise');
      if (!ok) svg.querySelector(`.fr-mark[data-i="${picked}"]`)?.classList.add('wrong');
      svg.classList.add('reveal');
      box.querySelector('.fr-event').innerHTML += ` → <b>${dateOf(ev)}</b> (repère ${LETTERS[good]})`;
      await api.answer(ok, `${ok ? '' : `C'était le repère <b>${LETTERS[good]}</b>. `}${ev.label} : <b>${dateOf(ev)}</b>. ${ev.explain}`, question(params, ev, topic), { keep: !ok });
    }
  },
  sample(params) {
    return question(params, params.events[Math.floor(Math.random() * params.events.length)], params.topic);
  },
};
