// Pick Your Stopwatch
// CANVAS_HEIGHT: 616
// Recommend one of four timing methods for each of six clips. Any method can be opened for its needs and limits.

let data;
const INK = 'fill="none" stroke="#1A237E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const WAVE = (x, y) => [6, 14, 22, 10, 18, 8].map((h, i) => `M ${x + i * 7} ${y - h / 2} v ${h}`).join(' ');
// The pictures hold no words, so the names stay in data.json.
const ICONS = {
  model: `<rect x="8" y="10" width="34" height="34" rx="6" fill="#C5CAE9"/><path d="M 8 10 h 34 v 34 h -34 Z M 16 4 v 6 M 25 4 v 6 M 34 4 v 6 M 16 44 v 6 M 25 44 v 6 M 34 44 v 6" ${INK}/><circle cx="58" cy="27" r="14" fill="#FFE0B2"/><path d="M 72 27 a 14 14 0 1 1 -28 0 a 14 14 0 1 1 28 0 M 58 19 v 8 l 6 4" ${INK}/>`,
  align: `<rect x="6" y="4" width="68" height="17" rx="3" fill="#FFE0B2"/><path d="M 6 4 h 68 v 17 h -68 Z M 26 4 v 17 M 52 4 v 17 M 14 21 L 18 32 M 40 21 v 11 M 62 21 L 60 32 ${WAVE(20, 44)}" ${INK}/>`,
  listen: `<path d="M 14 26 a 14 14 0 1 1 27 5 q -3 7 -8 10 q -3 9 -10 7 q -5 -1 -6 -6 M 21 25 a 7 7 0 1 1 12 5 q -4 2 -5 6" ${INK}/><path d="M 52 14 h 22 M 52 26 h 22 M 52 38 h 14" stroke="#B84100" stroke-width="4" stroke-linecap="round"/>`,
  letters: `<g fill="#C5CAE9" stroke="#1A237E" stroke-width="3"><rect x="4" y="10" width="17" height="17" rx="3"/><rect x="23" y="10" width="17" height="17" rx="3"/><rect x="42" y="10" width="17" height="17" rx="3"/><rect x="61" y="10" width="15" height="17" rx="3"/></g><path d="M 5 42 H 75 M 5 36 v 12 M 23 38 v 8 M 41 38 v 8 M 59 38 v 8 M 75 36 v 12" ${INK}/>`
};

(async function () {
  data = await (await fetch('data.json')).json();
  const art = buildPoster(data), row = el('div', { class: 'methods', role: 'group', 'aria-label': 'Four timing methods' });
  for (const m of data.methods) row.append(el('button', { class: 'method', 'data-name': m.name, 'aria-pressed': 'false', onclick: () => open(m) },
    `<svg viewBox="0 0 80 52" aria-hidden="true">${ICONS[m.icon]}</svg><b>${m.name}</b><span>${m.short}</span>`));
  art.append(row, el('div', { class: 'facts', role: 'status', 'aria-live': 'polite' }));
  open(null);
  begin();
})();

function open(method) {
  const cards = [...document.querySelectorAll('.method')], same = method && $(`.method[data-name="${method.name}"]`).getAttribute('aria-pressed') === 'true';
  for (const b of cards) b.setAttribute('aria-pressed', String(!same && !!method && b.dataset.name === method.name));
  $('.facts').innerHTML = method && !same ? `<p><strong>${method.name}</strong> needs ${method.needs}</p><p><strong>Limits:</strong> ${method.limits}</p>` : `<p>${data.hint}</p>`;
}

function begin() {
  startQuiz({
    items: shuffled(data.clips), noun: 'Clip', options: data.methods.map(m => m.name), mastery: 5, restart: begin,
    prompt: c => `<strong>${c.text}</strong> Which method would you recommend?`,
    rightLead: 'Good recommendation.', wrongLead: 'Reach for a different stopwatch.', answerText: c => `Better here: ${c.answer.toLowerCase()}.`
  });
}
