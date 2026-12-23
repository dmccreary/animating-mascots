// Thirty Seconds, No Refunds
// CANVAS_HEIGHT: 1130
// Compose a thirty-second promo from scene cards. The clock, the word count, and five rules push back.

let drawHeight = 250;
const LOW = 25, HIGH = 30, MOST_WORDS = 70;
const SLOTS = ['Hook', 'Who and what', 'Proof', 'Invitation', 'Address'];
// needs is in seconds. why explains a card that fits no slot.
const CARDS = [
  { id: 'hook', text: 'What if your textbook could wave back?', fits: 0, words: 7, needs: 3 },
  { id: 'hello', text: 'Hello, and welcome to our very first video about our new textbook.', fits: -1, words: 12, needs: 5, why: 'It delays the hook.' },
  { id: 'slate', text: "I'm Slate, and I'll teach you to animate a mascot.", fits: 1, words: 10, needs: 4.5 },
  { id: 'makers', text: 'This book was written over many months by a dedicated team using many tools.', fits: -1, words: 14, needs: 6, why: 'It talks about the makers.' },
  { id: 'pivot', text: 'Change the pivot, and see what happens. Oh. Oh no.', extra: 'live demonstration', fits: 2, words: 10, needs: 7 },
  { id: 'panels', text: 'Draw one. Give it a voice. Match every sound to a mouth.', extra: 'three panels', fits: 2, words: 12, needs: 6.5 },
  { id: 'list', text: 'It has twenty chapters, a glossary, quizzes, a graph, references, and simulations on every topic.', fits: -1, words: 15, needs: 6.5, why: 'It lists features without showing one.' },
  { id: 'play', text: 'Sound and picture, together. Come and play!', fits: 3, words: 7, needs: 4 },
  { id: 'address', text: 'The address on screen, silent', fits: 4, words: 0, needs: 3, silent: true }
];
// The mouth shapes of each word, in the nine-shape system of Chapter 15
const SPELL = {
  "what": 'FCB', "if": 'CG', "your": 'BE', "textbook": 'BCBAEB', "could": 'BEB', "wave": 'FCG', "back": 'ACB', "hello": 'BCHE',
  "and": 'CB', "welcome": 'FCHBCA', "to": 'BF', "our": 'DCE', "very": 'GCEB', "first": 'GEB', "video": 'GCBE', "about": 'CADB',
  "new": 'BF', "i'm": 'DA', "slate": 'BHCB', "i'll": 'DH', "teach": 'BE', "you": 'BF', "animate": 'CBCACB', "a": 'C',
  "mascot": 'ACBDB', "this": 'BCB', "book": 'AEB', "was": 'FCB', "written": 'ECB', "over": 'EGCE', "many": 'ACB', "months": 'ACB',
  "by": 'AD', "dedicated": 'BCBCBCBCB', "team": 'BA', "using": 'BFBCB', "tools": 'BFHB', "change": 'ECBE', "the": 'BC', "pivot": 'ACGCB',
  "see": 'B', "happens": 'BCACB', "oh": 'E', "no": 'BE', "draw": 'BE', "one": 'FCB', "give": 'BCG', "it": 'CB',
  "voice": 'GEB', "match": 'ACE', "every": 'CGCEB', "sound": 'BDB', "mouth": 'ADB', "has": 'BCB', "twenty": 'BFCB', "chapters": 'ECABCEB',
  "glossary": 'BHEBCEB', "quizzes": 'BFCBCB', "graph": 'BECG', "references": 'ECGCECB', "simulations": 'BCABCHCECB', "on": 'EB', "topic": 'BDACB', "picture": 'ACBECE',
  "together": 'BCBCBCE', "come": 'BCA', "play": 'AHC'
};
let slots, current, deck, lastPlaced, player, slotButtons, cardButtons, checked, complete;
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

const plainMouth = SLATE_LAYERS.mouth;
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
SLATE_LAYERS.mouth = (c, o) => (o.mouth && o.mouth.d ? inkMouth(c, o.mouth) : plainMouth(c, o));

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, drawHeight);
  canvas.parent(document.querySelector('main'));
  setHeight();
  for (const c of CARDS) timeWords(c);
  buildPage(canvas, 'Thirty Seconds, No Refunds', 'What earns its place?',
    'A small film screen shows the scene that you placed last. Below it, a clock from 0 to 36 seconds fills with your scenes. A band marks the goal, from 25 to 30 seconds.');
  ui.note.html('The cards and times were written for this sim. Playback is silent, with captions.');
  restart();
}

