// Engine "catch": cards fall from the sky; catch the right ones with the basket, let the others fall.
// params: { goal: string, basket?: icon name, items: [{label, good: bool, explain}], duration?: seconds, yes: string, no: string, topic? }
import { icon } from '../icons.js';
import { el, sfx, shuffle } from '../core.js';
import { mcq } from './util.js';

const question = (it, params, topic) => mcq(topic, `<b>${it.label}</b> : de quoi s'agit-il ?`, it.good ? params.yes : params.no, [it.good ? params.no : params.yes], it.explain);

export default {
  defaultTotal: (p) => p.count || 12,
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    const total = params.count || 12;
    const pool = shuffle(params.items);
    const queue = Array.from({ length: total }, (_, i) => pool[i % pool.length]);
    if (api.profile?.untimed) {
      for (const it of queue) await api.ask(question(it, params, topic));
      return;
    }
    stage.innerHTML = '';
    const box = el(`<div class="panel pop-in">
      <div class="question">${params.goal}</div>
      <p class="muted" style="margin-top:-.4rem">Déplace le panier avec le doigt, la souris ou les touches fléchées. Laisse tomber les autres cartes !</p>
      <div class="catch-hud"><span class="c-score">Réussies : 0</span><span class="c-left">Cartes : ${total}</span></div>
      <div class="catch-area"><div class="basket">${icon(params.basket || 'basket')}</div></div>
      <div class="c-log muted" style="margin-top:.5rem;min-height:2.6em"></div>
    </div>`);
    stage.appendChild(box);
    const area = box.querySelector('.catch-area');
    const basket = box.querySelector('.basket');
    const log = box.querySelector('.c-log');
    let bx = 0.5; // basket position (0..1)
    const setBasket = () => { basket.style.left = bx * 100 + '%'; };
    setBasket();
    const onMove = (e) => {
      const r = area.getBoundingClientRect();
      bx = Math.min(0.95, Math.max(0.05, (e.clientX - r.left) / r.width));
      setBasket();
    };
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') { bx = Math.max(0.05, bx - 0.08); setBasket(); }
      if (e.key === 'ArrowRight') { bx = Math.min(0.95, bx + 0.08); setBasket(); }
    };
    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerdown', onMove);
    window.addEventListener('keydown', onKey);
    let raf;
    api.onCleanup(() => { cancelAnimationFrame(raf); window.removeEventListener('keydown', onKey); });

    const mistakes = [];
    let score = 0, done = 0;
    const H = () => area.clientHeight;
    const live = [];
    let spawned = 0, last = 0;
    const speed = params.speed || 70; // px per second
    await new Promise((resolve) => {
      const loop = (t) => {
        if (api.stopped) return;
        if (!last) last = t;
        const dt = Math.min(0.05, (t - last) / 1000);
        last = t;
        if (spawned < total && (!live.length || live[live.length - 1].y > 150)) {
          const it = queue[spawned++];
          const node = el(`<div class="faller">${it.label}</div>`);
          area.appendChild(node);
          const x = 0.12 + Math.random() * 0.76;
          node.style.left = `calc(${x * 100}% - 80px)`;
          live.push({ it, node, x, y: -50 });
        }
        for (const f of live.slice()) {
          f.y += speed * dt;
          f.node.style.top = f.y + 'px';
          const atBasket = f.y > H() - 100 && f.y < H() - 40;
          const caught = atBasket && Math.abs(f.x - bx) < 0.14;
          const gone = f.y > H();
          if (caught || gone) {
            live.splice(live.indexOf(f), 1);
            done++;
            const ok = caught ? f.it.good : !f.it.good;
            f.node.classList.add(ok ? 'f-ok' : 'f-bad');
            setTimeout(() => f.node.remove(), 300);
            api.record(ok, ok ? null : question(f.it, params, topic), { noHeart: true, silent: !ok && !caught });
            if (ok) score++;
            else {
              mistakes.push(f.it);
              if (caught) sfx.bad();
              log.innerHTML = `${icon('close')} <b>${f.it.label}</b> ${f.it.good ? `fallait l'attraper (${params.yes})` : `n'est pas « ${params.yes} »`}.`;
            }
            if (ok && caught) log.innerHTML = `${icon('check')} <b>${f.it.label}</b> : ${params.yes} !`;
            box.querySelector('.c-score').textContent = `Réussies : ${score}`;
            box.querySelector('.c-left').textContent = `Cartes : ${total - done}`;
          }
        }
        if (done >= total) { resolve(); return; }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });
    window.removeEventListener('keydown', onKey);
    const recap = mistakes.length
      ? 'Voici les cartes à revoir :<ul>' + [...new Set(mistakes)].map((m) => `<li><b>${m.label}</b> → ${m.good ? params.yes : params.no}. ${m.explain}</li>`).join('') + '</ul>'
      : 'Aucune erreur, tu as l\'œil !';
    await api.feedback(mistakes.length === 0, `Score : ${score} / ${total}. ${recap}`, { title: 'Fin de la pluie de cartes !' });
  },
  sample(params) {
    const it = params.items[Math.floor(Math.random() * params.items.length)];
    return question(it, params, params.topic);
  },
};
