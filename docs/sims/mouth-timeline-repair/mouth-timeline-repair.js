// The Mouth Mechanic
// CANVAS_HEIGHT: 900
// Find the one lip-sync rule that is broken in each of six mouth timelines, and then see it repaired.

let drawHeight = 322;
const CLOSURE = 'Lip closure: M, B, or P, lips open', DURATION = 'Minimum duration: shapes too brief',
  LEAD = 'Lead time: shapes behind the sound', SILENCE = 'Silence closing: open in silence', MAPPING = 'Wrong mapping: other wrong shapes';
const RULES = [CLOSURE, DURATION, LEAD, SILENCE, MAPPING];
// Times are in milliseconds. sounds are [phoneme, start], a dash is silence, and end is where the voice stops.
// keys are [time of arrival, shape], and the mouth starts at rest on X. Each case breaks exactly one rule.
const CASES = [
  { part: 'big map', length: 900, end: 730, sounds: [['B', 150], ['IH', 230], ['G', 330], ['M', 420], ['AE', 510], ['P', 650]],
    keys: [[90, 'A'], [170, 'C'], [270, 'B'], [360, 'C'], [590, 'A'], [730, 'X']], fixed: [[90, 'A'], [170, 'C'], [270, 'B'], [360, 'A'], [450, 'C'], [590, 'A'], [730, 'X']],
    answer: CLOSURE, short: 'Lip closure', found: 'The M of "map" shows C.', repair: 'Use A for every M, B, and P.' },
  { part: 'move the big', length: 900, end: 800, sounds: [['M', 160], ['UW', 250], ['V', 360], ['DH', 450], ['AH', 480], ['B', 510], ['IH', 610], ['G', 710]],
    keys: [[100, 'A'], [190, 'F'], [300, 'G'], [390, 'B'], [420, 'C'], [450, 'A'], [550, 'C'], [650, 'B'], [800, 'X']], fixed: [[100, 'A'], [190, 'F'], [300, 'G'], [450, 'A'], [550, 'C'], [650, 'B'], [800, 'X']],
    answer: DURATION, short: 'Minimum duration', found: 'Three keys fall within 60 ms.', repair: 'Keep the lip shape and drop the weaker ones.' },
  { part: 'move the big', length: 1150, end: 900, sounds: [['M', 160], ['UW', 260], ['V', 370], ['DH', 460], ['AH', 540], ['B', 630], ['IH', 720], ['G', 820]],
    keys: [[310, 'A'], [410, 'F'], [520, 'G'], [610, 'B'], [690, 'C'], [780, 'A'], [870, 'C'], [970, 'B'], [1050, 'X']], fixed: [[100, 'A'], [200, 'F'], [310, 'G'], [400, 'B'], [480, 'C'], [570, 'A'], [660, 'C'], [760, 'B'], [900, 'X']],
    answer: LEAD, short: 'Lead time', found: 'Every key arrives 150 ms after its sound.', repair: 'Shift all the keys earlier, to a 60 ms lead.' },
  { part: 'Now, move', length: 1150, end: 990, sounds: [['N', 100], ['AW', 190], ['-', 400], ['M', 700], ['UW', 790], ['V', 900]],
    keys: [[40, 'B'], [130, 'D'], [640, 'A'], [730, 'F'], [840, 'G'], [990, 'X']], fixed: [[40, 'B'], [130, 'D'], [400, 'X'], [640, 'A'], [730, 'F'], [840, 'G'], [990, 'X']],
    answer: SILENCE, short: 'Silence closing', found: 'D stays open through 300 ms of silence after "Now".', repair: 'Add X at the pause.' },
  { part: 'move the', length: 750, end: 580, sounds: [['M', 100], ['UW', 200], ['V', 310], ['DH', 400], ['AH', 480]],
    keys: [[40, 'A'], [140, 'F'], [250, 'A'], [340, 'B'], [420, 'C'], [580, 'X']], fixed: [[40, 'A'], [140, 'F'], [250, 'G'], [340, 'B'], [420, 'C'], [580, 'X']],
    answer: MAPPING, short: 'Wrong mapping', found: 'The V of "move" shows A.', repair: 'V uses G, teeth on the lip.' },
  { part: 'Now', only: true, length: 1000, end: 420, sounds: [['N', 100], ['AW', 190]],
    keys: [[40, 'B'], [130, 'D']], fixed: [[40, 'B'], [130, 'D'], [420, 'X']],
    answer: SILENCE, short: 'Silence closing', found: 'The clip ends on D and stays there.', repair: 'End on X when the voice stops.' }
];
const SLOW = 4, GLIDE = 30;     // a short glide, so that each shape is easy to read at quarter speed
let item = null, solved = false, clock = 0, slider, player, from = 0;
const withRest = keys => [{ at: 0, shape: 'X' }, ...keys.map(([at, shape]) => ({ at, shape }))];

// >>> SLATE SIM KIT (generated from src/sim-kit/slate-kit.js - edit it there, then run sync-kit.py)
// This block is copied into each p5.js sim so that the whole file can be pasted into the p5.js editor.
// It draws Slate, builds the page around the canvas, and runs quizzes with accessible feedback.

const NAVY = '#1A237E', INDIGO = '#3F51B5', ORANGE = '#FF9800', CREAM = '#FFF3DC';
const GOOD = '#1B7A33', BAD = '#B3261E';
let canvasWidth = 600;      // set from the width of <main>
let ui = {};                // page parts created by buildPage()
let quiz = null;            // the running quiz, if any
let motion = null;          // the movement being played, if any

