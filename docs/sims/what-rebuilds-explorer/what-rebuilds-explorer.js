// What Has to Be Made Again?
// CANVAS_HEIGHT: 742
// Trace one change through a build, mark the outputs that must be made again, and then run the build.

let drawHeight = 306;
// What each output is made from. Lines that start with a capital letter are outputs of an earlier step.
const NEEDS = {
  Voice: ['spoken', 'voice', 'speed', 'model'],
  Times: ['Voice', 'aligner'],
  'Clip file': ['caption', 'Times', 'gestures'],
  'Rig file': ['drawing']
};
const OUTPUTS = Object.keys(NEEDS);
const LABELS = { spoken: 'Spoken text', voice: 'Voice name', speed: 'Speed', model: 'Model', aligner: 'Aligner', caption: 'Caption', gestures: 'Gestures', drawing: 'Rig drawing' };
// Two clips. The first has no separate spoken form, so the voice reads its caption.
const PIVOT = {
  now: { spoken: 'same as caption', voice: 'am_puck', speed: '1.0', model: 'kokoro-82m', aligner: 'version 1',
    caption: 'Move the pivot to the shoulder.', gestures: 'pivot: point', drawing: 'indigo sleeves' },
  keys: ['c2b83f51', '0bb647fa', '67d2aee4', 'c9920c8a']
};
const NAME = {
  now: { ...PIVOT.now, spoken: 'Ask win how to spell it.', caption: 'Ask Nguyen how to spel it.', gestures: 'none' },
  keys: ['a4f96828', '41345814', 'eee30e89', 'c9920c8a']
};
// after: the inputs that differ. keys: the new key of every output that is made again.
const CHANGES = [
  { clip: PIVOT, text: 'In the caption, "shoulder" becomes "elbow." The clip has no separate spoken form.', after: { spoken: 'same as caption', caption: 'Move the pivot to the elbow.' },
    keys: ['c648978d', 'f86423d7', '10516cd7', null], why: 'The new words travel down the whole chain.' },
  { clip: PIVOT, text: 'The word "pivot" should trigger a wave and not a point.', after: { gestures: 'pivot: wave' },
    keys: [null, null, '2f0f4fff', null], why: 'The voice does not know about hands.' },
  { clip: PIVOT, text: 'The speaking speed changes to 0.95.', after: { speed: '0.95' },
    keys: ['2356152f', '635f39c6', 'fac256e8', null], why: 'Every sound moves.' },
  { clip: PIVOT, text: 'The aligner is updated to version 2.', after: { aligner: 'version 2' },
    keys: [null, '817af962', 'c9882a50', null], why: 'The sound is the same, but it is measured again.' },
  { clip: NAME, text: 'In the caption, "spel" is corrected to "spell." This clip has its own spoken form, which does not change.', after: { caption: 'Ask Nguyen how to spell it.' },
    keys: [null, null, 'd2e87d30', null], why: 'Only what readers see has changed.' },
  { clip: PIVOT, text: "Slate's sleeves are recolored green.", after: { drawing: 'green sleeves' },
    keys: [null, null, null, '1aa1251e'], why: 'The rig is separate from every clip.' },
  { clip: PIVOT, text: 'Nothing changes, and somebody runs the build again.', after: {},
    keys: [null, null, null, null], why: 'Every key matches, so everything is reused.' }
];
const STEP = 0.7;                 // seconds for each output while the build runs
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let item = CHANGES[0], done = 0, marks = null, narrow = false;   // done is how many outputs the build has dealt with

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
  fit();
  const canvas = createCanvas(canvasWidth, drawHeight);
  canvas.parent(document.querySelector('main'));
  window.addEventListener('resize', () => { updateCanvasSize(); fit(); windowResized(); });
  createElement('style', `.marks label { display: inline-flex; align-items: center; gap: 8px; min-height: 38px; box-sizing: border-box; padding: 5px 14px; border: 2px solid ${INDIGO}; border-radius: 8px; background: white; cursor: pointer; }
    .marks input { width: 20px; height: 20px; margin: 0; accent-color: ${INDIGO}; } .marks label:has(input:checked) { background: #FFE0B2; border-color: ${NAVY}; font-weight: bold; }
    .marks.done label { cursor: default; border-color: #b8bdd3; } .marks .hit label { background: #E3F4E5 !important; border-color: ${GOOD}; } .marks .miss label { background: #FDE7E4 !important; border-color: ${BAD}; }`).parent(document.head);
  buildPage(canvas, 'What Has to Be Made Again?', 'What must be made again?',
    'A diagram of a build. Voice is made from the spoken text, voice name, speed, and model. Times are made from the voice file and the aligner. The clip file is made from the caption, times, and gestures. The rig file is made only from the rig drawing. Each output shows the key it was saved under. After the build runs, each output says "made again" with a new key, or "reused" with the old one.');
  ui.note.html('Each key is the start of a real SHA-256 hash of the inputs. New times are assumed to differ from the old ones.');
  startQuiz({
    items: CHANGES, noun: 'Change', mastery: 6, gated: true,
    prompt: c => `<strong>${c.text}</strong>`,
    rightLead: 'Exactly right.', wrongLead: 'Not quite.',
    answerText: c => { const list = needed(c); return list.length ? `Made again: ${list.join(', ')}.` : 'Nothing is made again.'; },
    why: c => c.why,
    onAsk: c => { stop(); item = c; done = 0; askMarks(); },
    onReview: c => { item = c; done = 4; },
    onFinish: () => { done = 4; }
  });
}
// The picture is laid out differently on a narrow screen.
function fit() { narrow = canvasWidth < 600; drawHeight = narrow ? 392 : 306; }

