// Build or Borrow Poster
// CANVAS_HEIGHT: 685
// Reveal six animation options and their licenses, and then recommend one for each of five needs.
// The cards are also the answer buttons, so the evidence stays in view during the quiz.

let data, opened = new Set();
let round = null;          // the running quiz: {needs, index, scored, correct, missed, settled}

// Pictures only. Every word is in data.json.
const line = 'fill="none" stroke="#1A237E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const ICONS = {
  browser: `<rect x="4" y="5" width="52" height="40" rx="5" fill="#FFF3DC" stroke="#1A237E" stroke-width="3"/><path d="M4 16 H56" ${line}/><circle cx="11" cy="11" r="2" fill="#FF9800"/><circle cx="18" cy="11" r="2" fill="#3F51B5"/><path d="M25 23 L40 31 L25 39 Z" fill="#FF9800"/>`,
  timeline: `<path d="M4 12 H56 M4 26 H56 M4 40 H56" stroke="#9FA8DA" stroke-width="2"/><rect x="6" y="7" width="22" height="10" rx="4" fill="#FF9800"/><rect x="20" y="21" width="24" height="10" rx="4" fill="#3F51B5"/><rect x="38" y="35" width="17" height="10" rx="4" fill="#80CBC4"/><path d="M33 3 V47" ${line}/>`,
  spring: `<path d="M8 5 H52 M30 5 V10 L18 14 L42 20 L18 26 L42 32 L30 35" ${line}/><circle cx="30" cy="41" r="7" fill="#FF9800" stroke="#1A237E" stroke-width="3"/>`,
  morph: `<path d="M4 25 L13 10 L22 25 L13 40 Z" fill="#FF9800" stroke="#1A237E" stroke-width="3"/><path d="M27 25 H36 M32 20 L37 25 L32 30" ${line}/><circle cx="49" cy="25" r="9" fill="#3F51B5" stroke="#1A237E" stroke-width="3"/>`,
  stack: `<path d="M30 28 L54 38 L30 48 L6 38 Z" fill="#9FA8DA" stroke="#1A237E" stroke-width="3"/><path d="M30 16 L54 26 L30 36 L6 26 Z" fill="#FFF3DC" stroke="#1A237E" stroke-width="3"/><path d="M30 4 L54 14 L30 24 L6 14 Z" fill="#FF9800" stroke="#1A237E" stroke-width="3"/>`,
  bones: `<path d="M10 42 L25 22 L46 26 L52 8" fill="none" stroke="#3F51B5" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g fill="#FFF3DC" stroke="#1A237E" stroke-width="3"><circle cx="10" cy="42" r="5"/><circle cx="25" cy="22" r="5"/><circle cx="46" cy="26" r="5"/><circle cx="52" cy="8" r="5"/></g>`
};

(async function () {
  data = await (await fetch('data.json')).json();
  const art = buildPoster(data);
  const cards = el('div', { class: 'cards', role: 'group', 'aria-label': 'Six ways to animate' });
  for (const o of data.options) cards.append(el('button', { class: 'option', 'data-name': o.name, onclick: () => press(o) }));
  art.append(cards);
  explore();
})();

const cardOf = name => $(`[data-name="${name}"]`);

function drawCard(o, mark = '') {
  const node = cardOf(o.name), open = opened.has(o.name);
  node.innerHTML = `<svg viewBox="0 0 60 50" aria-hidden="true">${ICONS[o.icon]}</svg><b>${mark ? `<span class="mark">${mark} </span>` : ''}${o.name}</b>` +
    (open ? `<span class="more">${o.what}<span class="license">License: ${o.license}</span></span>` : '<span class="cue">Choose to reveal</span>');
  node.classList.toggle('open', open);
  node.classList.toggle('right', mark === '✓');
  node.classList.toggle('wrong', mark === '✗');
  node.disabled = !!mark;
  if (round) node.removeAttribute('aria-expanded'); else node.setAttribute('aria-expanded', open);
}
function drawCards() { data.options.forEach(o => drawCard(o)); }

function explore() {
  round = null;
  drawCards(); clearChoices(); say(); setScore('');
  setPrompt('Choose each card to see what it is and what its license says. Then recommend one for each of five projects.');
  exploreNav();
}
function exploreNav() {
  const left = data.options.length - opened.size;
  setScore(left ? `Cards revealed: ${opened.size} of ${data.options.length}` : 'All cards revealed');
  setNav([{ label: 'Start the five needs', plain: left > 0, fn: begin }]);
}

function press(o) {
  if (round) { answer(o); return; }
  if (opened.has(o.name)) opened.delete(o.name); else opened.add(o.name);
  drawCard(o); exploreNav();
}

function begin() {
  data.options.forEach(o => opened.add(o.name));       // a recommendation needs the facts in view
  round = { needs: shuffled(data.needs), index: 0, correct: 0, missed: [] };
  ask();
}
function tally() { setScore(`Correct on the first attempt: ${round.correct} of ${round.needs.length}`); }

function ask() {
  round.scored = false; round.settled = false;
  drawCards(); say(); setNav([]); tally();
  setPrompt(`<strong>${round.needs[round.index].text}.</strong> Which card do you recommend?`, `Need ${round.index + 1} of ${round.needs.length}`);
  focusOn($('.prompt'));
}

function answer(o) {
  if (round.settled) return;
  const need = round.needs[round.index], ok = o.name === need.answer, first = !round.scored;
  round.scored = true;
  if (!ok) {
    if (first) round.missed.push(need);
    drawCard(o, '✗');
    say('bad', `${o.name} is not the best fit.`, `${need.hint} Choose again. ${first ? 'Your first attempt was the scored one.' : ''}`);
    focusOn($('.prompt'));
    return;
  }
  round.settled = true;
  if (first) round.correct++;
  settleCards(need);
  say('good', first ? 'Good recommendation.' : 'That is the one.', `${need.answer}: ${need.why}`);
  tally();
  const last = round.index === round.needs.length - 1;
  focusOn(setNav([{ label: last ? 'See how you did' : 'Next need', fn: () => { if (last) finish(); else { round.index++; ask(); } } }]));
}
function settleCards(need) {
  for (const o of data.options) {
    if (o.name === need.answer) drawCard(o, '✓');
    cardOf(o.name).disabled = true;
  }
}

function finish() {
  const n = round.needs.length;
  round.settled = true;
  drawCards(); data.options.forEach(o => { cardOf(o.name).disabled = true; });
  tally();
  setPrompt(`<strong>You got ${round.correct} of ${n}.</strong> ` + (round.correct >= 4 ? 'You met the goal for this activity.' : `The goal is 4 of ${n}. Look over what you missed, and then have another go.`));
  say('info', 'Free is about money. Open source is about freedom.', 'Sometimes the best library is no library.');
  const list = round.missed.length ? [{ label: `Review ${round.missed.length} missed`, fn: () => review(0) }] : [];
  setNav([...list, { label: 'Look at the cards again', plain: true, fn: explore }, { label: 'Start again', plain: true, fn: begin }]);
  focusOn($('.prompt'));
}
function review(k) {
  const need = round.missed[k], last = k === round.missed.length - 1;
  drawCards(); settleCards(need);
  setPrompt(`<strong>${need.text}.</strong>`, `Review ${k + 1} of ${round.missed.length}`);
  say('info', `${need.answer}.`, need.why);
  setNav([{ label: last ? 'Finish review' : 'Next one', fn: () => { if (last) finish(); else review(k + 1); } }]);
  focusOn($('.prompt'));
}
