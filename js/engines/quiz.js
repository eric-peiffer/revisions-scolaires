// Engine "quiz": multiple choice / numeric questions, each followed by an explanation.
// params: { questions?: Question[], generate?: () => Question, count?: number, generateRatio?: number }
import { drawQuestions, sampleFrom } from './util.js';

export default {
  defaultTotal: (p) => p.count || 8,
  async play(stage, api, params) {
    for (const q of drawQuestions(params, params.count || 8)) {
      await api.ask(q);
    }
  },
  sample: (params) => sampleFrom(params),
};
