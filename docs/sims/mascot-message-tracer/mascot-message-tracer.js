// Did You Get My Message?
// CANVAS_HEIGHT: 892
// Step through five logs of messages between a page and a mascot, find the step that went wrong, and name the cause.

let drawHeight = 184;
const CAUSES = ['Sent before ready', 'Wrong sender accepted', 'Wrong version', 'Rest never sent', 'No fault'];
const END = 'end', NONE = 'none';                     // the two answers that are not a step in the log
// One message: who sent it, what it says, and what the mascot does next.
const msg = (from, type, does, extra = {}) => ({ from, type, does, v: 1, ...extra });
const READY = msg('mascot', 'ready', 'still'), CLIP = msg('page', 'clip', 'still'), REST = msg('page', 'rest', 'still');
const T0 = msg('page', 'time', 'start', { ms: '0' }), T17 = msg('page', 'time', 'start', { ms: '17' }), MANY = msg('page', 'time', 'talk', { ms: '33…2075' });
const still = m => ({ ...m, does: 'still' }), at = (m, v) => ({ ...m, v }), fixed = (m, tag) => ({ ...m, tag });
const LOGS = [
  { steps: [READY, CLIP, T0, T17, MANY, REST], step: NONE, cause: 'No fault', fix: 'This is a healthy conversation.' },
  { steps: [{ ...CLIP, does: 'loading' }, READY, still(T0), still(T17), still(MANY), REST], step: 0, cause: 'Sent before ready', fix: 'Send the clip only after "ready" arrives.',
    more: 'The frame was still loading, so the clip was lost with no error.', repaired: [READY, fixed(CLIP, 'sent later'), T0, T17, MANY, REST] },
  { steps: [READY, CLIP, T0, T17, msg('other', 'time', 'jump', { ms: '9000' }), MANY, REST], step: 4, cause: 'Wrong sender accepted', fix: 'Check <code>event.source</code> before using a message.',
    more: 'The message had the right shape, but it came from another frame.', repaired: [READY, CLIP, T0, T17, fixed(msg('other', 'time', 'start', { ms: '9000' }), 'ignored'), MANY, REST] },
  { steps: [at(READY, 2), still(T0), still(T17), still(MANY), REST], step: 0, cause: 'Wrong version', fix: 'Update the older side.',
    more: 'The mascot speaks version 2 and the page speaks version 1, so each ignores the other.',
    repaired: [at(READY, 2), fixed(at(CLIP, 2), 'version 2'), at(T0, 2), at(T17, 2), at(MANY, 2), at(REST, 2)] },
  { steps: [READY, CLIP, T0, T17, MANY], step: END, cause: 'Rest never sent', fix: 'Send "rest" when the audio ends.',
    more: 'Without it, the mascot holds its last pose.', repaired: [READY, CLIP, T0, T17, MANY, fixed(REST, 'sent')] }
];
const WHO = { mascot: 'Mascot → Page', page: 'Page → Mascot', other: 'Other → Mascot' };
const DOES = { loading: 'still loading', still: 'standing still', start: 'starting to speak', talk: 'speaking and pointing', jump: 'jumping to another pose' };
const CROSS = 0.7;                                    // seconds for one message to cross
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let log = LOGS[0], steps = LOGS[0].steps, seen = 0, repairing = false, chosen = { step: null, cause: null };
let nextButton, allButton, rowsBox, footer, causeBox, checkButton, tries = 0;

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
  createElement('style', `
    .tracer { display: grid; grid-template-columns: 1fr; gap: 10px 14px; margin-bottom: 8px; }
    @media (min-width: 640px) { .tracer { grid-template-columns: minmax(0, 1fr) 190px; } .rows { min-height: 316px; } .causes { flex-direction: column; flex-wrap: nowrap; align-items: stretch; } }
    .rows { display: grid; gap: 4px; align-content: start; } .rows button { padding: 2px 6px; width: 100%; font-size: 14px; min-height: 33px; }
    .rows code { font-size: 14px; background: none; white-space: nowrap; } .rows small { font-size: 14px; font-weight: bold; color: ${GOOD}; }
    .rows .now:disabled { border-color: ${ORANGE}; } .foot { font-size: 14px; } .causes { display: flex; flex-wrap: wrap; gap: 5px 6px; } .causes button { font-size: 15px; padding: 4px 10px; } .causes .legend { width: 100%; }
    .answered .causes .primary { display: none; } @media (max-width: 639px) { .repairing .causes { display: none; } .answered .causes button:not(.right, .wrong) { display: none; } }
    .pair { display: grid; grid-template-columns: 3fr 2fr; gap: 5px; }
    .legend { font-size: 15px; font-weight: bold; color: ${NAVY}; }`).parent(document.head);
  buildPage(canvas, 'Did You Get My Message?', 'Where did this conversation go wrong?',
    'A textbook page and an advertisement on the left, and a frame holding Slate on the right. Each message crosses as an envelope. Slate shows what the mascot does after each message. The same messages are listed below as a log.');
  ui.note.html('A healthy conversation is <code>ready</code>, <code>clip</code>, many <code>time</code> messages, and then <code>rest</code>. The logs were written for this activity.');
  startQuiz({
    items: LOGS, noun: 'Log', mastery: 4, gated: true,
    prompt: () => 'Step through the log. Then select the first step that went wrong, and name the cause.',
    rightLead: 'You found it.', wrongLead: 'Not this time.',
    answerText: l => `${l.step === NONE ? 'No step is wrong.' : l.step === END ? 'The last message is missing.' : `Step ${l.step + 1} is the problem.`} Cause: ${l.cause.toLowerCase()}.`,
    why: l => `${l.more ? l.more + ' ' : ''}<strong>${l.repaired ? 'Fix:' : ''}</strong> ${l.fix}`,
    onAsk: l => { stop(); log = l; steps = l.steps; seen = 0; tries = 0; repairing = false; chosen = { step: null, cause: null }; buildTools(); buildLog(); },
    onReview: l => { stop(); log = l; steps = l.steps; seen = steps.length; repairing = false; ui.tools.html(''); buildLog(); lockAll(); mark(); },
    onFinish: () => { stop(); ui.tools.html(''); repairing = false; }
  });
}

