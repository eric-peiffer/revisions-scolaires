// Typed answers (conjugation, dictation): <input class="txt"> fields + an on-screen bar of French
// accented letters that types into the last focused field (the OS keyboard still types the rest).
import { el, sfx } from './core.js';

export const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ï', 'ô', 'ë', 'œ'];

/** Normalise a typed answer: trim, lower case, single spaces, straight apostrophes. Accents are kept. */
export const normAnswer = (s) => String(s ?? '').trim().toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, ' ').replace(/\s*'\s*/g, "'");

/** True if `given` matches the expected answer or one of its alternatives. */
export const sameAnswer = (given, answer, alts = []) => [answer, ...alts].some((a) => normAnswer(a) === normAnswer(given));

/** HTML of one text field. */
export const txtInput = (attrs = '') =>
  `<input class="txt" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Ta réponse" ${attrs}>`;

/**
 * Accent bar bound to the text fields inside `root`. The bar never steals the focus, so the OS keyboard
 * stays open on phones.
 */
export function accentBar(root) {
  const bar = el(`<div class="accent-bar" aria-label="Lettres accentuées">${ACCENTS.map((a) => `<button type="button" class="acc" data-a="${a}">${a}</button>`).join('')}</div>`);
  let last = null;
  root.addEventListener('focusin', (e) => { if (e.target.classList?.contains('txt')) last = e.target; });
  bar.addEventListener('pointerdown', (e) => e.preventDefault());
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('.acc');
    if (!b) return;
    const t = (last && last.isConnected && !last.disabled) ? last : root.querySelector('input.txt:not([disabled])');
    if (!t || t.disabled) return;
    sfx.click();
    const s = t.selectionStart ?? t.value.length, en = t.selectionEnd ?? t.value.length;
    t.value = t.value.slice(0, s) + b.dataset.a + t.value.slice(en);
    try { t.setSelectionRange(s + 1, s + 1); } catch { /* jsdom */ }
    t.focus({ preventScroll: true });
    t.dispatchEvent(new Event('input', { bubbles: true }));
  });
  return bar;
}
