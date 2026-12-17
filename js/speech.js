// Text-to-speech with window.speechSynthesis (English listening, French dictations).
// Any element with data-say="text" [data-lang="en-GB"] can speak on tap.
import { icon } from './icons.js';
import emmaClips from './audio/emma/clips.js';

const synth = () => (typeof window !== 'undefined' && window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function' ? window.speechSynthesis : null);
export const canSpeak = () => Boolean(synth());
let waiting;
let playingClip;
export function stopSpeech() {
  waiting = null;
  const clip = playingClip;
  playingClip = null;
  clip?.pause();
  synth()?.cancel();
}

export function speechVoices() {
  try { return synth()?.getVoices() || []; } catch { return []; }
}

const voiceLoads = new WeakMap();

/** Prime the voice list without delaying or scheduling any playback. */
export function waitForVoices(timeout = 1200) {
  const s = synth();
  const voices = speechVoices();
  if (!s || voices.length) return Promise.resolve(voices);
  if (voiceLoads.has(s)) return voiceLoads.get(s).promise;

  const load = { done: false };
  load.promise = new Promise((resolve) => {
    const finish = (loaded) => {
      load.done = true;
      clearTimeout(timer);
      s.removeEventListener?.('voiceschanged', onChange);
      resolve(loaded);
    };
    const onChange = () => {
      const loaded = speechVoices();
      if (loaded.length) finish(loaded);
    };
    const timer = setTimeout(() => finish(speechVoices()), timeout);
    s.addEventListener?.('voiceschanged', onChange);
    onChange();
  });
  voiceLoads.set(s, load);
  return load.promise;
}

const normalize = (lang) => lang.replaceAll('_', '-').toLowerCase();
const language = (lang) => normalize(lang).split('-')[0];
const matchesLanguage = (tag, prefix) => tag === prefix || tag.startsWith(`${prefix}-`);

export function hasRecording(text, lang = 'en-GB') {
  const tag = normalize(lang);
  return typeof globalThis.window?.Audio === 'function'
    && (tag === 'en' || matchesLanguage(tag, 'en-gb')) && emmaClips.has(text);
}

export function speechStatus(text, lang = 'en-GB') {
  return hasRecording(text, lang) ? 'available' : voiceStatus(lang);
}

function voiceQuality(voice) {
  const name = voice.name || '';
  return (voice.localService ? 8 : 0)
    + (/\bpremium\b/i.test(name) ? 4 : 0)
    + (/\benhanced\b/i.test(name) ? 2 : 0)
    + (/\b(Daniel|Kate|Serena|Samantha|Karen|Moira)\b/i.test(name) ? 1 : 0);
}

/** Prefer the requested region, then other same-language voices only. */
export function voiceFor(lang = 'en-GB', voices = speechVoices()) {
  const want = normalize(lang);
  const base = language(want);
  const regions = base === 'en'
    ? [...new Set([...(want === 'en' ? [] : [want]), 'en-gb', 'en-us', 'en'])]
    : [...new Set([want, base])];
  const preferred = voices.filter((voice) => matchesLanguage(normalize(voice.lang || ''), base))
    .sort((a, b) => voiceQuality(b) - voiceQuality(a));
  for (const region of regions) {
    const match = preferred.find((voice) => matchesLanguage(normalize(voice.lang || ''), region));
    if (match) return match;
  }
  return null;
}

/** An empty list can mean the browser has not made its voices available yet. */
export function voiceStatus(lang = 'en-GB', voices = speechVoices()) {
  const s = synth();
  if (!s) return 'unsupported';
  if (!voices.length) return voiceLoads.get(s)?.done ? 'missing' : 'pending';
  return voiceFor(lang, voices) ? 'available' : 'missing';
}

/** True when the device can read this language aloud. */
export function hasVoice(lang = 'en-GB') {
  return voiceStatus(lang) === 'available';
}

export function voiceHint(lang, status = voiceStatus(lang)) {
  if (status === 'unsupported') return 'La lecture à voix haute n’est pas disponible dans ce navigateur.';
  if (status === 'available') return 'La lecture n’a pas pu démarrer. Réessaie en touchant le bouton.';
  const name = { en: 'Anglais', fr: 'Français' }[language(lang)] || lang;
  const device = globalThis.navigator;
  const agent = device?.userAgent || '';
  const ios = /iPad|iPhone|iPod/.test(agent)
    || (device?.platform === 'MacIntel' && device.maxTouchPoints > 1);
  let setup = `Vérifie dans les réglages de synthèse vocale de ton appareil qu’une voix est installée pour cette langue (${name}).`;
  if (ios) {
    const voice = { en: 'une voix anglaise', fr: 'une voix française' }[language(lang)] || `une voix (${name})`;
    setup = `Installe ${voice} : Réglages › Accessibilité › Contenu énoncé (ou Lire et énoncer) › Voix › ${name}.`;
  }
  else if (/Android/.test(agent)) setup = `Sur Android, cherche « Synthèse vocale » dans les paramètres et installe une voix : ${name}.`;
  const message = status === 'pending'
    ? 'Le navigateur n’a pas encore listé ses voix. Réessaie dans quelques secondes.'
    : `Aucune voix disponible pour cette langue (${name}).`;
  return `${message} ${setup}`;
}

/** Read `text` aloud (cancels what was being read). Returns false when it cannot. */
export function speak(text, options = 'en-GB', rate = 0.9) {
  const lang = typeof options === 'string' ? options : options.lang ?? 'en-GB';
  if (hasRecording(text, lang)) {
    try {
      stopSpeech();
      const clip = new window.Audio();
      clip.crossOrigin = 'anonymous';
      clip.src = `js/audio/emma/${emmaClips.get(text)}`;
      playingClip = clip;
      clip.play().catch(() => {
        if (playingClip !== clip) return;
        playingClip = null;
        options.onError?.();
      });
      return true;
    } catch { return false; }
  }
  const s = synth();
  if (!s) return false;
  const voice = voiceFor(lang);
  if (!voice) return false;
  try {
    stopSpeech();
    const u = new window.SpeechSynthesisUtterance(text);
    u.lang = voice.lang.replaceAll('_', '-');
    u.voice = voice;
    u.rate = typeof options === 'string' ? rate : options.rate ?? 0.85;
    s.speak(u);
    return true;
  } catch { return false; }
}

const escapeAttribute = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** HTML of a button that reads `text` (works anywhere thanks to the delegated listener). */
export const sayButton = (text, lang = 'en-GB', label = 'Écouter') =>
  `<button type="button" class="btn say-btn" data-say="${escapeAttribute(text)}" data-lang="${escapeAttribute(lang)}">${icon('sound')} ${label}</button>`;

export function revealSpeechText(trigger) {
  if (!trigger) return;
  const text = document.createElement('span');
  text.className = 'said';
  text.textContent = trigger.dataset.text;
  if (trigger.dataset.textLang) text.lang = trigger.dataset.textLang;
  trigger.replaceWith(text);
}

if (typeof document !== 'undefined') {
  waitForVoices();
  synth()?.addEventListener?.('voiceschanged', () => {
    if (waiting?.hint.isConnected && hasVoice(waiting.lang)) {
      waiting.hint.textContent = 'La voix est prête. Touche à nouveau le bouton.';
      waiting = null;
    }
  });
  document.addEventListener('click', (e) => {
    const t = e.target.closest?.('.show-text[data-text]');
    if (t) { revealSpeechText(t); return; }
    const b = e.target.closest?.('[data-say]');
    if (!b) return;
    e.preventDefault();
    const lang = b.dataset.lang || 'en-GB';
    const message = b.nextElementSibling;
    const existing = message?.classList.contains('speech-status');
    const box = b.closest?.('.listen-box');
    const text = b.dataset.say;
    const recorded = hasRecording(text, lang);
    const showError = () => {
      if (!b.isConnected) return;
      const alternative = box?.querySelector('[data-listen-alternative]');
      if (alternative) { alternative.click(); return; }
      revealSpeechText(box?.querySelector('.show-text[data-text]'));
      box?.querySelector('.no-voice')?.remove();
      let hint = b.nextElementSibling;
      if (!hint?.classList.contains('speech-status')) {
        hint = document.createElement('span');
        hint.className = 'muted speech-status';
        hint.setAttribute('role', 'status');
        b.after(hint);
      }
      hint.textContent = recorded ? 'Le fichier audio d’Emma ne peut pas être lu. Réessaie en touchant le bouton.' : voiceHint(lang);
      if (!recorded) waiting = { hint, lang };
    };
    if (speak(text, { lang, rate: 0.9, onError: showError })) {
      if (existing) message.remove();
      box?.querySelector('.no-voice')?.remove();
      return;
    }
    showError();
  });
}
