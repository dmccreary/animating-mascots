// The Nine Faces of Slate
// CANVAS_HEIGHT: 570
// Explore the nine-shape mouth chart, and then name each mouth from the drawing alone.
// All nine mouths use matching paths, so Slate can glide from one to the next.

let data, current, glide = 0, clips = 0;
const CALM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const shapeOf = letter => data.shapes.find(s => s.letter === letter);

(async function () {
  data = await (await fetch('data.json')).json();
  current = shapeOf('X').drawing;
  buildPoster(data).append(el('div', { class: 'faces' }, `<div class="big">${slateSVG({ brows: true, label: 'Slate, showing one mouth shape' })}</div>
    <div class="mouths" role="group" aria-label="The nine mouth shapes"></div><div class="close" hidden></div>`));
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');   // a mouth with layers replaces the plain smile
  group.setAttribute('class', 'face-mouth');
  $('.big .mouth').replaceWith(group);
  drawFace(current);
  for (const s of data.shapes) $('.mouths').append(el('button', { 'data-letter': s.letter, 'aria-label': `${s.letter}: ${s.mouth}`, onclick: () => choose(s) },
    `<span>${s.letter}</span>${closeUp(s.drawing)}`));
  explore();
})();

// ---------- Drawing ----------
function mouthMarkup(m) {
  const id = `lips${++clips}`, ink = '#1A237E', t = m.tongue;
  const lips = m.pucker ? `<path d="${m.d}" fill="none" stroke="${ink}" stroke-width="${18 * m.pucker}"/><path d="${m.d}" fill="none" stroke="#F08A78" stroke-width="${12.5 * m.pucker}"/>` : '';
  const bite = m.bite > 0.1 ? `<g fill="#FFF" stroke="${ink}" stroke-width="2.2"><rect x="87.5" y="138" width="12.5" height="${16 * m.bite}" rx="3"/><rect x="100" y="138" width="12.5" height="${16 * m.bite}" rx="3"/></g>` : '';
  const press = m.press > 0 ? `<path d="M 72 139 Q 68 145 72 151 M 128 139 Q 132 145 128 151" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" opacity="${m.press}"/>` : '';
  return `${lips}<clipPath id="${id}"><path d="${m.d}"/></clipPath><path d="${m.d}" fill="${ink}"/>
    <g clip-path="url(#${id})"><ellipse cx="100" cy="${t[0]}" rx="${t[1]}" ry="${t[2]}" fill="#F08A78"/>
      <g fill="#FFF" stroke="${ink}" stroke-width="1.6"><rect x="66" y="110" width="68" height="${m.upper - 110}"/><rect x="66" y="${m.lower}" width="68" height="40"/></g></g>
    <path d="${m.d}" fill="none" stroke="${ink}" stroke-width="${m.line}" stroke-linejoin="round"/>${bite}${press}`;
}
function closeUp(m) { return `<svg viewBox="62 122 76 47" aria-hidden="true">${mouthMarkup(m)}</svg>`; }
function drawFace(m) { current = m; $('.big .face-mouth').innerHTML = mouthMarkup(m); }

// Move from the mouth on Slate's face to another one. Runs only when the reader chooses a mouth.
function moveTo(m) {
  cancelAnimationFrame(glide);
  if (CALM) { drawFace(m); return; }
  const from = current, start = performance.now(), ends = m.d.match(/-?[\d.]+/g).map(Number), mix = (a, b, p) => a + (b - a) * p;
  const step = now => {
    const p = Math.min(1, Math.max(0, (now - start) / 220));
    if (p === 1) { drawFace(m); return; }
    let i = 0;
    const part = { d: from.d.replace(/-?[\d.]+/g, v => mix(Number(v), ends[i++], p).toFixed(2)), tongue: from.tongue.map((v, j) => mix(v, m.tongue[j], p)) };
    for (const k of ['line', 'upper', 'lower', 'bite', 'press', 'pucker']) part[k] = mix(from[k], m[k], p);
    drawFace(part);
    glide = requestAnimationFrame(step);
  };
  glide = requestAnimationFrame(step);
}

// ---------- Explore ----------
function showChart(on) { $('.mouths').hidden = !on; $('.close').hidden = on; }
function explore() {
  quiz = null;
  showChart(true); clearChoices(); say(); setScore('');
  for (const b of document.querySelectorAll('.mouths button')) b.removeAttribute('aria-pressed');
  moveTo(shapeOf('X').drawing);
  $('.note').textContent = data.note;
  setPrompt(data.intro);
  setNav([{ label: 'Start the quiz', fn: begin }]);
}
function choose(s) {
  moveTo(s.drawing);
  for (const b of document.querySelectorAll('.mouths button')) b.setAttribute('aria-pressed', b.dataset.letter === s.letter);
  say('info', `${s.letter}: ${s.mouth}.`, s.words ? `Sounds: ${s.sounds}. Say: ${s.words}.` : 'It means silence, so there is nothing to say.');
}

// ---------- Quiz ----------
function begin() {
  showChart(false);
  $('.note').textContent = data.quizNote;
  startQuiz({
    items: shuffled(data.shapes.map(s => ({ ...s, answer: s.letter, why: s.feedback }))), noun: 'Mouth', options: data.shapes.map(s => s.letter), mastery: 8, restart: begin,
    prompt: () => `<strong>${data.quizPrompt}</strong>`,
    rightLead: 'Well read!', wrongLead: 'Not this time.', answerText: s => `This is ${s.letter}, ${s.mouth}.`,
    onAsk: s => { showChart(false); pictures([[s, '?']]); },
    onAnswer: (s, ok) => pictures(ok ? [[s, s.letter]] : [[s, `This is ${s.letter}`], [shapeOf(quiz.picked), `You chose ${quiz.picked}`, 'was']]),
    onReview: s => { showChart(false); pictures([[s, s.letter]]); },
    onFinish: () => { showChart(true); moveTo(shapeOf('X').drawing); $('.note').textContent = data.note;
      for (const b of document.querySelectorAll('.mouths button')) b.removeAttribute('aria-pressed'); },
    after: [{ label: 'Look at the chart again', plain: true, fn: explore }]
  });
}
function pictures(list) {
  moveTo(list[0][0].drawing);
  $('.close').innerHTML = list.map(([s, caption, kind]) => `<figure class="${kind || ''}">${closeUp(s.drawing)}<figcaption>${caption}</figcaption></figure>`).join('');
}
