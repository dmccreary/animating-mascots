// Slate's Seven Poses Poster
// CANVAS_HEIGHT: 464
// Explore the job of each pose, and then cast the right pose for eight teaching moments.
// The poses are also the answer buttons, so the pictures stay in view during the quiz.

let data;

(async function () {
  data = await (await fetch('data.json')).json();
  const art = buildPoster(data);
  const gallery = el('div', { class: 'gallery', role: 'group', 'aria-label': 'The seven poses' });
  for (const p of data.poses) {
    gallery.append(el('button', { class: 'pose', 'data-pose': p.name, onclick: () => choose(p) },
      `<img src="${p.image}" alt="${p.alt}"><span>${p.name}</span>`));
  }
  art.append(gallery);
  explore();
})();

function poseButtons() { return [...document.querySelectorAll('.pose')]; }
function clearPoses() {
  for (const b of poseButtons()) { b.classList.remove('right', 'wrong'); b.disabled = false; b.removeAttribute('aria-pressed'); }
}

function explore() {
  quiz = null;
  clearPoses(); clearChoices(); say(); setScore('');
  setPrompt('Choose a pose to see its job and hear from Slate. When you are ready, take the casting quiz.');
  setNav([{ label: 'Start the casting quiz', fn: cast }]);
}

function choose(pose) {
  if (quiz && !quiz.done) { if (!quiz.answered) answerItem(pose.name); return; }
  for (const b of poseButtons()) b.setAttribute('aria-pressed', b.dataset.pose === pose.name);
  say('info', `${pose.name}: ${pose.job}.`, `<br><em>"${pose.line}"</em>`);
}

function cast() {
  startQuiz({
    items: data.moments, noun: 'Moment', options: [], mastery: 7,
    prompt: m => `<strong>${m.text}</strong>`,
    rightLead: 'Good casting!', wrongLead: 'Not this time.',
    answerText: m => `This calls for the ${m.answer.toLowerCase()} pose.`,
    onAsk: m => {
      clearPoses();
      $('.note').textContent = 'Choose a pose above. A pose can be the answer more than once.';
    },
    onAnswer: (m, ok) => markPoses(m, ok),
    onReview: m => { clearPoses(); markPoses(m, true); },
    onFinish: () => { clearPoses(); $('.note').textContent = ''; },
    after: [{ label: 'Look at the poses again', plain: true, fn: explore }]
  });
}
function markPoses(m, ok) {
  for (const b of poseButtons()) {
    if (b.dataset.pose === m.answer) b.classList.add('right');
    else if (!ok && b.dataset.pose === quiz.picked) b.classList.add('wrong');
    b.disabled = true;
  }
}
