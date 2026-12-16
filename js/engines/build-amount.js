// Compose a target from counters, or distribute a shared stock into equal groups.
// Round: { prompt, total, unit, singular, equal?, rows: [{label, value?, token?}], review: {prompt, answer, explain, unit?} }.
// Composition rows have integer values; in equal-group rounds all rows take one item at a time.
import { el, sample } from '../core.js';

function sum(round, counts) {
  return counts.reduce((total, count, i) => total + count * (round.rows[i].value ?? 1), 0);
}

function review(round, topic) {
  return { kind: 'num', topic, ...round.review };
}

function measurement(round, count) {
  return `${count} ${count === 1 ? round.singular : round.unit}`;
}

export default {
  defaultTotal: (p) => Math.min(p.count || 4, p.rounds.length),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (const round of sample(params.rounds, this.defaultTotal(params))) {
      api.check();
      const counts = round.rows.map(() => 0);
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        <div class="question">${round.prompt}</div>
        <div class="center" role="status"></div>
        ${round.rows.map((row, i) => `<div class="row center" role="group" aria-labelledby="amount-label-${i}" style="margin:.5rem 0">
          <strong id="amount-label-${i}">${row.label}</strong>
          <button type="button" class="btn secondary amount-change" data-row="${i}" data-delta="-1" aria-label="Retirer : ${row.label}">−</button>
          <span class="amount-count">0</span>
          <button type="button" class="btn secondary amount-change" data-row="${i}" data-delta="1" aria-label="Ajouter : ${row.label}">+</button>
        </div><div class="center amount-tokens" aria-hidden="true" style="overflow-wrap:anywhere"></div>`).join('')}
        <div class="row center"><button type="button" class="btn big amount-check" data-haptic-touch>Vérifier</button></div>
      </div>`);
      stage.appendChild(box);
      const status = box.querySelector('[role="status"]');
      const labels = [...box.querySelectorAll('.amount-count')];
      const tokens = [...box.querySelectorAll('.amount-tokens')];
      const buttons = [...box.querySelectorAll('.amount-change')];
      const check = box.querySelector('.amount-check');
      const render = (changed = null) => {
        const total = sum(round, counts);
        const progress = round.equal
          ? `Il reste ${measurement(round, round.total - total)}.`
          : `Total : ${measurement(round, total)}.`;
        status.textContent = changed === null ? progress : `${round.rows[changed].label} : ${counts[changed]}. ${progress}`;
        labels.forEach((label, i) => { label.textContent = counts[i]; });
        tokens.forEach((row, i) => { row.textContent = `${round.rows[i].token || '●'} `.repeat(counts[i]); });
        buttons.forEach((button) => {
          const i = Number(button.dataset.row);
          const unavailable = button.dataset.delta === '-1'
            ? counts[i] === 0 : round.equal ? total === round.total : counts[i] === round.total;
          button.setAttribute('aria-disabled', String(unavailable));
        });
      };
      render();
      buttons.forEach((button) => button.addEventListener('click', () => {
        if (button.getAttribute('aria-disabled') === 'true') return;
        const i = Number(button.dataset.row);
        counts[i] += Number(button.dataset.delta);
        render(i);
      }));
      await new Promise((resolve) => { check.onclick = resolve; });
      buttons.forEach((button) => { button.disabled = true; });
      check.disabled = true;
      const total = sum(round, counts);
      const ok = total === round.total && (!round.equal || counts.every((count) => count === counts[0]));
      const result = round.equal
        ? `${round.rows.map((row, i) => `${row.label} : ${counts[i]}`).join(' · ')}.`
        : `Tu as posé ${measurement(round, total)}.`;
      await api.answer(ok, `${result}<br>${round.review.explain}`, review(round, topic), { keep: !ok });
    }
  },
  sample(params) {
    return review(sample(params.rounds, 1)[0], params.topic);
  },
};
