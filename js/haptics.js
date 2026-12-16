// Haptic feedback ("Taptic Engine" feel), feature-detected, silent everywhere it is not supported.
//   - Android / Chrome: navigator.vibrate(pattern).
//   - iOS Safari has no Vibration API. On iOS 18+, toggling a native switch
//     (<input type="checkbox" switch>) through its <label> plays the system haptic; we click a
//     hidden label. Only one tick per user gesture is reliable there, so patterns are reduced.
// Haptics only fire during a user gesture (navigator.userActivation.isActive): browsers ignore or
// warn about vibrations without one. No imports, no setting: haptics are always on (core.js calls haptic() with every sound).

/** kind -> Vibration API pattern (ms) and number of iOS ticks. */
const PATTERNS = {
  tap: { vibrate: 8, ticks: 1 },                      // button press: very light
  good: { vibrate: 18, ticks: 1 },                    // correct answer: light
  bad: { vibrate: [45, 70, 45], ticks: 2 },           // wrong answer: short, heavy, double
  win: { vibrate: [25, 60, 25, 60, 90], ticks: 3 },   // lesson / level complete: pattern
};

const canVibrate = () => typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';

let iosSwitch; // undefined = not probed yet, null = unsupported, else the hidden label
function iosLabel() {
  if (iosSwitch !== undefined) return iosSwitch;
  iosSwitch = null;
  try {
    const probe = document.createElement('input');
    probe.setAttribute('switch', '');
    if (probe.switch !== true) return null; // native switch control (Safari 17.4+) not available
    const label = document.createElement('label');
    label.setAttribute('aria-hidden', 'true');
    label.className = 'haptic-switch';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.setAttribute('switch', '');
    input.tabIndex = -1;
    label.appendChild(input);
    document.body.appendChild(label);
    iosSwitch = label;
  } catch { iosSwitch = null; }
  return iosSwitch;
}

/** True when this device can give some haptic feedback (informational: haptics are always on, no setting). */
export function hapticsSupported() {
  if (canVibrate()) return true;
  try { const p = document.createElement('input'); p.setAttribute('switch', ''); return p.switch === true; } catch { return false; }
}

const inGesture = () => {
  const ua = typeof navigator !== 'undefined' && navigator.userActivation;
  return Boolean(ua && ua.isActive);
};

/** Play a haptic of the given kind ('tap' | 'good' | 'bad' | 'win'). No-op outside a user gesture. */
export function haptic(kind) {
  const p = PATTERNS[kind];
  if (!p || !inGesture()) return;
  try {
    if (canVibrate()) { navigator.vibrate(p.vibrate); return; }
    const label = iosLabel();
    if (!label) return;
    label.click(); // first tick, synchronously inside the gesture
    for (let i = 1; i < p.ticks; i++) setTimeout(() => { if (inGesture()) label.click(); }, i * 110);
  } catch { /* never break the game for a vibration */ }
}
