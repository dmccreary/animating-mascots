// The Whole Show, in Order
// CANVAS_HEIGHT: 876
// Arrange twelve workflow steps so that each one has what it needs, and then sort them into two groups.

let drawHeight = 424;
const MASCOT = 'Once per mascot', CLIP = 'Once per clip';
const STEPS = [
  { name: 'Prepare poses and choose the master', needs: [], group: MASCOT, why: 'Everything is drawn from it.' },
  { name: 'Generate a reference clip', needs: [0], group: MASCOT, why: 'The clip starts from the master drawing.' },
  { name: 'Separate the parts', needs: [0], group: MASCOT, why: 'You cut up the drawing that you chose.' },
  { name: 'Vectorize the parts', needs: [2], group: MASCOT, why: 'Each part becomes a named shape.' },
  { name: 'Rig the parts', needs: [3], group: MASCOT, why: 'Pivots need parts to turn.' },
  { name: 'Draw mouths and gestures', needs: [1, 3], group: MASCOT, why: 'They are traced to match the reference and the art.' },
  { name: 'Write the script', needs: [], group: CLIP, why: 'Words come before sound.' },
  { name: 'Synthesize the voice', needs: [6], group: CLIP, why: 'The model needs something to say.' },
  { name: 'Align the sounds', needs: [7], group: CLIP, why: 'You can only measure sound that exists.' },
  { name: 'Animate from the times', needs: [8, 4, 5], group: CLIP, why: 'It joins the character with the timing.' },
  { name: 'Embed it, or render it', needs: [9], group: CLIP, why: 'It delivers a finished performance.' },
  { name: 'Check quality and learning', needs: [10], group: CLIP, why: 'You check what readers will really see.' }
];
const CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// The seeded random function from Chapter 9. Seed 20 gives everyone the same starting order.
function rng(seed) {
  return function () {
    let t = (seed += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function startOrder() {
  const random = rng(20), a = STEPS.map((s, i) => i);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
let order, stage, chosen, marks, checks, groups, right, menu, upButton, downButton, drag = null, player;   // chosen is a step
const ROW = 34, EDGE = 10;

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

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, drawHeight);
  canvas.parent(document.querySelector('main'));
  buildPage(canvas, 'The Whole Show, in Order', 'What has to happen first?',
    'Twelve cards in a column, one for each step of the workflow. After a check, lines join each step that comes too early to the step that it needs. The Step menu and the buttons below do everything that the cards do.');
  canvas.elt.style.cursor = 'pointer';
  restart();
}

function restart() {
  if (motion) stopMotion();
  stage = 'order'; order = startOrder(); chosen = null; marks = []; checks = 0; groups = {}; right = 0;
  setQuestion('What has to happen first?');
  ui.tools.html(''); clearChoices(); say();
  menu = createSelect().parent(createElement('label', 'Step ').parent(ui.tools));
  menu.option('choose a step', '');
  shuffled(STEPS.map((s, i) => i)).forEach(i => menu.option(STEPS[i].name, String(i)));
  menu.style('max-width', '290px');
  menu.changed(() => { chosen = menu.value() === '' ? null : Number(menu.value()); refresh(); });
  upButton = toolButton('Move up', () => nudge(-1));
  downButton = toolButton('Move down', () => nudge(1));
  setPrompt('Put the steps in an order that works. Drag a card, or select it and then select the place where it should go. Several orders are correct.');
  setScore('Checks used: 0');
  ui.note.html('In this activity, the optional reference clip is used.');
  setNav([{ label: 'Check the order', fn: checkOrder }]);
  refresh();
}
function refresh() {
  if (stage === 'order') {
    const at = order.indexOf(chosen);
    menu.selected(chosen === null ? '' : String(chosen));
    for (const [b, off] of [[upButton, at < 1], [downButton, at < 0 || at === 11]]) if (off) b.attribute('disabled', ''); else b.removeAttribute('disabled');
  }
  redraw();
}
function place(step, to) {
  order.splice(order.indexOf(step), 1);
  order.splice(to, 0, step);
  marks = marks.filter(([need, s]) => order.indexOf(need) > order.indexOf(s));   // a repaired line goes away
  say();
}
function nudge(by) {
  const to = order.indexOf(chosen) + by;
  if (chosen === null || to < 0 || to > 11) return;
  place(chosen, to);
  say('info', `${STEPS[chosen].name}:`, `now in place ${to + 1} of 12.`);
  refresh();
}
const broken = () => order.flatMap(s => STEPS[s].needs.filter(n => order.indexOf(n) > order.indexOf(s)).map(n => [n, s]));

function checkOrder() {
  marks = broken(); checks++; chosen = null;
  setScore(`Checks used: ${checks}`);
  if (marks.length) {
    const first = marks.slice(0, 3), early = new Set(marks.map(m => m[1])).size;
    say('bad', `${early} step${early > 1 ? 's come' : ' comes'} too early.`, first.map(([n, s]) => `<br>✗ <strong>${STEPS[s].name}</strong> comes before "${STEPS[n].name}." ${STEPS[s].why}`).join('')
      + (marks.length > 3 ? '<br>Repair these first, and then check again.' : ''));
  } else {
    say('good', 'Every step has what it needs.', `You found an order that works in ${checks} check${checks > 1 ? 's' : ''}. Other orders work too.`);
    ui.tools.html('');
    setPrompt('The order works. Next, decide which steps are done once for a mascot, and which are done again for every clip.');
    focusOn(setNav([{ label: 'Sort the steps', fn: startSort }]));
    stage = 'solved';
  }
  refresh();
}
// ---------- Part 2: the two groups ----------

function startSort() {
  stage = 'sort'; say(); groups = {}; chosen = order[0];
  setQuestion('What do you never have to do again?');
  sortChoices();
  focusOn(ui.prompt);
}
function sortChoices() {
  const done = Object.keys(groups).length;
  clearChoices();
  setPrompt(`Your next clip uses the same mascot. How often is this step done?<br><strong>${STEPS[chosen].name}</strong>`, `Step ${order.indexOf(chosen) + 1} of 12`);
  setScore(`Sorted: ${done} of 12`);
  ui.note.html('Select a card to change its group. You have one attempt, so check when all twelve are sorted.');
  const group = choiceGroup([MASCOT, CLIP], value => {
    groups[chosen] = value;
    const next = order.find(s => !groups[s]);
    if (next !== undefined) chosen = next;
    sortChoices();
    if (next === undefined) focusOn(ui.buttons.elt.querySelector('button') && { elt: ui.buttons.elt.querySelector('button') });
    else for (const b of ui.choices.elt.querySelectorAll('button')) if (b.textContent === value) b.focus({ preventScroll: true });
  });
  for (const b of group.buttons) if (b.choice === groups[chosen]) { b.addClass('on'); b.attribute('aria-pressed', 'true'); }
  const nav = order.indexOf(chosen), list = [];
  if (done === 12) list.push({ label: 'Check the groups', fn: checkGroups });
  if (nav > 0) list.push({ label: 'Previous step', plain: true, fn: () => { chosen = order[nav - 1]; sortChoices(); } });
  if (nav < 11) list.push({ label: 'Next step', plain: true, fn: () => { chosen = order[nav + 1]; sortChoices(); } });
  setNav(list);
  redraw();
}
function checkGroups() {
  stage = 'done'; chosen = null; clearChoices();
  const missed = order.filter(s => groups[s] !== STEPS[s].group);
  right = 12 - missed.length;
  setQuestion('How much work is the second clip?');
  setScore(`Sorted correctly: ${right} of 12`);
  setPrompt(right >= 11 ? '<strong>You met the goal for this activity.</strong> Now run the show for three clips.' : `<strong>You sorted ${right} of 12 correctly.</strong> The goal is 11. The character is built once. The words, the voice, and everything timed to them are new for each clip.`);
  say(missed.length ? 'bad' : 'good', missed.length ? 'Look at these again.' : 'All twelve are right.', missed.length
    ? `${[MASCOT, CLIP].map(g => { const l = missed.filter(s => STEPS[s].group === g); return l.length ? `<br>${g}: ${l.map(s => STEPS[s].name.toLowerCase()).join('; ')}.` : ''; }).join('')}`
    : 'Six steps are done once per mascot, and six are done again for each clip.');
  ui.note.html('');
  player = playButton('Run the show', () => SHOW.length * 0.45, null, stopped => { setScore(`Sorted correctly: ${right} of 12`); if (!stopped) say('good', "That's a wrap!", 'Three clips took 12 + 6 + 6 = 24 steps. If everything were repeated, they would take 36.'); });
  focusOn(player);
  setNav([{ label: 'Start again', plain: true, fn: () => { restart(); focusOn(ui.prompt); } }]);
  redraw();
}
// The show: every step for clip 1, and then only the clip steps for clips 2 and 3
let SHOW = [1, 2, 3].flatMap(clip => Array.from({ length: clip === 1 ? 12 : 6 }, (_, k) => ({ clip, k })));
function showAt(i) {
  const { clip, k } = SHOW[i];
  return { clip, step: clip === 1 ? order[k] : order.filter(s => STEPS[s].group === CLIP)[k] };
}

// ---------- Mouse and touch. The menu and buttons do the same with the keyboard. ----------

const rowAt = y => Math.max(0, Math.min(11, Math.floor((y - EDGE) / ROW)));
const onCards = () => mouseX > 0 && mouseX < cardWidth() + 14 && mouseY > EDGE && mouseY < EDGE + 12 * ROW;
const cardWidth = () => Math.min(334, canvasWidth - 82);
const onCanvas = e => e && e.target && e.target.tagName === 'CANVAS';
function mousePressed(e) {
  if (!onCanvas(e) || !onCards() || motion) return;
  const step = order[rowAt(mouseY)];
  if (stage === 'sort') { chosen = step; sortChoices(); return; }
  if (stage !== 'order') return;
  drag = { step, from: mouseY, held: chosen, moved: false };
}
function mouseDragged() {
  if (!drag) return;
  if (Math.abs(mouseY - drag.from) > 6) drag.moved = true;
  if (drag.moved) { chosen = drag.step; const to = rowAt(mouseY); if (to !== order.indexOf(chosen)) place(chosen, to); refresh(); }
}
function mouseReleased() {
  if (!drag) return;
  const { step, held, moved } = drag;
  drag = null;
  if (!moved) {
    if (held !== null && held !== step) { place(held, order.indexOf(step)); chosen = null; say('info', `${STEPS[held].name}:`, `now in place ${order.indexOf(held) + 1} of 12.`); }
    else chosen = held === step ? null : step;
  } else chosen = null;
  refresh();
}

function draw() {
  startFrame();
  const w = cardWidth(), wide = canvasWidth >= 600, x = 10, right = x + w;
  const n = motion ? Math.min(SHOW.length - 1, Math.floor(motionTime() / 0.45)) : -1, live = n >= 0 ? showAt(n) : null;
  order.forEach((s, i) => {
    const y = EDGE + i * ROW, early = marks.some(m => m[1] === s), needed = marks.some(m => m[0] === s), mine = groups[s], step = STEPS[s];
    const wrong = stage === 'done' && mine !== step.group;
    const lit = live && live.step === s;
    card(x, y, w, ROW - 5, lit ? '#FFB74D' : s === chosen ? '#FFE0B2' : early ? '#FDE7E4' : 'white', s === chosen || lit ? NAVY : early ? BAD : needed ? INDIGO : '#9FA8DA', 6);
    words(String(i + 1), x + 22, y + 7, { size: 14, align: RIGHT, bold: true, color: '#4a4f6a' });
    words((early ? '✗ ' : stage === 'solved' ? '✓ ' : '') + step.name, x + 29, y + 7, { size: 14, bold: true, color: early ? '#7a1712' : NAVY });
    if ((stage === 'sort' && mine) || stage === 'done') {
      const g = stage === 'done' ? step.group : mine;
      card(right + 5, y + 1, 62, ROW - 7, g === MASCOT ? '#E8EAF6' : '#FFF3DC', wrong ? BAD : g === MASCOT ? INDIGO : '#C77700', 5);
      words(g === MASCOT ? 'mascot' : 'clip', right + 36, y + 7, { size: 14, bold: true, align: CENTER, color: wrong ? BAD : '#1c1c28' });
      if (wrong && wide) words('✗ you chose the other group', right + 74, y + 7, { size: 14, color: BAD });
    }
  });
  // a line for each broken need, from the step that comes too early to the one that it needs
  const room = wide ? 190 : 58;
  marks.forEach(([need, s], i) => {
    const a = EDGE + order.indexOf(s) * ROW + ROW / 2 - 3, b = EDGE + order.indexOf(need) * ROW + ROW / 2 - 3, out = right + 14 + (room - 14) * (i + 1) / marks.length;
    noFill(); stroke(BAD); strokeWeight(2);
    bezier(right + 2, a, out + 6, a, out + 6, b, right + 8, b);
    fill(BAD); noStroke(); triangle(right + 1, b, right + 10, b - 5, right + 10, b + 5);
  });
  // Slate watches from the wings
  if (wide && stage !== 'done' || motion && wide) {
    const sx = canvasWidth - 200, talk = live && !CALM;
    drawSlate({ x: sx, y: 150, s: 0.9, fingers: 3, lookX: -3, brows: marks.length ? 'worried' : 'neutral', mouth: talk && n % 2 ? 'open' : 'smile',
      armR: live ? (CALM ? 100 : 100 + 15 * Math.sin(motionTime() * 6)) : 0, clap: talk ? (motionTime() / 0.45 % 1 < 0.2 ? 0 : -18) : undefined });
  }
  if (live) {
    const cx = canvasWidth - 110;
    if (wide) { words(`Clip ${live.clip} of 3`, cx, 50, { size: 24, bold: true, align: CENTER, color: NAVY }); words(`Steps so far: ${n + 1}`, cx, 84, { size: 17, align: CENTER }); }
    else if (ui.score.html() !== `Clip ${live.clip} of 3, step ${n + 1}`) setScore(`Clip ${live.clip} of 3, step ${n + 1}`);
  }
  endFrame();
}
