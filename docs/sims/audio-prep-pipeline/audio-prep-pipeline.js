// From Raw to Ready
// CANVAS_HEIGHT: 496
// Explain why each of six audio preparation steps comes where it does. Mermaid draws the steps.

let data, picked = null, round = 0, shape = '';
const isNarrow = () => window.innerWidth < 600;

(async function () {
  data = await (await fetch('data.json')).json();
  buildPoster(data).append(el('div', { class: 'flow', role: 'group', 'aria-label': 'The six steps, in order' }));
  setPrompt(data.loading);
  try {
    mermaid.initialize({ startOnLoad: false, securityLevel: 'loose', theme: 'base', fontFamily: 'Arial, Helvetica, sans-serif',
      themeVariables: { fontSize: '16px', primaryColor: '#FFFFFF', primaryBorderColor: '#3F51B5', primaryTextColor: '#1A237E', lineColor: '#1A237E' },
      flowchart: { htmlLabels: true, useMaxWidth: false, padding: 4, rankSpacing: 16, nodeSpacing: 10, diagramPadding: 4 } });
    await drawFlow();
  } catch (error) { setPrompt(data.failed); throw error; }
  window.addEventListener('resize', async () => { if (shape !== (isNarrow() ? 'TB' : 'LR')) { await drawFlow(); paint(); } });
  begin();
})();

async function drawFlow() {
  shape = isNarrow() ? 'TB' : 'LR';
  const lines = data.steps.map((s, i) => `s${i}["<span class='pic pic${i + 1}'></span><span class='name'>${i + 1}. ${isNarrow() ? '' : '<br>'}${s.label}</span>"]`);
  const { svg } = await mermaid.render(`flow${++round}`, `flowchart ${shape}\n${lines.join('\n')}\n${data.steps.map((_, i) => `s${i}`).join(' --> ')}`);
  $('.flow').innerHTML = svg;
  data.steps.forEach((s, i) => {
    const node = stepNode(i), box = $('rect.label-container, rect.basic, rect', node);
    node.setAttribute('tabindex', '0'); node.setAttribute('role', 'button'); node.dataset.step = i;
    node.addEventListener('click', () => openStep(i));
    node.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openStep(i); } });
    // a badge on the corner carries the result
    const x = Number(box.getAttribute('x')) + Number(box.getAttribute('width')) - 6, y = Number(box.getAttribute('y')) + 6;
    node.insertAdjacentHTML('beforeend', `<g class="badge" transform="translate(${x} ${y})"><circle r="10"/><text text-anchor="middle" dy="5"></text></g>`);
  });
}
function stepNode(i) { return document.querySelector(`.flow .node[id*="flowchart-s${i}-"]`); }
function paint() {
  data.steps.forEach((s, i) => {
    const node = stepNode(i), done = s.result !== undefined;
    node.classList.toggle('done', done && s.result); node.classList.toggle('missed', done && !s.result); node.classList.toggle('open', i === picked);
    $('.badge text', node).textContent = done ? (s.result ? '✓' : '✗') : '';
    node.setAttribute('aria-label', `Step ${i + 1}: ${s.name}. ${done ? (s.result ? 'Answered correctly.' : 'Answered, not correct.') : 'Not answered yet.'}`);
    node.setAttribute('aria-pressed', String(i === picked));
  });
}

function begin() {
  quiz = null; picked = null;
  for (const s of data.steps) s.result = undefined;
  clearChoices(); say(); setNav([]);
  setPrompt(data.intro); setScore(`Correct: 0 of ${data.steps.length}`);
  paint();
}
// Open any step. During the quiz, an unanswered step moves to the front of the line.
function openStep(i) {
  const s = data.steps[i];
  if (!quiz) { start(i); return; }
  if (quiz.done) { picked = i; paint(); setPrompt(`<strong>${s.question}</strong>`, `Step ${i + 1}: ${s.name}`); say('info', `${s.answer}.`, s.why); return; }
  if (s.result !== undefined || i === picked) return;
  if (quiz.answered) quiz.index++;
  const j = quiz.items.indexOf(s);
  [quiz.items[quiz.index], quiz.items[j]] = [quiz.items[j], quiz.items[quiz.index]];
  askItem(true);
}
function start(i) {
  const rest = data.steps.filter((_, k) => k !== i);
  startQuiz({
    items: [data.steps[i], ...rest], noun: 'Question', mastery: 5, options: [],
    prompt: s => `<strong>Step ${data.steps.indexOf(s) + 1}, ${s.name.toLowerCase()}:</strong> ${s.question}`,
    rightLead: 'Yes.', wrongLead: 'Not quite.', answerText: s => `${s.answer}.`,
    onAsk: s => { picked = data.steps.indexOf(s); showChoices(shuffled([s.answer, ...s.wrong]), answerItem); paint(); },
    onAnswer: (s, ok) => { s.result = ok; paint(); },
    onReview: s => { picked = data.steps.indexOf(s); paint(); },
    onFinish: () => { picked = null; paint(); },
    restart: () => { begin(); focusOn($('.prompt')); }
  });
  focusOn($('.prompt'));
}
