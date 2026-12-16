// Engine "doc": analyse a short document (text extract, inscription, statistic…) through questions.
// params: { docs: [{title, source, text: html, questions: [mcq Question]}], count?: number of documents, topic? }
//   Every question is shown under its document, so it can be replayed alone (review, mock test).
import { icon } from '../icons.js';
import { sample } from '../core.js';

export const docBox = (d) => `<div class="doc"><div class="doc-title">${icon('file')} ${d.title}</div><div class="doc-text">${d.text}</div>${d.source ? `<div class="doc-source">${d.source}</div>` : ''}</div>`;
const withDoc = (d, q, topic) => ({ ...q, topic: q.topic || topic, prompt: `${docBox(d)}<div class="doc-q">${q.prompt}</div>` });

export default {
  defaultTotal: (p) => Math.round((Math.min(p.count || 2, p.docs.length) * p.docs.reduce((n, d) => n + d.questions.length, 0)) / p.docs.length),
  async play(stage, api, params) {
    const topic = params.topic || api.lesson.topic;
    for (const d of sample(params.docs, Math.min(params.count || 2, params.docs.length))) {
      for (const q of d.questions) await api.ask(withDoc(d, q, topic));
    }
  },
  sample(params) {
    const d = params.docs[Math.floor(Math.random() * params.docs.length)];
    return withDoc(d, d.questions[Math.floor(Math.random() * d.questions.length)], params.topic);
  },
};
