// Registry of the generic mini-game engines. A lesson picks one by name with `engine: '<name>'`.
// Each engine: { play(stage, api, params): Promise, sample?(params): Question, defaultTotal?(params): number }
import quiz from './quiz.js';
import shooter from './shooter.js';
import sort from './sort.js';
import order from './order.js';
import memory from './memory.js';
import { posedMult, posedDiv } from './posed.js';
import priorities from './priorities.js';
import shifter from './shifter.js';
import catchGame from './catch.js';
import tube from './tube.js';
import diagram from './diagram.js';
import hunt from './hunt.js';
import lab from './lab.js';
import mix from './mix.js';

export const ENGINES = {
  quiz,          // QCM / numeric answer with explanation
  shooter,       // timed: pop the right bubble
  sort,          // drag cards into bins
  order,         // order the steps
  memory,        // memory pairs
  'posed-mult': posedMult, // column multiplication
  'posed-div': posedDiv,   // long division
  priorities,    // order of operations, step by step
  shifter,       // place-value table digit sliding
  catch: catchGame, // catch the falling right answers
  tube,          // non-miscible liquid layers
  diagram,       // label a drawing
  hunt,          // find the dangers in a scene
  lab,           // virtual lab experiment + interpretation
  mix,           // chain several engines
};
