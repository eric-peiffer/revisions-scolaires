// Engine "lab" (labo virtuel): run an experiment in a beaker, watch what happens, then interpret it.
// params: { experiments: [{title, add: emoji/text, into: text, liquid: color, anim, observe, choices: [string], answer: index, explain}], count?, topic? }
//   anim: 'bubbles' | 'dissolve' | 'settle' | 'melt' | 'color' | 'flame' | 'none'
import { icon } from '../icons.js';
import { el, sfx, sample, shuffle, sleep } from '../core.js';

function questionFor(exp, topic) {
  const question = exp.question || 'Que s’est-il passé ?';
  return {
    kind: 'mcq', topic,
    prompt: `<b>Simulation : ${exp.title}</b><br>${exp.into}<br><b>Observation :</b> ${exp.observe}<br>${question}`,
    choices: exp.choices, answer: exp.answer, explain: exp.explain,
  };
}

function beaker(exp) {
  const liquid = exp.liquid || '#74b9ff';
  return `<svg viewBox="0 0 200 220" class="beaker anim-${exp.anim}" width="200" height="220">
    <defs><clipPath id="bk"><path d="M40 40 L40 190 Q40 205 55 205 L145 205 Q160 205 160 190 L160 40 Z"/></clipPath></defs>
    <g clip-path="url(#bk)">
      <rect class="liq" x="30" y="95" width="140" height="120" fill="${liquid}" opacity=".75"/>
      <g class="grains">${Array.from({ length: 14 }, (_, i) => `<circle cx="${60 + (i * 37) % 80}" cy="${60 + (i * 13) % 20}" r="4" fill="${exp.grain || '#fff'}" stroke="#636e72" stroke-width="1" style="--d:${(i % 5) * 0.15}s"/>`).join('')}</g>
      <g class="bubbles">${Array.from({ length: 16 }, (_, i) => `<circle cx="${50 + (i * 29) % 100}" cy="200" r="${3 + (i % 3) * 2}" fill="#fff" opacity=".85" style="--d:${(i % 8) * 0.18}s"/>`).join('')}</g>
      <g class="ice"><rect x="70" y="80" width="30" height="28" rx="5" fill="#dff9fb" stroke="#81ecec"/><rect x="104" y="84" width="26" height="24" rx="5" fill="#dff9fb" stroke="#81ecec"/></g>
    </g>
    <g class="flame"><path d="M100 40 C80 10 95 0 100 -10 C110 5 125 15 100 40 Z" fill="#fdcb6e"/><path d="M100 38 C92 22 98 14 100 6 C106 18 110 26 100 38 Z" fill="#e17055"/></g>
    <path d="M40 30 L40 190 Q40 205 55 205 L145 205 Q160 205 160 190 L160 30" fill="none" stroke="#636e72" stroke-width="5" stroke-linecap="round"/>
    <path d="M150 60 h10 M150 100 h10 M150 140 h10" stroke="#636e72" stroke-width="2"/>
  </svg>`;
}

export default {
  defaultTotal: (p) => p.count || 5,
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (const exp of sample(params.experiments, Math.min(params.count || 5, params.experiments.length))) {
      api.check();
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in center">
        <div class="question">${icon('flask')} Labo simulé : ${exp.title}</div>
        <div class="lab-bench"><div class="ingredient">${exp.add}</div><div class="beaker-anim">${beaker(exp)}</div></div>
        <p class="muted">${exp.into}</p>
        <button class="btn big go">${exp.action || 'Lancer l’expérience'} ${icon('play')}</button>
        <div class="observe" style="min-height:1.5em;margin-top:.6rem;font-weight:bold"></div>
        <div class="q-zone"></div>
      </div>`);
      stage.appendChild(box);
      await new Promise((r) => (box.querySelector('.go').onclick = r));
      box.querySelector('.go').remove();
      sfx.pop();
      box.querySelector('.ingredient').classList.add('drop');
      await sleep(600);
      box.querySelector('.beaker').classList.add('run');
      await sleep(exp.anim === 'none' ? 800 : 2200);
      box.querySelector('.observe').innerHTML = `${icon('eye')} Observation simulée : ${exp.observe}`;
      const qz = box.querySelector('.q-zone');
      const grid = el(`<div><div class="question" style="margin-top:.6rem">${exp.question || 'Que s’est-il passé ?'}</div><div class="choices"></div></div>`);
      qz.appendChild(grid);
      const ok = await new Promise((resolve) => {
        shuffle(exp.choices.map((choice, index) => ({ choice, correct: index === exp.answer }))).forEach(({ choice, correct }) => {
          const b = el(`<button class="choice" data-haptic-touch>${choice}</button>`);
          b.onclick = () => {
            grid.querySelectorAll('button').forEach((x) => (x.disabled = true));
            b.classList.add(correct ? 'right' : 'wrong');
            resolve(correct);
          };
          grid.querySelector('.choices').appendChild(b);
        });
      });
      await api.answer(ok, exp.explain, questionFor(exp, topic), { keep: !ok });
    }
  },
  sample(params) {
    const exp = params.experiments[Math.floor(Math.random() * params.experiments.length)];
    return questionFor(exp, params.topic);
  },
};
