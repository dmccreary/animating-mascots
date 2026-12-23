// Read the Skyline
// CANVAS_HEIGHT: 698
// Name the kind of sound behind five regions of a speech waveform, and then watch the mouth that made each one.

let drawHeight = 288;
const LENGTH = 1.85;        // seconds of speech
// Every sound in "Hi, Slate. Stop!" with its start, how loud it is (0 to 1), its texture, and the mouth a viewer sees.
const SOUNDS = [
  { t: 0.00, loud: 0.14, kind: 'fuzz', name: 'h', mouth: 'almost' },
  { t: 0.08, loud: 0.95, kind: 'buzz', name: 'the vowel of Hi', mouth: 'wide' },
  { t: 0.30, loud: 0, kind: 'flat', name: 'pause', mouth: 'closed' },
  { t: 0.45, loud: 0.19, kind: 'fuzz', name: 's', mouth: 'teeth' },
  { t: 0.57, loud: 0.42, kind: 'buzz', name: 'l', mouth: 'almost' },
  { t: 0.64, loud: 0.86, kind: 'buzz', name: 'the vowel of Slate', mouth: 'open' },
  { t: 0.84, loud: 0, kind: 'flat', name: 't, blocked', mouth: 'teeth' },
  { t: 0.88, loud: 0.34, kind: 'burst', name: 't, released', mouth: 'almost' },
  { t: 0.93, loud: 0, kind: 'flat', name: 'pause', mouth: 'closed' },
  { t: 1.13, loud: 0.19, kind: 'fuzz', name: 's', mouth: 'teeth' },
  { t: 1.28, loud: 0, kind: 'flat', name: 't, blocked', mouth: 'teeth' },
  { t: 1.36, loud: 0.38, kind: 'burst', name: 't, released', mouth: 'almost' },
  { t: 1.40, loud: 0.92, kind: 'buzz', name: 'the vowel of Stop', mouth: 'wide' },
  { t: 1.60, loud: 0, kind: 'flat', name: 'p, blocked', mouth: 'closed' },
  { t: 1.68, loud: 0.62, kind: 'burst', name: 'p, released', mouth: 'almost' },
  { t: 1.75, loud: 0, kind: 'flat', name: 'silence', mouth: 'closed' }
];
const VOWEL = 'Vowel', PAUSE = 'Pause', HISS = 'Hiss, like s', SHUT = 'Closed for a stop', BURST = 'Release of a stop';
const LABELS = [VOWEL, PAUSE, HISS, SHUT, BURST];
const REGIONS = [
  { id: 1, from: 0.08, to: 0.30, answer: VOWEL, look: 'The mouth is wide open.',
    reason: 'The open mouth lets the most sound out. The height shows how loud the sound is, not which vowel it is.' },
  { id: 2, from: 0.30, to: 0.45, answer: PAUSE, look: 'The lips rest, nearly closed.',
    reason: 'A comma gives real silence.' },
  { id: 3, from: 0.45, to: 0.57, answer: HISS, look: 'The teeth are close together.',
    reason: 'Air hissing through a gap is quiet and fast.' },
  { id: 4, from: 1.28, to: 1.36, answer: SHUT, look: 'The lips stay apart. The tongue does the blocking, out of sight.',
    reason: 'The tongue blocks the air for t before releasing it. This gap is inside “Stop”, so a gap does not always end a word.' },
  { id: 5, from: 1.68, to: 1.75, answer: BURST, look: 'The lips have just come apart.',
    reason: 'The lips let go of p.' }
];
const CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SLOW = 5;             // the silent playback is this many times slower than speech
let region = REGIONS[0], known = false, free = false, moment = 0, chips = [], scrubber, player;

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
  buildPage(canvas, 'Read the Skyline', 'What was the mouth doing here?',
    'A drawn waveform of the phrase "Hi, Slate. Stop!" with five numbered regions. Region 1 is tall and wide. Region 2 is flat, and fairly long. Region 3 is a low, fuzzy band. Region 4 is a tiny flat gap that follows another low, fuzzy band. Region 5 is a short, sharp spike that follows a tiny flat gap.');
  canvas.elt.addEventListener('click', e => {
    const t = timeAt(e.offsetX), hit = REGIONS.find(r => t >= r.from - 0.01 && t <= r.to + 0.01);
    if (hit) choose(hit);
  });
  begin();
}

