// Engine "order": put the steps of a procedure in the right order.
// params: { sequences: [{title, steps: [string], explain}], count?: number, topic? }
import { el, sfx, shuffle, sample, makeDraggable } from '../core.js';
import { mcq } from './util.js';

export default {
  defaultTotal: (p) => Math.min(p.count || 3, p.sequences.length),
  async play(stage, api, params) {
    for (const seq of sample(params.sequences, Math.min(params.count || 3, params.sequences.length))) {
      api.check();
      stage.innerHTML = '';
      const n = seq.steps.length;
      const box = el(`<div class="panel pop-in">
        <div class="question">${seq.title}</div>
        <p class="muted" style="margin-top:-.4rem">Touche les étapes dans l'ordre (touche une case pour la vider).</p>
        <div class="order-list">${seq.steps.map((_, i) => `<div class="order-slot" data-drop="${i}"></div>`).join('')}</div>
        <div class="cards" style="margin-top:.8rem"></div>
        <div class="row center" style="margin-top:.8rem"><button class="btn big check" data-haptic-touch disabled>Vérifier</button></div>
      </div>`);
      stage.appendChild(box);
      const pool = box.querySelector('.cards');
      const slots = [...box.querySelectorAll('.order-slot')];
      const checkBtn = box.querySelector('.check');
      const refresh = () => { checkBtn.disabled = slots.some((s) => !s.firstElementChild); };
      const putIn = (card, slot) => {
        if (slot.firstElementChild) pool.appendChild(slot.firstElementChild);
        slot.appendChild(card);
        sfx.pop();
        refresh();
      };
      shuffle(seq.steps.map((s, i) => i)).forEach((i) => {
        const c = el(`<div class="dcard" data-i="${i}">${seq.steps[i]}</div>`);
        pool.appendChild(c);
        makeDraggable(c, box, {
          onDrop: (card, slot) => putIn(card, slot),
          onTap: (card) => {
            if (card.parentElement.classList.contains('order-slot')) { pool.appendChild(card); sfx.click(); refresh(); return; }
            const empty = slots.find((s) => !s.firstElementChild);
            if (empty) putIn(card, empty);
          },
        });
      });
      await new Promise((r) => (checkBtn.onclick = r));
      checkBtn.disabled = true;
      let ok = true;
      slots.forEach((s, i) => {
        const good = Number(s.firstElementChild.dataset.i) === i;
        s.firstElementChild.classList.add(good ? 'placed-ok' : 'placed-bad');
        s.firstElementChild.style.pointerEvents = 'none';
        if (!good) ok = false;
      });
      const correctList = `<ol style="margin:.3rem 0;padding-left:1.3rem">${seq.steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
      await api.answer(ok, ok ? seq.explain : `Le bon ordre est :${correctList}${seq.explain || ''}`, this.questionFor(seq, params.topic || api.lesson.topic), { keep: !ok });
    }
  },
  questionFor(seq, topic) {
    const k = Math.floor(Math.random() * (seq.steps.length - 1));
    const others = seq.steps.filter((_, i) => i !== k + 1 && i !== k);
    return mcq(topic, `${seq.title}<br>Quelle étape vient juste <b>après</b> : « ${seq.steps[k]} » ?`, seq.steps[k + 1], others.slice(0, 3),
      `L'ordre complet : ${seq.steps.join(' → ')}. ${seq.explain || ''}`);
  },
  sample(params) {
    const seq = params.sequences[Math.floor(Math.random() * params.sequences.length)];
    return this.questionFor(seq, params.topic);
  },
};
