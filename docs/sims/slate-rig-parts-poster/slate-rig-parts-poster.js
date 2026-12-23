// Slate Taken Apart
// CANVAS_HEIGHT: 643
// Pull Slate apart, read the job of each part, and then choose what each of the eight parts is attached to.

let data;

(async function () {
  data = await (await fetch('data.json')).json();
  const art = buildPoster(data);
  art.innerHTML = `<div class="picture">${pictureSVG()}<button type="button" class="pull"></button></div><div class="side"></div>`;
  $('.pull').addEventListener('click', () => pull(!$('.puppet').classList.contains('apart')));
  document.querySelectorAll('.part').forEach(g => g.addEventListener('click', () => {
    if (!quiz) reveal(data.parts.find(p => p.name === g.dataset.part));
  }));
  explore();
})();

// Slate from docs/img/slate-example.svg, with each hand cut from its arm. The picture holds no words.
function pictureSVG() {
  const arm = (side, x, d) => `<g class="part" data-part="arm-${side}"><path d="${d}" fill="none" stroke="#3F51B5" stroke-width="9" stroke-linecap="round"/></g>
    <g class="part" data-part="hand-${side}"><circle cx="${x}" cy="162" r="9" fill="#FFF3DC" stroke="#1A237E" stroke-width="3"/></g>`;
  return `<svg class="puppet" viewBox="-32 -6 264 236" role="img" aria-label="Slate the clapperboard, whose parts can be pulled slightly apart">
    <defs><clipPath id="stick"><rect x="40" y="40" width="120" height="18" rx="3"/></clipPath></defs>
    <g class="legs"><path d="M 78 176 V 200 M 122 176 V 200" stroke="#3F51B5" stroke-width="10" stroke-linecap="round"/>
      <g fill="#FF9800" stroke="#1A237E" stroke-width="3"><ellipse cx="72" cy="204" rx="16" ry="8"/><ellipse cx="128" cy="204" rx="16" ry="8"/></g></g>
    ${arm('left', 22, 'M 42 122 Q 18 130 22 158')}${arm('right', 178, 'M 158 122 Q 182 130 178 158')}
    <g class="part" data-part="board" stroke="#1A237E" stroke-width="3"><rect x="40" y="60" width="120" height="120" rx="14" fill="#3F51B5"/><rect x="52" y="72" width="96" height="96" rx="6" fill="#FFF3DC"/></g>
    <g class="part" data-part="eyes"><g fill="#FFF" stroke="#1A237E" stroke-width="3"><ellipse cx="80" cy="105" rx="12" ry="15"/><ellipse cx="120" cy="105" rx="12" ry="15"/></g>
      <g fill="#1A237E"><circle cx="82" cy="108" r="5"/><circle cx="118" cy="108" r="5"/></g></g>
    <g class="part" data-part="mouth"><path d="M 76 136 Q 100 164 124 136 Z" fill="#1A237E"/></g>
    <g class="part" data-part="clapper"><g transform="rotate(-10 46 58)"><g clip-path="url(#stick)"><rect x="40" y="40" width="120" height="18" fill="#FF9800"/>
      <path d="M 58 40 h 16 l -12 18 h -16 Z M 92 40 h 16 l -12 18 h -16 Z M 126 40 h 16 l -12 18 h -16 Z" fill="#FFF3DC"/></g>
      <rect x="40" y="40" width="120" height="18" rx="3" fill="none" stroke="#1A237E" stroke-width="3"/></g>
      <circle cx="46" cy="58" r="6" fill="#FF9800" stroke="#1A237E" stroke-width="3"/></g>
  </svg>`;
}
function pull(apart) {
  $('.puppet').classList.toggle('apart', apart);
  $('.pull').textContent = apart ? 'Put Slate back together' : 'Pull Slate apart';
}
function light(name) {
  $('.puppet').classList.toggle('picking', Boolean(name));
  document.querySelectorAll('.part').forEach(g => g.classList.toggle('lit', g.dataset.part === name));
}