function begin() {
  if (motion) stopMotion();
  free = false; region = REGIONS[0];
  ui.tools.html('');
  chips = REGIONS.map(r => { const b = toolButton('', () => choose(r)); b.region = r; b.elt.dataset.region = r.id; return b; });
  ui.note.html('This is an illustrative waveform, drawn from rules. It is not a recording, and this activity has no sound.');
  for (const r of REGIONS) r.result = undefined;
  startQuiz({
    items: REGIONS.slice(), noun: 'Reading', mastery: 4,
    prompt: r => `Look at <strong>region ${r.id}</strong>. What kind of sound made that shape?`,
    parts: [{ options: () => LABELS, answer: r => r.answer }],
    rightLead: 'You read it.', wrongLead: 'Not this one.',
    answerText: r => `It is this: ${r.answer}.`, why: r => r.reason,
    onAsk: r => { region = r; known = false; paintChips(); },
    onAnswer: (r, ok) => { r.result = ok; known = true; paintChips(); },
    onReview: r => { region = r; known = true; paintChips(); },
    onFinish: () => paintChips(),
    after: [{ label: 'Play the mouths', fn: explore }, { label: 'Start again', plain: true, fn: () => { begin(); focusOn(ui.prompt); } }]
  });
}
// The kit adds its own "Start again". This sim has one already, because its regions can be read in any order.
const kitNav = setNav;
setNav = list => kitNav(list.filter((n, i) => list.findIndex(m => m.label === n.label) === i));

// Open a region. During the quiz, an unread region moves to the front of the line.
function choose(r) {
  if (free) { if (motion) finishPlay(); setMoment((r.from + r.to) / 2); region = r; paintChips(); redraw(); return; }
  if (quiz.done || r.result !== undefined || r === region) return;
  if (quiz.answered) quiz.index++;
  const j = quiz.items.indexOf(r);
  [quiz.items[quiz.index], quiz.items[j]] = [quiz.items[j], quiz.items[quiz.index]];
  askItem(true);
}
function paintChips() {
  for (const b of chips) {
    const r = b.region, done = r.result !== undefined, here = r === region && !(quiz && quiz.done && !free);
    b.html(free ? `${r.id}. ${r.answer}` : done ? `${r.result ? '✓' : '✗'} ${canvasWidth < 560 ? `Region ${r.id}` : `${r.id}. ${r.answer}`}` : `Region ${r.id}`);
    b.removeClass('on'); b.removeClass('right'); b.removeClass('wrong');
    if (done && !free) { b.addClass(r.result ? 'right' : 'wrong'); b.attribute('disabled', ''); } else b.removeAttribute('disabled');
    if (here && (!done || free)) b.addClass('on');
    b.attribute('aria-pressed', String(here));
  }
}

// ---------- After the quiz: play or scrub the mouth, without sound ----------
function explore() {
  free = true; known = true; region = null;
  clearChoices(); say(); setScore('');
  setPrompt(CALM ? 'Drag the moment slider, or choose a region, to see the mouth that goes with it.'
    : `Play the phrase ${SLOW} times slower than speech, or drag the moment slider. Which sounds would a viewer miss?`, 'The matching mouths');
  if (!CALM) player = playButton('Play silently', () => (LENGTH - moment) * SLOW, () => { if (moment > LENGTH - 0.05) setMoment(0); startAt = moment; }, finishPlay);
  scrubber = toolSlider('Moment', 0, LENGTH, 0, 0.01, ' s', v => { if (motion) { stopMotion(); player.html('Play silently'); } moment = Number(v); follow(); });
  setMoment(0); follow();
  setNav([{ label: 'Start again', plain: true, fn: () => { begin(); focusOn(ui.prompt); } }]);
  focusOn(ui.prompt);
  redraw();
}
let startAt = 0;
function finishPlay() { if (motion) { setMoment(startAt + motionTime() / SLOW); stopMotion(); player.html('Play silently'); } else setMoment(shown); follow(); }
let shown = 0;              // the moment on screen
function setMoment(t) { moment = Math.min(LENGTH, t); shown = moment; scrubber.value(moment); scrubber.refresh(); }
function follow() { region = REGIONS.find(r => moment >= r.from && moment < r.to) || null; paintChips(); redraw(); }