const KIT_CSS = `
main { display: block; box-sizing: border-box; border: 1px solid silver; background: aliceblue;
  font-family: Arial, Helvetica, sans-serif; color: #1c1c28; font-size: 16px; line-height: 1.35; }
main canvas { display: block; touch-action: pan-y !important; }  /* let a finger scroll the page */
.kit-head { padding: 8px 14px 6px; }
.kit-head h1 { margin: 0; font-size: 22px; color: ${NAVY}; }
.kit-head p { margin: 2px 0 0; font-size: 17px; }
.kit-panel { background: white; border-top: 1px solid silver; padding: 10px 14px 12px; }
.kit-tools { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; }
.kit-tools:not(:empty) { margin-bottom: 8px; }
.kit-tools label, .kit-field { display: inline-flex; align-items: center; gap: 6px; }
.kit-eyebrow { color: #4a4f6a; font-size: 14px; font-weight: bold; }
.kit-prompt { margin: 0 0 8px; font-size: 17px; outline: none; }
.kit-group { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; align-items: center; }
.kit-group.grid2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); }
.grid2 .kit-legend { grid-column: 1 / -1; }
.kit-legend { flex-basis: 100%; font-size: 15px; font-weight: bold; color: ${NAVY}; }
main button { font: inherit; font-size: 16px; min-height: 38px; padding: 5px 14px; border-radius: 8px;
  border: 2px solid ${INDIGO}; background: white; color: ${NAVY}; cursor: pointer; text-align: left; }
main button:hover:not(:disabled) { background: #E8EAF6; }
main button.primary { background: ${INDIGO}; color: white; font-weight: bold; }
main button.primary:hover:not(:disabled) { background: ${NAVY}; }
main button:disabled { cursor: default; color: #555b73; border-color: #b8bdd3; }
main button.primary:disabled { background: #e4e6f0; }
main button.on { background: #FFE0B2; border-color: ${NAVY}; color: ${NAVY}; font-weight: bold; }
main button.right:disabled { background: #E3F4E5; border-color: ${GOOD}; color: #0f4d1f; font-weight: bold; }
main button.wrong:disabled { background: #FDE7E4; border-color: ${BAD}; color: #7a1712; font-weight: bold; }
main :is(button, input, select):focus-visible { outline: 3px solid ${ORANGE}; outline-offset: 2px; }
main input[type=text], main select { font: inherit; padding: 5px 8px; border: 2px solid ${INDIGO}; border-radius: 6px; background: white; }
main input[type=text] { width: 90px; }
main input[type=range] { width: 170px; accent-color: ${INDIGO}; }
.kit-say:not(:empty) { margin-bottom: 8px; padding: 7px 12px; border-left: 6px solid ${INDIGO}; background: #EEF0FA; }
.kit-say.good:not(:empty) { border-color: ${GOOD}; background: #E9F6EB; }
.kit-say.bad:not(:empty) { border-color: ${BAD}; background: #FDEEEC; }
.kit-nav { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.kit-score { margin-right: auto; font-weight: bold; color: ${NAVY}; }
.kit-note { margin-top: 6px; font-size: 14px; color: #4a4f6a; }
.kit-note:empty { display: none; }
code { background: #EEF0FA; padding: 0 3px; border-radius: 3px; }
`;

// ---------- Page layout ----------

// Read the width of <main>. This is always the first call in setup().
function updateCanvasSize() {
  const bar = document.querySelector('main').getBoundingClientRect();
  canvasWidth = Math.max(280, Math.floor(bar.width) - 2);  // leave room for the border
}

// Put a heading above the canvas and a panel of controls below it.
function buildPage(canvas, title, question, altText) {
  const main = document.querySelector('main');
  createElement('style', KIT_CSS).parent(document.head);
  updateCanvasSize();
  resizeCanvas(canvasWidth, drawHeight, true);
  ui.head = createDiv(`<h1>${title}</h1><p>${question}</p>`).addClass('kit-head');
  main.insertBefore(ui.head.elt, canvas.elt);
  ui.panel = createDiv('').addClass('kit-panel').parent(main);
  ui.tools = createDiv('').addClass('kit-tools').parent(ui.panel);
  ui.prompt = createDiv('').addClass('kit-prompt').parent(ui.panel);
  ui.prompt.attribute('tabindex', '-1');
  ui.choices = createDiv('').parent(ui.panel);
  ui.say = createDiv('').addClass('kit-say').parent(ui.panel);
  ui.say.attribute('role', 'status');
  ui.say.attribute('aria-live', 'polite');
  ui.nav = createDiv('').addClass('kit-nav').parent(ui.panel);
  ui.score = createSpan('').addClass('kit-score').parent(ui.nav);
  ui.buttons = createSpan('').addClass('kit-group').style('margin', '0').parent(ui.nav);
  ui.note = createDiv('').addClass('kit-note').parent(ui.panel);
  textFont('Arial');
  describe(altText);
  noLoop();                 // draw only when something changes
  // A browser may drop a canvas (a graphics reset, a busy page) and hand it back empty. This sketch does
  // not loop, so it has to draw itself again.
  canvas.elt.addEventListener('contextrestored', () => redraw());
  reportHeight();
}

// When this activity sits in an iframe, tell the page around it how tall the content is, so that nothing is cut
// off on a narrow screen. docs/javascripts/microsim-resize.js listens and sets the height. On its own page this
// does nothing. The page can also ask, in case its script started after the first message was sent.
function reportHeight() {
  if (window.parent === window) return;
  const main = document.querySelector('main');
  let sent = 0;
  const send = again => {
    const height = Math.ceil(main.getBoundingClientRect().bottom + window.scrollY);
    if (height === sent && !again) return;
    sent = height;
    window.parent.postMessage({ type: 'microsim-height', height }, '*');
  };
  new ResizeObserver(() => send(false)).observe(main);
  window.addEventListener('message', e => {
    if (e.source === window.parent && e.data && e.data.type === 'microsim-height-request') send(true);
  });
}

function windowResized() {
  updateCanvasSize();
  resizeCanvas(canvasWidth, drawHeight, true);
  redraw();
}

function setQuestion(question) { ui.head.elt.querySelector('p').innerHTML = question; }
function setPrompt(html, eyebrow) {
  ui.prompt.html((eyebrow ? `<div class="kit-eyebrow">${eyebrow}</div>` : '') + html);
}
function setScore(text) { ui.score.html(text); }
function clearChoices() { ui.choices.html(''); }

