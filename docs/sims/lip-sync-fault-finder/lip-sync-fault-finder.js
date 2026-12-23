// The Lip-Sync Detective
// CANVAS_HEIGHT: 760
// Watch six broken clips, choose tests, and name the link in the lip-sync chain that broke.

let drawHeight = 250;
const LENGTH = 10000, CLOSE = 80;                      // the sound, and the error that still counts as on time, in ms
// Each word with its sounds, and the pause after it in ms. The times are synthetic.
const LINE = [['Hi!', 'HH AY', 450], ['Put', 'P UH T'], ['the', 'DH AH'], ['pivot', 'P IH V AH T'], ['at', 'AE T'], ['my', 'M AY'], ['shoulder,', 'SH OW L D ER', 250],
  ['and', 'AE N D'], ['my', 'M AY'], ['arm', 'AA R M'], ['can', 'K AE N'], ['wave.', 'W EY V', 500], ['Put', 'P UH T'], ['it', 'IH T'], ['in', 'IH N'], ['the', 'DH AH'],
  ['middle,', 'M IH D AH L', 250], ['and', 'AE N D'], ['I', 'AY'], ['become', 'B IH K AH M'], ['a', 'AH'], ['helicopter,', 'HH EH L IH K AA P T ER', 300], ['which', 'W IH CH'], ['nobody', 'N OW B AA D IY'], ['wants.', 'W AA N T S']];
const ROWS = { A: ['M', 'B', 'P'], C: ['AE', 'AH', 'EH', 'EY', 'IH'], D: ['AA', 'AW', 'AY'], E: ['AO', 'OW', 'ER', 'UH', 'R', 'SH', 'CH', 'JH', 'ZH'], F: ['UW', 'W'], G: ['F', 'V'], H: ['L'] };
const LINKS = ['Offset', 'Clock', 'Mapping', 'Drawing or blending', 'Messages'];
// late(t): how far the mouth is behind the sound at time t. shapeM: the mouth drawn for M, B, and P.
const CASES = [
  { link: 'Offset', late: () => 300, why: 'The same error everywhere is a shift.' },
  { link: 'Clock', late: t => 900 * t / LENGTH, why: 'A growing error is drift.' },
  { link: 'Mapping', late: () => 0, shapeM: 'B', why: 'The timing is right and the shape is wrong.' },
  { link: 'Drawing or blending', late: () => 0, shapeM: 'S', why: 'The right shape never fully arrives.' },
  { link: 'Messages', late: () => 0, dead: true, why: 'The rig was never told the time.' },
  { link: 'Offset', late: () => -320, why: 'The audio was trimmed after alignment.' }
];
const REPAIRED = { late: () => 0 };
const TESTS = [{ id: 'first', label: 'Compare the first word', short: 'First word' }, { id: 'last', label: 'Compare the last word', short: 'Last word' }, { id: 'm', label: 'Step through an M', short: 'An M' }];
let item = CASES[0], healed = false, test = null, run = [], watched = false, results, watchButton, narrow = false;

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
NINE.S = mixMouth('A', 'C', 0.38);                     // an M whose lips never quite meet