// A narrow screen puts the numbers below the picture. This runs before the kit answers the same event.
function setHeight() { drawHeight = document.querySelector('main').clientWidth < 600 ? 226 : 206; }
window.addEventListener('resize', setHeight);

function restart() {
  if (motion) stopMotion();
  slots = SLOTS.map(() => []); current = 0; lastPlaced = null; checked = 0; complete = false;
  deck = shuffled(CARDS);
  ui.tools.html(''); clearChoices(); say();
  player = playButton('Play the storyboard', total, () => { if (complete) say(); }, () => redraw());
  setPrompt('Choose a slot, and then a card. Choose it again to take it out. Only Proof holds two.');
  setScore('Rules met: not checked yet');
  setNav([{ label: 'Check the rules', fn: checkRules }]);
  slotButtons = choiceGroup(SLOTS.map((name, i) => ({ label: name, value: i })), i => { current = i; refresh(); }, 'Slots, in order');
  cardButtons = choiceGroup(Object.assign(deck.map(c => ({ label: c.text, value: c })), { wide: true }), toggleCard, 'Cards');
  cardButtons.bar.style('grid-template-columns', 'repeat(auto-fit, minmax(210px, 1fr))').style('gap', '6px 8px').style('align-items', 'stretch');
  for (const b of slotButtons.buttons) b.style('padding', '4px 10px');
  refresh();
}

const placed = () => slots.flatMap((list, s) => list.map(c => ({ c, s })));
const total = () => placed().reduce((sum, p) => sum + p.c.needs, 0);
const wordCount = () => placed().reduce((sum, p) => sum + p.c.words, 0);
const quote = c => (c.silent ? 'The address card' : `"${c.text.split(' ').slice(0, 4).join(' ').replace(/[,.]$/, '')}…"`);

function toggleCard(c) {
  if (motion) stopMotion();
  player.html('Play the storyboard');
  const home = slots.findIndex(list => list.includes(c));
  if (home >= 0) { slots[home] = slots[home].filter(x => x !== c); current = home; lastPlaced = null; say(); }
  else if (current === 2 && slots[2].length === 2) { say('info', 'Proof is full.', 'Take one of its two cards out first.'); return; }
  else {
    if (current !== 2) slots[current] = [];
    slots[current].push(c);
    lastPlaced = c;
    say();
    if (current !== 2 || slots[2].length === 2) {          // move on to the next empty slot
      const next = SLOTS.findIndex((_, i) => i > current && !slots[i].length);
      if (next >= 0) current = next;
    }
  }
  refresh();
}

function refresh() {
  slotButtons.buttons.forEach((b, i) => {
    const n = slots[i].length;
    b.html(`${i + 1}. ${SLOTS[i]}${n ? (i === 2 ? ` (${n} of 2)` : ' ✓') : ''}`);
    b.elt.classList.toggle('on', i === current); b.attribute('aria-pressed', i === current);
  });
  cardButtons.buttons.forEach((b, i) => {
    const c = deck[i], home = slots.findIndex(list => list.includes(c));
    const size = c.silent ? `no words, ${c.needs} s` : `${c.words} words, ${c.needs} s${c.extra ? `, with ${c.extra === 'three panels' ? '' : 'a '}${c.extra}` : ''}`;
    b.html(`${c.silent ? c.text : `"${c.text}"`} <small style="font-size:14px; font-weight:normal; color:#3d4260">${home >= 0 ? `<strong>In ${SLOTS[home]}.</strong> ` : ''}${size}</small>`);
    b.elt.classList.toggle('on', home >= 0); b.attribute('aria-pressed', home >= 0);
    b.style('padding', '4px 9px'); b.style('font-weight', 'normal'); b.style('font-size', '15px');
  });
  if (placed().length) player.removeAttribute('disabled'); else player.attribute('disabled', '');
  redraw();
}