// kind is 'good', 'bad', or 'info'. The words carry the result, not only the color.
function say(kind, lead, body) {
  ui.say.removeClass('good'); ui.say.removeClass('bad');
  if (kind === 'good' || kind === 'bad') ui.say.addClass(kind);
  const mark = kind === 'good' ? '✓ ' : kind === 'bad' ? '✗ ' : '';
  ui.say.html(lead || body ? `<strong>${mark}${lead || ''}</strong> ${body || ''}` : '');
}

// A row of buttons. options are strings or {label, value}.
function choiceGroup(options, onPick, legend) {
  const bar = createDiv('').addClass('kit-group').parent(ui.choices);
  bar.attribute('role', 'group');
  if (options.wide) bar.addClass('grid2');
  if (legend) { createSpan(legend).addClass('kit-legend').parent(bar); bar.attribute('aria-label', legend); }
  const group = { bar, buttons: [] };
  for (const option of options) {
    const label = option.label === undefined ? option : option.label;
    const value = option.value === undefined ? label : option.value;
    const b = createButton(label).parent(bar);
    b.choice = value;
    b.mousePressed(() => {});  // keep p5 aware of the button; clicks and keys arrive below
    b.elt.addEventListener('click', () => onPick(value, group));
    group.buttons.push(b);
  }
  return group;
}

// Turn a group off, and mark the right answer and a wrong pick.
function lockGroup(group, right, picked) {
  for (const b of group.buttons) {
    b.attribute('disabled', '');
    if (right !== undefined && b.choice === right) { b.addClass('right'); b.html('✓ ' + b.html()); }
    else if (right !== undefined && b.choice === picked) { b.addClass('wrong'); b.html('✗ ' + b.html()); }
    else if (right === undefined && b.choice === picked) b.addClass('on');
  }
}

// Buttons at the end of the panel. Each is {label, fn, plain}.
function setNav(list) {
  ui.buttons.html('');
  let first = null;
  for (const item of list) {
    const b = createButton(item.label).parent(ui.buttons);
    if (!item.plain) b.addClass('primary');
    b.elt.addEventListener('click', item.fn);
    first = first || b;
  }
  return first;
}
function focusOn(element) { if (element) element.elt.focus({ preventScroll: true }); }

// A labeled slider that shows its value. Returns the slider.
function toolSlider(name, low, high, start, step, unit, onChange) {
  const holder = createElement('label', '').parent(ui.tools);
  const words = createSpan('').parent(holder);
  const slider = createSlider(low, high, start, step).parent(holder);
  const places = step < 0.1 ? 2 : step < 1 ? 1 : 0;
  const show = () => words.html(`${name}: ${Number(slider.value()).toFixed(places)}${unit}`);
  slider.input(() => { show(); if (onChange) onChange(slider.value()); redraw(); });
  slider.refresh = show;
  show();
  return slider;
}
function toolButton(label, fn, primary) {
  const b = createButton(label).parent(ui.tools);
  if (primary) b.addClass('primary');
  b.elt.addEventListener('click', fn);
  return b;
}
function toolCheckbox(label, on, fn) {
  const c = createCheckbox(label, on).parent(ui.tools);
  c.changed(() => { fn(c.checked()); redraw(); });
  return c;
}

// ---------- Movement: only ever starts when the reader asks ----------

function playMotion(seconds, onDone) { motion = { start: millis(), length: seconds, onDone }; loop(); }
function motionTime() { return motion ? Math.min((millis() - motion.start) / 1000, motion.length) : 0; }
function stopMotion() { motion = null; noLoop(); redraw(); }
// Call this as the first line of draw(). p5.js 2.x remembers the last color it set and skips repeats, and
// resizing the canvas clears the real color without telling it. Setting two different colors resyncs them.
function startFrame() {
  fill(1); fill(2); stroke(1); stroke(2);
  background('aliceblue');
}
// Call this as the last line of draw().
function endFrame() {
  if (motion && (millis() - motion.start) / 1000 >= motion.length) {
    const done = motion.onDone;
    motion = null;
    noLoop();
    setTimeout(() => { if (done) done(); redraw(); }, 0);
  }
}
// A Play button that turns into Stop while the movement runs.
function playButton(label, getSeconds, onStart, onDone) {
  const b = toolButton(label, () => {
    if (motion) { stopMotion(); b.html(label); if (onDone) onDone(true); redraw(); return; }
    if (onStart) onStart();
    b.html('Stop');
    playMotion(getSeconds(), () => { b.html(label); if (onDone) onDone(false); });
  }, true);
  return b;
}

// ---------- Quizzes ----------