// ---------- Stepping through the log ----------
function buildTools() {
  ui.tools.html('');
  nextButton = toolButton('Next message', sendNext, true);
  allButton = toolButton('Show the whole log', () => { stop(); seen = steps.length; showRows(); redraw(); });
}
function sendNext() {
  if (motion) stop();
  if (seen >= steps.length) return;
  seen++;
  showRows();
  if (calm) redraw(); else playMotion(CROSS, null);
}
function stop() { if (motion) stopMotion(); }

function buildLog() {
  clearChoices();
  const grid = createDiv('').addClass('tracer').parent(ui.choices);
  const left = createDiv('').addClass('rows').parent(grid);
  left.attribute('role', 'group'); left.attribute('aria-label', 'The log');
  rowsBox = left;
  causeBox = createDiv('').addClass('causes').parent(grid);
  causeBox.attribute('role', 'group'); causeBox.attribute('aria-label', 'Cause');
  createDiv('Cause').addClass('legend').parent(causeBox);
  for (const c of CAUSES) option(causeBox, c, 'cause', c);
  checkButton = createButton('Check my answer').addClass('primary').parent(causeBox);
  checkButton.elt.addEventListener('click', check);
  showRows();
}
function option(parent, html, kind, value) {
  const b = createButton(html).parent(parent);
  b.kind = kind; b.choice = value;
  b.elt.dataset.kind = kind; b.elt.dataset.value = value;
  b.attribute('aria-pressed', String(chosen[kind] === value && !quiz.answered));
  if (chosen[kind] === value && !quiz.answered) b.addClass('on');
  b.elt.addEventListener('click', () => {
    if (quiz.answered || seen < steps.length) return;
    chosen[kind] = value;
    for (const other of ui.choices.elt.querySelectorAll(`button[data-kind=${kind}]`)) {
      const on = other.dataset.value === String(value);
      other.classList.toggle('on', on); other.setAttribute('aria-pressed', String(on));
    }
    ready();
  });
  return b;
}
const wire = m => `{mascot:${m.v}, type:'${m.type}'${m.type === 'clip' ? ', clip' : m.ms ? `, ms:${m.ms}` : ''}}`;
function showRows() {
  rowsBox.html('');
  rowsBox.elt.parentElement.classList.toggle('answered', quiz.answered);
  rowsBox.elt.parentElement.classList.toggle('repairing', repairing);
  createDiv(repairing ? 'The log after the fix' : 'The log').addClass('legend').parent(rowsBox);
  steps.slice(0, seen).forEach((m, i) => {
    const b = option(rowsBox, `${i + 1}. ${WHO[m.from]}${canvasWidth < 520 ? `: <strong>${m.type}</strong> ${m.ms || ''} (mascot: ${m.v})` : ` <code>${wire(m)}</code>`}${m.tag ? ` <small>✓ ${m.tag}</small>` : ''}`, 'step', i);
    if (i === seen - 1 && seen < steps.length) b.addClass('now');
  });
  const over = seen === steps.length;
  if (over) {
    createDiv('The sound ended at 2,075 ms. The recording ran on for 5 s.').addClass('foot').parent(rowsBox);
    if (!repairing) { const pair = createDiv('').addClass('pair').parent(rowsBox); option(pair, 'A message is missing at the end', 'step', END); option(pair, 'No step is wrong', 'step', NONE); }
  } else if (seen === 0) createDiv('No messages yet.').addClass('foot').parent(rowsBox);
  if (over && nextButton && !quiz.answered) { nextButton.attribute('disabled', ''); allButton.attribute('disabled', ''); }
  if (quiz.answered) lockAll(); else ready();
}
// Answers open once the whole log has been seen.
function ready() {
  const over = seen === steps.length;
  for (const b of ui.choices.elt.querySelectorAll('button[data-kind]')) b.disabled = !over;
  checkButton.elt.disabled = !(over && chosen.step !== null && chosen.cause !== null);
}
function lockAll() { for (const b of ui.choices.elt.querySelectorAll('button')) b.disabled = true; }