// Each rule returns '' when it is met, or says what is wrong.
function judgeRules() {
  const all = placed(), time = total(), count = wordCount(), wrong = all.filter(p => p.c.fits !== p.s), astray = wrong.filter(p => !p.c.why);
  const empty = SLOTS.filter((_, i) => !slots[i].length);
  let clock = 0, hookAt = -1;
  for (const p of all) { if (p.c.id === 'hook') hookAt = clock; clock += p.c.needs; }
  const last = all.length ? all[all.length - 1].c : null, address = CARDS.find(c => c.id === 'address');
  return [
    ['Every slot filled by a card that fits', [...wrong.filter(p => p.c.why).map(p => `${quote(p.c)}: ${p.c.why}`),
      ...(astray.length ? [`in the wrong slot: ${astray.map(p => quote(p.c)).join(', ')}.`] : []), ...(empty.length ? [`still empty: ${empty.join(', ')}.`] : [])].map((t, i) => (i ? t[0].toUpperCase() + t.slice(1) : t)).join(' ')],
    ['From 25 to 30 s', time < LOW ? `the scenes last ${time} s. ${slots[2].length === 1 ? 'Proof has room for one more card.' : 'There is time to show something.'}` : time > HIGH ? `the scenes last ${time} s. Something has to go.` : ''],
    [`At most ${MOST_WORDS} words`, count > MOST_WORDS ? `there are ${count}. Cut what a picture could show.` : ''],
    ['The hook at 0 s', hookAt === 0 ? '' : hookAt < 0 ? 'no hook has been placed yet.' : `it waits until ${hookAt} s.`],
    ['The address last, for 3 s', last === address && last.needs === 3 ? '' : all.some(p => p.c === address) ? 'another scene comes after it.' : 'the viewer never sees where to go.']
  ];
}

function checkRules() {
  if (motion) stopMotion();
  player.html('Play the storyboard');
  if (!placed().length) { say('info', 'The storyboard is empty.', 'Place a card first.'); return; }
  checked++;
  const rules = judgeRules(), met = rules.filter(r => !r[1]).length;
  setScore(`Rules met: ${met} of 5`);
  complete = met === 5;
  if (complete) {
    const spoken = Math.round(wordCount() / 2.5);
    say('good', 'That is a promo!', `It runs ${total()} s with ${wordCount()} words, and you met the goal for this activity. At 2.5 words a second, Slate speaks for about ${spoken} s. The pictures have the rest. Play it, and notice what you left out.`);
    focusOn(setNav([{ label: 'Check the rules', fn: checkRules }, { label: 'Start again', plain: true, fn: () => { restart(); focusOn(ui.prompt); } }]));
  } else {
    say('bad', 'Take two!', rules.map((r, i) => (r[1] ? `<br>✗ <strong>${r[0]}:</strong> ${r[1]}` : '')).join('')
      + (met ? `<br>✓ ${rules.filter(r => !r[1]).map(r => r[0]).join('. ✓ ')}.` : ''));
    setNav([{ label: 'Check the rules', fn: checkRules }]);
    focusOn(ui.buttons.elt.querySelector('button') && { elt: ui.buttons.elt.querySelector('button') });
  }
  redraw();
}