function shuffled(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function toNumber(text) {
  const cleaned = String(text).replace(/,/g, '').replace(/[^\d.+\-eE]+$/, '').trim();
  return cleaned === '' ? NaN : Number(cleaned);
}

// Settings: items, noun, prompt(item), why(item), answerText(item), rightLead, wrongLead, mastery, and either
//   parts: [{legend, options(item), answer(item), wide}]          one or more choices per item, or
//   fields: [{label, unit}], check(item, values)            typed numbers. A field with options is a menu,
//                                                           and its value is the position of the choice.
// Optional: attempts, hint, firstTryOnly, scored, gated, judge(item, picks), after (extra buttons at the end),
//   and the hooks onAsk, onPart, onAnswer, onReview, onFinish.
function startQuiz(settings) {
  quiz = Object.assign({ noun: 'Question', attempts: 1, wrongLead: 'Not this time.' }, settings,
    { index: 0, correct: 0, missed: [] });
  askItem(false);
}

function askItem(moveFocus) {
  const item = quiz.items[quiz.index];
  quiz.tries = 0; quiz.picks = []; quiz.answered = false; quiz.open = false;
  clearChoices(); say(); setNav([]);
  setPrompt(quiz.prompt(item), `${quiz.noun} ${quiz.index + 1} of ${quiz.items.length}`);
  showQuizScore();
  if (quiz.onAsk) quiz.onAsk(item);
  if (!quiz.gated) openChoices();
  if (moveFocus) focusOn(ui.prompt);
  redraw();
}
// A quiz can leave its last items unscored by setting scored to a smaller number.
function quizSize() { return quiz.scored || quiz.items.length; }
function showQuizScore() {
  setScore(`Correct${quiz.firstTryOnly ? ' on the first try' : ''}: ${quiz.correct} of ${quizSize()}`);
}

// A gated quiz calls this once the reader has looked at the evidence.
function openChoices() {
  if (quiz.open || quiz.answered) return;
  quiz.open = true;
  if (quiz.fields) showFields(); else showPart(0);
}

function showPart(n) {
  const item = quiz.items[quiz.index], part = quiz.parts[n];
  if (n === 0) quiz.groups = [];
  const options = part.options(item);
  options.wide = part.wide;                 // long answers sit in two even columns
  quiz.groups.push(choiceGroup(options, (value, group) => pickPart(n, value, group), part.legend));
}

function pickPart(n, value, group) {
  if (quiz.answered || quiz.picks.length > n) return;
  const item = quiz.items[quiz.index], right = quiz.parts[n].answer(item);
  if (quiz.parts.length === 1 && value !== right && quiz.tries + 1 < quiz.attempts) {
    quiz.tries++;
    for (const b of group.buttons) if (b.choice === value) { b.attribute('disabled', ''); b.addClass('wrong'); b.html('✗ ' + b.html()); }
    say('bad', quiz.hint || 'Not yet. Try once more.');
    if (quiz.onAnswer) quiz.onAnswer(item, false, value, false);
    redraw();
    return;
  }
  quiz.picks.push(value);
  if (n + 1 < quiz.parts.length) {
    lockGroup(group, undefined, value);
    if (quiz.onPart) quiz.onPart(item, n, value);
    showPart(n + 1);
    focusOn(quiz.groups[n + 1].buttons[0]);
    redraw();
    return;
  }
  lockGroup(group, right, value);
  if (n > 0) for (let i = 0; i < n; i++) {
    const g = quiz.groups[i], r = quiz.parts[i].answer(item);
    for (const b of g.buttons) b.removeClass('on');
    lockGroup(g, r, quiz.picks[i]);
  }
  settle(quiz.picks.every((p, i) => p === quiz.parts[i].answer(item)), value);
}

function showFields() {
  const bar = createDiv('').addClass('kit-group').parent(ui.choices);
  quiz.inputs = quiz.fields.map(f => {
    const holder = createElement('label', f.label + ' ').addClass('kit-field').parent(bar);
    const input = f.options ? createSelect().parent(holder) : createInput('').parent(holder);
    if (f.options) { input.option('choose one', ''); f.options.forEach((name, i) => input.option(name, String(i))); }
    else input.attribute('autocomplete', 'off');
    if (f.unit) createSpan(f.unit).parent(holder);
    // preventDefault keeps the same key press from also clicking the Next button, which takes the focus
    input.elt.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submitFields(); } });
    return input;
  });
  quiz.submit = createButton(quiz.submitLabel || 'Check my answer').addClass('primary').parent(bar);
  quiz.submit.elt.addEventListener('click', submitFields);
}

function submitFields() {
  if (quiz.answered) return;
  const values = quiz.inputs.map(i => toNumber(i.value()));
  if (values.some(v => !Number.isFinite(v))) { say('info', quiz.fields.some(f => f.options) ? 'Fill in every box first.' : 'Type a number in every box first.'); return; }
  const item = quiz.items[quiz.index];
  quiz.typed = values;
  const ok = quiz.check(item, values);
  if (!ok && quiz.tries + 1 < quiz.attempts) {
    quiz.tries++;
    say('bad', quiz.hint);
    if (quiz.onAnswer) quiz.onAnswer(item, false, values, false);
    redraw();
    return;
  }
  for (const i of quiz.inputs) i.attribute('disabled', '');
  quiz.submit.attribute('disabled', '');
  settle(ok, values);
}

// The item is finished: score it, explain it, and offer the next one.
function settle(ok, picked) {
  const item = quiz.items[quiz.index];
  quiz.answered = true;
  if (ok && quiz.index < quizSize() && !(quiz.firstTryOnly && quiz.tries > 0)) quiz.correct++;
  if (!ok) quiz.missed.push(item);
  const verdict = quiz.judge && quiz.judge(item, quiz.picks);
  const lead = typeof quiz.rightLead === 'function' ? quiz.rightLead(item) : quiz.rightLead;
  if (verdict) say(ok ? 'good' : 'bad', verdict.lead, verdict.body);
  else if (ok) say('good', lead, quiz.why(item));
  else say('bad', quiz.wrongLead, `${quiz.answerText(item)} ${quiz.why(item)}`);
  showQuizScore();
  if (quiz.onAnswer) quiz.onAnswer(item, ok, picked, true);
  const last = quiz.index === quiz.items.length - 1;
  focusOn(setNav([{ label: last ? 'See how you did' : `Next ${quiz.noun.toLowerCase()}`,
    fn: () => { if (last) finishQuiz(); else { quiz.index++; askItem(true); } } }]));
  redraw();
}

function finishQuiz() {
  quiz.done = true;
  clearChoices();
  const n = quizSize(), met = quiz.correct >= quiz.mastery;
  setPrompt(`<strong>You got ${quiz.correct} of ${n}.</strong> ` + (met
    ? 'You met the goal for this activity.'
    : `The goal is ${quiz.mastery} of ${n}. Look over what you missed, and then have another go.`));
  say(); showQuizScore();
  const list = [];
  if (quiz.missed.length) list.push({ label: `Review ${quiz.missed.length} missed`, fn: () => reviewItem(0) });
  for (const extra of quiz.after || []) list.push(extra);
  list.push({ label: 'Start again', plain: list.length > 0, fn: () => { if (quiz.onRestart) quiz.onRestart(); startQuiz(quiz); } });
  setNav(list);
  if (quiz.onFinish) quiz.onFinish();
  focusOn(ui.prompt);
  redraw();
}

