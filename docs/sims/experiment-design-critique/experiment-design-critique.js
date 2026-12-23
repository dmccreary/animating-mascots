// Spot the Unfair Test
// CANVAS_HEIGHT: 665
// Name the flaw in each study plan, choose a repair, and read the improved plan.

let drawHeight = 206;
const SOUND = 'Sound plan', CHOSEN = 'Not randomly assigned', MIXED = 'More than one thing differs',
  WRONG = 'Measures the wrong thing', AFTER = 'Chosen after seeing the results';
const VERDICTS = [SOUND, CHOSEN, MIXED, WRONG, AFTER];
const COLUMN = { [CHOSEN]: 0, [MIXED]: 1, [WRONG]: 2, [AFTER]: 2 };    // where each flaw is marked
const CHANCE = 'A computer assigns students to two groups by chance.';
// labels: how the groups are made, what the pages hold, and what is measured. keen: keen students in each group of six.
const PLANS = [
  { text: 'Four hundred students pick the still page or the animated page. Both pages have the same text. Everyone takes the same test, and the scores are compared.',
    verdict: CHOSEN, why: 'Keen students may pick the animation. A large group does not fix that.', keen: [1, 5],
    labels: ['400 students pick a page', 'Same text on both', 'Same test for all'], fixed: 'A computer assigns all 400 by chance', measure: 'test',
    repairs: [['Let a computer assign each student by chance'], ['Ask 400 more students to pick', 'A bigger unfair comparison is still unfair.'], ['Give everyone a longer test', 'The groups would still differ before the test began.']],
    improved: 'A computer assigns each of the 400 students to a page by chance. Both pages have the same text, and everyone takes the same test.' },
  { text: `${CHANCE} The animated page also has an extra worked example. Both groups take the same test.`,
    verdict: MIXED, why: 'The example might explain any gain.', keen: [3, 3],
    labels: ['A computer assigns by chance', 'Animated page has an extra example', 'Same test for all'], fixed: 'Both pages have the example', measure: 'test',
    repairs: [['Put the same example on both pages'], ['Let students pick the page they like', 'Now the groups would differ as well.'], ['Report the scores of the animated group only', 'With no other group, there is nothing to compare.']],
    improved: `${CHANCE} Both pages have the same worked example, so only the mascot differs. Both groups take the same test.` },
  { text: `${CHANCE} Both pages have the same text. Both groups take the same test after three days, and the plan was written first.`,
    verdict: SOUND, why: 'Only the mascot differs.', keen: [3, 3],
    labels: ['A computer assigns by chance', 'Same text on both', 'Same test after 3 days, planned first'], measure: 'test' },
  { text: `${CHANCE} Both pages have the same text. Students rate how much they liked the page, and the report says that the animated group learned more.`,
    verdict: WRONG, why: 'Liking is not learning.', keen: [3, 3],
    labels: ['A computer assigns by chance', 'Same text on both', 'Students rate how much they liked it'], fixed: 'Both groups take a test', measure: 'liking',
    repairs: [['Give both groups a test of the idea'], ['Use a rating from 1 to 10', 'A finer rating still measures liking.'], ['Collect ratings from more students', 'More ratings are still ratings.']],
    improved: `${CHANCE} Both pages have the same text. Both groups take a test that asks them to use the idea.` },
  { text: 'Class 1 sees the still page, and Class 2 sees the animated page. Both classes have the same teacher, the same text, and the same test.',
    verdict: CHOSEN, why: 'The classes may already differ.', keen: [2, 4],
    labels: ['Class 1: still. Class 2: animated', 'Same text on both', 'Same test for all'], fixed: 'Both classes mixed, assigned by chance', measure: 'test',
    repairs: [['Mix the classes and assign each student by chance'], ['Give Class 2 a second lesson', 'Then two things would differ.'], ['Average the scores of both classes together', 'Then you could not compare still with animated.']],
    improved: 'A computer mixes both classes and assigns each student to a page by chance. The teacher, the text, and the test stay the same.' },
  { text: `${CHANCE} Both pages have the same text. Twelve things are measured, and the report shows only the one that favored animation.`,
    verdict: AFTER, why: 'With enough measures, one will look good by chance.', keen: [3, 3],
    labels: ['A computer assigns by chance', 'Same text on both', '12 things measured, 1 reported'], fixed: '1 main measure chosen first, all 12 reported', measure: 'twelve',
    repairs: [['Name the main measure first, and report all twelve'], ['Measure twelve more things', 'That gives chance more ways to win.'], ['Report the best two measures', 'They would still be chosen after seeing the results.']],
    improved: `${CHANCE} The main measure is named before the study begins, and the report shows all twelve.` }
];
let small = 15, plan = PLANS[0], stage = 0;     // stage: 0 not judged, 1 judged, 2 repaired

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
  if (canvasWidth < 560) drawHeight = 292;
  const canvas = createCanvas(canvasWidth, drawHeight);
  canvas.parent(document.querySelector('main'));
  buildPage(canvas, 'Spot the Unfair Test', 'Would you believe this result?',
    'A diagram of the study plan in three parts: how the groups are made, the still and animated pages, and what is measured. After your answer, the part with the flaw is marked, and orange dots show how many keen students are in each group.');
  // on a phone, five or more short choices sit in two columns
  createElement('style', '@media (max-width: 560px) { .kit-group:has(> button:nth-of-type(5)) { display: grid; grid-template-columns: 1fr 1fr; } .kit-group:has(> button:nth-of-type(5)) .kit-legend { grid-column: 1 / -1; } .kit-group:has(> button:nth-of-type(5)) button { font-size: 15px; padding: 4px 9px; line-height: 1.2; } }').parent(document.head);
  startQuiz({
    items: shuffled(PLANS), noun: 'Plan', mastery: 5, attempts: 2, firstTryOnly: true,
    prompt: p => p.text,
    parts: [{ legend: 'Your verdict', options: () => VERDICTS.slice(), answer: p => p.verdict }],
    hint: 'That is not the main problem here. Look at the groups, the pages, and the measure, one at a time.',
    rightLead: 'Good eye.', wrongLead: 'Not this time.',
    answerText: p => `Verdict: ${p.verdict}.`, why: p => p.why,
    onAsk: p => { plan = p; stage = 0; },
    onAnswer: (p, ok, value, done) => {
      if (!done) return;
      stage = 1;
      if (p.repairs) setTimeout(() => askRepair(p), 0);    // after the kit has finished its own step
    },
    onReview: p => { plan = p; stage = 1; },
    onRestart: () => { quiz.items = shuffled(PLANS); }
  });
}

