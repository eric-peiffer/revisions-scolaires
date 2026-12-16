// Engine "shooter": timed challenge, pop the bubble holding the right answer before time runs out.
// params: { questions?|generate? (MCQ only), count?: number, seconds?: number }
import { icon } from '../icons.js';
import { el, sfx, shuffle, floatXP } from '../core.js';
import { addXP } from '../progress.js';
import { drawQuestions, sampleFrom } from './util.js';

export default {
  defaultTotal: (p) => p.count || 10,
  async play(stage, api, params) {
    const seconds = params.seconds || 10;
    for (const q of drawQuestions(params, params.count || 10)) {
      if (api.profile?.untimed) { await api.ask(q); continue; }
      api.check();
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        ${q.visual ? `<div class="center">${q.visual}</div>` : ''}
        <div class="question">${q.prompt}</div>
        <div class="timer"><div></div></div>
        <div class="sky"></div></div>`);
      stage.appendChild(box);
      const sky = box.querySelector('.sky');
      const bar = box.querySelector('.timer > div');
      const order = shuffle(q.choices.map((c, i) => i));
      const W = sky.clientWidth || 600;
      const cols = order.length;
      order.forEach((i, k) => {
        const b = el(`<button class="target" data-haptic-touch>${q.choices[i]}</button>`);
        const bw = W < 500 ? 92 : 110;
        const left = ((k + 0.5) / cols) * W - bw / 2;
        b.style.left = Math.max(4, Math.min(W - bw - 4, left)) + 'px';
        b.style.top = (k % 2 ? 150 : 40) + Math.random() * 60 + 'px';
        b.style.animationDelay = (-Math.random() * 2) + 's';
        b.dataset.i = i;
        sky.appendChild(b);
      });
      const start = performance.now();
      const result = await new Promise((resolve) => {
        let raf;
        const tick = () => {
          const t = (performance.now() - start) / 1000;
          bar.style.width = Math.max(0, 100 - (t / seconds) * 100) + '%';
          if (t >= seconds) { resolve({ ok: false, timeout: true }); return; }
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        api.onCleanup(() => cancelAnimationFrame(raf));
        sky.querySelectorAll('.target').forEach((b) => {
          b.onclick = () => {
            cancelAnimationFrame(raf);
            sky.querySelectorAll('.target').forEach((x) => (x.disabled = true));
            const ok = Number(b.dataset.i) === q.answer;
            b.classList.add(ok ? 'hit' : 'miss');
            sfx.pop();
            resolve({ ok, left: seconds - (performance.now() - start) / 1000 });
          };
        });
      });
      const good = sky.querySelector(`[data-i="${q.answer}"]`);
      if (!result.ok && good) good.classList.add('reveal');
      if (result.ok && result.left > 0) {
        const bonus = Math.ceil(result.left);
        addXP(bonus);
        floatXP(`+${bonus} rapidité`, innerWidth / 2, innerHeight / 2);
      }
      await api.answer(result.ok, result.timeout ? `${icon('clock')} Temps écoulé ! ${q.explain}` : q.explain, q, { keep: !result.ok });
    }
  },
  sample: (params) => sampleFrom(params),
};