function reviewItem(k) {
  const item = quiz.missed[k], last = k === quiz.missed.length - 1;
  clearChoices();
  setPrompt(quiz.prompt(item), `Review ${k + 1} of ${quiz.missed.length}`);
  say('info', quiz.answerText(item), quiz.why(item));
  if (quiz.onReview) quiz.onReview(item);
  setNav([{ label: last ? 'Finish review' : 'Next one', fn: () => { if (last) finishQuiz(); else reviewItem(k + 1); } }]);
  focusOn(ui.prompt);
  redraw();
}

// ---------- Canvas helpers ----------

// words() and card() resync the colors too (see startFrame), because the ink functions set the real color
// behind p5's back. Without this, text drawn after Slate can come out in the wrong color.
function words(txt, x, y, o = {}) {
  noStroke();
  fill(1); fill(2);
  fill(o.color || '#1c1c28');
  textSize(o.size || 16);
  textStyle(o.bold ? BOLD : NORMAL);
  textAlign(o.align || LEFT, o.v || TOP);
  if (o.w) text(txt, x, y, o.w, o.h); else text(txt, x, y);
  textStyle(NORMAL);
}
function card(x, y, w, h, back = 'white', edge = '#9FA8DA', r = 8) {
  fill(1); fill(2); stroke(1); stroke(2);
  fill(back); stroke(edge); strokeWeight(1.5); rect(x, y, w, h, r);
}

// ---------- Slate, in the units of docs/img/slate-example.svg (viewBox 0 0 200 220) ----------

const MOUTHS = {
  smile: 'M 76 136 Q 100 164 124 136 Z',
  open: 'M 80 134 Q 100 130 120 134 Q 122 160 100 160 Q 78 160 80 134 Z',
  wide: 'M 70 128 Q 100 122 130 128 Q 134 165 100 165 Q 66 165 70 128 Z',
  oh: 'M 88 144 a 12 13 0 1 0 24 0 a 12 13 0 1 0 -24 0 Z',
  closed: 'M 80 145 Q 100 149 120 145',
  almost: 'M 80 143 Q 100 139 120 143 Q 100 152 80 143 Z',
  teeth: 'M 80 138 Q 100 132 120 138 Q 118 151 100 151 Q 82 151 80 138 Z'
};

function inkShape(c, d, fillColor, strokeColor, w) {
  const p = new Path2D(d);
  if (fillColor) { c.fillStyle = fillColor; c.fill(p); }
  if (strokeColor) { c.strokeStyle = strokeColor; c.lineWidth = w; c.stroke(p); }
}
function inkOval(c, x, y, rx, ry, fillColor, strokeColor, w) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fillColor) { c.fillStyle = fillColor; c.fill(); }
  if (strokeColor) { c.strokeStyle = strokeColor; c.lineWidth = w; c.stroke(); }
}
function inkBox(c, x, y, w, h, r, fillColor, strokeColor, sw) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fillColor) { c.fillStyle = fillColor; c.fill(); }
  if (strokeColor) { c.strokeStyle = strokeColor; c.lineWidth = sw; c.stroke(); }
}
function turn(c, degrees, x, y) { c.translate(x, y); c.rotate(degrees * Math.PI / 180); c.translate(-x, -y); }

// One arm. side is 1 for the viewer's right and -1 for the viewer's left.
function inkArm(c, o, side) {
  const angle = side > 0 ? -(o.armR || 0) : (o.armL || 0);
  const pivot = (side > 0 ? o.pivotR : o.pivotL) || [100 + side * 58, 122];
  c.save();
  turn(c, angle, pivot[0], pivot[1]);
  c.translate(100, 0); c.scale(side, 1);          // draw both arms from one shape
  inkShape(c, 'M 58 122 Q 82 130 78 158', null, o.frame || INDIGO, 9);
  if (o.fingers) {
    const n = o.fingers, tips = [];
    for (let i = 0; i < n; i++) {
      const a = (n === 3 ? 62 + i * 28 : 48 + i * 25) * Math.PI / 180;
      tips.push([78 + 16 * Math.cos(a), 162 + 16 * Math.sin(a)]);
    }
    tips.push([64, 166]);                          // the thumb
    for (const [ink, w] of [[NAVY, 9.5], [CREAM, 5]]) {
      c.strokeStyle = ink; c.lineWidth = w;
      if (ink === CREAM) inkOval(c, 78, 162, 8.5, 8.5, CREAM, NAVY, 2.5);
      c.strokeStyle = ink; c.lineWidth = w;
      for (const t of tips) { c.beginPath(); c.moveTo(78, 162); c.lineTo(t[0], t[1]); c.stroke(); }
    }
    inkOval(c, 78, 161, 6.5, 6.5, CREAM);
  } else {
    inkOval(c, 78, 162, 9, 9, CREAM, NAVY, 3);
    if (o.thumb && side > 0) inkShape(c, 'M 78 160 L 92 168', null, NAVY, 10), inkShape(c, 'M 78 160 L 92 168', null, CREAM, 5);
  }
  c.restore();
}

