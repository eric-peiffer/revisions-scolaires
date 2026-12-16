import { allLessons } from '../js/content/registry.js';

const english = /^en(?:[-_]|$)/i;
const texts = new Set();

function collect(engine, params) {
  if (engine === 'mix') {
    for (const part of params.parts) collect(part.engine, part.params);
    return;
  }
  if (engine === 'listen' && english.test(params.lang ?? 'en-GB')) {
    for (const item of params.items) texts.add(item.say);
  } else if (engine === 'builder' && english.test(params.lang ?? '')) {
    for (const item of params.items) texts.add(item.answer);
  } else if (engine === 'dictee' && english.test(params.lang ?? 'fr-FR')) {
    for (const item of params.items) texts.add(item.text.replace(/\[(.+?)\]/, '$1'));
  }
}

for (const lesson of allLessons('6e')) {
  if (lesson.chapter.subjectInfo.id === 'anglais') collect(lesson.engine, lesson.params);
}

process.stdout.write(JSON.stringify([...texts].sort()));
