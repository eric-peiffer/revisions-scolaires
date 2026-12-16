// Engine "protractor" (rapporteur): turn the side [OB) to build an angle AÔB of a given measure,
// reading a real double-scale protractor. The measure is never displayed: the child reads it.
// params: { generate: () => ({ angle: degrees (1–179), base: 'right'|'left' }), count?: number, topic? }
import { el, sfx } from '../core.js';

const OX = 180, OY = 186, R = 150, RAY = 172;
const rad = (d) => (d * Math.PI) / 180;
const dirOf = (theta, base) => (base === 'left' ? 180 - theta : theta); // direction of [OB) in usual axes
const pt = (deg, r) => [OX + r * Math.cos(rad(deg)), OY - r * Math.sin(rad(deg))];

/** SVG: protractor + angle AÔB (theta measured from [OA)). good: theta shown as a green ray. */
export function protractorSVG(theta, base = 'right', { good = null, protractor = true } = {}) {
  let s = `<svg class="protractor" viewBox="0 0 360 214" xmlns="http://www.w3.org/2000/svg">`;
  if (protractor) {
    s += `<path d="M${OX - R} ${OY} A${R} ${R} 0 0 1 ${OX + R} ${OY} Z" fill="#dff9fb" fill-opacity=".75" stroke="#165f92" stroke-width="2"/>`;
    for (let d = 0; d <= 180; d++) {
      const len = d % 10 === 0 ? 14 : d % 5 === 0 ? 9 : 4;
      if (len === 4 && d % 1) continue;
      const [x1, y1] = pt(d, R), [x2, y2] = pt(d, R - len);
      s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#0a3d62" stroke-width="${len > 4 ? 1.4 : .7}"/>`;
    }
    for (let d = 0; d <= 180; d += 10) {
      const [x1, y1] = pt(d, R - 24), [x2, y2] = pt(d, R - 42);
      s += `<text x="${x1.toFixed(1)}" y="${(y1 + 4).toFixed(1)}" font-size="10.5" text-anchor="middle" fill="#0a3d62" font-weight="bold">${d}</text>`;
      s += `<text x="${x2.toFixed(1)}" y="${(y2 + 4).toFixed(1)}" font-size="9" text-anchor="middle" fill="#c0392b">${180 - d}</text>`;
    }
    s += `<line x1="${OX - R}" y1="${OY}" x2="${OX + R}" y2="${OY}" stroke="#165f92" stroke-width="1.5"/><circle cx="${OX}" cy="${OY}" r="3" fill="none" stroke="#0a3d62"/>`;
  }
  const [ax, ay] = pt(dirOf(0, base), RAY);
  s += `<line x1="${OX}" y1="${OY}" x2="${ax}" y2="${ay}" stroke="#2d3436" stroke-width="3"/>
    <text x="${base === 'left' ? ax + 4 : ax - 10}" y="${ay + 20}" font-size="15" font-weight="bold">A</text>
    <text x="${OX - 5}" y="${OY + 22}" font-size="15" font-weight="bold">O</text>`;
  if (good !== null) {
    const [gx, gy] = pt(dirOf(good, base), RAY);
    s += `<line x1="${OX}" y1="${OY}" x2="${gx}" y2="${gy}" stroke="#08684e" stroke-width="4" stroke-dasharray="8 5"/>`;
  }
  if (theta !== null) {
    const [bx, by] = pt(dirOf(theta, base), RAY);
    const [lx, ly] = pt(dirOf(theta, base), RAY + 10);
    s += `<line class="pr-ray" x1="${OX}" y1="${OY}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#a53d33" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="9" fill="#a53d33" fill-opacity=".35"/>
      <text x="${(lx - 5).toFixed(1)}" y="${(ly + 5).toFixed(1)}" font-size="15" font-weight="bold" fill="#a53d33">B</text>`;
  }
  return s + '</svg>';
}

const howTo = (angle, base) => `On place le centre du rapporteur sur le sommet <b>O</b> et sa ligne du 0 sur le côté <b>[OA)</b>. [OA) part vers la ${base === 'left' ? 'gauche' : 'droite'} : on lit donc la graduation ${base === 'left' ? 'rouge (intérieure)' : 'bleue (extérieure)'}, celle qui vaut 0 sur [OA), jusqu'à <b>${angle}°</b>.`;