// The rule itself: an output is made again when any input changed, or when an earlier output was made again.
function needed(change) {
  const made = [];
  for (const out of OUTPUTS) {
    if (NEEDS[out].some(n => made.includes(n) || changed(change, n))) made.push(out);
  }
  return made;
}
// With no spoken form of its own, the voice reads the caption, so a new caption is also new spoken text.
function changed(change, input) {
  return input in change.after;
}

function askMarks() {
  const bar = createDiv('').addClass('kit-group').addClass('marks').parent(ui.choices);
  bar.attribute('role', 'group'); bar.attribute('aria-label', 'Outputs to make again');
  createSpan('Mark every output that must be made again.').addClass('kit-legend').parent(bar);
  const boxes = OUTPUTS.map(name => { const b = createCheckbox(name, false).parent(bar); b.changed(rename); return b; });
  const go = createButton('').addClass('primary').parent(bar);
  go.elt.addEventListener('click', () => {
    if (marks.locked) return;
    marks.locked = true;
    boxes.forEach(b => b.elt.querySelector('input').disabled = true);
    go.attribute('disabled', '');
    runBuild();
  });
  marks = { bar, boxes, go, locked: false };
  rename();
}
function rename() { marks.go.html(marks.boxes.some(b => b.checked()) ? 'Run the build' : 'Mark none and run the build'); }

function runBuild() {
  if (calm) { compare(); return; }
  playMotion(STEP * 4, compare);
}
function stop() { if (motion) stopMotion(); }
function compare() {
  done = 4;
  const right = needed(item);
  marks.bar.addClass('done');
  marks.boxes.forEach((b, i) => {
    const should = right.includes(OUTPUTS[i]), ok = b.checked() === should;
    b.addClass(ok ? 'hit' : 'miss');
    b.elt.querySelector('span').textContent = `${ok ? '✓' : '✗'} ${OUTPUTS[i]}${ok ? '' : should ? ': made again' : ': reused'}`;
  });
  settle(marks.boxes.every((b, i) => b.checked() === right.includes(OUTPUTS[i])));
}

function draw() {
  startFrame();
  const shown = motion ? Math.floor(motionTime() / STEP) : done;       // outputs already finished
  const working = motion ? shown : -1;
  const ran = motion || done > 0;
  if (narrow) drawTall(shown, working, ran); else drawWide(shown, working, ran);
  endFrame();
}

// The value of an input, and whether to mark it as new
function inputLine(name, ran) {
  const isNew = ran && changed(item, name);
  return { label: LABELS[name], value: isNew ? item.after[name] : item.clip.now[name], isNew };
}
function outputBox(i, x, y, w, h, shown, working) {
  const made = needed(item).includes(OUTPUTS[i]), over = i < shown, busy = i === working;
  card(x, y, w, h, over ? (made ? '#FFE0B2' : '#E3F4E5') : busy ? '#E8EAF6' : 'white', NAVY);
  if (busy || (over && made)) { noFill(); stroke(ORANGE); strokeWeight(3); rect(x - 3, y - 3, w + 6, h + 6, 10); }
  words(OUTPUTS[i], x + 10, y + 8, { bold: true, color: NAVY });
  textFont('monospace');
  words(over && made ? item.keys[i] : item.clip.keys[i], x + 10, y + 30, { size: 15 });
  textFont('Arial');
  words(over ? (made ? '↻ made again' : '✓ reused') : busy ? 'checking...' : 'key matches', x + 10, y + 51, { size: 14, bold: over, color: over && made ? '#7A3E00' : '#2f3550' });
}
function arrow(x1, y1, x2, y2, hot) {
  stroke(hot ? '#D84315' : '#7986CB'); strokeWeight(hot ? 4 : 2.5); line(x1, y1, x2, y2);
  const a = atan2(y2 - y1, x2 - x1);
  push(); translate(x2, y2); rotate(a); noStroke(); fill(hot ? '#D84315' : '#7986CB'); triangle(2, 0, -9, -6, -9, 6); pop();
}

