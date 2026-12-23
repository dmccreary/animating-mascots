// You Are the Aligner
// CANVAS_HEIGHT: 848
// Place six word starts on the waveform of a real recording, and compare them with the model's own times.

let drawHeight = 252;
const WORDS = [
  { text: 'Move', ref: 223, clue: 'The first rise from silence.' },
  { text: 'the', ref: 423, clue: 'A short bump, over in about 60 ms.' },
  { text: 'pivot', ref: 523, clue: 'A dip for the closed lips of p, and then a burst.' },
  { text: 'to', ref: 848, clue: 'A tiny gap before the t. The model time sits just after the t.' },
  { text: 'the', ref: 923, clue: 'Runs into the next word.' },
  { text: 'shoulder', ref: 1048, clue: 'A low fuzzy band for sh. The model time sits near the end of the band.' }
];
const LENGTH = 2075, FROM = 248, TO = 1490, GOAL = 40, STEP = 5;      // milliseconds
// The aligner is not told about "to", so the words around the gap cover its sound.
const WRONG = [['Move', 223, 423], ['the', 423, 523], ['pivot', 523, 923], ['the', 923, 1048], ['shoulder', 1048, 1490]];
// Loudness of pivot.mp3 every 5 ms, as a percentage of the loudest moment. Voice: Kokoro am_puck.
const LOUD = [
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 4, 8, 14, 19, 23, 31, 34, 35, 43, 44, 42,
  51, 50, 48, 56, 55, 50, 58, 61, 54, 53, 53, 46, 39, 38, 33, 25, 25, 24, 20, 21, 20, 17, 18, 17, 17, 17, 18, 22, 31, 45,
  54, 62, 73, 68, 48, 33, 27, 19, 14, 10, 5, 3, 2, 1, 1, 1, 1, 4, 18, 29, 29, 23, 31, 46, 51, 57, 72, 75, 73, 77,
  82, 84, 80, 78, 91, 100, 94, 82, 75, 70, 58, 40, 32, 30, 26, 24, 26, 24, 23, 28, 28, 31, 41, 45, 50, 62, 66, 62, 62, 56,
  50, 47, 40, 33, 26, 19, 12, 7, 5, 3, 2, 2, 2, 2, 2, 3, 7, 13, 18, 21, 20, 17, 13, 10, 7, 8, 16, 24, 25, 25,
  23, 21, 22, 21, 21, 21, 22, 24, 25, 30, 32, 35, 35, 33, 31, 28, 25, 21, 17, 16, 16, 16, 17, 18, 18, 18, 18, 18, 17, 17,
  17, 17, 17, 17, 17, 18, 16, 13, 10, 9, 15, 31, 41, 43, 48, 46, 40, 41, 44, 46, 45, 43, 40, 38, 37, 38, 37, 35, 35, 36,
  36, 37, 36, 33, 31, 28, 26, 23, 19, 16, 13, 12, 11, 9, 7, 8, 10, 11, 18, 23, 25, 27, 24, 22, 26, 22, 24, 27, 23, 23,
  23, 20, 27, 28, 18, 16, 21, 15, 16, 22, 16, 10, 17, 18, 12, 4, 5, 8, 9, 6, 5, 6, 7, 8, 8, 7, 4, 2, 2, 1,
  1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0
];
const CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let marks, chosen, sent, met, stage, reveal, slider, picks, player, muted = false, dragging = -1;
let sound = null, recording = null, source = null, playFrom = 0;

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
  buildPage(canvas, 'You Are the Aligner', 'Where does each word really begin?',
    'A waveform from 0 to 2075 milliseconds. Sound starts near 245 and fades out near 1480. It is almost silent near 500, 790, and 1090. Six markers, one for each word, start evenly spaced.');
  const at = e => { const r = canvas.elt.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  canvas.elt.addEventListener('pointerdown', e => {
    if (stage !== 1 || sent === 2) return;
    const [x, y] = at(e);
    // a marker's name flag wins over the lines, and otherwise the nearest line is taken
    let best = -1, near = 26;
    marks.forEach((m, i) => { const f = flag(i), d = x > f.x - 4 && x < f.x + f.w + 4 && y > f.y - 4 && y < f.y + 22 ? 0 : Math.abs(x - px(m)); if (d < near) { near = d; best = i; } });
    if (best < 0) return;
    dragging = best; canvas.elt.setPointerCapture(e.pointerId); choose(best);
  });
  canvas.elt.addEventListener('pointermove', e => { if (dragging >= 0) place(dragging, Math.round((at(e)[0] - 14) / (canvasWidth - 28) * LENGTH / STEP) * STEP); });
  for (const n of ['pointerup', 'pointercancel']) canvas.elt.addEventListener(n, () => { dragging = -1; });
  begin();
}

