// Inside the Box
// CANVAS_HEIGHT: 624
// Open the eight parts of a clip player, and then match each failure to the part that is responsible.

let data, seen = new Set();
// Where each part sits in the picture: x, y, width, height, in a drawing 420 wide and 320 tall
const SPOTS = [[238, 226, 72, 72], [130, 226, 72, 72], [338, 226, 66, 72], [184, 34, 212, 56], [184, 124, 98, 50], [298, 124, 98, 50], [24, 24, 144, 156], [32, 226, 72, 72]];

(async function () {
  data = await (await fetch('data.json')).json();
  const art = buildPoster(data);
  art.innerHTML = `<div class="player">${pictureSVG()}</div><div class="names" role="group" aria-label="The eight parts"></div>`;
  data.parts.forEach((p, i) => {
    const [x, y, w, h] = SPOTS[i], place = `left:${x / 4.2}%;top:${y / 3.2}%;width:${w / 4.2}%;height:${h / 3.2}%`;
    $('.player').append(el('button', { class: 'hot', type: 'button', style: place, 'data-part': p.name, onclick: () => choose(p) }, `<b>${i + 1}</b>`));
    $('.names').append(el('button', { type: 'button', 'data-part': p.name, onclick: () => choose(p) }));
  });
  explore();
})();

// The front of the player is above, and the parts that nobody sees are below. No words are drawn here.
function pictureSVG() {
  const slate = slateSVG({ mouth: 'open', armR: 60, label: 'Slate' }).replace('<svg ', '<svg x="42" y="30" width="108" height="146" ');
  return `<svg viewBox="0 0 420 320" role="img" aria-label="A clip player. The front holds Slate in a frame, a line for captions, and two groups of buttons. Behind it are an envelope, a circular arrow, a loudspeaker, and a file. Arrows lead from the loudspeaker to the circular arrow, to the envelope, and up to Slate, and from the file up to the captions.">
    <rect x="8" y="8" width="404" height="186" rx="14" fill="#FFF" stroke="#1A237E" stroke-width="3"/>
    <rect x="28" y="28" width="136" height="148" rx="8" fill="#E8EAF6" stroke="#3F51B5" stroke-width="2"/>${slate}
    <rect x="188" y="38" width="204" height="48" rx="6" fill="#1A237E"/><g fill="#FFF"><rect x="202" y="50" width="172" height="7" rx="3"/><rect x="202" y="67" width="120" height="7" rx="3"/></g>
    <g fill="#3F51B5"><rect x="190" y="130" width="40" height="38" rx="7"/><rect x="236" y="130" width="40" height="38" rx="7"/><rect x="304" y="130" width="40" height="38" rx="7"/><rect x="350" y="130" width="40" height="38" rx="7"/></g>
    <g fill="#FFF"><path d="M 203 139 V 159 L 220 149 Z"/><rect x="247" y="139" width="6" height="20"/><rect x="259" y="139" width="6" height="20"/><rect x="315" y="140" width="18" height="18" rx="2"/>
      <path d="M 358 145 h 6 l 8 -7 v 22 l -8 -7 h -6 Z"/></g><path d="M 376 144 l 9 10 M 385 144 l -9 10" stroke="#FFF" stroke-width="2.5"/>
    <rect x="8" y="208" width="404" height="106" rx="14" fill="#DDE1F3" stroke="#7986CB" stroke-width="2"/>
    <g fill="none" stroke="#3F51B5" stroke-width="4"><path d="M 236 262 H 212"/><path d="M 128 262 H 114"/><path d="M 68 224 V 200"/><path d="M 403 228 V 62 H 402"/></g>
    <g fill="#3F51B5"><path d="M 204 262 l 11 -8 v 16 Z M 106 262 l 11 -8 v 16 Z M 68 186 l -8 12 h 16 Z M 393 62 l 11 -8 v 16 Z"/></g>
    <g fill="#FFF" stroke="#1A237E" stroke-width="3" stroke-linejoin="round"><rect x="42" y="243" width="52" height="38" rx="3"/><path d="M 43 245 L 68 266 L 93 245" fill="none"/>
      <path d="M 252 253 h 12 l 18 -15 v 48 l -18 -15 h -12 Z" fill="#FF9800"/><path d="M 290 251 q 7 11 0 22" fill="none" stroke-linecap="round"/>
      <path d="M 352 236 h 28 l 12 12 v 40 h -40 Z"/></g>
    <path d="M 359 254 h 25 M 359 264 h 25 M 359 274 h 17" stroke="#3F51B5" stroke-width="3"/>
    <path d="M 186 253 A 21 21 0 1 0 187 268" fill="none" stroke="#D84315" stroke-width="6"/><path d="M 192 240 L 190 260 L 174 250 Z" fill="#D84315"/>
    <circle cx="166" cy="262" r="10" fill="#FFF" stroke="#1A237E" stroke-width="2.5"/><path d="M 166 256 V 262 H 171" fill="none" stroke="#1A237E" stroke-width="2.5"/></svg>`;
}

