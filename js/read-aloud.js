// Add level-specific reading controls to the shared question and feedback UI.
import { canSpeak, sayButton } from './speech.js';

/** Skip controls and segments that a pupil is meant to decode independently. */
export function addReadButton(source, lang, label, extra = '') {
  if (!lang || !canSpeak() || source.hasAttribute('data-no-read')) return;
  const copy = source.cloneNode(true);
  copy.querySelectorAll('button, svg, [aria-hidden="true"], [data-no-read], .listen-box').forEach((node) => node.remove());
  copy.querySelectorAll('br, p, div, li').forEach((node) => node.after(' '));
  const text = `${copy.textContent} ${extra}`.replace(/\s+/g, ' ').trim();
  if (text) source.insertAdjacentHTML('beforeend', `<div class="read-aloud">${sayButton(text, lang, label)}</div>`);
}

/** Games redraw their question independently. Attach playback to each new question. */
export function readStage(stage, lang) {
  if (!lang || !canSpeak()) return () => {};
  const seen = new WeakSet();
  const refresh = () => {
    stage.querySelectorAll('.question').forEach((question) => {
      if (seen.has(question)) return;
      seen.add(question);
      const context = question.parentElement.querySelector('[data-read-with-question]')?.textContent;
      addReadButton(question, lang, 'Lire la consigne', context);
    });
  };
  const observer = new MutationObserver(refresh);
  observer.observe(stage, { childList: true, subtree: true });
  refresh();
  return () => observer.disconnect();
}