// ---------- The waveform ----------
function grain(i) { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }
function soundAt(t) { let k = 0; while (k + 1 < SOUNDS.length && SOUNDS[k + 1].t <= t) k++; return k; }
// The height above and below the center line at time t. i only seeds the texture.
function heights(t, i) {
  const k = soundAt(t), s = SOUNDS[k], end = k + 1 < SOUNDS.length ? SOUNDS[k + 1].t : LENGTH, p = (t - s.t) / (end - s.t);
  if (s.kind === 'flat') return [0.012, 0.012];
  if (s.kind === 'burst') { const v = s.loud * Math.exp(-3.4 * p); return [v * (0.85 + 0.15 * grain(i)), v * (0.7 + 0.3 * grain(i + 900))]; }
  if (s.kind === 'fuzz') { const v = s.loud * Math.min(1, p * 6, (1 - p) * 6 + 0.35); return [v * (0.45 + 0.55 * grain(i)), v * (0.45 + 0.55 * grain(i + 900))]; }
  const rise = Math.min(1, p * 7 + 0.35, (1 - p) * 5 + 0.3), beat = 0.72 + 0.28 * Math.cos(t * 2 * Math.PI * 62);
  return [s.loud * rise * beat * (0.92 + 0.08 * grain(i)), s.loud * rise * beat * 0.84];
}
const LEFT_EDGE = 12;
function timeAt(x) { return (x - LEFT_EDGE - 6) / (canvasWidth - 2 * LEFT_EDGE - 12) * LENGTH; }
function xAt(t) { return LEFT_EDGE + 6 + t / LENGTH * (canvasWidth - 2 * LEFT_EDGE - 12); }

function draw() {
  startFrame();
  if (motion) { shown = Math.min(LENGTH, startAt + motionTime() / SLOW); region = REGIONS.find(r => shown >= r.from && shown < r.to) || null; } else if (free) shown = moment;
  const narrow = canvasWidth < 560, top = 58, h = 118, mid = top + h / 2;
  words('“Hi, Slate. Stop!”', LEFT_EDGE, 6, { bold: true, color: NAVY });
  words('illustrative', canvasWidth - LEFT_EDGE, 8, { size: 14, align: RIGHT, color: '#4a4f6a' });
  card(LEFT_EDGE, top, canvasWidth - 2 * LEFT_EDGE, h, 'white');
  for (const r of REGIONS) {
    const x = xAt(r.from), w = xAt(r.to) - x, on = r === region;
    noStroke(); fill(on ? '#FFE0B2' : '#EEF0FA'); rect(x, top + 1, w, h - 2);
    stroke(on ? NAVY : '#7986CB'); strokeWeight(on ? 3 : 1.5);
    line(x, top - 4, x + w, top - 4); line(x, top - 4, x, top + 2); line(x + w, top - 4, x + w, top + 2);
    fill(on ? NAVY : 'white'); strokeWeight(1.5); circle(x + w / 2, top - 17, 22);
    words(String(r.id), x + w / 2, top - 16, { align: CENTER, v: CENTER, size: 14, bold: true, color: on ? 'white' : NAVY });
  }
  strokeWeight(1);
  for (let x = Math.ceil(xAt(0)); x < xAt(LENGTH); x++) {
    const [up, down] = heights(timeAt(x), x);
    stroke(INDIGO); line(x, mid - up * h * 0.47, x, mid + down * h * 0.47);
  }
  stroke('#7986CB'); line(LEFT_EDGE + 2, mid, canvasWidth - LEFT_EDGE - 2, mid);
  if (free) { stroke(BAD); strokeWeight(3); line(xAt(shown), top - 2, xAt(shown), top + h + 2); }
  words('start', LEFT_EDGE, top + h + 3, { size: 14, color: '#4a4f6a' });
  words('time', canvasWidth / 2, top + h + 3, { size: 14, color: '#4a4f6a', align: CENTER });
  words('end', canvasWidth - LEFT_EDGE, top + h + 3, { size: 14, color: '#4a4f6a', align: RIGHT });
  // the face, with the mouth hidden until the region has a name
  const s = 0.68, fx = narrow ? -14 : canvasWidth / 2 - 210, fy = 157, sound = SOUNDS[soundAt(shown)];
  const mouth = free ? sound.mouth : region && known ? SOUNDS[soundAt((region.from + region.to) / 2)].mouth : null;
  drawSlate({ x: fx, y: fy, s, mouth: mouth || 'closed', order: mouth ? ['board', 'eyes', 'mouth'] : ['board', 'eyes'] });
  if (!mouth) words('?', fx + 100 * s, fy + 147 * s, { align: CENTER, v: CENTER, size: 24, bold: true, color: '#B84100' });
  const tx = fx + 178 * s, tw = Math.min(330, canvasWidth - tx - 10);
  const lead = free ? `${shown.toFixed(2)} s: ${sound.name}` : quiz.done && !known ? '' : `Region ${region.id}`;
  words(lead, tx, 212, { bold: true, color: NAVY });
  words(free ? (region ? region.look : 'Not one of the five regions.') : known ? region.look : 'The mouth appears after you choose.', tx, 233, { w: tw, size: 15 });
  endFrame();
}
