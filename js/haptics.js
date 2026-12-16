// Android can play timed patterns. iOS only gives the native tick of a real
// tap on a switch or its label; triggering the label from JS no longer works.
const PATTERNS = {
  tap: 8,
  good: 18,
  bad: [45, 70, 45],
  win: [25, 60, 25, 60, 90],
};

const canVibrate = () => typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
const hasTouch = () => typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0;

function supportsSwitch(input) {
  input.type = 'checkbox';
  input.setAttribute('switch', '');
  return input.switch === true;
}

/** Detection is informational: neither API exposes whether a pulse was felt. */
export function hapticsSupported() {
  return canVibrate() || (hasTouch() && typeof document !== 'undefined' && supportsSwitch(document.createElement('input')));
}

/** Play a Vibration API pattern while user activation is active. */
export function haptic(kind) {
  if (!Object.hasOwn(PATTERNS, kind) || !canVibrate() || !navigator.userActivation?.isActive) return;
  try { navigator.vibrate(PATTERNS[kind]); } catch { /* feedback must not interrupt the game */ }
}

/** On WebKit, let a genuine tap hit a label without putting the switch under the
 * finger (that would interfere with scrolling). Keep normal buttons for focus,
 * the keyboard, and assistive technology. See docs/haptique-ios.md. */
export function initHapticButtons() {
  if (canVibrate() || !hasTouch()) return;
  const input = document.createElement('input');
  if (!supportsSwitch(input)) return;
  input.id = 'app-haptic-switch';
  input.className = 'haptic-switch';
  input.setAttribute('aria-hidden', 'true');
  input.tabIndex = -1;
  document.body.appendChild(input);

  let tappedButton;
  input.addEventListener('click', (event) => {
    event.stopPropagation();
    const button = tappedButton;
    tappedButton = null;
    // The browser has already started the native switch activation. A handler
    // can now remove the original button without swallowing the switch click.
    button?.click();
  });

  function cover(button) {
    if (button.querySelector(':scope > .haptic-label')) return;
    const label = document.createElement('label');
    label.className = 'haptic-label';
    label.htmlFor = input.id;
    label.setAttribute('aria-hidden', 'true');
    label.addEventListener('click', (event) => {
      event.stopPropagation();
      if (button.matches(':disabled')) {
        event.preventDefault();
        return;
      }
      tappedButton = button;
    });
    // WebKit can also send this legacy activation event up to the button.
    label.addEventListener('DOMActivate', (event) => {
      event.stopPropagation();
      event.preventDefault();
    });
    button.classList.add('haptic-target');
    button.appendChild(label);
  }

  // Lessons and the floating keypad create and replace their buttons at runtime.
  document.querySelectorAll('button').forEach(cover);
  new MutationObserver((records) => {
    for (const { target, addedNodes } of records) {
      if (target.matches?.('button')) cover(target);
      for (const node of addedNodes) {
        if (node.matches?.('button')) cover(node);
        node.querySelectorAll?.('button').forEach(cover);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
}
