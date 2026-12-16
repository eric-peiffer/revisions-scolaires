// Haptics module on fake browsers (no real device here). Run: node tests/haptics.test.mjs
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? '✅' : '❌'} ${msg}`); if (!ok) failed++; };
const setNav = (nav) => Object.defineProperty(globalThis, 'navigator', { value: nav, configurable: true, writable: true });

// DOM stub for feature detection; activation/forwarding is covered in dom.test.mjs.
const fakeDocument = (switchSupported) => ({
  createElement() {
    return { setAttribute(k) { if (k === 'switch' && switchSupported) this.switch = true; } };
  },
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
{ // iOS: available switch, but no programmatic haptic path
  setNav({ userActivation: { isActive: true }, maxTouchPoints: 5 });
  globalThis.document = fakeDocument(true);
  check(hapticsSupported(), 'iOS : switch natif détecté');
  let probes = 0;
  globalThis.document = { createElement() { probes++; } };
  haptic('good');
  check(probes === 0, 'iOS : aucun clic programmatique demandé');
}
{ // desktop / old iOS: nothing, no error
  setNav({ maxTouchPoints: 5 });
  globalThis.document = fakeDocument(false);
  let threw = false;
  try { haptic('bad'); } catch { threw = true; }
  check(!hapticsSupported() && !threw, 'sans support : appel sans effet ni erreur');
}

console.log(failed ? `\n❌ ${failed} échec(s)` : '\n✅ Vibrations OK');
process.exit(failed ? 1 : 0);