// ---------- Explore ----------
function explore() {
  quiz = null;
  pull(false); light();
  $('.pull').hidden = false;
  const side = $('.side');
  side.className = 'side list';
  side.innerHTML = '';
  for (const p of data.parts) side.append(el('button', { 'data-part': p.name, 'aria-pressed': 'false', onclick: () => reveal(p) }, p.name));
  clearChoices(); say(); setScore('');
  setPrompt('Choose a part, here or in the picture, to see its job. When you know all eight, start the quiz.');
  setNav([{ label: 'Start the quiz', fn: begin }]);
}
function reveal(part) {
  pull(true); light(part.name);
  document.querySelectorAll('.list button').forEach(b => b.setAttribute('aria-pressed', b.dataset.part === part.name));
  say('info', part.name, `${part.why} ${part.extra || ''}`);
}

// ---------- Quiz: the first try is scored, and later tries are free ----------
// A hand is asked only after its arm, so the tree always has a branch to hang it on.
function quizOrder() {
  const list = shuffled(data.parts.filter(p => p.name !== 'board'));
  for (const side of ['left', 'right']) {
    const a = list.findIndex(p => p.name === `arm-${side}`), h = list.findIndex(p => p.name === `hand-${side}`);
    if (h < a) [list[a], list[h]] = [list[h], list[a]];
  }
  return [data.parts.find(p => p.name === 'board'), ...list];
}
function begin() {
  pull(true);
  $('.pull').hidden = true;
  startTree();
  startQuiz({
    items: quizOrder(), noun: 'Part', options: data.parents, mastery: 7,
    prompt: p => `What is <strong>${p.name}</strong> attached to?`,
    rightLead: 'Attached.', answerText: p => `${p.name} is attached to ${p.answer}.`,
    onAsk: p => light(p.name),
    onReview: p => { pull(true); light(p.name); },
    onFinish: () => { pull(false); light(); },
    restart: begin,
    after: [{ label: 'Explore the parts again', plain: true, fn: explore }]
  });
  focusOn($('.prompt'));
}
// This replaces the kit's version, which allows one try only.
function answerItem(picked) {
  if (quiz.answered) return;
  const item = quiz.items[quiz.index], ok = picked === item.answer, first = !quiz.missed.includes(item);
  if (!ok) {
    if (first) quiz.missed.push(item);
    const b = document.querySelector(`.choices button[data-value="${picked}"]`);
    b.disabled = true; b.classList.add('wrong'); b.prepend('✗ ');
    say('bad', `Not ${picked}.`, `${item.name}: ${item.why.charAt(0).toLowerCase()}${item.why.slice(1)} Try again. Only the first try is scored.`);
    focusOn($('.choices button:not(:disabled)'));
    return;
  }
  quiz.answered = true;
  if (first) quiz.correct++;
  for (const b of document.querySelectorAll('.choices button')) {
    b.disabled = true;
    if (b.dataset.value === picked) { b.classList.add('right'); b.prepend('✓ '); }
  }
  say('good', first ? quiz.rightLead : 'Yes, that is it.', `${quiz.answerText(item)} ${item.why}`);
  setScore(`Correct: ${quiz.correct} of ${quiz.items.length}`);
  hang(item);
  const last = quiz.index === quiz.items.length - 1;
  focusOn(setNav([{ label: last ? 'See how you did' : 'Next part', fn: () => { if (last) finishQuiz(); else { quiz.index++; askItem(true); } } }]));
}

// ---------- The tree grows by one part after each answer ----------
function startTree() {
  $('.side').className = 'side tree';
  $('.side').innerHTML = '<h2>The tree so far</h2><ul><li data-node="root"><span>root</span><ul></ul></li></ul>';
}
function hang(part) {
  document.querySelectorAll('.tree .new').forEach(n => n.classList.remove('new'));
  const node = el('li', { 'data-node': part.name }, `<span class="new">${part.name}</span><ul></ul>`);
  $(`.tree [data-node="${part.answer}"] > ul`).append(node);
}
