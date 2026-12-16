// Engine "hunt": find the dangerous situations hidden in a scene.
// params: { scenes: [{title, objects: [{x, y, icon, label, danger: bool, explain}]}], count?, topic? }
//   x, y in % of the scene.
import { el, sfx, sample, shuffle } from '../core.js';
import { mcq } from './util.js';

const question = (o, topic) => mcq(topic, `Situation : <b>${o.icon} ${o.label}</b>. Est-ce dangereux ?`, o.danger ? 'Oui, c\'est dangereux' : 'Non, pas de danger particulier',
  [o.danger ? 'Non, pas de danger particulier' : 'Oui, c\'est dangereux'], o.explain);

export default {
  defaultTotal: (p) => p.scenes.slice(0, p.count || 1).reduce((n, s) => n + s.objects.filter((o) => o.danger).length, 0),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (const scene of sample(params.scenes, Math.min(params.count || 1, params.scenes.length))) {
      api.check();
      const dangers = scene.objects.filter((o) => o.danger).length;
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        <div class="question">${scene.title}</div>
        <p class="muted" style="margin-top:-.4rem">Trouve les <b>${dangers}</b> dangers. Attention aux pièges !</p>
        <div class="catch-hud"><span class="found">Trouvées : 0 / ${dangers}</span></div>
        <div class="scene"><div class="shelf" style="left:4%;right:55%;top:30%"></div><div class="shelf" style="left:60%;right:4%;top:30%"></div></div>
      </div>`);
      stage.appendChild(box);
      const sc = box.querySelector('.scene');
      let found = 0;
      let busy = false;
      let finish;
      const all = new Promise((r) => (finish = r));
      shuffle(scene.objects).forEach((o) => {
        const b = el(`<button class="hot" data-haptic-touch style="left:${o.x}%;top:${o.y}%">${o.icon}<small>${o.label}</small></button>`);
        b.onclick = async () => {
          if (busy || b.disabled) return;
          busy = true;
          b.disabled = true;
          sfx.click();
          b.classList.add(o.danger ? 'found-bad' : 'found-ok');
          try {
            await api.answer(o.danger, o.danger ? `Bien vu ! ${o.explain}` : `Ici, pas de danger : ${o.explain}`, question(o, topic), { keep: !o.danger });
          } catch (e) { finish(e); return; }
          if (o.danger) found++;
          box.querySelector('.found').textContent = `Trouvées : ${found} / ${dangers}`;
          busy = false;
          if (found === dangers) finish();
        };
        sc.appendChild(b);
      });
      const err = await all;
      if (err) throw err;
    }
  },
  sample(params) {
    const objs = params.scenes.flatMap((s) => s.objects);
    return question(objs[Math.floor(Math.random() * objs.length)], params.topic);
  },
};
