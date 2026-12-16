// Text-to-speech with window.speechSynthesis (English listening, French dictations).
// Graceful fallback: when the device has no voice for the language, hasVoice() is false and the
// engines show the text instead. Any element with data-say="text" [data-lang="en-GB"] in the page
// speaks its text on tap (delegated listener), so review questions can carry a listen button too.
import { icon } from './icons.js';

const synth = () => (typeof window !== 'undefined' && window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function' ? window.speechSynthesis : null);

function voices() {
  const s = synth();
  if (!s) return [];
  try { return s.getVoices() || []; } catch { return []; }
}

/** Best voice for a BCP-47 tag: exact match (en-GB), else same language (en-US for en-GB). */
export function voiceFor(lang) {
  const all = voices();
  const norm = (v) => String(v.lang || '').replace('_', '-').toLowerCase();
  const want = lang.toLowerCase();
  return all.find((v) => norm(v) === want) || all.find((v) => norm(v).startsWith(want.split('-')[0] + '-')) || all.find((v) => norm(v) === want.split('-')[0]) || null;
}

/** True when the device can read this language aloud. */
export function hasVoice(lang = 'en-GB') {
  return Boolean(synth() && voiceFor(lang));
}

/** Read `text` aloud (cancels what was being read). Returns false when it cannot. */
export function speak(text, lang = 'en-GB', rate = 0.85) {
  const s = synth();
  if (!s) return false;
  try {
    s.cancel();
    const u = new window.SpeechSynthesisUtterance(text);
    u.lang = lang;
    const v = voiceFor(lang);
    if (v) u.voice = v;
    u.rate = rate;
    s.speak(u);
    return true;
  } catch { return false; }
}

/** HTML of a button that reads `text` (works anywhere thanks to the delegated listener). */
export const sayButton = (text, lang = 'en-GB', label = 'Écouter') =>
  `<button type="button" class="btn say-btn" data-say="${String(text).replace(/"/g, '&quot;')}" data-lang="${lang}">${icon('sound')} ${label}</button>`;

if (typeof document !== 'undefined') {
  // some browsers fill the voice list asynchronously
  try { synth()?.addEventListener?.('voiceschanged', () => {}); voices(); } catch { /* ignore */ }
  document.addEventListener('click', (e) => {
    const t = e.target.closest?.('.show-text[data-text]');
    if (t) { const sp = document.createElement('span'); sp.className = 'said'; sp.textContent = t.dataset.text; t.replaceWith(sp); return; }
    const b = e.target.closest?.('[data-say]');
    if (!b) return;
    e.preventDefault();
    speak(b.dataset.say, b.dataset.lang || 'en-GB');
  });
}