// The repair is not scored. The next plan opens once a repair works.
function askRepair(p) {
  clearChoices();
  setNav([]);
  const right = p.repairs[0][0];
  const group = choiceGroup(shuffled(p.repairs.map(r => r[0])), (value, g) => {
    if (stage === 2) return;
    if (value !== right) {
      const b = g.buttons.find(x => x.choice === value);
      b.attribute('disabled', ''); b.addClass('wrong'); b.html('✗ ' + b.html());
      say('bad', 'That does not repair it.', p.repairs.find(r => r[0] === value)[1]);
      return;
    }
    stage = 2;
    lockGroup(g, right, value);
    say('good', 'The improved plan:', p.improved);
    const last = quiz.index === quiz.items.length - 1;
    focusOn(setNav([{ label: last ? 'See how you did' : 'Next plan', fn: () => { if (last) finishQuiz(); else { quiz.index++; askItem(true); } } }]));
    redraw();
  }, 'Now choose a repair (not scored)');
  focusOn(group.buttons[0]);
}

function draw() {
  startFrame();
  const narrow = canvasWidth < 560, gap = 10, w = narrow ? canvasWidth - 16 : (canvasWidth - gap * 4) / 3, h = narrow ? 88 : 190;
  const bad = plan.verdict === SOUND ? -1 : COLUMN[plan.verdict];
  ['1. The groups', '2. The pages', '3. The measure'].forEach((title, i) => {
    const x = narrow ? 8 : gap + i * (w + gap), y = 8 + (narrow ? i * (h + 7) : 0);
    const flaw = stage > 0 && i === bad, good = stage === 2 || bad < 0 && stage > 0;
    card(x, y, w, h, flaw ? (good ? '#E9F6EB' : '#FDEEEC') : 'white', '#9FA8DA');
    if (flaw || (bad < 0 && stage > 0)) { noFill(); stroke(good ? GOOD : BAD); strokeWeight(4); rect(x, y, w, h, 8); }
    const tx = narrow ? x + w * 0.5 : x + 10, tw = narrow ? w * 0.5 - 8 : w - 20;
    words(title, tx, y + 9, { bold: true, color: NAVY, size: 15 });
    if (flaw) words(good ? '✓ Fixed' : '✗ Flaw', x + w - 8, y + 9, { align: RIGHT, bold: true, size: 14, color: good ? GOOD : BAD });
    words(flaw && good ? plan.fixed : plan.labels[i], tx, y + (narrow ? 30 : 136), { w: tw, h: 56, size: 15 });
    const px = narrow ? x + 8 : x + (w - 190) / 2, py = narrow ? y + 6 : y + 34, s = narrow ? Math.min(0.82, (w * 0.5 - 14) / 190) : 1;
    if (i === 0 && stage > 0) words('★ = keen on the topic', tx, y + (narrow ? 68 : 171), { size: 14 });
    small = narrow ? 14.2 / s : 15;             // the pictures shrink on a phone, but their words do not
    push(); translate(px, py); scale(s);
    [drawGroups, drawPages, drawMeasure][i]();
    pop();
  });
  endFrame();
}

