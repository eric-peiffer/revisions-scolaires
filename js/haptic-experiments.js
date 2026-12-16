import { haptic } from './vendor/ios-haptics-0.1.5.js';

export function hapticExperiments() {
  const section = document.createElement('section');
  section.className = 'haptic-experiments';
  section.innerHTML = `<h2>Expériences : plusieurs tics avec un seul toucher</h2>
    <p>Sur ton iPhone, touche chaque bouton une fois, puis attends une seconde. Note combien de tics tu sens : 0, 1, 2 ou 3.</p>
    <div class="haptic-test-buttons">
      <button type="button" class="btn big" data-experiment="a-confirm">A · ios-haptics confirm : 0 et 120 ms</button>
      <button type="button" class="btn big" data-experiment="a-error">A · ios-haptics error : 0, 120 et 240 ms</button>
      <button type="button" class="btn big" data-experiment="b">B · Deux switches dans le même clic</button>
      <button type="button" class="btn big" data-experiment="c">C · Un à l’appui, un au clic</button>
      <button type="button" class="btn big" data-experiment="d">D · Deux timers : 0 et 80 ms</button>
      <label class="btn big haptic-experiment-native" data-experiment="e" for="experiment-switch-e">E · Un vrai clic, puis essai à 80 ms</label>
    </div>
    <p role="status">Aucune variante essayée.</p>
    <input id="experiment-switch-e" type="checkbox" switch tabindex="-1" aria-hidden="true">
    <label hidden><input type="checkbox" switch></label>
    <label hidden><input type="checkbox" switch></label>`;
  const [first, second] = section.querySelectorAll('label[hidden]');
  const status = section.querySelector('[role="status"]');
  const control = (id) => section.querySelector(`[data-experiment="${id}"]`);
  const report = (name) => {
    status.textContent = `Variante ${name} : geste reçu. Combien de tics as-tu sentis ?`;
  };
  const later = (label, delay) => setTimeout(() => { if (section.isConnected) label.click(); }, delay);
  control('a-confirm').onclick = () => { haptic.confirm(); report('A · confirm'); };
  control('a-error').onclick = () => { haptic.error(); report('A · error'); };
  control('b').onclick = () => { first.click(); second.click(); report('B'); };
  control('c').addEventListener('pointerdown', (event) => {
    if (event.isPrimary && event.button === 0) first.click();
  });
  control('c').onclick = () => { second.click(); report('C'); };
  control('d').onclick = () => { later(first, 0); later(second, 80); report('D'); };
  // The actual tap targets the visible label, so this first switch click is
  // relayed by WebKit. Only the attempted second pulse is scripted.
  section.querySelector('#experiment-switch-e').onclick = () => { later(second, 80); report('E'); };
  return section;
}
