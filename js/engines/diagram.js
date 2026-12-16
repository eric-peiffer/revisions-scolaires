// Engine "diagram": label numbered spots on an SVG drawing.
// params: { title, svg: string (inner SVG, viewBox given by viewBox), viewBox: "0 0 W H",
//           spots: [{x, y, answer}], extraLabels?: [string], explain, topic? }
import { el, sfx, shuffle } from '../core.js';
import { mcq } from './util.js';

function drawing(params, highlight = -1) {
  return `<svg class="diagram" viewBox="${params.viewBox}" xmlns="http://www.w3.org/2000/svg">${params.svg}
    ${params.spots.map((s, i) => `<g class="spot ${highlight === i ? 'active' : ''}" data-i="${i}" ${highlight >= 0 && highlight !== i ? 'opacity=".25"' : ''}><circle cx="${s.x}" cy="${s.y}" r="16"/><text x="${s.x}" y="${s.y}">${i + 1}</text></g>`).join('')}</svg>`;
}

export default {
  defaultTotal: (p) => p.spots.length,
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    const labels = shuffle([...params.spots.map((s) => s.answer), ...(params.extraLabels || [])]);
    stage.innerHTML = '';
    const box = el(`<div class="panel pop-in">
      <div class="question">${params.title}</div>
      <p class="muted" style="margin-top:-.4rem">Choisis le bon nom pour chaque numéro.</p>
      <div class="diagram-wrap">${drawing(params)}
        <div class="label-list">${params.spots.map((s, i) => `<div class="label-row"><span class="num">${i + 1}</span><select data-i="${i}"><option value="">— choisir —</option>${labels.map((l) => `<option>${l}</option>`).join('')}</select></div>`).join('')}
        <button class="btn big check" data-haptic-touch disabled>Vérifier</button></div>
      </div></div>`);
    stage.appendChild(box);
    const sels = [...box.querySelectorAll('select')];
    const btn = box.querySelector('.check');
    const svg = box.querySelector('svg');
    sels.forEach((s) => {
      s.addEventListener('change', () => {
        sfx.click();
        svg.querySelector(`.spot[data-i="${s.dataset.i}"]`).classList.toggle('filled', !!s.value);
        btn.disabled = sels.some((x) => !x.value);
      });
      s.addEventListener('focus', () => { svg.querySelectorAll('.spot').forEach((g) => g.classList.toggle('active', g.dataset.i === s.dataset.i)); });
    });
    svg.querySelectorAll('.spot').forEach((g) => g.addEventListener('click', () => sels[Number(g.dataset.i)].focus()));
    await new Promise((r) => (btn.onclick = r));
    btn.disabled = true;
    // each spot is one answer: record all, then one global explanation
    let allOk = true;
    sels.forEach((s, i) => {
      const ok = s.value === params.spots[i].answer;
      s.disabled = true;
      s.classList.add(ok ? 'right' : 'wrong');
      svg.querySelector(`.spot[data-i="${i}"]`).classList.add(ok ? 'filled' : 'wrong');
      if (!ok) allOk = false;
      api.record(ok, ok ? null : this.questionFor(params, i, topic), { silent: true, noHeart: true });
    });
    const list = `<ol style="margin:.3rem 0;padding-left:1.3rem">${params.spots.map((s) => `<li>${s.answer}</li>`).join('')}</ol>`;
    await api.feedback(allOk, `${allOk ? '' : 'Les bonnes légendes :'}${list}${params.explain || ''}`, { title: allOk ? 'Schéma parfait !' : undefined });
  },
  questionFor(params, i, topic) {
    const others = shuffle(params.spots.filter((_, k) => k !== i).map((s) => s.answer)).slice(0, 3);
    return mcq(topic, `${params.title} — que désigne le repère <b>${i + 1}</b> ?`, params.spots[i].answer, others, params.explain, { visual: drawing(params, i) });
  },
  sample(params) {
    return this.questionFor(params, Math.floor(Math.random() * params.spots.length), params.topic);
  },
};
