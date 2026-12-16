import { fmt } from '../../../core.js';
import { mcq } from '../../../engines/util.js';

export function range(length, start = 0) {
  return Array.from({ length }, (_, i) => start + i);
}

export function choice(topic, prompt, right, wrong, explain, visual) {
  return mcq(topic, prompt, String(right), wrong.map(String), explain, { visual });
}

export function num(topic, prompt, answer, explain, visual, unit) {
  return { kind: 'num', topic, prompt, answer, explain, visual, unit };
}

export function quiz(id, title, icon, topic, questions) {
  return { id: `ce1-m-${id}`, title, icon, topic, engine: 'quiz', params: { questions, count: 6 } };
}

export function activity(id, title, icon, topic, engine, params) {
  return { id: `ce1-m-${id}`, title, icon, topic, engine, params };
}

export function chapter(id, title, short, icon, lessons, extraQuestions = []) {
  const questions = lessons.flatMap(lesson => lesson.params.questions || []).concat(extraQuestions);
  const boss = quiz(`${id}-defi`, 'Défi du chapitre', 'trophy', short, questions);
  boss.boss = true;
  boss.params.count = 8;
  return { id: `ce1-m-${id}`, subject: 'maths', title, short, icon, lessons: [...lessons, boss] };
}

export function svg(width, height, label, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" style="max-width:100%; height:auto; background:#fff; border-radius:12px" role="img" aria-label="${label}">${content}</svg>`;
}

export function text(x, y, label, size = 14) {
  return `<text x="${x}" y="${y}" fill="#243344" text-anchor="middle" font-size="${size}" font-family="sans-serif">${label}</text>`;
}

export function dots(rows, cols, label) {
  const gap = 22;
  const content = range(rows * cols).map(i => {
    const x = 14 + i % cols * gap;
    const y = 14 + Math.floor(i / cols) * gap;
    return `<circle cx="${x}" cy="${y}" r="8" fill="#146c94" stroke="#245477" stroke-width="2"/>`;
  }).join('');
  return svg(28 + (cols - 1) * gap, 28 + (rows - 1) * gap, label, content);
}

export { fmt };
