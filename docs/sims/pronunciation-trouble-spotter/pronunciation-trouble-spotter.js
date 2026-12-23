// Which Word Will Trip the Voice Poster
// CANVAS_HEIGHT: 592
// Review three script lines, and choose the words that a speech model is at risk of saying wrongly.

let data, tries = 0;

(async function () {
  data = await (await fetch('data.json')).json();
  buildPoster(data).innerHTML = `
    <div class="booth"><div class="who">${slateSVG({ mouth: 'open', brows: true, fingers: true, box: '0 4 200 212', label: 'Slate, ready to read a line aloud' })}</div>
      <div class="script" role="group" aria-label="The script line. Choose the risky words."></div></div>
    <div class="texts"><div class="cap"><h2>${data.captionTitle}</h2><p></p></div><div class="spoken"><h2>${data.spokenTitle}</h2><p></p></div></div>`;
  begin();
})();

const bare = word => word.replace(/\.$/, '');
const quoted = list => list.map(w => `"${w}"`).join(' and ');
function wordButtons() { return [...document.querySelectorAll('.word')]; }

function begin() {
  startQuiz({
    items: data.lines, noun: 'Line', options: [], mastery: 2, restart: begin,
    prompt: () => data.prompt,
    onAsk: line => {
      tries = 0;
      showLine(line);
      $('.spoken p').innerHTML = `<span class="waiting">${data.waiting}</span>`;
      setNav([{ label: 'Submit this line', fn: () => submit(line) }]);
    },
    answerText: line => `The risky words are ${quoted(Object.keys(line.risky))}.`,
    onReview: line => { showLine(line); reveal(line, Object.keys(line.risky)); }
  });
}

function showLine(line) {
  line.why = reasons(line);
  $('.cap p').textContent = line.words.join(' ');
  $('.script').innerHTML = '';
  for (const w of line.words) {
    const b = el('button', { class: 'word', 'data-word': bare(w), 'aria-pressed': 'false', onclick: () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      $('small', b).textContent = on ? 'check it' : '';
    } }, `<span>${w}</span><small></small>`);
    $('.script').append(b);
  }
}
function reasons(line) {
  return `${Object.entries(line.risky).map(([w, why]) => `<strong>${w}</strong>: ${why}.`).join(' ')} ${line.extra}`;
}

// Mark every word, and show the spoken text beside the caption.
function reveal(line, chosen) {
  for (const b of wordButtons()) {
    const risky = b.dataset.word in line.risky, picked = chosen.includes(b.dataset.word), note = $('small', b);
    b.disabled = true;
    b.setAttribute('aria-pressed', 'false');
    if (risky && picked) { b.classList.add('right'); note.textContent = '✓ at risk'; }
    else if (risky) { b.classList.add('missed'); note.textContent = '! missed'; }
    else if (picked) { b.classList.add('wrong'); note.textContent = '✗ not listed'; }
    else note.textContent = '';
  }
  $('.spoken p').innerHTML = line.spoken;
}

function submit(line) {
  if (quiz.answered) return;
  const chosen = wordButtons().filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.word);
  if (!chosen.length) { say('info', 'Choose at least one word first.'); return; }
  const missed = Object.keys(line.risky).filter(w => !chosen.includes(w)), extra = chosen.filter(w => !(w in line.risky)), ok = !missed.length && !extra.length;
  tries++;
  if (!ok && tries < 2) {
    // The first check gives counts, so that the second try is still a decision.
    const parts = [];
    if (missed.length) parts.push(`${missed.length} risky word${missed.length > 1 ? 's are' : ' is'} not chosen yet.`);
    if (extra.length) parts.push(`${extra.length} chosen word${extra.length > 1 ? 's are' : ' is'} not on the list.`);
    say('bad', 'Not yet.', `${parts.join(' ')} Think of heteronyms, acronyms, names, technical terms, and numbers. You have one more try.`);
    return;
  }
  quiz.answered = true;
  if (ok) quiz.correct++; else quiz.missed.push(line);
  reveal(line, chosen);
  const named = [missed.length ? `Missed: ${quoted(missed)}.` : '', extra.length ? `Extra: ${quoted(extra)}.` : ''].join(' ');
  if (ok) say('good', 'Good ear.', reasons(line)); else say('bad', 'Check these before you record.', `${named} ${reasons(line)}`);
  setScore(`Correct: ${quiz.correct} of ${quiz.items.length}`);
  const last = quiz.index === quiz.items.length - 1;
  focusOn(setNav([{ label: last ? 'See how you did' : 'Next line', fn: () => { if (last) finishQuiz(); else { quiz.index++; askItem(true); } } }]));
}