// Each picture is 190 wide and 96 tall.
function drawGroups() {
  const fixed = stage === 2 && COLUMN[plan.verdict] === 0, keen = fixed ? [3, 3] : plan.keen;
  for (let g = 0; g < 2; g++) {
    const x = g * 98;
    fill('#F5F6FC'); stroke('#9FA8DA'); strokeWeight(1); rect(x, 0, 92, 72, 8);
    for (let k = 0; k < 6; k++) {
      const cx = x + 18 + (k % 3) * 28, cy = 20 + Math.floor(k / 3) * 33, isKeen = stage > 0 && k < keen[g];
      fill(isKeen ? ORANGE : '#C5CAE9'); stroke(NAVY); strokeWeight(1.5);
      arc(cx, cy + 14, 20, 20, PI, TWO_PI, CHORD); circle(cx, cy - 2, 12);
      if (isKeen) words('★', cx, cy + 10, { align: CENTER, v: CENTER, size: 9, color: NAVY });
    }
  }
  words('Still', 46, 75, { align: CENTER, size: small }); words('Animated', 144, 75, { align: CENTER, size: small });
}
function drawPages() {
  const fixed = stage === 2 && plan.verdict === MIXED;
  for (let g = 0; g < 2; g++) {
    const x = g * 98;
    fill('white'); stroke(NAVY); strokeWeight(1.5); rect(x, 0, 92, 72, 4);
    drawSlate({ x: x + 3, y: 4, s: 0.21, armR: g ? 110 : 0, mouth: g ? 'open' : 'smile' });
    if (g) { noFill(); stroke('#B84100'); strokeWeight(2); arc(x + 41, 14, 12, 14, -1, 1); arc(x + 41, 14, 21, 22, -1, 1); }
    stroke('#7986CB'); strokeWeight(3);
    for (let k = 0; k < 4; k++) line(x + (k ? 50 : 60), 12 + k * 10, x + 84, 12 + k * 10);
    if (plan.verdict === MIXED && (g || fixed)) {
      fill(CREAM); stroke('#B84100'); strokeWeight(2); rect(x + 6, 50, 80, 18, 3);
      words('example', x + 46, 59, { align: CENTER, v: CENTER, size: small });
    } else { stroke('#7986CB'); strokeWeight(3); line(x + 8, 56, x + 84, 56); line(x + 8, 64, x + 70, 64); }
    words(g ? 'Animated' : 'Still', x + 46, 75, { align: CENTER, size: small });
  }
}
function drawMeasure() {
  const kind = stage === 2 && plan.verdict === WRONG ? 'test' : plan.measure, all = stage === 2;
  if (kind === 'test') {
    fill('white'); stroke(NAVY); strokeWeight(2); rect(60, 0, 70, 90, 4);
    for (let k = 0; k < 4; k++) {
      fill(k === 1 ? ORANGE : 'white'); stroke(NAVY); strokeWeight(1.5); circle(74, 28 + k * 16, 9);
      stroke('#7986CB'); strokeWeight(3); line(86, 28 + k * 16, 120, 28 + k * 16);
    }
    words('Test', 95, 4, { align: CENTER, bold: true, size: small, color: NAVY });
  } else if (kind === 'liking') {
    for (let k = 0; k < 5; k++) words(k < 4 ? '★' : '☆', 23 + k * 36, 30, { align: CENTER, v: CENTER, size: 32, color: '#B84100' });
    words('"I liked it!"', 95, 60, { align: CENTER, size: small });
  } else {
    const high = [22, 40, 30, 18, 36, 26, 68, 32, 20, 38, 28, 24];
    stroke(NAVY); strokeWeight(1.5); line(4, 88, 186, 88);
    high.forEach((v, k) => {
      const shown = all || k === 6;
      fill(k === 6 ? ORANGE : shown ? '#9FA8DA' : 'white'); stroke(shown ? NAVY : '#7986CB'); strokeWeight(1.5);
      rect(8 + k * 15, 88 - v, 11, v);
    });
    words(all ? 'all reported' : 'reported', 103, 7, { align: CENTER, v: CENTER, size: small, bold: true });
  }
}
