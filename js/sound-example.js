// A replayable sample in a quiz prompt, including when saved to the review queue.
// Each note is [frequency in Hz, duration in seconds]; 0 Hz is a rest.
// Like read-aloud buttons, playback is explicit and independent of feedback sounds.
import { tone } from './core.js';

export function soundExample(notes, alternative) {
  const data = encodeURIComponent(JSON.stringify(notes));
  return `<div class="listen-box">
    <button type="button" class="btn" data-sound-example="${data}">🔊 Écouter l’extrait</button>
    <details><summary>Lire le repère sans le son</summary><div>${alternative}</div></details>
  </div>`;
}

if (typeof document !== 'undefined') {
  let stop = () => {};
  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('[data-sound-example]');
    if (!button) return;

    stop();
    const playing = new Set();
    const observer = new MutationObserver(() => {
      if (!button.isConnected) stopPlaying();
    });
    const stopPlaying = () => {
      observer.disconnect();
      for (const oscillator of playing) oscillator.stop();
      playing.clear();
    };
    stop = stopPlaying;

    try {
      const notes = JSON.parse(decodeURIComponent(button.dataset.soundExample));
      let start = 0;
      for (const [frequency, duration] of notes) {
        if (frequency) {
          const oscillator = tone(frequency, start, duration, 'triangle', 0.08);
          if (oscillator) {
            playing.add(oscillator);
            oscillator.addEventListener('ended', () => {
              playing.delete(oscillator);
              if (!playing.size) observer.disconnect();
            }, { once: true });
          }
        }
        start += duration + 0.08;
      }
    } catch { stopPlaying(); }
    if (playing.size) observer.observe(document, { childList: true, subtree: true });
    else button.nextElementSibling.open = true;
  });
}