// Each named layer matches a group in the SVG file.
const SLATE_LAYERS = {
  legs(c, o) {
    inkShape(c, 'M 78 176 V 200 M 122 176 V 200', null, o.frame || INDIGO, 10);
    inkOval(c, 72, 204, 16, 8, ORANGE, NAVY, 3);
    inkOval(c, 128, 204, 16, 8, ORANGE, NAVY, 3);
  },
  arms(c, o) {
    if (!o.hideArmL) inkArm(c, o, -1);
    if (!o.hideArmR) inkArm(c, o, 1);
  },
  board(c, o) {
    const t = o.tall || 0;
    inkBox(c, 40, 60 - t, 120, 120 + t, 14, o.frame || INDIGO, NAVY, 3);
    inkBox(c, 52, 72 - t, 96, 96 + t, 6, CREAM, NAVY, 3);
  },
  eyes(c, o) {
    const px = o.lookX || 0, py = o.lookY || 0, open = o.eyesOpen === undefined ? 1 : o.eyesOpen;
    for (const x of [80, 120]) {
      if (open < 0.15) { inkShape(c, `M ${x - 12} 107 Q ${x} 112 ${x + 12} 107`, null, NAVY, 4); continue; }
      inkOval(c, x, 105, 12, 15 * open, '#FFFFFF', NAVY, 3);
      inkOval(c, x + (x < 100 ? 2 : -2) + px, 108 + py, 5, 5 * open, NAVY);
    }
    const lift = o.browLift || 0;
    if (o.brows === 'worried') inkShape(c, 'M 68 87 Q 80 84 90 77 M 132 87 Q 120 84 110 77', null, NAVY, 5);
    else if (o.brows) inkShape(c, `M 69 ${85 - lift} Q 80 ${78 - lift} 90 ${82 - lift} M 131 ${85 - lift} Q 120 ${78 - lift} 110 ${82 - lift}`, null, NAVY, 5);
  },
  mouth(c, o) {
    const name = o.mouth || 'smile';
    if (o.nose) inkOval(c, 100, 124, 7, 6, ORANGE, NAVY, 3);
    if (name === 'closed') { inkShape(c, MOUTHS.closed, null, NAVY, 5); return; }
    inkShape(c, MOUTHS[name] || name, NAVY);
    if (name === 'teeth') { inkBox(c, 87, 137, 26, 9, 2, '#FFFFFF', NAVY, 1.5); inkShape(c, 'M 100 137 V 146', null, NAVY, 1.5); }
  },
  clapper(c, o) {
    const t = o.tall || 0, tilt = o.clap === undefined ? -10 : o.clap, pivot = o.pivotClap || [46, 58];
    c.save();
    if (o.hingeRight) { c.translate(200, 0); c.scale(-1, 1); }
    c.translate(0, -t);
    for (let k = 0; k < (o.sticks || 1); k++) {
      c.save();
      turn(c, tilt - k * 16, pivot[0], pivot[1]);
      if (o.pivotClap) turn(c, -10, 46, 58);       // keep the resting tilt when the pivot is wrong
      c.save();
      c.beginPath(); c.roundRect(40, 40, 120, 18, 3); c.clip();
      c.fillStyle = ORANGE; c.fillRect(40, 40, 120, 18);
      inkShape(c, 'M 58 40 h 16 l -12 18 h -16 Z M 92 40 h 16 l -12 18 h -16 Z M 126 40 h 16 l -12 18 h -16 Z', CREAM);
      c.restore();
      inkBox(c, 40, 40, 120, 18, 3, null, NAVY, 3);
      c.restore();
    }
    c.restore();
  },
  hinge(c, o) { inkOval(c, o.hingeRight ? 154 : 46, 58 - (o.tall || 0), 6, 6, ORANGE, NAVY, 3); }
};
const SLATE_ORDER = ['legs', 'arms', 'board', 'eyes', 'mouth', 'clapper', 'hinge'];

// x, y is the top left of the 200 by 220 drawing, and s is its scale.
function drawSlate(o) {
  const c = drawingContext;
  c.save();
  c.translate(o.x || 0, o.y || 0);
  c.scale(o.s || 1, o.s || 1);
  if (o.breath) { c.translate(0, 212); c.scale(1, 1 + o.breath); c.translate(0, -212); }
  c.lineCap = 'round'; c.lineJoin = 'round';
  if (o.alpha !== undefined) c.globalAlpha = o.alpha;
  for (const layer of o.order || SLATE_ORDER) SLATE_LAYERS[layer](c, o);
  c.restore();
}
// <<< SLATE SIM KIT