const spotsFor = name => [...document.querySelectorAll(`[data-part="${name}"]`)];
const allSpots = () => [...document.querySelectorAll('[data-part]')];
function reset() {
  for (const b of allSpots()) { b.classList.remove('lit', 'right', 'wrong'); b.disabled = false; b.removeAttribute('aria-pressed'); }
}
// Names stay hidden until a part is opened. The quiz shows them all.
function label(showAll) {
  data.parts.forEach((p, i) => {
    const known = showAll || seen.has(p.name), [hot, name] = spotsFor(p.name);
    name.innerHTML = known ? `${i + 1}. ${p.name}` : `${i + 1}. ?`;
    hot.setAttribute('aria-label', known ? `Part ${i + 1}: ${p.name}` : `Part ${i + 1}`);
    name.setAttribute('aria-label', known ? `${i + 1}. ${p.name}` : `Open part ${i + 1}`);
    hot.classList.toggle('seen', seen.has(p.name));
  });
}

function explore() {
  quiz = null;
  reset(); label(false); clearChoices(); say(); count();
  setPrompt('Choose a numbered part, here or in the list, to see its name and its job. The front of the player is at the top. The parts that readers never see are below it.');
  setNav([{ label: 'Start the quiz', fn: begin }]);
}
function count() { setScore(`Parts opened: ${seen.size} of ${data.parts.length}`); }

function choose(part) {
  if (quiz && !quiz.done) { answer(part); return; }
  if (quiz) return;
  seen.add(part.name);
  reset(); label(false); count();
  for (const b of spotsFor(part.name)) b.setAttribute('aria-pressed', 'true');
  say('info', `${part.name}.`, part.job);
}

function begin() {
  startQuiz({
    items: shuffled(data.parts).map(p => ({ text: p.failure, answer: p.name, why: `<strong>Its job:</strong> ${p.job}` })),
    noun: 'Failure', options: [], mastery: 7,
    prompt: f => `<strong>${f.text}</strong> Which part is missing?`,
    rightLead: 'Right part.', wrongLead: 'Not that part either.',
    answerText: f => `It is the part called "${f.answer}."`,
    onAsk: () => { quiz.tries = 0; reset(); label(true); },
    onAnswer: mark,
    onReview: f => { reset(); mark(f); },
    onFinish: () => { reset(); allSpots().forEach(b => { b.disabled = true; }); },
    restart: begin,
    after: [{ label: 'Explore the parts again', plain: true, fn: explore }]
  });
}
// Two tries for each failure. A right answer on either try counts.
function answer(part) {
  if (quiz.answered) return;
  const item = quiz.items[quiz.index];
  if (part.name !== item.answer && quiz.tries === 0) {
    quiz.tries = 1;
    for (const b of spotsFor(part.name)) { b.disabled = true; b.classList.add('wrong'); }
    say('bad', 'Not that part.', `${part.name}: ${part.job.charAt(0).toLowerCase()}${part.job.slice(1)} Try once more.`);
    return;
  }
  answerItem(part.name);
}
function mark(item) {
  for (const b of allSpots()) {
    b.disabled = true;
    if (b.dataset.part === item.answer) b.classList.add('lit', 'right');
    else if (quiz.picked === b.dataset.part && !quiz.done) b.classList.add('wrong');
  }
}