function check() {
  if (quiz.answered || chosen.step === null || chosen.cause === null) return;
  const stepOk = chosen.step === log.step, causeOk = chosen.cause === log.cause;
  if (!(stepOk && causeOk) && tries === 0) {
    tries = 1;
    say('bad', stepOk ? 'Your step is right.' : causeOk ? 'Your cause is right.' : 'Not yet.',
      stepOk ? 'Look again at the cause.' : causeOk ? 'Look again for the first step that shows it.' : 'Compare the log with a healthy conversation: who speaks first, and who speaks last?');
    redraw();
    return;
  }
  lockAll(); mark();
  rowsBox.elt.parentElement.classList.add('answered');
  ui.tools.html('');
  toolButton(log.repaired ? 'Apply the fix and replay' : 'Replay the log', replay);
  settle(stepOk && causeOk);
}
// Show the right answers, and any wrong pick.
function mark() {
  for (const b of ui.choices.elt.querySelectorAll('button[data-kind]')) {
    const right = String(log[b.dataset.kind]) === b.dataset.value, picked = String(chosen[b.dataset.kind]) === b.dataset.value;
    b.classList.remove('on');
    if (right) { b.classList.add('right'); b.prepend('✓ '); } else if (picked) { b.classList.add('wrong'); b.prepend('✗ '); }
  }
}

