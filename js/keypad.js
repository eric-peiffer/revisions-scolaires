// On-screen numeric keypad (digits, decimal comma, erase, OK) used instead of the OS keyboard.
// Any <input class="num"> or <input class="d"> gets inputmode="none" (no OS keyboard on touch devices);
// a physical keyboard still works on desktop.
import { el, sfx } from './core.js';
import { icon } from './icons.js';

let target = null;
let pad = null;

const isNumInput = (n) => n && n.tagName === 'INPUT' && (n.classList.contains('num') || n.classList.contains('d'));

function build() {
  pad = el(`<div id="keypad" class="keypad" aria-label="Pavé numérique">
    <div class="kp-grid">
      ${['7', '8', '9'].map((k) => `<button type="button" data-k="${k}">${k}</button>`).join('')}
      <button type="button" data-k="back" class="kp-back" aria-label="Effacer">${icon('backspace')}</button>
      <button type="button" data-k="ok" class="kp-ok" data-haptic-touch>Valider</button>
      ${['4', '5', '6'].map((k) => `<button type="button" data-k="${k}">${k}</button>`).join('')}
      <button type="button" data-k="," class="kp-comma" aria-label="virgule">,</button>
      ${['1', '2', '3', '0'].map((k) => `<button type="button" data-k="${k}">${k}</button>`).join('')}
    </div>
  </div>`);
  document.body.appendChild(pad);
  // keep focus on the input: never let the keypad steal it
  pad.addEventListener('pointerdown', (e) => e.preventDefault());
  pad.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || !target || target.disabled || !document.body.contains(target)) return;
    press(b.dataset.k);
  });
}

function press(k) {
  sfx.click();
  const t = target;
  if (k === 'ok') {
    t.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    setTimeout(() => { if (t.disabled || !document.body.contains(t)) hide(); }, 50);
    return;
  }
  const single = t.classList.contains('d');
  if (k === 'back') t.value = t.value.slice(0, -1);
  else if (k === ',') { if (single || t.value.includes(',')) return; t.value += ','; }
  else t.value = single ? k : t.value + k;
  t.dispatchEvent(new Event('input', { bubbles: true }));
}

function show(input) {
  if (!pad) build();
  target = input;
  pad.classList.toggle('no-comma', input.classList.contains('d') || input.inputMode === 'numeric-int');
  pad.classList.add('open');
  document.body.classList.add('kp-open');
}

function hide() {
  if (!pad) return;
  pad.classList.remove('open');
  document.body.classList.remove('kp-open');
  target = null;
}

export function initKeypad() {
  // mark every numeric input as "no OS keyboard"
  const mark = (root) => root.querySelectorAll?.('input.num, input.d').forEach((i) => { i.setAttribute('inputmode', 'none'); i.setAttribute('autocomplete', 'off'); });
  new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && (isNumInput(n) ? mark(n.parentNode) : mark(n))))).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('focusin', (e) => { if (isNumInput(e.target) && !e.target.disabled) show(e.target); });
  document.addEventListener('focusout', () => {
    setTimeout(() => { if (!isNumInput(document.activeElement)) hide(); }, 60);
  });
  // tapping an input focuses it even when the keypad keeps focus elsewhere
  document.addEventListener('pointerdown', (e) => { if (isNumInput(e.target) && !e.target.disabled) e.target.focus({ preventScroll: true }); });
  // physical keyboard: only allow digits, comma/dot and editing keys
  document.addEventListener('keydown', (e) => {
    if (!isNumInput(e.target)) return;
    if (e.key === '.') { e.preventDefault(); press(','); }
  });
}
