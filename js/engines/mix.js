// Engine "mix": chain several engines in one lesson.
// params: { parts: [{engine, params}] }
import { ENGINES } from './index.js';

export default {
  defaultTotal: (p) => p.parts.reduce((n, part) => n + (ENGINES[part.engine].defaultTotal?.(part.params) || 1), 0),
  async play(stage, api, params) {
    for (const part of params.parts) {
      api.check();
      await ENGINES[part.engine].play(stage, api, { topic: params.topic, ...part.params });
    }
  },
  sample(params) {
    const parts = params.parts.filter((p) => ENGINES[p.engine].sample);
    const part = parts[Math.floor(Math.random() * parts.length)];
    return ENGINES[part.engine].sample({ topic: params.topic, ...part.params });
  },
};