// ---------- The clip ----------
const shapeFor = sound => Object.keys(ROWS).find(s => ROWS[s].includes(sound)) || 'B';
const TIMED = (() => {
  const sounds = LINE.reduce((n, w) => n + w[1].split(' ').length, 0), pauses = LINE.reduce((n, w) => n + (w[2] || 0), 0);
  const each = (LENGTH - 500 - pauses) / sounds;
  let t = 500;
  return LINE.map(([word, list, pause]) => {
    const parts = list.split(' ').map((s, i) => ({ sound: s, shape: shapeFor(s), at: t + i * each })), start = t;
    t += parts.length * each;
    const w = { word, start, end: t, parts, pause: pause || 0 };
    t += w.pause;
    return w;
  });
})();
const FIRST = TIMED[0], LAST = TIMED[TIMED.length - 1], MWORD = TIMED.find(w => w.word === 'middle,'), M_AT = MWORD.parts[0].at;
function keysFor(c) {
  const keys = [{ shape: 'X', at: 0 }];
  for (const w of TIMED) {
    for (const p of w.parts) keys.push({ shape: p.shape === 'A' && c.shapeM ? c.shapeM : p.shape, at: p.at });
    if (w.pause || w === LAST) keys.push({ shape: 'X', at: w.end });
  }
  return keys;
}
const playingCase = () => healed ? REPAIRED : item;
// The mouth when the sound is at time t. In a drifting clip the mouth runs slower than the sound.
function mouthFor(c, t) {
  if (c.dead || t <= 0) return mixMouth('X', 'X', 0);
  const own = c.link === 'Clock' ? t / (1 + 900 / LENGTH) : t - c.late(t);
  return mouthNow(c.keys || (c.keys = keysFor(c)), own);
}
const ms = n => `${Math.round(Math.abs(n) / 10) * 10} ms`;

function setup() {
  updateCanvasSize();
  fit();
  const canvas = createCanvas(canvasWidth, drawHeight);
  canvas.parent(document.querySelector('main'));
  window.addEventListener('resize', () => { updateCanvasSize(); fit(); windowResized(); });
  buildPage(canvas, 'The Lip-Sync Detective', 'Which link broke?',
    'Slate says one sentence while the word being heard is shown beside them. After a test, a chart compares the time of a word in the sound with its time on the mouth, or five frames show the mouth around an M. The result of every test is also written below the picture.');
  createElement('style', '.kit-tools { gap: 8px !important; } .kit-tools button { padding: 5px 10px !important; }').parent(document.head);
  ui.note.html(`The cases are synthetic. The clip is silent: the word in orange is the one being heard. An error of ${CLOSE} ms or less counts as on time.` + (CALM ? ' Your device asks for less motion, so mouths switch without gliding.' : ''));
  results = createDiv('').style('margin-bottom', '8px');
  ui.choices.elt.before(results.elt);
  startQuiz({
    items: CASES, noun: 'Case', mastery: 5, attempts: 2, firstTryOnly: true, gated: true,
    prompt: () => 'Watch the case, and run one, two, or three tests. Then name the link that broke.',
    hint: 'Not that link. Run any test you have skipped, and look for the pattern.',
    rightLead: 'Case closed.', wrongLead: 'Not this time.',
    answerText: c => `The link is ${c.link.toLowerCase()}.`, why: c => c.why,
    parts: [{ legend: 'Which link broke?', options: () => LINKS.slice(), answer: c => c.link }],
    onAsk: c => { halt(); item = c; healed = false; test = null; run = []; watched = false; showTools(); report(); },
    onAnswer: (c, ok, picked, over) => { if (over) toolButton('Repair and replay', repair); },
    onReview: c => { halt(); item = c; healed = false; run = TESTS.map(t => t.id); test = c.link === 'Clock' ? 'last' : c.shapeM ? 'm' : 'first'; ui.tools.html(''); report(); },
    onFinish: () => { halt(); test = null; run = []; healed = true; ui.tools.html(''); report(); }
  });
}
// The picture is laid out differently on a narrow screen.
function fit() { narrow = canvasWidth < 600; drawHeight = narrow ? 316 : 250; }

function showTools() {
  ui.tools.html('');
  watchButton = playButton(healed ? 'Watch the repair' : 'Watch the case', () => LENGTH / 1000 + 1.1, () => { test = null; watched = true; press(); }, () => {});
  for (const t of TESTS) {
    const b = toolButton(narrow ? t.short : t.label, () => {
      halt();
      test = t.id;
      if (!run.includes(t.id)) run.push(t.id);
      press(); report();
      if (!quiz.answered) openChoices();
      redraw();
    });
    b.elt.dataset.test = t.id;
    b.attribute('aria-label', t.label);
  }
  press();
}
function press() {
  for (const b of ui.tools.elt.querySelectorAll('[data-test]')) {
    b.classList.toggle('on', b.dataset.test === test);
    b.setAttribute('aria-pressed', String(b.dataset.test === test));
  }
}
function halt() { if (motion) stopMotion(); if (watchButton) watchButton.html(healed ? 'Watch the repair' : 'Watch the case'); }
function repair() {
  halt();
  healed = true; run = []; test = null;
  showTools(); report();
  halt();
  watchButton.elt.click();
  focusOn(watchButton);
}

