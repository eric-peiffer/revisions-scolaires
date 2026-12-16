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
import nest from './nest.js';
import numberline from './numberline.js';
import protractor from './protractor.js';
import grid from './grid.js';
import frise from './frise.js';
import map from './map.js';
import doc from './doc.js';
import tagger from './tagger.js';
import conjug from './conjug.js';
import dictee from './dictee.js';
import builder from './builder.js';
import listen from './listen.js';
import buildAmount from './build-amount.js';
import trace from './trace.js';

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
  nest,          // nested groups (classification by shared attributes)
  numberline,    // place a number on a graduated line
  protractor,    // build an angle with a protractor
  grid,          // axial symmetry on a square grid
  frise,         // place an event on a timeline
  map,           // find places on a schematic map
  doc,           // analyse a short document through questions
  tagger,        // tap the asked word(s) of a sentence (grammar)
  conjug,        // type a conjugation table (accent bar)
  dictee,        // type the missing word of a sentence (optionally read aloud)
  builder,       // build a sentence by tapping word tiles
  listen,        // listening comprehension (speechSynthesis, text fallback)
  'build-amount': buildAmount, // compose a total or share a stock
  trace,         // follow variables as a short program executes
};
