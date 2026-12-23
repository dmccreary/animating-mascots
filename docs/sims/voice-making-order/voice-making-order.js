// From Description to Dialogue
// CANVAS_HEIGHT: 720
// Put the eight steps of making a mascot voice in an order that gives every step what it needs.

let data, nodes = [], order = [], held = -1, used = 0, done = false, changed = true, marks = null;   // held is a place in the order

(async function () {
  data = await (await fetch('data.json')).json();
  buildPoster(data).innerHTML = `<div class="order"><div class="flow"></div><div class="side">
    <div class="who">${slateSVG({ mouth: 'open', brows: true, fingers: true, box: '0 4 200 212', label: 'Slate, waiting for an order' })}</div>
    <p class="how"></p><div class="moves"></div><p class="moved" role="status" aria-live="polite"></p><div class="notes"></div></div></div>`;
  mermaid.initialize({ startOnLoad: false, securityLevel: 'loose', theme: 'base', flowchart: { htmlLabels: true, useMaxWidth: false, padding: 9, nodeSpacing: 20, rankSpacing: 20, wrappingWidth: 400 } });
  // Mermaid draws eight places in a column. A move changes the words in the places, not the drawing.
  const places = data.steps.map((s, i) => `p${i}["<span class='step'>${s.name}</span>"]`);
  $('.flow').innerHTML = (await mermaid.render('flow-svg', `flowchart TB\n${places.join(' --> ')}`)).svg;
  const drawing = $('.flow svg');
  drawing.setAttribute('role', 'group');
  drawing.setAttribute('aria-label', 'Eight steps in your order, from first to last');
  nodes = data.steps.map((s, i) => {
    const n = $(`.flow .node[id*="flowchart-p${i}-"]`);
    n.setAttribute('tabindex', '0');
    n.setAttribute('role', 'button');
    n.addEventListener('click', () => choose(i));
    n.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); }
      if (e.key === 'Escape' && held >= 0) { held = -1; show(); }
    });
    return n;
  });
  for (const [label, by] of [['Move up', -1], ['Move down', 1]]) $('.moves').append(el('button', { onclick: () => { move(held, held + by); held += by; show(); } }, label));
  begin();
})();

const earlySteps = () => order.map((s, i) => i).filter(i => order[i] > 0 && order.indexOf(order[i] - 1) > i);

function begin() {
  do order = shuffled(data.steps.map((s, i) => i)); while (earlySteps().length < 3);   // never start close to the answer
  held = -1; used = 0; done = false; changed = true; marks = null;
  setPrompt(data.prompt); say();
  $('.how').textContent = data.how;
  $('.moves').hidden = false; $('.who').hidden = false;
  $('.moved').textContent = ''; $('.notes').innerHTML = '';
  setNav([{ label: 'Check the order', fn: check }]);
  show();
}

function show() {
  order.forEach((s, i) => {
    const n = nodes[i], state = marks && marks[s], name = data.steps[s].name;
    n.classList.toggle('held', i === held);
    n.classList.toggle('early', state === 'early');
    n.classList.toggle('fine', state === 'fine');
    $('.step', n).textContent = (done ? `${i + 1}. ` : state === 'early' ? '✗ ' : state === 'fine' ? '✓ ' : '') + name;
    n.setAttribute('aria-label', `Place ${i + 1}: ${name}${state === 'early' ? ', too early' : ''}`);
    n.setAttribute('aria-pressed', i === held);
  });
  const [up, down] = document.querySelectorAll('.moves button');
  up.disabled = held < 1; down.disabled = held < 0 || held > 6;
  setScore(`Checks used: ${used} of ${data.checks}`);
}

function move(from, to) {
  const [s] = order.splice(from, 1);
  order.splice(to, 0, s);
  changed = true; marks = null; say();             // the old marks no longer describe this order
  if (used) $('.notes h2').textContent = 'At your last check';
  $('.moved').textContent = `Moved to place ${to + 1}.`;
}

function choose(i) {
  if (done) {
    held = i; show();
    const s = data.steps[order[i]];
    $('.notes').innerHTML = `<h2>${i + 1}. ${s.name}</h2><p>${s.why}</p><p>${i ? `It needs: ${data.steps[i - 1].name.toLowerCase()}.` : 'It needs nothing before it.'}</p>`;
    return;
  }
  if (held < 0) { held = i; $('.moved').textContent = 'Now select the place where it should go.'; }
  else if (held === i) { held = -1; $('.moved').textContent = ''; }
  else { move(held, i); held = -1; }
  show();
}

function check() {
  if (!changed) { say('info', 'Nothing has moved since your last check.', 'Move a step first.'); return; }
  used++; changed = false; held = -1;
  $('.moved').textContent = '';
  const early = earlySteps();
  if (!early.length) { finish(true); return; }
  if (used === data.checks) { finish(false); return; }
  marks = {};
  order.forEach((s, i) => { marks[s] = early.includes(i) ? 'early' : ''; });
  $('.who').hidden = true;
  $('.notes').innerHTML = `<h2>Too early</h2><ul>${early.map(i => `<li><strong>${data.steps[order[i]].name}</strong> needs: ${data.steps[order[i] - 1].name.toLowerCase()}.</li>`).join('')}</ul>`;
  const left = data.checks - used;
  say('bad', `${early.length} step${early.length > 1 ? 's come' : ' comes'} too early.`, `The marked steps are missing something. You have ${left} check${left > 1 ? 's' : ''} left.`);
  show();
}

function finish(won) {
  order = data.steps.map((s, i) => i);
  done = true; held = -1; marks = Object.fromEntries(order.map(s => [s, 'fine']));
  $('.how').textContent = data.after;
  $('.moves').hidden = true; $('.who').hidden = !won;
  $('.notes').innerHTML = won ? '' : `<h2>Why this order works</h2><ol>${data.steps.map(s => `<li><strong>${s.name}.</strong> ${s.why}</li>`).join('')}</ol>`;
  setPrompt(won ? 'Each step now has what it needs.' : 'This is the order that works. Each step needs the one before it.');
  if (won) say('good', 'Ready to speak.', `You found the order in ${used} check${used > 1 ? 's' : ''}, and met the goal for this activity.`);
  else say('info', 'That was the third check.', 'Read the reasons, and then have another go.');
  show();
  focusOn(setNav([{ label: 'Start again', plain: true, fn: () => { begin(); focusOn($('.prompt')); } }]));
}