function replay() {
  stop();
  repairing = true;
  steps = log.repaired || log.steps;
  if (calm) { seen = steps.length; showRows(); redraw(); return; }
  seen = 0;
  const go = () => {
    if (!repairing || !quiz.answered || seen >= steps.length) return;
    seen++; showRows();
    playMotion(CROSS + 0.25, go);
  };
  go();
}

// ---------- The picture ----------
function draw() {
  startFrame();
  const small = canvasWidth < 520, m = seen ? steps[seen - 1] : null;
  const p = motion ? Math.min(1, motionTime() / CROSS) : 1;
  const leftW = small ? 108 : 190, frameW = small ? 118 : 170, frameX = canvasWidth - frameW - 14;
  // the textbook page
  card(14, 10, leftW, 104, 'white', NAVY);
  words(small ? 'Page' : 'Textbook page', 24, 17, { bold: true, color: NAVY });
  noStroke(); fill('#D5D9EE');
  for (let i = 0; i < 3; i++) rect(24, 42 + i * 13, (leftW - 20) * [1, 0.85, 0.94][i], 6, 3);
  fill(INDIGO); rect(24, 84, 30, 22, 5); fill('white'); triangle(35, 89, 35, 101, 45, 95);
  // another frame on the same page
  card(14, 124, leftW, 50, '#FFF8E1', '#8D6E63');
  words('Other frame', 24, 131, { bold: true, color: '#5D4037' });
  words(small ? 'an ad' : 'an advertisement', 24, 151, { size: 14, color: '#5D4037' });
  // the mascot's frame, drawn as it is after the last message that arrived
  const arrived = p < 1 ? seen - 1 : seen, state = arrived ? steps[arrived - 1].does : 'loading';
  card(frameX, 10, frameW, 164, state === 'loading' ? '#E3E6EE' : 'white', NAVY);
  words(small ? 'Mascot' : "Mascot's frame", frameX + 10, 17, { bold: true, color: NAVY });
  const s = 0.5, x = frameX + frameW / 2 - 100 * s;
  if (state === 'loading') words('Loading...', frameX + frameW / 2, 86, { align: CENTER, size: 15 });
  else drawSlate({ x, y: 38, s, mouth: { still: 'smile', start: 'almost', talk: 'open', jump: 'wide' }[state], armR: state === 'talk' ? 95 : state === 'jump' ? 20 : 0, armL: state === 'jump' ? 130 : 0, clap: state === 'jump' ? -38 : -10 });
  words(state === 'loading' ? '' : DOES[state], frameX + frameW / 2, 152, { align: CENTER, size: 14 });
  // the message on its way
  const x1 = 14 + leftW + 10, x2 = frameX - 12;
  for (const y of [62, 149]) { stroke('#B3BBDD'); strokeWeight(2); drawingContext.setLineDash([5, 6]); line(x1, y, x2, y); drawingContext.setLineDash([]); }
  if (m) {
    const y = m.from === 'other' ? 149 : 62, a = m.from === 'mascot' ? x2 : x1, b = m.from === 'mascot' ? x1 : x2, dir = Math.sign(b - a);
    const ex = lerp(a + dir * 18, b - dir * 34, p);
    stroke('#D84315'); strokeWeight(3); line(a, y, b - dir * 4, y); fill('#D84315'); noStroke(); triangle(b, y, b - dir * 11, y - 7, b - dir * 11, y + 7);
    fill('white'); stroke(NAVY); strokeWeight(2.5); rect(ex - 17, y - 12, 34, 24, 3); noFill(); beginShape(); vertex(ex - 17, y - 11); vertex(ex, y + 3); vertex(ex + 17, y - 11); endShape();
    words(m.type, (x1 + x2) / 2, y - 36, { bold: true, align: CENTER, color: NAVY });
    if (m.ms && !small) words(`${m.ms} ms`, (x1 + x2) / 2, y + 17, { size: 14, align: CENTER });
    words(`Step ${seen}`, (x1 + x2) / 2, 96, { size: 14, align: CENTER });
  }
  endFrame();
}
