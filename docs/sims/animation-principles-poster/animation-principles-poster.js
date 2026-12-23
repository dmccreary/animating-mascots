// Name That Principle Poster
// CANVAS_HEIGHT: 763
// Play eight short movements and name the animation principle that each one shows.

let data, results, open;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FRAME = '-22 0 244 222';

// Bounce, drawn as a plain ball with a blue headband
const BALL = `<svg viewBox="${FRAME}" role="img" aria-label="Bounce, a round ball character"><ellipse cx="100" cy="207" rx="52" ry="6" fill="#D5D9EE"/>
  <g class="ball" style="transform-origin:100px 205px"><circle cx="100" cy="163" r="42" fill="#E64A19" stroke="#1A237E" stroke-width="3"/>
  <path d="M 62 146 Q 100 132 138 146 L 140 155 Q 100 141 60 155 Z" fill="#1E88E5" stroke="#1A237E" stroke-width="2"/>
  <circle cx="86" cy="165" r="5" fill="#1A237E"/><circle cx="114" cy="165" r="5" fill="#1A237E"/><path d="M 86 180 Q 100 192 114 180" fill="none" stroke="#1A237E" stroke-width="4" stroke-linecap="round"/></g></svg>`;

// For each card: its drawing, and the parts that move. frames are [time from 0 to 1, transform].
// key is the moment that shows the principle best, used when motion is reduced.
const MOVES = {
  1: { art: () => BALL, ms: 1300, key: 0.45, parts: [['.ball', [[0, 'translateY(-105px)'], [0.38, 'translateY(0) scale(0.94, 1.07)'], [0.45, 'translateY(0) scale(1.35, 0.7)'], [0.55, 'translateY(0) scale(0.94, 1.07)'], [0.8, 'translateY(-55px)'], [1, 'translateY(0)']]]] },
  2: { art: () => slateSVG({ brows: true, box: '-22 -34 244 256' }), ms: 1500, key: 0.3, parts: [['.body', [[0, 'none'], [0.3, 'translateY(0) scaleY(0.86)'], [0.4, 'translateY(0) scaleY(0.86)'], [0.62, 'translateY(-34px) scaleY(1.03)'], [0.85, 'translateY(0) scaleY(0.96)'], [1, 'none']], '100px 210px']] },
  3: { art: () => slateSVG({ brows: true, fingers: true, box: FRAME }), ms: 1700, key: 0.52, parts: [['.arm-right', [[0, 'rotate(0deg)'], [0.38, 'rotate(-80deg)'], [1, 'rotate(-80deg)']]], ['.arm-right .hand', [[0, 'rotate(0deg)'], [0.2, 'rotate(34deg)'], [0.38, 'rotate(20deg)'], [0.52, 'rotate(-52deg)'], [0.7, 'rotate(20deg)'], [0.85, 'rotate(-8deg)'], [1, 'rotate(0deg)']]]] },
  4: { art: () => slateSVG({ brows: true, fingers: true, box: FRAME }), ms: 2000, key: 0.6, parts: [['.pupil', [[0, 'none'], [0.12, 'translateX(6px)'], [1, 'translateX(6px)']]], ['.body', [[0, 'none'], [0.18, 'none'], [0.38, 'rotate(5deg)'], [1, 'rotate(5deg)']], '100px 210px'], ['.arm-right', [[0, 'rotate(0deg)'], [0.38, 'rotate(0deg)'], [0.65, 'rotate(-85deg)'], [1, 'rotate(-85deg)']]], ['.arm-right .hand', [[0, 'rotate(0deg)'], [0.62, 'rotate(30deg)'], [0.85, 'rotate(-25deg)'], [1, 'rotate(0deg)']]]] },
  5: { art: () => slateSVG({ brows: true, box: '-10 0 252 222', front: '<path class="trail" d="M 178 162 A 44.7 44.7 0 0 0 178 82" fill="none" stroke="#FF9800" stroke-width="4" stroke-dasharray="3 7" stroke-linecap="round"/>' }), ms: 1500, key: 0.6, parts: [['.arm-right', [[0, 'rotate(0deg)'], [0.6, 'rotate(-127deg)'], [1, 'rotate(0deg)']]]] },
  6: { art: () => slateSVG({ brows: true, box: FRAME }), ms: 1600, key: 0.5, parts: [['.arm-right', [[0, 'rotate(0deg)'], [0.4, 'rotate(-65deg)'], [0.8, 'rotate(-65deg)'], [1, 'rotate(0deg)']]], ['.brows', [[0, 'none'], [0.3, 'none'], [0.45, 'translateY(-7px)'], [0.75, 'translateY(-7px)'], [0.9, 'none'], [1, 'none']]]] },
  7: { art: () => slateSVG({ brows: true, box: '-6 0 252 222' }), ms: 1800, key: 0.5, parts: [['.arm-right', [[0, 'rotate(0deg)'], [0.3, 'rotate(-65deg)'], [0.85, 'rotate(-65deg)'], [1, 'rotate(0deg)']]]] },
  8: { art: () => slateSVG({ brows: true, box: FRAME }), ms: 1200, key: 0.45, parts: [['.mouth', [[0, 'none'], [0.3, 'scale(1.7, 1.25)'], [0.45, 'scale(1.75, 1.3)'], [0.75, 'scale(1.75, 1.3)'], [1, 'none']]], ['.clapper', [[0, 'none'], [0.3, 'rotate(-28deg)'], [0.75, 'rotate(-28deg)'], [1, 'none']], '46px 58px']] }
};

