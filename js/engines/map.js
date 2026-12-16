// Engine "map": find places on a schematic map. Each round names a place; the child taps its marker.
// params: { title, svg: inner SVG drawing, viewBox: "0 0 W H",
//           places: [{name, x, y, explain, hint?}], caption?, count?, topic?, r? }
//   x, y: marker position in viewBox units. Maps are hand-drawn and schematic (see js/content/6e/hgemc/cartes.js).
import { icon } from '../icons.js';
import { el, sfx, sample, shuffle } from '../core.js';
import { keyboardAction, mcq } from './util.js';

/** Name of a found place, kept inside the map: anchored left/right near a side edge, below the marker near the top. */
function nameLabel(p, pl, r) {
  const [x0, y0, W] = p.viewBox.split(/\s+/).map(Number);
  const half = pl.name.length * 4.5; // ~ half the width of the name at 15px
  let x = pl.x;
  let anchor = 'middle';
  if (pl.x - half < x0) { anchor = 'start'; x = Math.max(x0 + 2, pl.x - r); }
  else if (pl.x + half > x0 + W) { anchor = 'end'; x = Math.min(x0 + W - 2, pl.x + r); }
  const y = pl.y - r - 6 < y0 + 16 ? pl.y + r + 18 : pl.y - r - 6;
  return `<text class="map-name" x="${x}" y="${y}" style="text-anchor:${anchor}">${pl.name}</text>`;
}

function attr(text) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

function drawing(p, { found = new Set(), highlight = -1, wrong = -1, good = -1, interactive = false } = {}) {
  const r = p.r || 13;
  const hint = p.places[highlight]?.hint;
  const keyboard = interactive && p.places.some((pl) => pl.hint);
  const semantics = keyboard ? ' role="group" aria-label="Repères sur le dessin"'
    : hint ? ` role="img" aria-label="${attr(`Repère étoilé : ${hint}`)}"` : '';
  return `<svg class="map" viewBox="${p.viewBox}" xmlns="http://www.w3.org/2000/svg"${semantics}>${p.svg}
    ${p.places.map((pl, i) => {
      const cls = ['map-spot', found.has(i) ? 'found' : '', highlight === i ? 'active' : '', wrong === i ? 'wrong' : '', good === i ? 'right' : ''].join(' ');
      const dim = highlight >= 0 && highlight !== i ? ' opacity=".35"' : '';
      const label = found.has(i) || good === i ? nameLabel(p, pl, r) : '';
      const control = interactive && pl.hint ? ` aria-label="${attr(label ? pl.name : pl.hint)}"` : '';
      return `<g class="${cls}" data-i="${i}"${dim}${control}><circle cx="${pl.x}" cy="${pl.y}" r="${r * 2}" fill="transparent"/><circle class="dot" cx="${pl.x}" cy="${pl.y}" r="${r}"/>${highlight === i ? `<text class="star" x="${pl.x}" y="${pl.y}">★</text>` : ''}${label}</g>`;
    }).join('')}</svg>${p.caption ? `<p class="visual-caption muted">${p.caption}</p>` : ''}`;
}

function question(p, i, topic) {
  const others = shuffle(p.places.filter((_, k) => k !== i).map((x) => x.name)).slice(0, 3);
  return mcq(topic, `${p.title} — que désigne le repère <b>★</b> ?`, p.places[i].name, others, `${p.places[i].name} : ${p.places[i].explain}`, { visual: drawing(p, { highlight: i }) });
}

export default {
  defaultTotal: (p) => Math.min(p.count || 5, p.places.length),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    const found = new Set();
    const rounds = sample(params.places.map((_, i) => i), Math.min(params.count || 5, params.places.length));
    for (const target of rounds) {
      api.check();
      stage.innerHTML = '';
      const hasHint = Boolean(params.places[target].hint);
      const instruction = hasHint && !api.profile?.largeText ? 'Sélectionne' : 'Touche';
      const box = el(`<div class="panel pop-in">
        <div class="question">${params.title}</div>
        <div class="fr-event"${hasHint ? ' data-read-with-question' : ''}>${icon('pin')} ${instruction} : <b>${params.places[target].name}</b></div>
        <div class="center visual map-wrap">${drawing(params, { found, interactive: true })}</div>
      </div>`);
      stage.appendChild(box);
      const picked = await new Promise((resolve) => box.querySelectorAll('.map-spot').forEach((spot) => {
        const choose = () => resolve(Number(spot.dataset.i));
        spot.addEventListener('click', choose, { once: true });
        if (spot.hasAttribute('aria-label')) keyboardAction(spot, choose);
      }));
      sfx.click();
      const ok = picked === target;
      found.add(target);
      box.querySelector('.visual').innerHTML = drawing(params, { found, good: target, wrong: ok ? -1 : picked });
      box.querySelector('svg').classList.add('reveal');
      const pl = params.places[target];
      const wrongName = ok ? '' : `Tu as touché <b>${params.places[picked].name}</b>. `;
      await api.answer(ok, `${wrongName}${pl.name} : ${pl.explain}`, question(params, target, topic), { keep: !ok });
    }
  },
  sample(params) {
    return question(params, Math.floor(Math.random() * params.places.length), params.topic);
  },
};
