// Engine "grid" (symétrie axiale sur quadrillage): colour the squares of the image of a figure
// by the reflection in the red axis.
// params: { generate: () => ({ cols, rows, axis: {type: 'v'|'h'|'d', at?}, given: [[c, r], …] }), count?, topic? }
//   'v': vertical axis on the grid line x = at (between columns at−1 and at); 'h': horizontal line y = at;
//   'd': the diagonal from the top-left corner (grid must be square). The image must fit in the grid.
import { el, sfx } from '../core.js';

const S = 30;
const key = ([c, r]) => `${c},${r}`;

export function reflect([c, r], axis) {
  if (axis.type === 'v') return [2 * axis.at - c - 1, r];
  if (axis.type === 'h') return [c, 2 * axis.at - r - 1];
  return [r, c];
}
export const imageOf = (given, axis) => given.map((p) => reflect(p, axis));

/** SVG of the grid with the axis; cells: {key: colour}. clickable adds hit rects. */
export function gridSVG(spec, cells = {}, clickable = false) {
  const W = spec.cols * S, H = spec.rows * S;
  let s = `<svg class="sgrid" viewBox="-4 -4 ${W + 8} ${H + 8}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="#fff"/>`;
  for (const [k, col] of Object.entries(cells)) {
    const [c, r] = k.split(',').map(Number);
    s += `<rect x="${c * S + 1}" y="${r * S + 1}" width="${S - 2}" height="${S - 2}" rx="3" fill="${col}" stroke="#262238"/>`;
  }
  for (let c = 0; c <= spec.cols; c++) s += `<line x1="${c * S}" y1="0" x2="${c * S}" y2="${H}" stroke="#7d748c" stroke-width="1"/>`;
  for (let r = 0; r <= spec.rows; r++) s += `<line x1="0" y1="${r * S}" x2="${W}" y2="${r * S}" stroke="#7d748c" stroke-width="1"/>`;
  const a = spec.axis;
  if (a.type === 'v') s += `<line x1="${a.at * S}" y1="-4" x2="${a.at * S}" y2="${H + 4}" stroke="#d63031" stroke-width="3.5"/>`;
  else if (a.type === 'h') s += `<line x1="-4" y1="${a.at * S}" x2="${W + 4}" y2="${a.at * S}" stroke="#d63031" stroke-width="3.5"/>`;
  else s += `<line x1="-3" y1="-3" x2="${W + 3}" y2="${H + 3}" stroke="#d63031" stroke-width="3.5"/>`;
  if (clickable) {
    for (let c = 0; c < spec.cols; c++) for (let r = 0; r < spec.rows; r++) s += `<rect class="grid-cell" data-k="${c},${r}" x="${c * S}" y="${r * S}" width="${S}" height="${S}" fill="transparent"/>`;
  }
  return s + '</svg>';
}

const BLUE = '#74b9ff', ORANGE = '#fdcb6e', GREEN = '#55efc4', RED = '#fab1a0';
const EXPLAIN = 'Le symétrique d\'une figure par rapport à une droite, c\'est la figure qui se superpose à elle quand on <b>plie</b> le long de la droite. Chaque carreau et son image sont <b>à la même distance</b> de l\'axe, de part et d\'autre, sur une perpendiculaire à l\'axe. La figure et son image ont la même forme et la même taille.';

export default {
  defaultTotal: (p) => p.count || 4,
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (let k = 0; k < (params.count || 4); k++) {
      api.check();
      const spec = params.generate();
      const given = new Set(spec.given.map(key));
      const target = new Set(imageOf(spec.given, spec.axis).map(key));
      const chosen = new Set();
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        <div class="question">Colorie le symétrique de la figure bleue par rapport à la droite rouge.</div>
        <p class="muted" style="margin-top:-.4rem">Touche un carreau pour le colorier (touche-le encore pour l'effacer).</p>
        <div class="grid-wrap"></div>
        <div class="row center" style="margin-top:.6rem"><button class="btn big grid-check" data-haptic-touch>Vérifier</button></div></div>`);
      stage.appendChild(box);
      const wrap = box.querySelector('.grid-wrap');
      const draw = (cells, clickable) => {
        wrap.innerHTML = gridSVG(spec, cells, clickable);
        wrap.querySelectorAll('.grid-cell').forEach((r) => r.addEventListener('click', () => {
          const kk = r.dataset.k;
          if (given.has(kk)) return;
          sfx.click();
          chosen.has(kk) ? chosen.delete(kk) : chosen.add(kk);
          draw(colours(), true);
        }));
      };
      const colours = () => Object.fromEntries([...[...given].map((g) => [g, BLUE]), ...[...chosen].map((c) => [c, ORANGE])]);
      draw(colours(), true);
      await new Promise((r) => (box.querySelector('.grid-check').onclick = r));
      box.querySelector('.grid-check').disabled = true;
      const ok = chosen.size === target.size && [...target].every((t) => chosen.has(t));
      const final = Object.fromEntries([...[...given].map((g) => [g, BLUE]), ...[...chosen].filter((c) => !target.has(c)).map((c) => [c, RED]), ...[...target].map((t) => [t, GREEN])]);
      draw(final, false);
      await api.answer(ok, `${ok ? '' : 'En vert, la bonne image ; en rose, tes carreaux en trop. '}${EXPLAIN}`, this.question(spec, topic), { keep: !ok });
    }
  },
  /** Review question: is the orange figure the image of the blue one? (sometimes a translated decoy) */
  question(spec, topic) {
    const img = imageOf(spec.given, spec.axis);
    let shown = img, isImage = true;
    if (Math.random() < 0.5) {
      // Keep a connected figure of the same size, but place it incorrectly.
      const dc = spec.axis.type === 'v' ? Math.min(...img.map((p) => p[0])) - Math.min(...spec.given.map((p) => p[0])) : 0;
      const dr = spec.axis.type === 'h' ? Math.min(...img.map((p) => p[1])) - Math.min(...spec.given.map((p) => p[1])) : 0;
      const slides = spec.axis.type === 'd'
        ? [[1, 0], [0, -1], [-1, 0], [0, 1]].map(([x, y]) =>
          img.map(([c, r]) => [c + x, r + y]))
        : [spec.given.map(([c, r]) => [c + dc, r + dr])];
      const expected = new Set(img.map(key));
      const decoy = slides.find((slide) =>
        slide.every(([c, r], i) => c >= 0 && r >= 0 && c < spec.cols && r < spec.rows
          && (spec.axis.type !== 'd' || Math.sign(c - r) === Math.sign(img[i][0] - img[i][1])))
        && slide.some((p) => !expected.has(key(p))));
      if (decoy) { shown = decoy; isImage = false; }
    }
    const cells = Object.fromEntries([...spec.given.map((g) => [key(g), BLUE]), ...shown.map((c) => [key(c), ORANGE])]);
    const yes = 'Oui, c\'est son symétrique', no = 'Non, ce n\'est pas son symétrique';
    return { kind: 'mcq', topic, prompt: 'La figure orange est-elle le symétrique de la figure bleue par rapport à la droite rouge ?', visual: gridSVG(spec, cells),
      choices: isImage ? [yes, no] : [no, yes], answer: 0, explain: isImage ? `Oui : en pliant le long de la droite rouge, les deux figures se superposent. ${EXPLAIN}` : `Non : au moins un carreau orange ne tombe pas sur le carreau bleu correspondant quand on plie le long de l'axe. ${EXPLAIN}` };
  },
  sample(params) { return this.question(params.generate(), params.topic); },
};