// ---------- Slate's nine mouths ----------
// Every path has the same commands (M C C C C Z), so two mouths can be blended number by number.
// line: lip width. upper, lower: edges of the teeth. tongue: [y, half width, half height].
// bite: teeth over the lip. press: creases beside pressed lips. pucker: lips pushed out.
const NINE = {
  A: { d: 'M 80 145 C 88 145 88.95 145 100 145 C 111.05 145 112 145 120 145 C 112 145 111.05 145 100 145 C 88.95 145 88 145 80 145 Z',
    line: 6, upper: 128, lower: 172, tongue: [176, 10, 6], bite: 0, press: 1, pucker: 0 },
  B: { d: 'M 76 141 C 82.72 138.25 86.74 136 100 136 C 113.26 136 117.28 138.25 124 141 C 117.28 147.61 113.26 153 100 153 C 86.74 153 82.72 147.61 76 141 Z',
    line: 4, upper: 144.5, lower: 144.5, tongue: [176, 10, 6], bite: 0, press: 0, pucker: 0 },
  C: { d: 'M 80 142 C 84.4 138.14 88.95 135 100 135 C 111.05 135 115.6 138.14 120 142 C 115.6 149.71 111.05 156 100 156 C 88.95 156 84.4 149.71 80 142 Z',
    line: 4, upper: 128, lower: 172, tongue: [157, 12, 6.5], bite: 0, press: 0, pucker: 0 },
  D: { d: 'M 75 140 C 78.5 132.83 86.19 127 100 127 C 113.81 127 121.5 132.83 125 140 C 121.5 153.79 113.81 165 100 165 C 86.19 165 78.5 153.79 75 140 Z',
    line: 4, upper: 124, lower: 176, tongue: [166, 16, 8], bite: 0, press: 0, pucker: 0 },
  E: { d: 'M 86 145 C 86 138.92 92.27 134 100 134 C 107.73 134 114 138.92 114 145 C 114 151.08 107.73 156 100 156 C 92.27 156 86 151.08 86 145 Z',
    line: 4, upper: 128, lower: 172, tongue: [176, 10, 6], bite: 0, press: 0, pucker: 0 },
  F: { d: 'M 94 145 C 94 141.41 96.69 138.5 100 138.5 C 103.31 138.5 106 141.41 106 145 C 106 148.59 103.31 151.5 100 151.5 C 96.69 151.5 94 148.59 94 145 Z',
    line: 4, upper: 128, lower: 172, tongue: [176, 8, 6], bite: 0, press: 0, pucker: 1 },
  G: { d: 'M 77 140 C 82.98 137.25 87.3 135 100 135 C 112.7 135 117.02 137.25 123 140 C 117.02 144.96 112.7 149 100 149 C 87.3 149 82.98 144.96 77 140 Z',
    line: 4, upper: 149, lower: 172, tongue: [176, 10, 6], bite: 1, press: 0, pucker: 0 },
  H: { d: 'M 80 142 C 84 137.59 88.95 134 100 134 C 111.05 134 116 137.59 120 142 C 116 151.92 111.05 160 100 160 C 88.95 160 84 151.92 80 142 Z',
    line: 4, upper: 128, lower: 172, tongue: [153, 9, 15], bite: 0, press: 0, pucker: 0 },
  X: { d: 'M 81 141 C 86.32 145.41 89.51 149 100 149 C 110.49 149 113.68 145.41 119 141 C 113.68 145.41 110.49 149 100 149 C 89.51 149 86.32 145.41 81 141 Z',
    line: 4, upper: 128, lower: 172, tongue: [176, 10, 6], bite: 0, press: 0, pucker: 0 }
};
const mixed = (a, b, p) => a + (b - a) * p;
// A mouth on the way from shape a to shape b. p runs from 0 to 1.
function mixMouth(a, b, p) {
  const m = NINE[a], n = NINE[b], out = {};
  const target = n.d.match(/-?[\d.]+/g).map(Number);
  let i = 0;
  out.d = m.d.replace(/-?[\d.]+/g, v => mixed(Number(v), target[i++], p).toFixed(2));
  for (const k of ['line', 'upper', 'lower', 'bite', 'press', 'pucker']) out[k] = mixed(m[k], n[k], p);
  out.tongue = m.tongue.map((v, j) => mixed(v, n.tongue[j], p));
  return out;
}
function inkMouth(c, m) {
  if (m.pucker) { inkShape(c, m.d, null, NAVY, 18 * m.pucker); inkShape(c, m.d, null, '#F08A78', 12.5 * m.pucker); }
  inkShape(c, m.d, NAVY);
  c.save();
  c.clip(new Path2D(m.d));                       // the lips hide whatever is behind them
  inkOval(c, 100, m.tongue[0], m.tongue[1], m.tongue[2], '#F08A78');
  inkBox(c, 66, 110, 68, m.upper - 110, 0, '#FFFFFF', NAVY, 1.6);
  inkBox(c, 66, m.lower, 68, 40, 0, '#FFFFFF', NAVY, 1.6);
  c.restore();
  inkShape(c, m.d, null, NAVY, m.line);
  if (m.bite > 0.1) for (const x of [87.5, 100]) inkBox(c, x, 138, 12.5, 16 * m.bite, 3, '#FFFFFF', NAVY, 2.2);
  if (m.press > 0) {
    c.globalAlpha = m.press;
    inkShape(c, 'M 72 139 Q 68 145 72 151 M 128 139 Q 132 145 128 151', null, NAVY, 3);
    c.globalAlpha = 1;
  }
}
SLATE_LAYERS.mouth = (c, o) => inkMouth(c, o.mouth);
const CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;   // switch shapes without gliding

// Where the mouth is at time t, in milliseconds. Each key is a shape and the time that it must arrive.
function mouthAt(keys, t, move = 75) {
  const i = Math.max(0, keys.findLastIndex(k => k.at <= t));
  const now = keys[i], next = keys[i + 1];
  if (!next || CALM) return { from: now.shape, to: now.shape, p: 0 };
  const gap = next.at - now.at;
  const span = Math.max(1, Math.min(move, now.shape === 'A' ? gap - 35 : gap * 0.7));   // keep closed lips closed
  return { from: now.shape, to: next.shape, p: Math.max(0, (t - (next.at - span)) / span) };
}
function mouthNow(keys, t, move) { const m = mouthAt(keys, t, move); return mixMouth(m.from, m.to, m.p); }

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, drawHeight);
  canvas.parent(document.querySelector('main'));
  buildPage(canvas, 'The Mouth Mechanic', 'What is wrong with this mouth?',
    'Slate stands above a timeline. The top row shows the sounds of part of a line, and the row below shows the mouth shape at each moment. The same times are listed as text. After you answer, a repaired Slate and a repaired row appear.');
  ui.note.html('Synthetic timelines. The rules: lead by 60 ms, hold each shape for 70 ms, and close for silences of 180 ms or more. An open mouth on M, B, or P is a lip closure fault. A rule can be the answer more than once.');
  startQuiz({
    items: CASES, noun: 'Case', mastery: 5, attempts: 2, firstTryOnly: true,
    prompt: c => `${c.only ? 'The whole clip is' : 'Part of the line:'} <strong>"${c.part}${c.only ? '.' : ''}"</strong><div style="font-size:15px;margin-top:3px">Sounds start (ms): ${c.sounds.map(([p, t]) => `${p === '-' ? 'silence' : p} ${t}`).join(', ')}, voice stops ${c.end}.<br>Mouth keys arrive (ms): ${c.keys.map(([t, s]) => `${s} ${t}`).join(', ')}.</div>`,
    parts: [{ options: () => RULES.slice(), answer: c => c.answer, wide: true }],
    hint: 'Not that one. Check each key against its sound: the shape, the time, and how long it stays.',
    rightLead: c => `${c.short}.`, wrongLead: 'Not this time.',
    answerText: c => `The broken rule is ${c.short.toLowerCase()}.`, why: c => `${c.found} ${c.repair}`,
    onAsk: c => open(c, false),
    onAnswer: (c, ok, picked, done) => { if (done) open(c, true); },
    onReview: c => open(c, true),
    onFinish: () => { halt(); item = null; ui.tools.html(''); }
  });
}