export default {
  defaultTotal: (p) => p.count || 4,
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (let k = 0; k < (params.count || 4); k++) {
      api.check();
      const { angle, base } = params.generate();
      let theta = angle > 90 ? 30 : 150;
      stage.innerHTML = '';
      const box = el(`<div class="panel pop-in">
        <div class="question">Construis l'angle <b>AÔB = ${angle}°</b></div>
        <p class="muted" style="margin-top:-.4rem">Fais tourner le côté [OB) avec le doigt ou les boutons, en lisant le rapporteur.</p>
        <div class="pr-wrap">${protractorSVG(theta, base)}</div>
        <div class="row center pr-btns">
          <button class="btn secondary pr-btn" data-d="10">⟲ 10°</button><button class="btn secondary pr-btn" data-d="1">⟲ 1°</button>
          <button class="btn secondary pr-btn" data-d="-1">⟳ 1°</button><button class="btn secondary pr-btn" data-d="-10">⟳ 10°</button>
        </div>
        <div class="row center" style="margin-top:.6rem"><button class="btn big pr-check" data-haptic-touch>Vérifier</button></div></div>`);
      stage.appendChild(box);
      const wrap = box.querySelector('.pr-wrap');
      const set = (t) => { theta = Math.max(0, Math.min(180, Math.round(t))); wrap.innerHTML = protractorSVG(theta, base); };
      // buttons turn counterclockwise (⟲) / clockwise (⟳) as seen on screen
      const sign = base === 'left' ? -1 : 1;
      box.querySelectorAll('.pr-btn').forEach((b) => (b.onclick = () => { sfx.click(); set(theta + sign * Number(b.dataset.d)); }));
      // drag: the angle follows the finger
      const fromPointer = (e) => {
        const svg = wrap.querySelector('svg');
        const r = svg.getBoundingClientRect();
        if (!r.width) return;
        const x = ((e.clientX - r.left) / r.width) * 360, y = ((e.clientY - r.top) / r.height) * 214;
        let d = (Math.atan2(OY - y, x - OX) * 180) / Math.PI;
        if (d < 0) d = d < -90 ? 180 : 0;
        set(base === 'left' ? 180 - d : d);
      };
      let dragging = false;
      wrap.addEventListener('pointerdown', (e) => { dragging = true; wrap.setPointerCapture?.(e.pointerId); fromPointer(e); });
      wrap.addEventListener('pointermove', (e) => { if (dragging) fromPointer(e); });
      const stop = () => { dragging = false; };
      wrap.addEventListener('pointerup', stop); wrap.addEventListener('pointercancel', stop);
      await new Promise((r) => (box.querySelector('.pr-check').onclick = r));
      box.querySelectorAll('button').forEach((b) => (b.disabled = true));
      dragging = false;
      const ok = Math.abs(theta - angle) <= 2;
      wrap.innerHTML = protractorSVG(theta, base, { good: angle });
      const msg = ok ? `AÔB mesure bien ${angle}° (à 2° près, la précision d'un tracé). ${howTo(angle, base)}`
        : `Ton angle mesure environ ${theta}°, il fallait <b>${angle}°</b> (en pointillés verts). ${theta === 180 - angle ? 'Tu as lu la mauvaise graduation ! ' : ''}${howTo(angle, base)}`;
      await api.answer(ok, msg, this.question(angle, base, topic), { keep: !ok });
    }
  },
  question(angle, base, topic) {
    const wrong = [180 - angle, angle + 10, angle - 10, angle + 5].filter((v) => v > 0 && v < 180 && v !== angle);
    const choices = [...new Set([angle, ...wrong])].slice(0, 4).map((v) => `${v}°`);
    return { kind: 'mcq', topic, prompt: 'Lis le rapporteur : combien mesure l\'angle AÔB ?', visual: protractorSVG(angle, base),
      choices, answer: 0, explain: howTo(angle, base) };
  },
  sample(params) { const { angle, base } = params.generate(); return this.question(angle, base, params.topic); },
};
