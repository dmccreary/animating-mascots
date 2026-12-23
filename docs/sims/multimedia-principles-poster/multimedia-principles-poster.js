// Seven Mistakes on One Page Poster
// CANVAS_HEIGHT: 757
// Find the multimedia principle that each flaw breaks, and watch the page get repaired.
// Nothing on the page moves or makes a sound. The flaws are described in words.

let data, results, open;       // results: flaw number -> true or false

(async function () {
  data = await (await fetch('data.json')).json();
  const art = buildPoster(data);
  const page = el('div', { class: 'lesson' }, `<h2>${data.lesson}</h2>`);
  for (const f of data.flaws) page.append(el('button', { class: 'flaw', 'data-area': f.area, style: `grid-area:${f.area}`, onclick: () => pick(f) }));
  art.append(page);
  start();
})();

function start() {
  results = {}; open = null;
  data.flaws.forEach(f => show(f, false));
  setPrompt('Choose a numbered part of the page. Then name the principle it breaks.');
  clearChoices(); say(); setNav([]);
  setScore(`Correct: 0 of ${data.flaws.length}`);
}

const place = f => $(`[data-area=${f.area}]`);

// Draw one part of the page in its flawed or repaired form.
function show(f, repaired) {
  let html = repaired ? f.after : f.before;
  if (f.area === 'diagram') {
    const ring = repaired ? '<circle cx="158" cy="122" r="15" fill="none" stroke="#FF9800" stroke-width="6"/>' : '';
    html = slateSVG({ armR: 70, box: '96 40 124 132', front: ring, label: `Close view of Slate's arm${repaired ? ' with the shoulder circled' : ', with nothing marked'}` }) + html;
  }
  if (f.area === 'mascot') {
    html = repaired ? slateSVG({ mouth: 'open', brows: true, armL: 105, look: -5, clap: -24, box: '-20 14 220 200', label: 'Slate speaking and pointing at the diagram' }) + '🔊 Talking and pointing'
      : slateSVG({ mouth: 'closed', brows: true, look: 5, box: '-10 14 220 200', label: 'Slate with a closed mouth, looking away from the diagram' }) + '🔊 Talking, mouth shut';
  }
  const node = place(f);
  node.innerHTML = `<span class="marker" aria-hidden="true">${results[f.n] === undefined ? f.n : results[f.n] ? '✓' : '✗'}</span>${html}`;
  node.classList.toggle('fixed', repaired);
  node.classList.toggle('got', results[f.n] === true);
  node.classList.toggle('lost', results[f.n] === false);
}

function pick(f) {
  open = f;
  for (const x of data.flaws) place(x).setAttribute('aria-pressed', x === f);
  setPrompt(`<strong>${f.flaw}</strong> Which principle does it break?`, `Part ${f.n}`);
  if (results[f.n] !== undefined) { clearChoices(); say('info', `${f.answer}.`, `${f.why} <strong>Repair:</strong> ${f.repair}`); return; }
  say();
  showChoices(data.principles, answer);
  focusOn($('.choices button'));
}

function answer(picked) {
  const f = open;
  if (!f || results[f.n] !== undefined) return;
  const ok = picked === f.answer, tail = `${f.why} <strong>Repair:</strong> ${f.repair}`;
  results[f.n] = ok;
  lockChoices(f.answer, picked);
  if (ok) say('good', 'Good spot.', tail); else say('bad', 'Not that one.', `This breaks the ${f.answer.toLowerCase()} principle. ${tail}`);
  show(f, true);
  const n = data.flaws.length, right = Object.values(results).filter(Boolean).length, left = n - Object.keys(results).length;
  setScore(`Correct: ${right} of ${n}`);
  if (left) focusOn(setNav([{ label: `Next flaw (${left} left)`, plain: true, fn: () => pick(data.flaws.find(x => results[x.n] === undefined)) }]));
  else focusOn(setNav([{ label: 'See the whole page', fn: () => finish(right, n) }]));
}

function finish(right, n) {
  let repaired = true;
  open = null;
  for (const x of data.flaws) place(x).removeAttribute('aria-pressed');
  clearChoices();
  setPrompt(`<strong>You got ${right} of ${n}.</strong> ` + (right >= 6 ? 'You met the goal for this activity.' : 'The goal is 6 of 7. Choose any part marked ✗ to review it.'));
  say('info', 'This is the repaired page.', 'Switch between the two versions and compare them. Choose any part to read its repair again.');
  const flip = () => {
    repaired = !repaired;
    data.flaws.forEach(f => show(f, repaired));
    say('info', repaired ? 'This is the repaired page.' : 'This is the original page.', repaired ? 'It has less on it, and it teaches more.' : 'Seven well-meant ideas, all shouting at once.');
    $('.nav button').textContent = repaired ? 'Show the original page' : 'Show the repaired page';
  };
  focusOn(setNav([{ label: 'Show the original page', fn: flip }, { label: 'Start again', plain: true, fn: start }]));
}
