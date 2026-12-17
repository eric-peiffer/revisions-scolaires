// Engine "nest" (groupes emboîtés): drop each organism (or object) into the SMALLEST group whose
// attributes it has. Groups are drawn as boxes inside boxes, like a classification in nested sets.
// params: {
//   prompt?: string,
//   root: { id, label, icon?, children?: [group…] },   // outermost group (e.g. « Êtres vivants : cellules »)
//   items: [{ label, icon?, group: id, explain }],      // group = id of the innermost group it belongs to
//   perRound?: number, topic?
// }
import { el, sfx, sample, makeDraggable } from '../core.js';
import { mcq } from './util.js';

const flatten = (g, path = []) => [{ g, path: [...path, g] }, ...(g.children || []).flatMap((c) => flatten(c, [...path, g]))];

function boxHTML(g, depth = 0) {
  return `<div class="nest-box d${depth % 4}" data-drop="${g.id}"><div class="nest-label">${g.icon || ''} ${g.label}</div>
    <div class="nest-inner">${(g.children || []).map((c) => boxHTML(c, depth + 1)).join('')}</div></div>`;
}

function question(params, it, topic) {
  const all = flatten(params.root);
  const right = all.find((x) => x.g.id === it.group);
  const parents = right.path.slice(0, -1).reverse();
  const alternatives = [...new Set([...parents, ...all.map(({ g }) => g)])];
  const others = alternatives.filter((g) => g.id !== it.group).slice(0, 3).map((g) => g.label);
  return mcq(topic, `${it.icon || ''} <b>${it.label}</b> : dans ces boîtes, quel est le plus petit groupe qui lui correspond ?`, right.g.label, others,
    `${it.explain} Groupes emboîtés : ${right.path.map((x) => x.label).join(' ⊃ ')}.`,
    { visual: `<div class="nest">${boxHTML(params.root)}</div>` });
}

export default {
  defaultTotal: (p) => Math.min(p.perRound || 6, p.items.length),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    const items = sample(params.items, Math.min(params.perRound || 6, params.items.length));
    const all = flatten(params.root);
    stage.innerHTML = '';
    const box = el(`<div class="panel pop-in">
      <div class="question">${params.prompt || 'Range chaque être vivant dans le plus petit groupe qui lui convient.'}</div>
      <p class="muted" style="margin-top:-.4rem">Glisse la carte (ou touche-la, puis touche la boîte). Chaque boîte regroupe ceux qui partagent un même attribut.</p>
      <div class="cards"></div>
      <div class="nest">${boxHTML(params.root)}</div>
    </div>`);
    stage.appendChild(box);
    const cardsZone = box.querySelector('.cards');
    let selected = null, busy = false, remaining = items.length, resolveAll;
    const allDone = new Promise((r) => (resolveAll = r));

    const place = async (card, target) => {
      if (busy) return;
      busy = true;
      selected = null;
      box.querySelectorAll('.nest-box').forEach((b) => b.classList.remove('target-ready'));
      const it = items[Number(card.dataset.k)];
      const ok = target.dataset.drop === it.group;
      const right = all.find((x) => x.g.id === it.group);
      card.classList.remove('selected');
      card.classList.add(ok ? 'placed-ok' : 'placed-bad');
      stage.querySelectorAll('.reveal').forEach((x) => x.classList.remove('reveal'));
      card.classList.add('reveal'); // the feedback sheet scrolls it into view
      box.querySelector(`.nest-box[data-drop="${it.group}"] > .nest-label`).after(card);
      card.style.pointerEvents = 'none';
      const path = right.path.map((x) => `<b>${x.label}</b>`).join(' ⊃ ');
      try {
        await api.answer(ok, `${ok ? '' : `Sa place : « ${right.g.label} ». `}${it.explain}<br><small>${path}</small>`, question(params, it, topic), { keep: !ok });
      } catch (e) { resolveAll(e); return; }
      busy = false;
      if (--remaining === 0) resolveAll();
    };

    items.forEach((it, k) => {
      const c = el(`<div class="dcard" data-k="${k}">${it.icon ? `<span>${it.icon}</span>` : ''}${it.label}</div>`);
      cardsZone.appendChild(c);
      makeDraggable(c, box, {
        onDrop: (card, target) => place(card, target),
        onTap: (card) => {
          if (busy) return;
          sfx.click();
          box.querySelectorAll('.dcard').forEach((x) => x.classList.remove('selected'));
          selected = card;
          card.classList.add('selected');
          box.querySelectorAll('.nest-box').forEach((b) => b.classList.add('target-ready'));
        },
      });
    });
    box.querySelectorAll('.nest-box').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation(); // the innermost box wins
      if (selected) place(selected, b);
    }));
    const err = await allDone;
    if (err) throw err;
  },
  sample(params) {
    return question(params, params.items[Math.floor(Math.random() * params.items.length)], params.topic);
  },
};