function drawWide(shown, working, ran) {
  const gap = 26, w = (canvasWidth - 28 - gap * 3) / 4, top = 10, boxY = 220, made = needed(item);
  OUTPUTS.forEach((out, i) => {
    const x = 14 + i * (w + gap), list = NEEDS[out].filter(n => n in LABELS), cell = 44;
    const tall = n => n === 'spoken' || n === 'caption' ? 1 : 0;
    // stack the inputs directly above their output
    const heights = list.map(n => tall(n) && inputLine(n, ran).value.length > 16 ? cell + 18 : cell);
    let y = boxY - 20 - heights.reduce((a, b) => a + b, 0);
    list.forEach((n, k) => {
      const it = inputLine(n, ran);
      drawInput(it, x, y, w, heights[k] - 4);
      y += heights[k];
    });
    arrow(x + w / 2, boxY - 22, x + w / 2, boxY - 4, ran && i < shown + (working >= 0) && list.some(n => changed(item, n)));
    outputBox(i, x, boxY, w, 74, shown, working);
    if (i < 2) arrow(x + w + 3, boxY + 37, x + w + gap - 5, boxY + 37, ran && i < shown && made.includes(out));
  });
}
function drawInput(it, x, y, w, h) {
  card(x, y, w, h, it.isNew ? '#FFE0B2' : '#F5F6FC', it.isNew ? '#D84315' : '#C5CAE9', 6);
  words(it.label + (it.isNew ? ' (new)' : ''), x + 8, y + 5, { size: 14, bold: true, color: NAVY });
  textLeading(17);
  words(it.value, x + 8, y + 21, { size: 14, w: w - 12 });
}

function drawTall(shown, working, ran) {
  const boxW = 122, boxX = canvasWidth - boxW - 14, left = canvasWidth - boxW - 52, made = needed(item);
  const tops = [8, 124, 212, 308], bottoms = [116, 204, 300, 384];
  OUTPUTS.forEach((out, i) => {
    const list = NEEDS[out].filter(n => n in LABELS), mid = (tops[i] + bottoms[i]) / 2, boxY = mid - 37;
    let y = mid - (list.reduce((a, n) => a + rowTall(n, ran), 0)) / 2;
    card(14, tops[i] + 2, left - 4, bottoms[i] - tops[i] - 4, '#F5F6FC', '#C5CAE9', 6);
    for (const n of list) {
      const it = inputLine(n, ran), h = rowTall(n, ran);
      if (it.isNew) { noStroke(); fill('#FFE0B2'); rect(17, y - 2, left - 10, h, 4); }
      const long = n === 'spoken' || n === 'caption';
      words(it.label + (it.isNew ? ' (new):' : ':'), 20, y + 2, { size: 14, bold: true, color: NAVY });
      textStyle(BOLD); textSize(14); const lead = textWidth(it.label + (it.isNew ? ' (new):' : ':')) + 6; textStyle(NORMAL);
      textLeading(16);
      if (long) words(it.value, 20, y + 18, { size: 14, w: left - 14 }); else words(it.value, 20 + lead, y + 2, { size: 14 });
      y += h;
    }
    arrow(14 + left, mid, boxX - 5, mid, ran && i < shown + (working >= 0) && list.some(n => changed(item, n)));
    outputBox(i, boxX, boxY, boxW, 74, shown, working);
    if (i < 2) arrow(boxX + boxW / 2, boxY + 77, boxX + boxW / 2, (tops[i + 1] + bottoms[i + 1]) / 2 - 42, ran && i < shown && made.includes(out));
  });
}
function rowTall(name, ran) {
  if (name !== 'spoken' && name !== 'caption') return 20;
  textSize(14); textStyle(NORMAL);
  return textWidth(inputLine(name, ran).value) > canvasWidth - 192 ? 53 : 37;
}
