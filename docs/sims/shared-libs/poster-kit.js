// Shared code for the interactive posters: page layout, quiz feedback, and Slate as inline SVG.
// Words live in each poster's data.json, never in a picture.

const $ = (selector, root = document) => root.querySelector(selector);

// Build an element: el('button', {class: 'primary', onclick: fn}, 'Label')
function el(tag, attributes = {}, html = '') {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attributes)) {
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (v !== false && v !== undefined) node.setAttribute(k, v);
  }
  node.innerHTML = html;
  return node;
}

function buildPoster(data) {
  $('main').innerHTML = `
    <div class="head"><h1>${data.title}</h1><p>${data.question}</p></div>
    <div class="art"></div>
    <div class="panel">
      <div class="prompt" tabindex="-1"></div>
      <div class="choices" role="group" aria-label="Choices"></div>
      <div class="say" role="status" aria-live="polite"></div>
      <div class="nav"><span class="score"></span></div>
      <div class="note">${data.note || ''}</div>
    </div>`;
  reportHeight();
  return $('.art');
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

function setPrompt(html, eyebrow) {
  $('.prompt').innerHTML = (eyebrow ? `<div class="eyebrow">${eyebrow}</div>` : '') + html;
}
// kind is 'good', 'bad', or 'info'. The words carry the result, not only the color.
function say(kind, lead, body = '') {
  const box = $('.say'), mark = { good: '✓ ', bad: '✗ ' }[kind] || '';
  box.className = `say ${kind || ''}`;
  box.innerHTML = lead ? `<strong>${mark}${lead}</strong> ${body}` : '';
}
function setScore(text) { $('.score').textContent = text; }
function focusOn(node) { if (node) node.focus({ preventScroll: true }); }

function setNav(list) {
  document.querySelectorAll('.nav button').forEach(b => b.remove());
  for (const { label, fn, plain } of list) $('.nav').append(el('button', { class: plain ? false : 'primary', onclick: fn }, label));
  return $('.nav button');
}

function showChoices(options, onPick) {
  const box = $('.choices');
  box.innerHTML = '';
  for (const o of options) box.append(el('button', { 'data-value': o, onclick: () => onPick(o) }, o));
}
function clearChoices() { $('.choices').innerHTML = ''; }
function lockChoices(right, picked) {
  for (const b of document.querySelectorAll('.choices button')) {
    b.disabled = true;
    if (b.dataset.value === right) { b.classList.add('right'); b.prepend('✓ '); }
    else if (b.dataset.value === picked) { b.classList.add('wrong'); b.prepend('✗ '); }
  }
}

function shuffled(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---------- One question at a time, one attempt each ----------
// settings: items [{answer, why}], noun, options, prompt(item), rightLead, wrongLead, answerText(item), mastery,
// and the hooks onAsk(item), onAnswer(item, ok), onFinish(), plus after: extra buttons at the end.
let quiz = null;
function startQuiz(settings) {
  quiz = { ...settings, index: 0, correct: 0, missed: [], answered: false, done: false };
  askItem(false);
}
function askItem(moveFocus) {
  const item = quiz.items[quiz.index];
  quiz.answered = false;
  setPrompt(quiz.prompt(item), `${quiz.noun} ${quiz.index + 1} of ${quiz.items.length}`);
  say(); setNav([]);
  setScore(`Correct: ${quiz.correct} of ${quiz.items.length}`);
  showChoices(quiz.options, answerItem);
  if (quiz.onAsk) quiz.onAsk(item);
  if (moveFocus) focusOn($('.prompt'));
}
function answerItem(picked) {
  if (quiz.answered) return;
  const item = quiz.items[quiz.index], ok = picked === item.answer, last = quiz.index === quiz.items.length - 1;
  quiz.answered = true; quiz.picked = picked;
  if (ok) quiz.correct++; else quiz.missed.push(item);
  lockChoices(item.answer, picked);
  if (ok) say('good', quiz.rightLead, item.why); else say('bad', quiz.wrongLead, `${quiz.answerText(item)} ${item.why}`);
  setScore(`Correct: ${quiz.correct} of ${quiz.items.length}`);
  if (quiz.onAnswer) quiz.onAnswer(item, ok);
  focusOn(setNav([{ label: last ? 'See how you did' : `Next ${quiz.noun.toLowerCase()}`, fn: () => { if (last) finishQuiz(); else { quiz.index++; askItem(true); } } }]));
}
function finishQuiz() {
  quiz.done = true;
  clearChoices(); say();
  const n = quiz.items.length;
  setPrompt(`<strong>You got ${quiz.correct} of ${n}.</strong> ` + (quiz.correct >= quiz.mastery ? 'You met the goal for this activity.'
    : `The goal is ${quiz.mastery} of ${n}. Look over what you missed, and then have another go.`));
  const list = quiz.missed.length ? [{ label: `Review ${quiz.missed.length} missed`, fn: () => reviewItem(0) }] : [];
  list.push(...(quiz.after || []), { label: 'Start again', plain: true, fn: () => (quiz.restart || (() => startQuiz(quiz)))() });
  setNav(list);
  if (quiz.onFinish) quiz.onFinish();
  focusOn($('.prompt'));
}
function reviewItem(k) {
  const item = quiz.missed[k], last = k === quiz.missed.length - 1;
  setPrompt(quiz.prompt(item), `Review ${k + 1} of ${quiz.missed.length}`);
  say('info', quiz.answerText(item), item.why);
  if (quiz.onReview) quiz.onReview(item);
  setNav([{ label: last ? 'Finish review' : 'Next one', fn: () => { if (last) finishQuiz(); else reviewItem(k + 1); } }]);
  focusOn($('.prompt'));
}

// ---------- Slate as inline SVG. The shapes match docs/img/slate-example.svg. ----------
const MOUTHS = {
  smile: 'M 76 136 Q 100 164 124 136 Z', open: 'M 80 134 Q 100 130 120 134 Q 122 160 100 160 Q 78 160 80 134 Z',
  wide: 'M 66 126 Q 100 118 134 126 Q 138 167 100 167 Q 62 167 66 126 Z', closed: 'M 80 145 Q 100 149 120 145 L 120 149 Q 100 153 80 149 Z'
};
let slateCount = 0;
// options: fingers, armR, armL, clap (degrees), mouth, brows, browLift, look (pupil shift), hingeRight, sticks, words, shadow, box (viewBox), label.
// Every moving part keeps a class name, so a poster can animate it.
function slateSVG(o = {}) {
  const id = `slate${++slateCount}`, clap = o.clap === undefined ? -10 : o.clap, lift = o.browLift || 0;
  const arm = (side, angle) => {
    const x = side > 0 ? 158 : 42, d = side > 0 ? 'M 158 122 Q 182 130 178 158' : 'M 42 122 Q 18 130 22 158', hx = side > 0 ? 178 : 22;
    return `<g class="arm arm-${side > 0 ? 'right' : 'left'}" style="transform-origin:${x}px 122px" transform="rotate(${angle || 0})">
      <path d="${d}" fill="none" stroke="#3F51B5" stroke-width="9" stroke-linecap="round"/>
      <g class="hand" style="transform-origin:${hx}px 152px"><circle cx="${hx}" cy="162" r="9" fill="#FFF3DC" stroke="#1A237E" stroke-width="3"/>${o.fingers ? `<path d="M ${hx} 168 v 11 M ${hx - 5} 167 l -5 9 M ${hx + 5} 167 l 5 9" stroke="#1A237E" stroke-width="7" stroke-linecap="round"/><path d="M ${hx} 168 v 11 M ${hx - 5} 167 l -5 9 M ${hx + 5} 167 l 5 9" stroke="#FFF3DC" stroke-width="3" stroke-linecap="round"/>` : ''}</g></g>`;
  };
  const stick = k => `<g transform="rotate(${clap - k * 17} 46 58)"><g clip-path="url(#${id})"><rect x="40" y="40" width="120" height="18" fill="#FF9800"/>
    <path d="M 58 40 h 16 l -12 18 h -16 Z M 92 40 h 16 l -12 18 h -16 Z M 126 40 h 16 l -12 18 h -16 Z" fill="#FFF3DC"/></g>
    <rect x="40" y="40" width="120" height="18" rx="3" fill="none" stroke="#1A237E" stroke-width="3"/></g>`;
  const eye = x => `<ellipse cx="${x}" cy="105" rx="12" ry="15" fill="#FFF" stroke="#1A237E" stroke-width="3"/><circle class="pupil" cx="${(x < 100 ? x + 2 : x - 2) + (o.look || 0)}" cy="108" r="5" fill="#1A237E"/>`;
  return `<svg class="slate" viewBox="${o.box || '0 0 200 220'}" role="img" aria-label="${o.label || 'Slate the clapperboard'}" overflow="visible">
    <defs><clipPath id="${id}"><rect x="40" y="40" width="120" height="18" rx="3"/></clipPath>
      <radialGradient id="${id}g"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3DC"/><stop offset="1" stop-color="#C9A86A"/></linearGradient></defs>
    ${o.behind || ''}${o.shadow ? `<ellipse cx="100" cy="210" rx="82" ry="14" fill="url(#${id}g)"/>` : ''}
    <g class="body"><g stroke="#3F51B5" stroke-width="10" stroke-linecap="round"><path d="M 78 176 V 200 M 122 176 V 200"/></g>
    <g fill="#FF9800" stroke="#1A237E" stroke-width="3"><ellipse cx="72" cy="204" rx="16" ry="8"/><ellipse cx="128" cy="204" rx="16" ry="8"/></g>
    ${arm(-1, o.armL)}${arm(1, -(o.armR || 0))}
    <g class="upper"><g stroke="#1A237E" stroke-width="3"><rect x="40" y="60" width="120" height="120" rx="14" fill="#3F51B5"/><rect x="52" y="72" width="96" height="96" rx="6" fill="${o.shadow ? `url(#${id}b)` : '#FFF3DC'}"/></g>
    <g class="eyes">${eye(80)}${eye(120)}</g>
    ${o.brows ? `<path class="brows" transform="translate(0 ${-lift})" d="M 69 85 Q 80 78 90 82 M 131 85 Q 120 78 110 82" fill="none" stroke="#1A237E" stroke-width="5" stroke-linecap="round"/>` : ''}
    <path class="mouth" style="transform-origin:100px 132px" d="${MOUTHS[o.mouth || 'smile']}" fill="#1A237E"/>
    ${o.words ? `<text x="100" y="${o.wordsY || 86}" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="15" fill="#B3261E">${o.words}</text>` : ''}
    <g class="clapper"${o.hingeRight ? ' transform="matrix(-1 0 0 1 200 0)"' : ''}>${Array.from({ length: o.sticks || 1 }, (_, k) => stick(k)).join('')}
      <circle cx="46" cy="58" r="6" fill="#FF9800" stroke="#1A237E" stroke-width="3"/></g></g></g>${o.front || ''}</svg>`;
}