// Give every word a time inside its scene. Extra time falls between the sentences.
function timeWords(c) {
  c.spoken = []; c.keys = [{ shape: 'X', at: 0 }];
  if (c.silent) return;
  const list = c.text.split(' '), each = Math.min(0.4, (c.needs - 0.4) / list.length);
  const stops = list.filter((w, i) => /[.!?]$/.test(w) && i < list.length - 1).length;
  const pause = stops ? (c.needs - 0.4 - each * list.length) / stops : 0;
  let t = 0.2;
  list.forEach((w, i) => {
    c.spoken.push({ w, t });
    const shapes = SPELL[w.toLowerCase().replace(/[^a-z']/g, '')] || 'C';
    [...shapes].forEach((s, k) => c.keys.push({ shape: s, at: (t + each * k / shapes.length) * 1000 }));
    t += each;
    if (/[.!?]$/.test(w)) { c.keys.push({ shape: 'X', at: t * 1000 }); if (i < list.length - 1) t += pause; }
  });
}

// ---------- Drawing ----------

const wave01 = (t, rate) => 0.5 - 0.5 * Math.cos(t * rate * Math.PI * 2);
const rise = (t, a, b) => { const p = Math.max(0, Math.min(1, (t - a) / (b - a))); return p * p * (3 - 2 * p); };

// One scene, drawn in a frame that is 320 by 180. k is the time inside the scene, in seconds.
function drawScene(c, k, moving) {
  const g = drawingContext, face = { mouth: moving && !CALM ? mouthNow(c.keys, k * 1000) : 'smile', fingers: 3 };
  const type = (t, x, y, size, color, align) => words(t, x, y, { size, color: color || NAVY, bold: true, align: align || CENTER });
  const back = color => { noStroke(); fill(color); rect(0, 0, 320, 180); };
  if (!moving || CALM) k = c.needs * 0.55;
  if (c.id === 'hook') {
    back('#C5CAE9'); fill('white'); rect(86, 10, 148, 180, 6);
    fill('#C9CDDD'); for (let i = 0; i < 4; i++) rect(98, 18 + i * 9, i % 2 ? 90 : 124, 4, 2);
    drawSlate({ x: 118, y: 46, s: 0.42, ...face, armR: 125 * rise(k, 0.5, 1.2) - 25 * wave01(Math.max(0, k - 1.2), 1.6), lookX: 2 });
  } else if (c.id === 'hello') {
    back('#DDE1EC'); type('Welcome to', 160, 16, 20, '#4a4f6a'); type('our video', 160, 40, 20, '#4a4f6a');
    drawSlate({ x: 118, y: 62, s: 0.42, ...face, armR: 20 });
  } else if (c.id === 'slate') {
    back('#FFE0B2'); drawSlate({ x: 16, y: 16, s: 0.72, ...face, armR: 105 + 25 * wave01(k, 1.2) });
    type('Animating', 236, 58, 25); type('Mascots', 236, 88, 25);
  } else if (c.id === 'makers') {
    back('#DDE1EC');
    for (let i = 0; i < 12; i++) { stroke('#7b8099'); strokeWeight(1.5); fill(k > i * 0.35 ? '#B8BDD3' : 'white'); rect(24 + (i % 4) * 34, 30 + floor(i / 4) * 40, 28, 32, 3); }
    drawSlate({ x: 190, y: 40, s: 0.6, ...face, brows: 'worried' });
  } else if (c.id === 'pivot') {
    back('#E8EAF6');
    const slip = rise(k, 1.6, 3), wild = k > 3 ? 1 : 0;
    drawSlate({ x: 20, y: 14, s: 0.74, ...face, brows: wild ? 'worried' : 'neutral', lookX: 3 * wild, pivotR: [158 + 26 * slip, 122 + 20 * slip], armR: wild ? 60 + 230 * wave01(k - 3, 0.35) : 40 * wave01(k, 0.8) });
    stroke(NAVY); strokeWeight(5); line(206, 96, 300, 96); fill(ORANGE); strokeWeight(3); circle(212 + 80 * slip, 96, 20);
    type('Pivot', 253, 66, 18);
  } else if (c.id === 'panels') {
    back('#C5CAE9');
    const stop = c.spoken.filter((v, i) => i && /[.!?]$/.test(c.spoken[i - 1].w)).map(v => v.t);
    for (let i = 0; i < 3; i++) {
      const on = i === 0 || k >= stop[i - 1] - 0.25 || !moving || CALM;
      stroke(NAVY); strokeWeight(2.5); fill(on ? 'white' : '#9FA8DA'); rect(10 + i * 103, 22, 94, 136, 6);
      if (!on) continue;
      if (i === 0) drawSlate({ x: 19, y: 48, s: 0.38, fingers: 3 });
      if (i === 1) { stroke(INDIGO); strokeWeight(5); for (let j = 0; j < 8; j++) { const h = 10 + 34 * Math.abs(Math.sin(j * 1.9)) * (moving && !CALM ? 0.5 + 0.5 * wave01(k + j * 0.2, 1.3) : 1); line(125 + j * 10, 90 - h, 125 + j * 10, 90 + h); } }
      if (i === 2) { g.save(); g.translate(263, 90); g.scale(1.25, 1.25); g.translate(-100, -145); inkMouth(g, moving && !CALM ? mouthNow(c.keys, k * 1000) : mixMouth('D', 'D', 0)); g.restore(); }
    }
  } else if (c.id === 'list') {
    back('#DDE1EC');
    for (let i = 0; i < 6; i++) if (k > i * 0.55) { noStroke(); fill('#7b8099'); circle(34, 27 + i * 25, 8); rect(48, 23 + i * 25, 100 + (i * 37) % 60, 9, 3); }
    drawSlate({ x: 214, y: 50, s: 0.5, ...face, brows: 'worried', lookX: -3 });
  } else if (c.id === 'play') {
    back('#FFE0B2');
    const snap = k < 0.5 ? -10 - 30 * rise(k, 0, 0.4) : -40 + 40 * rise(k, 0.5, 0.6);
    drawSlate({ x: 88, y: 14, s: 0.74, ...face, clap: moving && !CALM ? snap : -30, armL: 95, armR: 95, brows: 'neutral', browLift: 4 });
  } else {
    back(NAVY); type("Your book's address", 160, 52, 24, 'white'); type('goes here', 160, 84, 24, 'white');
    fill(ORANGE); rect(70, 122, 180, 6, 3);
  }
}

// Leaving a clipped area changes the real colors without telling p5.js. This brings them back in step.
function resync() { fill(1); fill(2); stroke(1); stroke(2); strokeWeight(1); strokeWeight(2); }
function draw() {
  startFrame();
  const all = placed(), t = motionTime(), wide = canvasWidth >= 600, g = drawingContext;
  let now = null, k = 0, sum = 0;
  if (motion) for (const p of all) { if (t >= sum) { now = p; k = t - sum; } sum += p.c.needs; }
  const shown = now ? now.c : lastPlaced || (all.length ? all[all.length - 1].c : null);
  const w = wide ? 240 : 224, h = w * 9 / 16, x = wide ? 16 : (canvasWidth - w) / 2, y = 6;
  g.save();
  g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.translate(x, y); g.scale(w / 320, w / 320);
  if (shown) drawScene(shown, k, !!now);
  else { noStroke(); fill('#30364f'); rect(0, 0, 320, 180); words('No scenes yet', 160, 80, { size: 20, bold: true, align: CENTER, color: 'white' }); }
  g.restore();
  resync();
  noFill(); stroke(NAVY); strokeWeight(3); rect(x, y, w, h);

  // the caption belongs to the film. Three or four words at a time.
  if (now && !now.c.silent) {
    const i = Math.max(0, now.c.spoken.findLastIndex(v => v.t <= k)), from = i - (i % 4);
    const line = now.c.spoken.slice(from, from + 4).map(v => v.w).join(' ');
    textSize(16); textStyle(BOLD);
    const tw = textWidth(line) + 14;
    noStroke(); fill('rgba(26,35,126,0.92)'); rect(x + w / 2 - tw / 2, y + h - 27, tw, 23, 4);
    words(line, x + w / 2, y + h - 24, { bold: true, align: CENTER, color: 'white' });
  }

  // the numbers
  const time = total(), count = wordCount();
  if (wide) {
    const nx = x + w + 24;
    words('Clock', nx, 14, { size: 15, color: '#4a4f6a', bold: true });
    words(motion ? `${t.toFixed(1)} of ${time} s` : `${time} of 30 s`, nx, 32, { size: 26, bold: true, color: time > HIGH ? BAD : NAVY });
    words('Words', nx + 190, 14, { size: 15, color: '#4a4f6a', bold: true });
    words(`${count} of ${MOST_WORDS}`, nx + 190, 32, { size: 26, bold: true, color: count > MOST_WORDS ? BAD : NAVY });
    words(shown ? (now ? `Now playing: ${SLOTS[now.s]}` : 'On the screen: the card you placed last') : 'Place a card to see its scene.', nx, 76, { size: 15 });
    if (time > HIGH) words(`Over time by ${time - HIGH} s`, nx, 100, { size: 15, bold: true, color: BAD });
  } else {
    words(motion ? `${t.toFixed(1)} of ${time} s` : `Clock: ${time} of 30 s`, 14, y + h + 8, { size: 16, bold: true, color: time > HIGH ? BAD : NAVY });
    words(`Words: ${count} of ${MOST_WORDS}`, canvasWidth - 14, y + h + 8, { size: 16, bold: true, align: RIGHT, color: count > MOST_WORDS ? BAD : NAVY });
  }

  // the clock as a strip, from 0 to 36 seconds
  const top = drawHeight - 62, x0 = 16, sw = canvasWidth - 32, px = s => x0 + sw * s / 36;
  noStroke(); fill('white'); rect(x0, top, sw, 32, 4);
  fill('#CDEBD1'); rect(px(LOW), top - 6, px(HIGH) - px(LOW), 44);
  stroke(GOOD); strokeWeight(2); for (const s of [LOW, HIGH]) line(px(s), top - 6, px(s), top + 38);
  sum = 0;
  for (const p of all) {
    const a = px(sum), b = px(Math.min(36, sum + p.c.needs));
    fill(now === p ? '#FFB74D' : p.s % 2 ? '#C5CAE9' : '#E8EAF6'); stroke(NAVY); strokeWeight(1.5); rect(a, top + 2, b - a, 28, 3);
    words(String(p.s + 1), (a + b) / 2, top + 9, { size: 14, bold: true, align: CENTER });
    sum += p.c.needs;
  }
  for (const s of [0, 10, 20, 25, 30]) words(`${s}${s === 0 || s === 30 ? ' s' : ''}`, px(s), top + 41, { size: 14, align: s ? CENTER : LEFT, bold: s >= 25, color: s >= 25 ? GOOD : '#1c1c28' });
  if (motion) { stroke(BAD); strokeWeight(3); line(px(t), top - 8, px(t), top + 36); }
  endFrame();
}
