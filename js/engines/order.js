// Engine "order": put the steps of a procedure in the right order.
// params: { sequences: [{title, steps: [string], explain, visual?}], count?: number, topic? }
import { el, sfx, shuffle, sample, makeDraggable } from '../core.js';
import { keyboardAction, mcq } from './util.js';

export default {
  defaultTotal: (p) => Math.min(p.count || 3, p.sequences.length),
  async play(stage, api, params) {
    for (const seq of sample(params.sequences, Math.min(params.count || 3, params.sequences.length))) {
      api.check();
      stage.innerHTML = '';
      const n = seq.steps.length;
      const box = el(`<div class="panel pop-in">
        <div class="question">${seq.title}</div>
        ${seq.visual ? `<div class="center visual">${seq.visual}</div>` : ''}
        <p class="muted" style="margin-top:-.4rem">${api.profile?.largeText ? 'Touche les cartes dans l’ordre.' : "Sélectionne les étapes dans l’ordre. Sélectionne une étape placée pour la retirer."}</p>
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
        if (slot.firstElementChild) {
          slot.firstElementChild.setAttribute('aria-pressed', 'false');
          pool.appendChild(slot.firstElementChild);
        }
        slot.appendChild(card);
        card.setAttribute('aria-pressed', 'true');
        sfx.pop();
        refresh();
      };
      const toggle = (card) => {
        if (card.parentElement.classList.contains('order-slot')) {
          pool.appendChild(card);
          card.setAttribute('aria-pressed', 'false');
          sfx.click();
          refresh();
          return;
        }
        const empty = slots.find((s) => !s.firstElementChild);
        if (empty) putIn(card, empty);
      };
      shuffle(seq.steps.map((s, i) => i)).forEach((i) => {
        const c = el(`<div class="dcard" aria-pressed="false" data-i="${i}">${seq.steps[i]}</div>`);
        pool.appendChild(c);
        keyboardAction(c, () => {
          toggle(c);
          if (c.parentElement === pool) c.focus();
          else (pool.querySelector('.dcard') || checkBtn).focus();
        });
        makeDraggable(c, box, {
          onDrop: (card, slot) => putIn(card, slot),
          onTap: toggle,
        });
      });
      await new Promise((r) => (checkBtn.onclick = r));
      checkBtn.disabled = true;
      let ok = true;
      slots.forEach((s, i) => {
        const good = Number(s.firstElementChild.dataset.i) === i;
        s.firstElementChild.classList.add(good ? 'placed-ok' : 'placed-bad');
        s.firstElementChild.setAttribute('aria-disabled', 'true');
        s.firstElementChild.style.pointerEvents = 'none';
        s.firstElementChild.removeAttribute('tabindex');
        if (!good) ok = false;
      });
      const correctList = `<ol style="margin:.3rem 0;padding-left:1.3rem">${seq.steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
      await api.answer(ok, ok ? seq.explain : `Le bon ordre est :${correctList}${seq.explain || ''}`, this.questionFor(seq, params.topic || api.lesson.topic), { keep: !ok });
    }
  },
  questionFor(seq, topic) {
    const review = seq.review ?? seq.recall;
    if (review) return { ...review, topic };
    const k = Math.floor(Math.random() * (seq.steps.length - 1));
    const others = seq.steps.filter((_, i) => i !== k + 1 && i !== k);
    return mcq(topic, `${seq.title}<br>Quelle étape vient juste <b>après</b> : « ${seq.steps[k]} » ?`, seq.steps[k + 1], others.slice(0, 3),
      `L'ordre complet : ${seq.steps.join(' → ')}. ${seq.explain || ''}`, seq.visual ? { visual: seq.visual } : {});
  },
  sample(params) {
    const seq = params.sequences[Math.floor(Math.random() * params.sequences.length)];
    return this.questionFor(seq, params.topic);
  },
};