function begin() {
  if (motion) stopMotion();
  hush();
  stage = 1; sent = 0; met = false; reveal = false; chosen = 0;
  marks = WORDS.map((w, i) => Math.round((FROM + i * (TO - FROM) / 6) / STEP) * STEP);
  ui.tools.html(''); clearChoices(); say();
  setQuestion('Where does each word really begin?');
  setPrompt(`Place a marker where each word starts: <strong>"Move the pivot to the shoulder."</strong> Drag the markers, or choose a word and use the slider.`);
  player = playButton('Play the clip', () => (LENGTH - playFrom) / 1000, () => { playFrom = 0; startSound(); }, finished);
  toolButton('Play from this marker', () => { if (motion) stopMotion(); hush(); playFrom = marks[chosen]; startSound(); player.html('Stop'); playMotion((LENGTH - playFrom) / 1000, () => finished()); });
  toolCheckbox('Mute', muted, on => { muted = on; if (on) hush(); });
  picks = choiceGroup(WORDS.map((w, i) => ({ label: w.text, value: i })), choose, 'Marker to move');
  const holder = createElement('label', '').addClass('kit-field').parent(picks.bar);
  const shown = createSpan('').parent(holder);
  slider = createSlider(0, LENGTH, marks[0], STEP).parent(holder);
  slider.refresh = () => shown.html(`starts at ${marks[chosen]} ms`);
  slider.input(() => place(chosen, slider.value()));
  ui.note.html('Voice: Kokoro am_puck, an AI voice. The comparison uses <strong>model times</strong>: the times that Kokoro reports, plus 48 ms. They are not ground truth.');
  choose(0); status();
  setNav([{ label: 'Submit my markers', fn: submitMarks }]);
}
function finished() { hush(); player.html('Play the clip'); }
function status() { setScore(`Submissions: ${sent} of 2`); }

function choose(i) {
  chosen = i;
  picks.buttons.forEach((b, k) => { b.attribute('aria-pressed', String(k === i)); if (k === i) b.addClass('on'); else b.removeClass('on'); });
  slider.value(marks[i]); slider.refresh();
  slider.attribute('aria-label', `Start of word ${i + 1}, ${WORDS[i].text}, in milliseconds`);
  redraw();
}
// Markers stay in order: each one stops next to its neighbors.
function place(i, v) {
  const low = i ? marks[i - 1] + STEP : 0, high = i < 5 ? marks[i + 1] - STEP : LENGTH;
  marks[i] = Math.max(low, Math.min(high, v));
  slider.value(marks[i]); slider.refresh();
  redraw();
}

function submitMarks() {
  sent++;
  const off = WORDS.map((w, i) => Math.abs(marks[i] - w.ref)), mean = off.reduce((a, b) => a + b, 0) / 6, worst = off.indexOf(Math.max(...off));
  const ok = mean <= GOAL;
  met = met || ok;
  const name = i => `${WORDS[i].text}${WORDS[i].text === 'the' ? (i === 1 ? ' (first)' : ' (second)') : ''}`;
  const rows = WORDS.map((w, i) => `<br><strong>${name(i)}</strong>: off by ${off[i]} ms. ${w.clue}`).join('');
  say(ok ? 'good' : 'bad', `Mean error: ${mean.toFixed(1)} ms.`, `${ok ? 'You met the goal of 40 ms or less.' : 'The goal is 40 ms or less.'} The largest error is on "${name(worst)}".${rows}`);
  status();
  if (sent === 2) showTimes();
  else setNav([{ label: 'Submit again', fn: submitMarks }, { label: 'Keep these and see the model times', plain: true, fn: showTimes }]);
  redraw();
}
function showTimes() {
  sent = 2; reveal = true; status();
  clearChoices();
  ui.tools.elt.children[1].hidden = true;       // no marker is chosen now
  setPrompt('Your markers are the solid lines, and the model times are dashed. Where the model disagrees with the sound, trust the sound: a timestamp is a measurement, not a fact.');
  focusOn(setNav([{ label: 'Try the wrong script', fn: wrongRound }]));
  redraw();
}

function wrongRound() {
  if (motion) stopMotion();
  hush();
  stage = 2; reveal = false;
  ui.tools.html(''); clearChoices(); say();
  setQuestion('Would the aligner notice?');
  setPrompt('The voice still says "Move the pivot <strong>to</strong> the shoulder." The script you hand over now says <strong>"Move the pivot the shoulder."</strong> What will a forced aligner do?', 'One more round');
  setScore(met ? '✓ Goal met' : 'Goal not met yet');
  const g = choiceGroup(['Report a missing word', 'Leave a gap where "to" was spoken', 'Stretch the words it has over the gap'], value => {
    const right = 'Stretch the words it has over the gap', ok = value === right;
    lockGroup(g, right, value);
    reveal = true;
    say(ok ? 'good' : 'bad', ok ? 'Yes, and with total confidence.' : 'It never complains.',
      'It must use every word you gave it and no others. Here, "pivot" stretches from 325 ms to 400 ms to cover the sound of "to". An aligner says when, and never says whether the words are right.');
    focusOn(setNav([{ label: 'Start again', fn: begin }]));
    redraw();
  });
  ui.note.html('The stretched times are illustrative. They were worked out by hand from the model times and are not the output of an aligner.');
  setNav([]);
  focusOn(ui.prompt);
  redraw();
}

