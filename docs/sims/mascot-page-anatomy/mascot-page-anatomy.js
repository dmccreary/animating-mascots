// Anatomy of a Mascot Page Poster
// CANVAS_HEIGHT: 666
// Open the four files behind one small page, and then decide which file to edit for eight requests.

let data;
// The parts of the page that each file controls, as selectors
const REGIONS = {
  HTML: ['.page figure', '.page button'], CSS: ['.page figure', '.lean', '.pivot'], JavaScript: ['.page img', '.page button'],
  JSON: ['.page figcaption', '.cue-audio', '.cue-times']
};
const SPOTS = { size: ['.page img'], button: ['.page button'], times: ['.cue-times'], click: ['.page button', '.page img'],
  lean: ['.page img', '.lean', '.pivot'], picture: ['.page img'], audio: ['.cue-audio'] };

(async function () {
  data = await (await fetch('data.json')).json();
  const art = buildPoster(data);
  art.innerHTML = `
    <div class="page" aria-label="The finished page">
      <h2>Say Hello to Slate</h2>
      <figure><img src="neutral.png" alt="Slate standing with a small smile"><figcaption>Slate is waiting for you.</figcaption>
        <span class="pivot"></span><span class="lean">lean: 5°</span></figure><br>
      <button type="button">Ask Slate to wave</button>
      <div class="cues"><span class="cue-audio">🔊 hello.mp3</span><span class="cue-times">Hi 0.10 · I'm 0.55 · Slate 0.74</span></div>
    </div>
    <div class="doors" role="group" aria-label="The four files"></div>`;
  $('.page button').addEventListener('click', wave);
  for (const p of data.parts) {
    $('.doors').append(el('button', { class: 'door', 'data-door': p.name, onclick: () => knock(p) },
      `<b>${p.name}</b><code>${p.file}</code><small>${p.role}</small>`));
  }
  explore();
})();

function wave() {
  const waving = $('.page').classList.toggle('waving');
  $('.page img').src = waving ? 'welcome.png' : 'neutral.png';
  $('.page img').alt = waving ? 'Slate waving with an open smile' : 'Slate standing with a small smile';
  $('.page figcaption').textContent = waving ? 'Hi! I was hoping you would click that.' : 'Slate is waiting for you.';
  $('.page button').textContent = waving ? 'Let Slate rest' : 'Ask Slate to wave';
}
function doors() { return [...document.querySelectorAll('.door')]; }
function light(selectors = []) {
  document.querySelectorAll('.hot').forEach(n => n.classList.remove('hot'));
  for (const s of selectors) $(s).classList.add('hot');
}
function closeDoors() {
  light();
  for (const d of doors()) { d.classList.remove('right', 'wrong'); d.disabled = false; d.removeAttribute('aria-pressed'); }
}

function explore() {
  quiz = null;
  closeDoors(); clearChoices(); say(); setScore('');
  setPrompt("Open each file to see which parts of the page it controls. The page's button works, too.");
  setNav([{ label: 'Start the quiz', fn: begin }]);
}

function knock(part) {
  if (quiz && !quiz.done) { if (!quiz.answered) answerItem(part.name); return; }
  for (const d of doors()) d.setAttribute('aria-pressed', d.dataset.door === part.name);
  light(REGIONS[part.name]);
  say('info', `${part.file} is ${part.role.toLowerCase()}.`, `${part.text} <strong>Controls:</strong> ${part.controls.charAt(0).toLowerCase()}${part.controls.slice(1)}.`);
}

function begin() {
  startQuiz({
    items: data.requests, noun: 'Request', options: [], mastery: 7,
    prompt: r => `<strong>${r.text}</strong> Which file do you edit?`,
    rightLead: 'Right department.', wrongLead: 'Wrong door.',
    answerText: r => `Open the ${r.answer} file.`,
    onAsk: closeDoors,
    onAnswer: mark,
    onReview: r => { closeDoors(); mark(r, true); },
    onFinish: closeDoors,
    after: [{ label: 'Explore the files again', plain: true, fn: explore }]
  });
}
function mark(request, ok) {
  for (const d of doors()) {
    if (d.dataset.door === request.answer) d.classList.add('right');
    else if (!ok && d.dataset.door === quiz.picked) d.classList.add('wrong');
    d.disabled = true;
  }
  light(SPOTS[request.spot]);
}
