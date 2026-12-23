// The Accessibility Inspector
// CANVAS_HEIGHT: 773
// Try eight features of a mascot player, pass or fail each one, and name the WCAG requirement that a failure breaks.

let drawHeight = 262;
const PASS = 'Pass', FAIL = 'Fail';
const RULES = ['1.2.2 Captions', '1.4.2 Audio Control', '2.1.1 Keyboard', '2.2.2 Pause, Stop, Hide', '2.4.7 Focus Visible', '4.1.2 Name, Role, Value'];
// found: what a test shows. fixed: what the same test shows after the repair. run: seconds that the test lasts.
const FEATURES = [
  { text: 'Play is a real button with a visible outline.', rule: null, run: 3,
    found: 'Tab reaches Play, and you can see the outline. A screen reader says “Play, button.”',
    why: 'It works by keyboard, touch, and screen reader.' },
  { text: 'Mute is a clickable <code>div</code>. A screen reader calls it “Mute, button,” but the Tab key skips it.', rule: RULES[2], run: 3,
    found: 'Tab goes from Play straight to CC. Mute answers only to a mouse or a finger.',
    fixed: 'Tab goes from Play to Mute.', repair: 'Mute is now a real button.', why: 'It cannot be reached with Tab.' },
  { text: 'Slate blinks beside the text from the moment the page loads, and nothing can stop it.', rule: RULES[3], run: 7,
    found: 'After 7 seconds, Slate is still blinking.',
    fixed: 'After 7 seconds, Slate is still. They move after you press Play.', repair: 'Slate is still until Play is pressed.', why: 'Automatic motion lasts more than 5 seconds.' },
  { text: 'A 6-second greeting, voice only, plays when the page opens. No control stops it or quiets it.', rule: RULES[1], run: 7,
    found: 'The voice played for 6 seconds. No control could stop it.',
    fixed: 'The page opened in silence. The greeting waits for Play.', repair: 'The greeting waits for Play, and Stop is in view.', why: 'Automatic sound lasts more than 3 seconds.' },
  { text: 'A clip has sound and a transcript, but no captions.', rule: RULES[0], run: 4,
    found: 'Slate spoke, and the caption strip stayed empty. The transcript link works.',
    fixed: 'Slate spoke, and each caption appeared with the voice.', repair: 'Captions now appear with the voice.', why: 'A transcript is not synchronized with the picture.' },
  { text: 'The focus outline was removed because it looked untidy. Tab still reaches every button.', rule: RULES[4], run: 3,
    found: 'Tab moved the focus, but nothing on the screen changed.',
    fixed: 'Tab moved the focus, and the outline moved with it.', repair: 'The outline is back.', why: 'A keyboard user cannot see where they are.' },
  { text: 'An icon-only button has no text label. It is a real button, and Tab reaches it.', rule: RULES[5], run: 3,
    found: 'The outline reaches the icon. A screen reader says only “button.”',
    fixed: 'A screen reader says “Replay Slate’s tip, button.”', repair: 'The button now has a label that a screen reader can say.', why: 'A screen reader has no name to say.' },
  { text: 'With reduced motion on, clips move only after Play is pressed.', rule: null, run: 4,
    found: 'Slate stayed still until Play was pressed.',
    why: 'The reader made a direct request.' }
];
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0, solved = false, finding = '', tester = null, spoken;
const marks = [];            // the result at each inspection point, once it has been judged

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
  if (canvasWidth < 560) drawHeight = 272;
  const canvas = createCanvas(canvasWidth, drawHeight);
  canvas.parent(document.querySelector('main'));
  buildPage(canvas, 'The Accessibility Inspector', 'Who would be shut out by this?', 'A mascot player with eight numbered inspection points.');
  createElement('style', `.rules { display: grid !important; grid-template-columns: repeat(auto-fit, minmax(205px, 1fr)); } .rules .kit-legend { grid-column: 1 / -1; }
    .hush { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    @media (max-width: 500px) { .rules { grid-template-columns: 1fr 1fr; gap: 6px; } .rules button { font-size: 14px; padding: 3px 7px; } .kit-group button:disabled:not(.right):not(.wrong):not(.on) { display: none; } }`).parent(document.head);
  spoken = createDiv('').addClass('hush').parent(ui.panel);      // says each finding to a screen reader
  spoken.attribute('role', 'status');
  ui.note.html('Judge each point on its own. This is a learning aid, not a full audit. The player is a silent drawing.');
  startQuiz({
    items: FEATURES, noun: 'Point', mastery: 7, gated: true,
    prompt: f => `<strong>${f.text}</strong>`,
    rightLead: 'Good inspection.', wrongLead: 'Not this time.',
    answerText: f => f.rule ? `This fails ${f.rule}.` : 'This passes.',
    why: f => f.why + (f.repair ? ` <strong>Repaired:</strong> ${f.repair}` : ''),
    onAsk: ask,
    onReview: f => { look(FEATURES.indexOf(f), true); setTimeout(() => addTest('Test the repair'), 0); },
    onFinish: () => { stopTest(); current = -1; finding = ''; tellCanvas(); },
    onRestart: () => { marks.length = 0; }
  });
}

