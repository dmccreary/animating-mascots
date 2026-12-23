// Spot the Drawing Errors Poster
// CANVAS_HEIGHT: 711
// Judge six staged drawings of Slate against the five-line review list.

let data;

(async function () {
  data = await (await fetch('data.json')).json();
  buildPoster(data).append(el('div', { class: 'review' }, `<div class="candidate"></div>
    <div class="rules"><h2>${data.rulesTitle}</h2><ol>${data.rules.map(r => `<li data-rule="${r.name}"><strong>${r.name}:</strong> ${r.text}</li>`).join('')}</ol></div>`));
  start();
})();

function start() {
  startQuiz({
    items: shuffled(data.candidates), noun: 'Candidate', options: data.choices, mastery: 5,
    prompt: () => 'Accept this drawing, or name the one rule it breaks.',
    rightLead: 'Good eye.', wrongLead: 'Go down the list line by line.',
    answerText: c => c.answer === 'Accept' ? 'You can accept this one.' : `The broken rule is ${c.answer.toLowerCase()}.`,
    onAsk: c => show(c, false), onAnswer: c => show(c, true), onReview: c => show(c, true),
    restart: start
  });
}

// Draw a candidate. Once it has been judged, circle the fault and mark the rule.
function show(c, judged) {
  let squares = '';
  if (c.checker) for (let y = 0; y < 12; y++) for (let x = 0; x < 11; x++) squares += `<rect x="${x * 20 - 10}" y="${y * 20 - 10}" width="20" height="20" fill="${(x + y) % 2 ? '#CFCFCF' : '#FFFFFF'}"/>`;
  const f = judged && c.fault;
  const ring = f ? `<ellipse cx="${f[0]}" cy="${f[1]}" rx="${f[2]}" ry="${f[3]}" fill="none" stroke="#FFFFFF" stroke-width="7"/><ellipse cx="${f[0]}" cy="${f[1]}" rx="${f[2]}" ry="${f[3]}" fill="none" stroke="#B3261E" stroke-width="4"/>` : '';
  const box = $('.candidate');
  box.classList.toggle('dark', !!c.checker);
  box.innerHTML = slateSVG({ ...c.draw, behind: squares, front: ring, box: '-10 -10 220 240', label: judged ? `Slate. ${c.why}` : `A drawing of Slate to judge${c.checker ? ', with gray and white squares behind it, on a dark page' : ''}` });
  for (const li of document.querySelectorAll('.rules li')) li.classList.toggle('broken', judged && li.dataset.rule === c.answer);
}
