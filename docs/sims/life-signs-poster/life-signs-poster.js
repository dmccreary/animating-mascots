// What Keeps Slate Alive Poster
// CANVAS_HEIGHT: 710
// Reveal the typical amount of six small movements, and then match each movement to its job.

let data, stopTimer;
const FAR = 3700;               // longer than the longest movement, in milliseconds

(async function () {
  data = await (await fetch('data.json')).json();
  // The drawing area is -14 to 226 across and 0 to 220 down, so a marker's place is a share of 240 by 222.
  const spots = data.movements.map((m, i) => `<button type="button" class="spot" data-name="${m.name}" tabindex="-1" aria-hidden="true"
    style="left:${(m.spot[0] + 14) / 2.4}%;top:${m.spot[1] / 2.22}%">${i + 1}</button>`).join('');
  buildPoster(data).append(el('div', { class: 'life' }, `<div class="stage"><div class="frame">${slateSVG({ fingers: true, brows: true, box: '-14 0 240 222', label: 'Slate with six numbered markers' })}${spots}</div></div>
    <div class="moves" role="group" aria-label="Six small movements"></div>`));
  $('.arm-right .hand').insertAdjacentHTML('beforeend', '<g class="finger"><line x1="178" y1="168" x2="178" y2="186" stroke="#1A237E" stroke-width="11" stroke-linecap="round"/><line x1="178" y1="166" x2="178" y2="186" stroke="#FFF3DC" stroke-width="5" stroke-linecap="round"/></g>');
  data.movements.forEach((m, i) => $('.moves').append(el('button', { class: 'move', 'data-name': m.name, onclick: () => reveal(m) },
    `<span class="num">${i + 1}</span><b>${m.name}</b><small>${data.hidden}</small>`)));
  for (const s of document.querySelectorAll('.spot')) s.addEventListener('click', () => reveal(data.movements.find(m => m.name === s.dataset.name)));
  explore();
})();

function mark(m) {
  for (const n of document.querySelectorAll('.spot, .move')) n.classList.toggle('now', !!m && n.dataset.name === m.name);
}
function showAmount(m) {
  $(`.move[data-name="${m.name}"] small`).textContent = m.amount;
  $(`.spot[data-name="${m.name}"]`).classList.add('seen');
}
// Play one movement once. It only runs when the reader asks for it.
function act(m) {
  const stage = $('.stage');
  clearTimeout(stopTimer);
  stage.className = 'stage';
  void stage.offsetWidth;                    // restart the movement if it is already running
  if (!m) return;
  stage.classList.add(m.move);
  stopTimer = setTimeout(() => { stage.className = 'stage'; }, FAR);
}

function explore() {
  quiz = null;
  $('main').classList.remove('quizzing');
  act(); mark(); clearChoices(); say(); setScore('');
  setPrompt(data.intro);
  setNav([{ label: 'Start the quiz', fn: begin }]);
}

function reveal(m) {
  act(m);
  showAmount(m);
  if (quiz) return;                          // during the quiz, a movement can be replayed but not explained
  mark(m);
  for (const b of document.querySelectorAll('.move')) b.setAttribute('aria-pressed', b.dataset.name === m.name);
  say('info', `${m.name}: ${m.amount}.`, data.tail);
}

function begin() {
  act();
  $('main').classList.add('quizzing');
  for (const b of document.querySelectorAll('.move')) b.removeAttribute('aria-pressed');
  data.movements.forEach(showAmount);
  const items = data.movements.map(m => ({ ...m, answer: m.job, why: `Typical amount: ${m.amount}.` }));
  startQuiz({
    items: shuffled(items), noun: 'Movement', options: [], mastery: 5, restart: begin,
    prompt: m => `What is <strong>${m.name.toLowerCase()}</strong> for?`,
    answerText: m => `${m.name}: ${m.job.charAt(0).toLowerCase()}${m.job.slice(1)}.`,
    onAsk: m => { act(); mark(m); quiz.missedOnce = false; showChoices(shuffled(items.map(x => x.job)), job => pick(m, job)); },
    onReview: mark,
    onFinish: () => { act(); mark(); },
    after: [{ label: 'Look at the moves again', plain: true, fn: explore }]
  });
}

// The first try is scored. After a miss, the reader keeps trying until the match is right.
function pick(m, job) {
  if (quiz.answered) return;
  if (job !== m.job) {
    if (!quiz.missedOnce) { quiz.missedOnce = true; quiz.missed.push(m); }
    const b = [...document.querySelectorAll('.choices button')].find(n => n.dataset.value === job);
    b.disabled = true; b.classList.add('wrong'); b.prepend('✗ ');
    say('bad', 'That is a different job.', `${m.why} Try another one.`);
    focusOn($('.choices button:not(:disabled)'));
    return;
  }
  quiz.answered = true;
  if (!quiz.missedOnce) quiz.correct++;
  lockChoices(m.job);
  say('good', quiz.missedOnce ? 'That is the one.' : 'Right on cue.', `${quiz.answerText(m)} ${m.why}`);
  setScore(`Correct: ${quiz.correct} of ${quiz.items.length}`);
  const last = quiz.index === quiz.items.length - 1;
  focusOn(setNav([{ label: last ? 'See how you did' : 'Next movement', fn: () => { if (last) finishQuiz(); else { quiz.index++; askItem(true); } } }]));
}