// What each test shows, in words
function finding(id) {
  const c = playingCase();
  if (c.dead) return 'the mouth never moves';
  if (id === 'm') {
    const late = c.late(M_AT), when = Math.abs(late) <= CLOSE ? 'on time' : `${ms(late)} ${late > 0 ? 'late' : 'early'}`;
    return (c.shapeM === 'B' ? 'the mouth shows teeth' : c.shapeM === 'S' ? 'the lips stay open by a sliver' : 'the lips close') + `, ${when}`;
  }
  const late = c.late(id === 'first' ? FIRST.start : LAST.end);
  return Math.abs(late) <= CLOSE ? 'the mouth is on time' : `the mouth is ${ms(late)} ${late > 0 ? 'late' : 'early'}`;
}
function report() {
  const names = { first: 'First word', last: 'Last word', m: 'An M' };
  results.html(run.length ? TESTS.filter(t => run.includes(t.id)).map(t => `<strong>${names[t.id]}:</strong> ${finding(t.id)}.`).join('<br>') : '');
  results.elt.setAttribute('aria-live', 'polite');
}

function draw() {
  startFrame();
  const c = playingCase(), t = motion ? motionTime() * 1000 : 0;
  const s = narrow ? 0.62 : 1.02, px = narrow ? 14 : 226, py = narrow ? 146 : 12, pw = canvasWidth - px - 14, ph = drawHeight - py - 10;
  drawSlate({ x: narrow ? canvasWidth / 2 - 62 : 12, y: narrow ? 6 : 14, s, mouth: test === 'm' ? mouthFor(c, M_AT + c.late(M_AT) + 20) : motion ? mouthFor(c, t) : mouthFor(c, 0), clap: motion ? 0 : -10 });
  card(px, py, pw, ph);
  if (motion) heard(px, py, pw, ph, t);
  else if (test === 'm') strip(px, py, pw, ph, c);
  else if (test) tracks(px, py, pw, ph, c, test === 'first' ? FIRST : LAST);
  else {
    words(healed ? (quiz.done ? 'All six cases are closed.' : 'This clip is repaired.') : 'No tests have been run.', px + pw / 2, py + ph / 2 - 20, { align: CENTER, bold: true, color: NAVY });
    if (!quiz.done) words(healed ? 'Watch it, or run the tests again.' : 'Watch the case, or choose a test.', px + pw / 2, py + ph / 2 + 4, { align: CENTER });
  }
  endFrame();
}

// The sentence, with the word being heard now
function heard(x, y, w, h, t) {
  words('Heard now', x + 12, y + 9, { size: 14, bold: true, color: '#4a4f6a' });
  const size = narrow ? 16 : 20, gap = size * 0.3, tall = size * 1.45;
  let cx = x + 12, cy = y + 32;
  for (const word of TIMED) {
    const on = t >= word.start && t < word.end;
    textSize(size); textStyle(NORMAL); const wide = textWidth(word.word);
    if (cx + wide > x + w - 10) { cx = x + 12; cy += tall; }
    if (on) { noStroke(); fill('#FFB74D'); rect(cx - 3, cy - 3, wide + 6, size + 7, 4); }
    words(word.word, cx, cy, { size, color: on ? NAVY : '#1c1c28' });
    cx += wide + gap;
  }
  const by = y + h - 16;
  noStroke(); fill('#D5D9EE'); rect(x + 12, by, w - 24, 6, 3); fill(INDIGO); rect(x + 12, by, (w - 24) * Math.min(1, t / LENGTH), 6, 3);
}