function look(index, done) {
  stopTest();
  current = index; solved = done; finding = ''; spoken.html('');
  tellCanvas();
}
function stopTest() { if (motion) stopMotion(); }
function addTest(label) {
  const f = FEATURES[current], after = solved;
  tester = playButton(label, () => f.run, () => { finding = ''; spoken.html(''); }, stopped => {
    if (stopped || f !== FEATURES[current] || after !== solved) return;   // the reader has moved on
    finding = after && f.fixed ? f.fixed : f.found;
    spoken.html(finding);
  });
  tester.removeClass('primary');
  tester.parent(ui.buttons);
}

function ask(f) {
  look(FEATURES.indexOf(f), false);
  addTest('Try it');
  const verdicts = choiceGroup([PASS, FAIL], verdict => {
    if (quiz.answered || quiz.picks.length) return;
    quiz.picks.push(verdict);
    if (verdict === PASS) { finish(verdict, null); return; }
    lockGroup(verdicts, undefined, verdict);
    rules = choiceGroup(RULES, rule => { if (!quiz.answered) finish(verdict, rule); }, 'Which requirement does it break?');
    rules.bar.addClass('rules');
    focusOn(rules.buttons[0]);
    redraw();
  }, 'Pass or fail?');
  let rules = null;
  const finish = (verdict, rule) => {
    const right = f.rule ? FAIL : PASS, ok = verdict === right && rule === f.rule;
    for (const b of verdicts.buttons) b.removeClass('on');
    lockGroup(verdicts, right, verdict);
    if (rules) {
      lockGroup(rules, f.rule, rule);
      if (!f.rule) for (const b of rules.buttons) if (b.choice === rule) { b.addClass('wrong'); b.html('✗ ' + b.html()); }
    }
    quiz.wrongLead = verdict === right ? 'It does fail, but for a different requirement.' : 'Not this time.';
    marks[current] = ok;
    look(current, true);
    settle(ok, rule || verdict);
    addTest(f.repair ? 'Test the repair' : 'Try it again');
  };
}

function tellCanvas() {
  describe('A mascot player with eight numbered inspection points: Play, Mute, Slate’s eyes, the greeting, the caption strip, the CC button, an icon button, and the reduced motion setting. '
    + (current >= 0 ? `You are at point ${current + 1}. ${solved && FEATURES[current].repair ? 'Repaired: ' + FEATURES[current].repair : ''}` : 'Every fault is repaired.'));
}

