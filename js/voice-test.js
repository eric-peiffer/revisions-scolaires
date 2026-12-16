// Test-profile bench: compare the exercise voice with another English accent and French.
import { el } from './core.js';
import { sayButton, speechVoices, voiceFor, voiceHint, voiceStatus, waitForVoices } from './speech.js';

const examples = [
  { lang: 'en-GB', label: 'Écouter en anglais britannique', text: 'Hello! My favourite colour is blue.' },
  { lang: 'en-US', label: 'Écouter en anglais américain', text: 'Hello! My favorite color is blue.' },
  { lang: 'fr-FR', label: 'Écouter en français', text: 'Bonjour ! Ma couleur préférée est le bleu.' },
];

export function renderVoiceTest() {
  const standalone = window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
  const panel = el(`<section class="panel voice-test">
    <h1>Test des voix</h1>
    <p class="muted">Mode : ${standalone ? 'application installée' : 'navigateur'}.</p>
    <p><a href="#/haptique">Tester les vibrations</a></p>
    <p>Emma est la voix britannique enregistrée des exercices de CE1 et de 6e. Les autres boutons utilisent les voix de ton appareil.</p>
    ${examples.map(({ lang, label, text }) => `<div class="listen-box">
      ${sayButton(text, lang, label)}
      <p class="muted" data-voice="${lang}"></p>
    </div>`).join('')}
    <div class="listen-box">
      ${sayButton('Good morning!', 'en-GB', 'Écouter Emma (6e)')}
      ${sayButton('Hello, Sam!', 'en-GB', 'Écouter Emma (CE1)')}
    </div>
    <h2>Voix détectées</h2>
    <p class="muted voice-count" role="status"></p>
    <ul class="voice-list"></ul>
    <button type="button" class="btn secondary voice-refresh">Actualiser les voix</button>
  </section>`);

  const list = panel.querySelector('.voice-list');
  const count = panel.querySelector('.voice-count');
  const refresh = () => {
    const voices = speechVoices();
    count.textContent = voices.length ? `Voix listées par le navigateur : ${voices.length}.` : 'Le navigateur ne liste aucune voix.';
    list.replaceChildren(...voices.map((voice) => {
      const item = document.createElement('li');
      item.textContent = `${voice.name} (${voice.lang})${voice.localService ? ' — locale' : ''}`;
      return item;
    }));
    for (const { lang } of examples) {
      const voice = voiceFor(lang, voices);
      panel.querySelector(`[data-voice="${lang}"]`).textContent = voice
        ? `Voix choisie : ${voice.name} (${voice.lang}).`
        : voiceHint(lang, voiceStatus(lang, voices));
    }
  };
  panel.addEventListener('click', (event) => {
    if (event.target.closest('button')) refresh();
  });
  refresh();
  waitForVoices().then(() => { if (panel.isConnected) refresh(); });
  const synth = window.speechSynthesis;
  synth?.addEventListener?.('voiceschanged', refresh);
  window.addEventListener('hashchange', () => synth?.removeEventListener?.('voiceschanged', refresh), { once: true });
  return panel;
}
