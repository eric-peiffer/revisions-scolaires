// Engine "memory": flip cards to find matching pairs (a ↔ b).
// params: { pairs: [{a: html, b: html, aText?: string, bText?: string, explain}], perGame?: number, prompt?, topic? }
import { icon } from '../icons.js';
import { el, sfx, shuffle, sample, sleep, confetti } from '../core.js';
import { mcq } from './util.js';

export default {
  defaultTotal: (p) => Math.min(p.perGame || 6, p.pairs.length),
  async play(stage, api, params) {
    const pairs = sample(params.pairs, Math.min(params.perGame || 6, params.pairs.length));
    const cards = shuffle(pairs.flatMap((p, k) => [{ k, html: p.a }, { k, html: p.b }]));
    stage.innerHTML = '';
    const box = el(`<div class="panel pop-in">
      <div class="question">${params.prompt || 'Retrouve les paires !'}</div>
      <div class="memory">${cards.map((c, i) => `<button class="mcard" data-i="${i}"><div class="inner"><div class="face back">${icon('question')}</div><div class="face front">${c.html}</div></div></button>`).join('')}</div>
      <div class="mem-info muted center" style="margin-top:.6rem;min-height:2.5em"></div>
    </div>`);
    stage.appendChild(box);
    const info = box.querySelector('.mem-info');
    let first = null, lock = false, found = 0;
    const seen = new Set();
    let resolveAll;
    const done = new Promise((r) => (resolveAll = r));
    box.querySelectorAll('.mcard').forEach((b) => {
      b.onclick = async () => {
        if (lock || b.classList.contains('flipped') || b.classList.contains('done')) return;
        sfx.click();
        b.classList.add('flipped');
        const i = Number(b.dataset.i);
        if (!first) { first = b; return; }
        const j = Number(first.dataset.i);
        const a = first;
        first = null;
        lock = true;
        if (cards[i].k === cards[j].k) {
          await sleep(350);
          a.classList.add('done'); b.classList.add('done');
          const p = pairs[cards[i].k];
          info.innerHTML = `${icon('check')} ${p.explain || ''}`;
          api.record(true, null);
          found++;
          lock = false;
          if (found === pairs.length) resolveAll();
        } else {
          // a mismatch costs a point only if one of the two cards had already been seen
          const known = seen.has(i) || seen.has(j);
          seen.add(i); seen.add(j);
          await sleep(900);
          a.classList.remove('flipped'); b.classList.remove('flipped');
          if (known) {
            const p = pairs[cards[i].k];
            api.record(false, mcq(params.topic || api.lesson.topic, `Quelle carte va avec : ${p.aText || p.a} ?`, p.bText || p.b,
              pairs.filter((x) => x !== p).slice(0, 3).map((x) => x.bText || x.b), p.explain), { noHeart: true });
            info.textContent = 'Tu avais déjà vu une de ces cartes… concentre-toi !';
          }
          lock = false;
        }
      };
    });
    await done;
    confetti(80);
    await api.feedback(true, 'Toutes les paires sont trouvées ! Voici le récapitulatif :<ul class="recap">' + pairs.map((p) => {
      // the explanation usually starts with the card name: do not repeat it
      const head = `${p.aText || ''} ${p.aText && p.bText ? '→' : ''} <b>${p.bText || ''}</b>`;
      const named = p.explain && p.bText && p.explain.startsWith(p.bText);
      return `<li>${named ? `${p.aText || ''}<span>${p.explain.replace(p.bText, `<b>${p.bText}</b>`)}</span>` : `<span>${head}${p.explain ? ' — ' + p.explain : ''}</span>`}</li>`;
    }).join('') + '</ul>', { title: 'Mémoire d\'éléphant !' });
  },
  sample(params) {
    const p = params.pairs[Math.floor(Math.random() * params.pairs.length)];
    const others = shuffle(params.pairs.filter((x) => x !== p)).slice(0, 3);
    return mcq(params.topic, `Quelle carte va avec : ${p.aText || p.a} ?`, p.bText || p.b, others.map((x) => x.bText || x.b), p.explain,
      { visual: p.aVisual || '' });
  },
};
