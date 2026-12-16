// Haptics module on fake browsers (no real device here). Run: node tests/haptics.test.mjs
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) failed++; };
const setNav = (nav) => Object.defineProperty(globalThis, 'navigator', { value: nav, configurable: true, writable: true });

// fake DOM: enough for the iOS switch path
const clicks = [];
const fakeDocument = (switchSupported) => ({
  createElement(tag) {
    const e = { tag, attrs: {}, children: [], setAttribute(k, v) { this.attrs[k] = v; if (k === 'switch' && switchSupported) this.switch = true; },
      appendChild(c) { this.children.push(c); }, click() { clicks.push(this.tag); } };
    return e;
  },
  body: { appendChild() {} },
});

const { haptic, hapticsSupported } = await import(`../js/haptics.js?android`);
{ // Android / Chrome: navigator.vibrate, only inside a user gesture
  const calls = [];
  const ua = { isActive: true };
  setNav({ vibrate: (p) => { calls.push(p); return true; }, userActivation: ua });
  globalThis.document = fakeDocument(false);
  check(hapticsSupported(), 'Android : vibrations disponibles');
  haptic('tap'); haptic('good'); haptic('bad'); haptic('win');
  check(JSON.stringify(calls) === JSON.stringify([8, 18, [45, 70, 45], [25, 60, 25, 60, 90]]), `motifs : tap très léger, bonne réponse léger, erreur double, fin de leçon motif (${JSON.stringify(calls)})`);
  ua.isActive = false; haptic('good');
  check(calls.length === 4, 'hors geste utilisateur : rien');
  ua.isActive = true; haptic('nope');
  check(calls.length === 4, 'type inconnu : rien');
}
{ // iOS 18+: no Vibration API, native switch toggled through its label
  const m = await import(`../js/haptics.js?ios`);
  clicks.length = 0;
  setNav({ userActivation: { isActive: true } });
  globalThis.document = fakeDocument(true);
  check(m.hapticsSupported(), 'iOS (switch natif) : vibrations disponibles');
  m.haptic('good');
  check(clicks.length === 1 && clicks[0] === 'label', 'iOS : bonne réponse = un clic sur le label du switch caché');
  setNav({ userActivation: { isActive: false } });
  m.haptic('good');
  check(clicks.length === 1, 'iOS hors geste : rien');
}
{ // desktop / old iOS: nothing, no error
  const m = await import(`../js/haptics.js?none`);
  setNav({});
  globalThis.document = fakeDocument(false);
  let threw = false;
  try { m.haptic('bad'); } catch { threw = true; }
  check(!m.hapticsSupported() && !threw, 'sans support : bouton masqué, appel sans effet ni erreur');
}

console.log(failed ? `\n❌ ${failed} échec(s)` : '\n✅ Vibrations OK');
process.exit(failed ? 1 : 0);