// One word in the sound and on the mouth, on a shared ruler
function tracks(x, y, w, h, c, word) {
  const first = word === FIRST, focus = first ? word.start : word.end, from = focus - (first ? 500 : 900), span = first ? 1400 : 2100;
  const at = v => x + 66 + (w - 80) * (v - from) / span, y1 = y + 36, box = narrow ? 34 : 50, y2 = y1 + box + (narrow ? 12 : 26);
  words(`"${word.word.replace(/[.!,]/g, '')}": when does it ${first ? 'start' : 'end'}?`, x + 12, y + 9, { bold: true, color: NAVY });
  words('Sound', x + 10, y1 + box / 2, { size: 14, v: CENTER }); words('Mouth', x + 10, y2 + box / 2, { size: 14, v: CENTER });
  stroke('#C5CAE9'); strokeWeight(2); line(x + 66, y1 + box / 2, x + w - 12, y1 + box / 2); line(x + 66, y2 + box / 2, x + w - 12, y2 + box / 2);
  stroke(INDIGO); strokeWeight(3);
  for (let v = word.start; v < word.end; v += span / 90) { const a = box / 2 * (0.35 + 0.6 * Math.abs(Math.sin(v / 47))) * Math.min(1, (word.end - v) / 60, (v - word.start + 12) / 50); line(at(v), y1 + box / 2 - a, at(v), y1 + box / 2 + a); }
  const heardAt = at(focus);
  if (!c.dead) {
    const shift = v => v + c.late(v), a = shift(word.start), b = shift(word.end);
    noStroke(); fill('#FFCC80'); stroke('#B85C00'); strokeWeight(2); rect(at(a), y2 + 4, at(b) - at(a), box - 8, 6);
    const seenAt = at(shift(focus));
    stroke('#B85C00'); strokeWeight(2.5); line(seenAt, y2 - 5, seenAt, y2 + box + 5);
  }
  stroke(NAVY); strokeWeight(2.5); drawingContext.setLineDash([5, 5]); line(heardAt, y1 - 4, heardAt, y2 + box + 5); drawingContext.setLineDash([]);
  // the ruler
  const ry = y2 + box + 9;
  stroke('#5C6484'); strokeWeight(1.5); line(at(from), ry, at(from + span), ry);
  for (let v = Math.ceil(from / 500) * 500; v <= from + span; v += 500) { stroke('#5C6484'); strokeWeight(1.5); line(at(v), ry, at(v), ry + 5); words(`${(v / 1000).toFixed(1)} s`, constrain(at(v), x + 80, x + w - 20), ry + 7, { size: 14, align: CENTER }); }
}

// Five frames around the M on the mouth, 40 ms apart
function strip(x, y, w, h, c) {
  words('The M in "middle," frame by frame', x + 12, y + 9, { bold: true, color: NAVY });
  const late = c.dead ? 0 : c.late(M_AT), each = (w - 24) / 5, box = Math.min(each - 6, h - 86), top = y + 34;
  for (let i = 0; i < 5; i++) {
    const d = (i - 2) * 40, cx = x + 12 + each * (i + 0.5), k = box / 78;
    card(cx - box / 2, top, box, box * 0.86, CREAM, i === 2 ? '#D84315' : '#9FA8DA', 6);
    const g = drawingContext;
    g.save(); g.translate(cx - 100 * k, top + box * 0.43 - 145 * k); g.scale(k, k); g.lineCap = 'round'; g.lineJoin = 'round';
    inkMouth(g, mouthFor(c, M_AT + late + 20 + d)); g.restore();
    const n = Math.round((late + d) / 10) * 10;
    words(`${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}`, cx, top + box * 0.86 + 5, { size: 14, align: CENTER, bold: i === 2 });
  }
  words(narrow ? 'Milliseconds after the M is heard' : 'Milliseconds after the M is heard. The middle frame is its best.', x + 12, top + box * 0.86 + 25, { size: 14 });
}