// ---------- Sound: made ready on the first press, and optional ----------

function hush() { if (source) { try { source.stop(); } catch (e) { /* it had already ended */ } source = null; } }
async function startSound() {
  if (muted) return;
  const from = playFrom;
  try {
    sound = sound || new AudioContext();
    sound.resume();
    if (!recording) {
      recording = await sound.decodeAudioData(await (await fetch('pivot.mp3')).arrayBuffer());
      if (!motion || muted || playFrom !== from) return;
    }
    hush();
    source = sound.createBufferSource();
    source.buffer = recording; source.connect(sound.destination);
    const late = motion ? motionTime() : 0;            // loading took this long the first time
    source.start(0, from / 1000 + late);
  } catch (e) { recording = null; say('info', 'The sound is not available here.', 'The moving line still shows the time, and the waveform has all you need.'); }
}

// ---------- Drawing ----------

function px(ms) { return 14 + (canvasWidth - 28) * ms / LENGTH; }
// The name flag of a marker. Three rows keep neighbors apart.
function flag(i) {
  textSize(15); textStyle(BOLD);
  const w = textWidth(WORDS[i].text) + 12;
  return { x: Math.max(2, Math.min(canvasWidth - w - 2, px(marks[i]) - 4)), y: 6 + (i % 3) * 25, w };
}

function draw() {
  startFrame();
  const top = 84, h = 130, mid = top + h / 2;
  card(14, top, canvasWidth - 28, h, 'white', NAVY, 0);
  noStroke(); fill('#7986CB');
  beginShape();
  LOUD.forEach((v, i) => vertex(px(i * 5), mid - v * 0.6 - 0.5));
  for (let i = LOUD.length - 1; i >= 0; i--) vertex(px(i * 5), mid + LOUD[i] * 0.6 + 0.5);
  endShape(CLOSE);
  const step = canvasWidth < 560 ? 400 : 200;
  for (let v = 0; v <= 2000; v += step) {
    stroke(NAVY); strokeWeight(1); line(px(v), top + h, px(v), top + h + 5);
    words(v === 2000 ? '2000 ms' : String(v), v === 2000 ? canvasWidth - 14 : px(v), top + h + 8, { size: 14, align: v === 0 ? LEFT : v === 2000 ? RIGHT : CENTER });
  }
  if (stage === 1) {
    if (reveal) {
      stroke('#1c1c28'); strokeWeight(2); drawingContext.setLineDash([6, 4]);
      for (const w of WORDS) line(px(w.ref), top, px(w.ref), top + h);
      drawingContext.setLineDash([]);
    }
    const order = [0, 1, 2, 3, 4, 5].filter(i => i !== chosen).concat(chosen);
    for (const i of order) {
      const f = flag(i), on = i === chosen && !reveal, x = px(marks[i]);
      stroke(on ? BAD : '#A84300'); strokeWeight(on ? 3.5 : 2.5); line(x, f.y + 11, x, top + h);
    }
    for (const i of order) {
      const f = flag(i), on = i === chosen && !reveal;
      fill(on ? '#FFE0B2' : 'white'); stroke(on ? BAD : '#A84300'); strokeWeight(on ? 2.5 : 1.5); rect(f.x, f.y, f.w, 21, 4);
      words(WORDS[i].text, f.x + 6, f.y + 3, { size: 15, bold: true, color: NAVY });
    }
  } else {
    const names = reveal ? WRONG : [];
    words(reveal ? 'Wrong script: five words cover all the speech' : 'The same recording, and a script with a word missing', 14, 8, { size: 15, bold: true, color: NAVY });
    names.forEach(([t, a, b], i) => {
      fill(t === 'pivot' ? '#FFCC80' : 'white'); stroke(NAVY); strokeWeight(1.5); rect(px(a), 54, px(b) - px(a), 26, 3);
      textSize(14); textStyle(BOLD);
      const fits = textWidth(t) + 4 < px(b) - px(a);
      words(t, fits || i ? (px(a) + px(b)) / 2 : px(b) - 5, fits ? 60 : 35, { size: 14, bold: true, color: NAVY, align: fits || i ? CENTER : RIGHT });
    });
    if (reveal) {
      noFill(); stroke(BAD); strokeWeight(2.5); rect(px(810), top + 6, px(923) - px(810), h - 12, 4);
      words('"to" is spoken here', px(923) + 6, top + 6, { size: 14, bold: true, color: BAD });
    }
  }
  if (motion) {
    let t = playFrom + motionTime() * 1000;
    if (CALM) t = Math.floor(t / 100) * 100;
    stroke(NAVY); strokeWeight(3); line(px(t), top, px(t), top + h);
    words(`${Math.round(t)} ms`, 20, top + 5, { size: 14, bold: true, color: NAVY });
  }
  endFrame();
}