(async function () {
  data = await (await fetch('data.json')).json();
  const art = buildPoster(data), grid = el('div', { class: 'cards', role: 'group', 'aria-label': 'Eight movements' });
  for (const c of data.cards) {
    const b = el('button', { class: 'card', 'data-card': c.n, 'aria-label': `Card ${c.n}: ${c.move}`, onclick: () => pick(c) }, `<span class="stage">${MOVES[c.n].art()}${calm ? MOVES[c.n].art() : ''}</span><span class="tag">${c.n}. ${c.name}</span>`);
    grid.append(b);
    if (calm) freeze(b.querySelectorAll('svg')[1], c.n);
  }
  art.append(grid);
  start();
})();

const cardOf = c => $(`[data-card="${c.n}"]`);

function start() {
  results = {}; open = null;
  for (const c of data.cards) { cardOf(c).classList.remove('got', 'lost'); cardOf(c).removeAttribute('aria-pressed'); $('.tag', cardOf(c)).textContent = `${c.n}. ${c.name}`; }
  setPrompt('Choose a card to play it. Then name the principle.');
  clearChoices(); say(); setNav([]);
  setScore(`Correct: 0 of ${data.cards.length}`);
}

function play(c) {
  if (calm) return;
  const { ms, parts } = MOVES[c.n], root = cardOf(c);
  for (const [selector, frames, origin] of parts) for (const node of root.querySelectorAll(selector)) {
    if (origin) node.style.transformOrigin = origin;
    node.getAnimations().forEach(a => a.cancel());
    node.animate(frames.map(([offset, transform]) => ({ offset, transform, easing: 'ease-in-out' })), { duration: ms });
  }
}
// Hold the key moment of a movement as a still picture.
function freeze(svg, n) {
  const { ms, key, parts } = MOVES[n];
  for (const [selector, frames, origin] of parts) for (const node of svg.querySelectorAll(selector)) {
    if (origin) node.style.transformOrigin = origin;
    const a = node.animate(frames.map(([offset, transform]) => ({ offset, transform, easing: 'ease-in-out' })), { duration: ms });
    a.pause(); a.currentTime = ms * key;
  }
}

function pick(c) {
  open = c;
  for (const x of data.cards) cardOf(x).setAttribute('aria-pressed', x === c);
  play(c);
  setPrompt(`<strong>${c.move}</strong> Which principle is this?`, `Card ${c.n}`);
  if (results[c.n] !== undefined) { clearChoices(); say('info', `${c.answer}.`, c.why); return; }
  say();
  showChoices(data.principles, answer);
}

function answer(picked) {
  const c = open;
  if (!c || results[c.n] !== undefined) return;
  const ok = picked === c.answer, n = data.cards.length;
  results[c.n] = ok;
  lockChoices(c.answer, picked);
  cardOf(c).classList.add(ok ? 'got' : 'lost');
  $('.tag', cardOf(c)).textContent = `${ok ? '✓' : '✗'} ${c.answer}`;
  if (ok) say('good', "That's the one.", c.why); else say('bad', 'Play it again and watch what moves first and last.', `It is ${c.answer.toLowerCase()}. ${c.why}`);
  const right = Object.values(results).filter(Boolean).length, left = n - Object.keys(results).length;
  setScore(`Correct: ${right} of ${n}`);
  focusOn(setNav([left ? { label: `Next card (${left} left)`, plain: true, fn: () => pick(data.cards.find(x => results[x.n] === undefined)) }
    : { label: 'See how you did', fn: () => finish(right, n) }]));
}

function finish(right, n) {
  open = null;
  for (const x of data.cards) cardOf(x).removeAttribute('aria-pressed');
  clearChoices(); say();
  setPrompt(`<strong>You got ${right} of ${n}.</strong> ` + (right >= 7 ? 'You met the goal for this activity.' : 'The goal is 7 of 8.') + ' Choose any card to play it again and read why.');
  focusOn(setNav([{ label: 'Start again', plain: true, fn: start }]));
}