function halt() { if (motion) stopMotion(); if (player) player.html(PLAY); }
const PLAY = 'Play at quarter speed';
function open(c, repaired) {
  halt();
  item = c; solved = repaired; clock = 0;
  ui.tools.html('');
  player = toolButton(PLAY, () => {
    if (motion) { clock = nowMs(); halt(); sync(); return; }
    from = clock >= item.length ? 0 : clock;
    player.html('Stop');
    playMotion((item.length - from) * SLOW / 1000, () => { clock = item.length; player.html(PLAY); sync(); });
  }, true);
  toolButton('Step', () => {
    if (motion) clock = nowMs();
    halt();
    const stops = [...new Set([...item.sounds.map(s => s[1]), item.end, ...item.keys.map(k => k[0]), ...(solved ? item.fixed.map(k => k[0]) : []), item.length])].sort((a, b) => a - b);
    clock = stops.find(t => t > clock + 0.5) || 0;
    sync();
  });
  slider = toolSlider('Time', 0, c.length, 0, 10, ' ms', v => { halt(); clock = Number(v); });
  slider.style('width', '140px');
  redraw();
}
function nowMs() { return motion ? Math.min(item.length, from + motionTime() * 1000 / SLOW) : clock; }
function sync() { slider.value(clock); slider.refresh(); redraw(); }

function draw() {
  startFrame();
  const s = 0.76, mid = canvasWidth / 2;
  if (!item) { drawSlate({ x: mid - 100, y: 50, mouth: NINE.X, brows: true }); endFrame(); return; }
  const t = nowMs(), ax = mid - Math.min(190, canvasWidth / 4) , bx = mid + Math.min(190, canvasWidth / 4);
  drawSlate({ x: ax - 100 * s, y: 18, s, mouth: mouthNow(withRest(item.keys), t, GLIDE), brows: solved ? 'worried' : true });
  words('This mouth', ax, 4, { align: CENTER, bold: true, size: 15, color: solved ? BAD : NAVY });
  words('Repaired', bx, 4, { align: CENTER, bold: true, size: 15, color: solved ? GOOD : '#4a4f6a' });
  if (solved) drawSlate({ x: bx - 100 * s, y: 18, s, mouth: mouthNow(withRest(item.fixed), t, GLIDE), brows: true });
  else {
    noFill(); stroke('#9FA8DA'); strokeWeight(2); drawingContext.setLineDash([6, 6]); rect(bx - 66, 44, 132, 118, 12); drawingContext.setLineDash([]);
    words('Name the rule first', bx - 60, 84, { w: 120, align: CENTER, size: 15, color: '#4a4f6a' });
  }

  // the timeline
  const x0 = 12, w = canvasWidth - 24, px = v => x0 + w * v / item.length;
  const sound = t >= item.end ? '-' : (item.sounds.findLast(q => q[1] <= t) || ['-'])[0], shape = (item.keys.findLast(k => k[0] <= t) || [0, 'X'])[1];
  words(`${Math.round(t)} ms: ${sound === '-' ? 'no voice' : `the voice says ${sound}`}, the mouth shows ${shape}`, mid, 189, { align: CENTER, size: 15, bold: true, color: NAVY });
  const blocks = item.sounds.map(([p, a], i) => [p, a, i + 1 < item.sounds.length ? item.sounds[i + 1][1] : item.end]);
  blocks.unshift(['-', 0, item.sounds[0][1]]); blocks.push(['-', item.end, item.length]);
  strip(blocks, 230, px, (p, on) => p === '-' ? '#E4E6F0' : on ? '#FFCC80' : '#FFF3DC', t, true);
  strip(spans(item.keys), 262, px, (k, on) => on ? '#9FA8DA' : '#DDE1F5', t);
  if (solved) strip(spans(item.fixed), 290, px, (k, on) => on ? '#8FCB99' : '#E3F4E5', t);
  else { noFill(); stroke('#9FA8DA'); strokeWeight(1.5); rect(x0, 290, w, 24, 4); words('Repaired mouth', x0 + 8, 295, { size: 14, color: '#4a4f6a' }); }
  // a light tick every 100 ms, so that the lead can be read by eye
  for (let v = 0; v <= item.length; v += 100) { stroke('#7A80A5'); strokeWeight(1); line(px(v), 256, px(v), 261); }
  stroke(BAD); strokeWeight(2.5); line(px(t), 226, px(t), 318);
  endFrame();
}
function spans(keys) {
  const all = [[0, 'X'], ...keys];
  return all.map(([at, s], i) => [s, at, i + 1 < all.length ? all[i + 1][0] : item.length]);
}
// One row of blocks. A name that does not fit its block goes above it.
function strip(blocks, y, px, color, t, lift) {
  let up = 0;
  for (const [name, a, b] of blocks) {
    const x = px(a), w = px(b) - x, mid = x + w / 2, silence = name === '-';
    fill(color(name, t >= a && t < b)); stroke(NAVY); strokeWeight(1.2); rect(x, y, w, 24, 3);
    textSize(14); textStyle(BOLD);
    const label = silence ? (w > 52 ? 'silence' : '') : name, fits = textWidth(label) + 1 <= w;
    if (fits || !lift) words(label, mid, y + 5, { align: CENTER, size: 14, bold: !silence, color: silence ? '#4a4f6a' : NAVY });
    else { words(label, mid + (up++ % 2 ? 7 : -7), y - 17, { align: CENTER, size: 14, bold: true, color: NAVY }); }
  }
}
