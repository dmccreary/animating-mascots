// Where Did the Voice Go Wrong?
// CANVAS_HEIGHT: 624
// Attribute six speech faults to the text-to-speech step that caused each one.

let data, nodes = [], tour = 0;      // tour counts the walks through the steps, so that an old one can stop
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = matchMedia('(max-width: 520px)');

(async function () {
  data = await (await fetch('data.json')).json();
  data.faults.forEach(f => { f.answer = data.steps[f.step].name; f.why = f.fix; });
  buildPoster(data).innerHTML = `
    <div class="line"><div class="who">${slateSVG({ mouth: 'open', brows: true, box: '0 4 200 212', label: 'Slate, reading a line' })}</div>
      <div class="box script"><h2></h2><p></p></div><div class="box heard"><h2></h2><p></p></div></div>
    <div class="flow"></div>
    <div class="does" role="status" aria-live="polite"></div>`;
  mermaid.initialize({ startOnLoad: false, securityLevel: 'loose', theme: 'base', flowchart: { htmlLabels: true, useMaxWidth: false, padding: 9, nodeSpacing: 20, rankSpacing: 26, wrappingWidth: 400 } });
  await drawSteps();
  narrow.addEventListener('change', drawSteps);
  begin();
})();

// Mermaid draws the four steps: across a wide page, or down a phone.
async function drawSteps() {
  const wide = !narrow.matches, before = nodes.map(n => [n.getAttribute('class'), $('.state', n).textContent]);
  document.documentElement.style.setProperty('--step', wide ? `${Math.min(122, Math.floor(($('.flow').clientWidth - 222) / 4))}px` : '250px');
  const boxes = data.steps.map((s, i) => `s${i}["<span class='step'><span class='name'>${s.name}</span><span class='state'>&nbsp;</span></span>"]`);
  const { svg } = await mermaid.render('flow-svg', `flowchart ${wide ? 'LR' : 'TB'}\n${boxes.join(' --> ')}`);
  $('.flow').innerHTML = svg;
  const drawing = $('.flow svg');
  drawing.setAttribute('role', 'group');
  drawing.setAttribute('aria-label', 'The four steps of text-to-speech, in order');
  nodes = data.steps.map((s, i) => {
    const n = $(`.flow .node[id*="flowchart-s${i}-"]`);
    n.setAttribute('tabindex', '0');
    n.setAttribute('role', 'button');
    n.addEventListener('click', () => openStep(i));
    n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openStep(i); } });
    if (before[i]) { n.setAttribute('class', before[i][0]); $('.state', n).textContent = before[i][1]; }
    nameNode(n, i);
    return n;
  });
}
function nameNode(n, i) {
  const state = $('.state', n).textContent.trim();
  n.setAttribute('aria-label', `Step ${i + 1}: ${data.steps[i].name}${state ? `, ${state.replace(/[✓✗] /, '')}` : ''}`);
}
function openStep(i) {
  nodes.forEach((n, j) => n.classList.toggle('open', j === i));
  $('.does').innerHTML = `<strong>${i + 1}. ${data.steps[i].name}.</strong> ${data.steps[i].does}`;
}
function mark(i, state) {
  nodes[i].classList.remove('passed', 'tripped', 'carried', 'open');
  if (state) nodes[i].classList.add(state);
  $('.state', nodes[i]).textContent = state ? data[state] : '\u00a0';
  nameNode(nodes[i], i);
}

function showLine(f, repaired) {
  for (const [box, title, words] of [['.script', repaired ? data.fixedTitle : data.scriptTitle, repaired ? f.fixed : f.script],
    ['.heard', repaired ? data.heardFixedTitle : data.heardTitle, repaired ? f.heardFixed : f.heard]]) {
    $(box).classList.toggle('fixed', !!repaired);
    $(box + ' h2').textContent = title;
    $(box + ' p').innerHTML = words;
  }
}
const stateOf = (f, i) => i < f.step ? 'passed' : i === f.step ? 'tripped' : 'carried';

// The line passes through the steps, and then the repaired line replaces it.
async function walk(f) {
  const mine = ++tour;
  for (let i = 0; i < 4; i++) {
    if (!calm) await new Promise(r => setTimeout(r, i ? 450 : 150));
    if (mine !== tour) return;
    mark(i, stateOf(f, i));
  }
  if (!calm) await new Promise(r => setTimeout(r, 700));
  if (mine === tour) showLine(f, true);
}

function begin() {
  startQuiz({
    items: shuffled(data.faults), noun: 'Fault', options: [], mastery: 5, restart: begin,
    prompt: f => `<strong>${f.fault}</strong> Which step tripped?`,
    answerText: f => `The step is ${f.answer.toLowerCase()}.`,
    onAsk: f => {
      tour++;
      let first = true;
      nodes.forEach((n, i) => mark(i));
      $('.does').textContent = data.openHint;
      showLine(f);
      score();
      showChoices(data.steps.map(s => s.name), picked => {
        if (quiz.answered) return;
        const i = data.steps.findIndex(s => s.name === picked);
        if (i !== f.step) {
          if (first) { first = false; quiz.missed.push(f); }
          const b = $(`.choices button[data-value="${picked}"]`);
          b.disabled = true; b.classList.add('wrong'); b.prepend('✗ ');
          say('bad', 'Not that step.', `Its job: ${data.steps[i].does.toLowerCase()} That is not what failed here. Try again.`);
          focusOn($('.choices button:not(:disabled)'));
          return;
        }
        quiz.answered = true;
        if (first) quiz.correct++;
        const right = $(`.choices button[data-value="${picked}"]`);
        document.querySelectorAll('.choices button').forEach(b => { b.disabled = true; });
        right.classList.add('right'); right.prepend('✓ ');
        say('good', first ? 'Found it.' : 'That is the step.', `<strong>Fix:</strong> ${f.fix}`);
        score();
        $('.does').innerHTML = `<strong>${i + 1}. ${picked}.</strong> ${data.steps[i].does}`;
        walk(f);
        const last = quiz.index === quiz.items.length - 1;
        focusOn(setNav([{ label: last ? 'See how you did' : 'Next fault', fn: () => { if (last) finishQuiz(); else { quiz.index++; askItem(true); } } }]));
      });
    },
    onReview: f => { tour++; data.steps.forEach((s, i) => mark(i, stateOf(f, i))); showLine(f, true); $('.does').innerHTML = `<strong>${f.step + 1}. ${f.answer}.</strong> ${data.steps[f.step].does}`; }
  });
}
function score() { setScore(`Correct on the first try: ${quiz.correct} of ${quiz.items.length}`); }
