// Engine "tube": predict how non-miscible liquids settle in a test tube (the least dense floats on top).
// params: { liquids: { key: {name, color, mass, unit?} }, sets: [[key, key, ...]], count?, intro?, topic? }
//   name with its article ("l'huile"); mass = mass of the same volume (e.g. 1 L) used to compare densities.
import { icon } from '../icons.js';
import { el, sfx, shuffle, sample, makeDraggable, fmt, sleep } from '../core.js';
import { mcq } from './util.js';

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function explainSet(keys, L) {
  const sorted = keys.slice().sort((a, b) => L[a].mass - L[b].mass);
  return `Pour un même volume (1 L) : ${sorted.map((k) => `${L[k].name} → ${fmt(L[k].mass)} g`).join(' ; ')}. Le liquide le <b>moins dense</b> (le plus « léger » pour un même volume) <b>flotte au-dessus</b>, le plus dense coule au fond. De haut en bas : <b>${sorted.map((k) => L[k].name).join(' / ')}</b>.`;
}

function question(keys, L, topic) {
  const [a, b] = sample(keys, 2);
  const top = L[a].mass < L[b].mass ? a : b;
  const bottom = top === a ? b : a;
  return mcq(topic, `On verse ${L[a].name} et ${L[b].name} (non miscibles) dans un tube. Masse de 1 L : ${L[a].name} → ${fmt(L[a].mass)} g ; ${L[b].name} → ${fmt(L[b].mass)} g. Quel liquide se place au-dessus ?`,
    cap(L[top].name), [cap(L[bottom].name), 'Ils se mélangent', 'Celui qu\'on a versé en dernier'],
    `${explainSet([a, b], L)} L'ordre dans lequel on les verse ne change rien !`);
}

export default {
  defaultTotal: (p) => p.count || 4,
  async play(stage, api, params) {
    const L = params.liquids;
    const topic = params.topic || api.lesson.topic;
    for (const set of sample(params.sets, Math.min(params.count || 4, params.sets.length))) {
      api.check();
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        <div class="question">${params.intro || 'Ces liquides ne se mélangent pas. Place-les dans le tube, du haut vers le bas !'}</div>
        <p class="muted" style="margin-top:-.4rem">Glisse chaque flacon dans une couche du tube (ou touche le flacon puis la couche).</p>
        <div class="lab">
          <div class="cards liquids" style="flex-direction:column;align-items:stretch;max-width:300px"></div>
          <div class="tube-zone"><div class="tube">${set.map((_, i) => `<div class="layer empty" data-drop="${i}">${i === 0 ? `${icon('up')} haut` : i === set.length - 1 ? `${icon('down')} bas` : '…'}</div>`).join('')}</div></div>
        </div>
        <div class="row center" style="margin-top:.8rem"><button class="btn big check" data-haptic-touch disabled>Verser et observer ${icon('flask')}</button></div>
      </div>`);
      stage.appendChild(box);
      const pool = box.querySelector('.liquids');
      const layers = [...box.querySelectorAll('.layer')];
      const assign = new Array(set.length).fill(null);
      let selected = null;
      const btn = box.querySelector('.check');
      const paint = () => {
        layers.forEach((ly, i) => {
          const k = assign[i];
          ly.classList.toggle('empty', !k);
          ly.style.background = k ? L[k].color : '';
          ly.innerHTML = k ? `<span class="lname">${cap(L[k].name)}</span>` : (i === 0 ? `${icon('up')} haut` : i === set.length - 1 ? `${icon('down')} bas` : '…');
        });
        pool.querySelectorAll('.dcard').forEach((c) => { c.style.display = assign.includes(c.dataset.k) ? 'none' : ''; });
        btn.disabled = assign.includes(null);
      };
      const put = (k, i) => {
        const prev = assign.indexOf(k);
        if (prev >= 0) assign[prev] = null;
        assign[i] = k;
        sfx.pop();
        paint();
      };
      shuffle(set).forEach((k) => {
        const c = el(`<div class="dcard liquid-card" data-k="${k}" style="border-color:${L[k].color}"><span class="swatch" style="background:${L[k].color}"></span><span><b>${cap(L[k].name)}</b><br><small>1 L = ${fmt(L[k].mass)} g</small></span></div>`);
        pool.appendChild(c);
        makeDraggable(c, box, {
          onDrop: (card, layer) => put(card.dataset.k, Number(layer.dataset.drop)),
          onTap: (card) => { pool.querySelectorAll('.dcard').forEach((x) => x.classList.remove('selected')); card.classList.add('selected'); selected = card.dataset.k; sfx.click(); },
        });
      });
      layers.forEach((ly, i) => ly.addEventListener('click', () => {
        if (selected) { put(selected, i); selected = null; } else if (assign[i]) { assign[i] = null; paint(); }
      }));
      paint();
      await new Promise((r) => (btn.onclick = r));
      btn.disabled = true;
      const correct = set.slice().sort((a, b) => L[a].mass - L[b].mass);
      const ok = correct.every((k, i) => assign[i] === k);
      // animate the real settling
      await sleep(300);
      layers.forEach((ly, i) => { ly.style.background = L[correct[i]].color; ly.innerHTML = `<span class="lname">${cap(L[correct[i]].name)}</span>`; ly.classList.add('settle'); });
      await sleep(600);
      await api.answer(ok, explainSet(set, L), question(set, L, topic), { keep: !ok });
    }
  },
  sample(params) {
    const set = params.sets[Math.floor(Math.random() * params.sets.length)];
    return question(set, params.liquids, params.topic);
  },
};