function draw() {
  startFrame();
  const narrow = canvasWidth < 560, t = motion ? motionTime() : 0, on = !!motion, W = canvasWidth, now = current + 1, done = current < 0;
  const good = n => done || n < now || (n === now && solved);       // faults repaired so far
  const px = narrow ? 8 : W * 0.33, pw = W - px - 8, py = 8, bh = 34, by = drawHeight - 86;
  // the page beside the player
  if (!narrow) {
    card(8, py, px - 18, drawHeight - 54, 'white', '#9FA8DA', 4);
    words('Pivots', 20, py + 12, { size: 17, bold: true, color: NAVY });
    noStroke(); fill('#CBD0E4');
    for (let i = 0; i < 9; i++) rect(20, py + 42 + i * 17, (px - 42) * [1, 0.94, 0.98, 0.6, 1, 0.9, 0.97, 0.92, 0.5][i], 7, 3);
  }
  card(px, py, pw, drawHeight - 54, '#FBFBFE', NAVY, 6);
  // what is being tested, and what moves
  const tab = on && [1, 2, 6, 7].includes(now) ? Math.floor(t / 1) : -1;       // number of Tab presses so far, from 0
  const eyesShut = on && now === 3 && !solved && t % 1.4 > 1.15;
  const voice = on && ((now === 4 && !solved && t < 6) || (now === 5 && t < 3.6));
  const pressed = on && now === 8 && t > 2;
  const acting = (voice && now === 5) || pressed;
  const s = narrow ? 0.62 : 0.68, sx = px + pw * (narrow ? 0.36 : 0.42) - 100 * s, sy = py + 6;
  drawSlate({ x: sx, y: sy, s, eyesOpen: eyesShut ? 0 : 1, armR: pressed ? (calm.matches ? 110 : 105 + 18 * Math.sin(t * 7)) : 0,
    mouth: acting && !calm.matches ? ['open', 'closed', 'oh', 'smile'][Math.floor(t * 6) % 4] : acting ? 'open' : 'smile' });
  if (voice) {
    noFill(); stroke('#C24B00'); strokeWeight(4);
    for (const r of [12, 22, 32]) arc(sx + 176 * s, sy + 96 * s, r * 2, r * 2, -0.8, 0.8);
  }
  const rx = px + pw - (narrow ? 128 : 162), rw = narrow ? 120 : 152;
  // the reduced motion setting, the greeting, and the clock
  chip(rx, py + 8, rw, narrow ? 'Less motion: on' : 'Reduced motion: on', now === 8);
  chip(rx, py + 38, rw, good(4) ? 'Greeting: waits' : 'Greeting: auto', now === 4);
  if (on && [3, 4, 8].includes(now)) words(`${t.toFixed(0)} s after opening`, rx + rw, py + 72, { size: 14, bold: true, align: RIGHT, color: '#8A3600' });
  if (pressed) words('Play pressed', rx + rw, py + 92, { size: 14, bold: true, align: RIGHT, color: '#8A3600' });
  // the caption strip
  const cw = narrow ? pw - 100 : pw - 126, cy = by - 32, caps = good(5);
  noStroke(); fill('#20253F'); rect(px + 8, cy, cw, 25, 4);
  const caption = voice && now === 5 ? (caps ? (t < 1.8 ? 'Put the pivot' : 'at the shoulder.') : '') : pressed ? 'Put the pivot at the shoulder.' : '';
  words(caption || (on && voice ? '' : caps ? 'Captions: on' : 'No captions'), px + 8 + cw / 2, cy + 13, { size: 14, align: CENTER, v: CENTER, color: 'white' });
  words('Transcript', px + pw - 10, cy + 13, { size: 14, align: RIGHT, v: CENTER, color: '#1A237E' });
  stroke(NAVY); strokeWeight(1); line(px + pw - 10 - textWidth('Transcript'), cy + 21, px + pw - 10, cy + 21);
  // the control row
  const stop = good(4), names = ['Play', 'Mute', 'CC', '↻'].concat(stop ? ['Stop'] : []), gap = 6, bw = (pw - 16 - gap * 4) / 5;
  names.forEach((name, i) => {
    const bx = px + 8 + i * (bw + gap), fake = name === 'Mute' && !good(2);
    card(bx, by, bw, bh, name === 'Play' && pressed ? '#FFE0B2' : fake ? '#EFEFEF' : 'white', fake ? '#8A8FA6' : INDIGO, fake ? 0 : 7);
    if (name === 'Mute' && !narrow) { words('Mute', bx + bw / 2 + 8, by + bh / 2, { size: 14, align: CENTER, v: CENTER }); speaker(bx + bw / 2 - 25, by + bh / 2); }
    else if (name === 'Mute') speaker(bx + bw / 2 - 4, by + bh / 2);
    else words(name, bx + bw / 2, by + bh / 2 + (name === '↻' ? 1 : 0), { size: name === '↻' ? 22 : 15, align: CENTER, v: CENTER });
  });
  // the keyboard focus during a test
  if (tab >= 0) {
    const order = now === 1 ? [0, 0, 0] : now === 2 ? (solved ? [0, 1, 1] : [0, 2, 2]) : now === 6 ? [0, 1, 2] : [2, 3, 3];
    const at = order[Math.min(tab, 2)], visible = now !== 6 || solved;
    if (visible) { noFill(); stroke(ORANGE); strokeWeight(5); rect(px + 8 + at * (bw + gap) - 2, by - 2, bw + 4, bh + 4, 8); }
  }
  // the numbered points
  const spots = [[px + 21, by + bh], [px + 21 + bw + gap, by + bh], [sx + 26 * s, sy + 104 * s], [rx - 4, py + 51], [px + 21, cy], [px + 21 + 2 * (bw + gap), by + bh], [px + 21 + 3 * (bw + gap), by + bh], [rx - 4, py + 21]];
  spots.forEach((p, i) => { if (i !== current) badge(p[0], p[1], i + 1, false); });
  if (current >= 0) badge(spots[current][0], spots[current][1], now, true);
  // the finding
  const screenReader = tab >= 1 && (now === 1 || now === 7);
  const live = done ? 'All eight points are repaired. The show can go on.'
    : on ? (screenReader ? `Screen reader: “${now === 1 ? 'Play, button' : solved ? 'Replay Slate’s tip, button' : 'button'}”` : tab >= 0 ? `Tab pressed: ${Math.min(tab, 2) + 1}` : 'Testing ...')
      : finding || (solved && FEATURES[current].repair ? 'The player shows the repair.' : `Point ${now} is orange. Try it to see what happens.`);
  words(live, 10, drawHeight - 42, { w: W - 20, h: 40, size: 15, bold: true, v: CENTER, align: CENTER, color: NAVY });
  endFrame();
}
function chip(x, y, w, label, on) {
  card(x, y, w, 25, on ? '#FFF3DC' : 'white', '#9FA8DA', 12);
  words(label, x + w / 2 + 3, y + 13, { size: 14, align: CENTER, v: CENTER });
}
function speaker(x, y) {
  noStroke(); fill(NAVY); rect(x - 7, y - 4, 6, 8); triangle(x - 5, y, x + 4, y - 8, x + 4, y + 8);
  noFill(); stroke(NAVY); strokeWeight(2); arc(x + 5, y, 9, 10, -1, 1);
}
function badge(x, y, n, on) {
  const known = marks[n - 1] !== undefined;
  fill(on ? ORANGE : known ? '#E3F4E5' : 'white'); stroke(NAVY); strokeWeight(on ? 3 : 1.5); ellipse(x, y, on ? 26 : 21, on ? 26 : 21);
  words(String(n), x, y + 1, { size: on ? 16 : 14, bold: true, align: CENTER, v: CENTER, color: NAVY });
}
