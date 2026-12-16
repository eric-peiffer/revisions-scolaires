// Shared helpers for engines.
import { shuffle, pick } from '../core.js';

/**
 * Draw `n` generic questions from params.questions (bank) and/or params.generate() (generator).
 * Bank items are drawn without repetition while possible.
 */
export function drawQuestions(params, n) {
  const out = [];
  const bank = params.questions ? shuffle(params.questions) : [];
  for (let i = 0; i < n; i++) {
    const useGen = params.generate && (!bank.length || Math.random() < (params.generateRatio ?? 0.5));
    if (useGen) out.push(params.generate());
    else if (bank.length) out.push(bank[i % bank.length]);
  }
  return out;
}

/** One random generic question from a quiz-like params object. */
export function sampleFrom(params) {
  return drawQuestions(params, 1)[0];
}

/** Build an MCQ from a correct label and distractor labels. */
export function mcq(topic, prompt, correct, distractors, explain, extra = {}) {
  const choices = [correct, ...distractors];
  return { kind: 'mcq', topic, prompt, choices, answer: 0, explain, ...extra };
}

/** Give a pointer target the standard keyboard activation of a button. */
export function keyboardAction(element, action) {
  element.setAttribute('role', 'button');
  element.setAttribute('tabindex', '0');
  element.addEventListener('keydown', (event) => {
    if (event.target !== element || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    if (!event.repeat && element.getAttribute('aria-disabled') !== 'true') action();
  });
}

export { pick, shuffle };
