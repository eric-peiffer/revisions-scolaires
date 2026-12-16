// Engine "sort": drag (or tap) each card into the right bin.
// params: { bins: [{id, label, desc?, icon?}], items: [{label, icon?, bin, explain}], perRound?: number, topic? }
import { el, sfx, sample, makeDraggable } from '../core.js';
import { keyboardAction, mcq } from './util.js';

export default {
  defaultTotal: (p) => Math.min(p.perRound || 6, p.items.length),
  async play(stage, api, params) {
    const items = sample(params.items, Math.min(params.perRound || 6, params.items.length));
    const binOf = (id) => params.bins.find((b) => b.id === id);
    stage.innerHTML = '';
    const box = el(`<div class="panel pop-in">
      <div class="question">${params.prompt || 'Range chaque carte dans la bonne boîte !'}</div>
      <p class="muted" style="margin-top:-.4rem">${api.profile?.largeText ? 'Touche une carte, puis sa boîte.' : 'Glisse chaque carte dans sa boîte (ou touche la carte, puis la boîte).'}</p>
      <div class="cards"></div>
      <div class="bins">${params.bins.map((b) => `<div class="bin" data-drop="${b.id}"><h3>${b.icon || ''} ${b.label}</h3>${b.desc ? `<div class="desc">${b.desc}</div>` : ''}</div>`).join('')}</div>
    </div>`);
    stage.appendChild(box);
    const cardsZone = box.querySelector('.cards');
    const bins = [...box.querySelectorAll('.bin')];
    let selected = null;
    let busy = false;
    let remaining = items.length;
    let resolveAll;
    const allDone = new Promise((r) => (resolveAll = r));

    const place = async (card, binEl, fromKeyboard = false) => {
      if (busy) return;
      busy = true;
      if (selected) {
        selected.classList.remove('selected');
        selected.setAttribute('aria-pressed', 'false');
      }
      selected = null;
      bins.forEach((b) => b.classList.remove('target-ready'));
      const it = items[Number(card.dataset.k)];
      const ok = binEl.dataset.drop === it.bin;
      const right = box.querySelector(`.bin[data-drop="${it.bin}"]`);
      card.setAttribute('aria-disabled', 'true');
      card.removeAttribute('tabindex');
      card.classList.add(ok ? 'placed-ok' : 'placed-bad');
      stage.querySelectorAll('.reveal').forEach((x) => x.classList.remove('reveal'));
      card.classList.add('reveal'); // the feedback sheet scrolls it into view
      right.appendChild(card);
      card.style.pointerEvents = 'none';
      const reviewQ = mcq(params.topic || api.lesson.topic, `${it.icon || ''} <b>${it.label}</b> : dans quelle catégorie ?`,
        binOf(it.bin).label, params.bins.filter((b) => b.id !== it.bin).map((b) => b.label), it.explain);
      try {
        await api.answer(ok, ok ? it.explain : `<b>${it.label}</b> va dans « ${binOf(it.bin).label} ». ${it.explain}`, reviewQ, { keep: !ok });
      } catch (e) { resolveAll(e); return; }
      busy = false;
      remaining--;
      if (remaining === 0) resolveAll();
      else if (fromKeyboard) cardsZone.querySelector('.dcard')?.focus();
    };

    const select = (card) => {
      if (busy) return;
      sfx.click();
      if (selected) {
        selected.classList.remove('selected');
        selected.setAttribute('aria-pressed', 'false');
      }
      selected = card;
      card.classList.add('selected');
      card.setAttribute('aria-pressed', 'true');
      bins.forEach((b) => b.classList.add('target-ready'));
    };

    items.forEach((it, k) => {
      const c = el(`<div class="dcard" aria-pressed="false" data-k="${k}">${it.icon ? `<span>${it.icon}</span>` : ''}${it.label}</div>`);
      cardsZone.appendChild(c);
      makeDraggable(c, box, {
        onDrop: (card, bin) => place(card, bin),
        onTap: select,
      });
      keyboardAction(c, () => { select(c); if (selected === c) bins[0]?.focus(); });
    });
    bins.forEach((bin) => {
      bin.setAttribute('aria-label', bin.querySelector('h3').textContent.trim());
      bin.addEventListener('click', () => { if (selected) place(selected, bin); });
      keyboardAction(bin, () => { if (selected) place(selected, bin, true); });
    });
    const err = await allDone;
    if (err) throw err;
  },
  sample(params) {
    const it = params.items[Math.floor(Math.random() * params.items.length)];
    const right = params.bins.find((b) => b.id === it.bin);
    return mcq(params.topic, `${it.icon || ''} <b>${it.label}</b> : dans quelle catégorie ?`, right.label,
      params.bins.filter((b) => b.id !== it.bin).map((b) => b.label), it.explain);
  },
};
