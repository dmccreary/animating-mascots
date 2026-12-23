// What the Meta-Analyses Found - Chart.js
// CANVAS_HEIGHT: 706
// Predict the largest effect, reveal five measured effects, and then judge five claims against them.

let data, chart, revealed = false, active = -1;

const minus = v => v.toFixed(2).replace('-', '−');
// Print each value, with its letter, at the end of its bar.
const valueLabels = {
  id: 'valueLabels',
  afterDatasetsDraw(c) {
    const g = c.ctx;
    g.save(); g.textAlign = 'center'; g.font = 'bold 15px Arial'; g.fillStyle = '#1A237E';
    c.getDatasetMeta(0).data.forEach((bar, i) => {
      const f = data.findings[i];
      if (!revealed) g.fillText('?', bar.x, c.scales.y.getPixelForValue(0) - 10);
      else g.fillText(`${f.stat} = ${minus(f.value)}`, bar.x, bar.y + (f.value < 0 ? 18 : -7));
    });
    g.restore();
  }
};

(async function () {
  data = await (await fetch('data.json')).json();
  const art = buildPoster(data);
  art.innerHTML = `<div class="chart-box"><canvas role="img" aria-label="Bar chart of five effect sizes. The values are hidden until you make a prediction."></canvas></div>`;
  chart = new Chart($('.chart-box canvas'), {
    type: 'bar',
    data: { labels: data.findings.map(f => f.label), datasets: [{ data: data.findings.map(() => 0), borderColor: '#1A237E', borderWidth: 2, borderRadius: 4 }] },
    plugins: [valueLabels],
    options: {
      animation: false, maintainAspectRatio: false, events: ['click', 'mousemove'],
      onClick: (e, hits) => { if (hits.length) read(hits[0].index); },
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#1c1c28', font: { size: 14 }, maxRotation: 0 } },
        y: { min: -0.5, max: 0.5, title: { display: true, text: 'Effect size', color: '#1c1c28', font: { size: 14 } }, ticks: { stepSize: 0.1, callback: v => minus(v), color: '#1c1c28' },
          grid: { color: c => c.tick.value === 0 ? '#1A237E' : '#E3E5F0', lineWidth: c => c.tick.value === 0 ? 2 : 1 } }
      }
    }
  });
  // Draw again if the browser drops the canvas and hands it back empty.
  chart.canvas.addEventListener('contextrestored', () => chart.update());
  predict();
})();

function paint() {
  chart.data.datasets[0].data = data.findings.map(f => revealed ? f.value : 0);
  chart.data.datasets[0].backgroundColor = data.findings.map((f, i) => i === active ? '#FF9800' : f.value < 0 ? '#EF9A9A' : '#9FA8DA');
  chart.update();
}

function predict() {
  quiz = null; revealed = false; active = -1; paint();
  setPrompt('The bars are hidden. Which finding do you expect to have the largest size, ignoring its sign?', 'Predict first');
  say(); setScore(''); setNav([]);
  showChoices(data.findings.map(f => f.name), picked => {
    lockChoices('Gesturing agents', picked);
    revealed = true; active = 2; paint();
    $('.chart-box canvas').setAttribute('aria-label', 'Bar chart of effect sizes: ' + data.findings.map(f => `${f.name}, ${f.stat} = ${minus(f.value)}`).join('; '));
    say(picked === 'Gesturing agents' ? 'good' : 'info', 'The largest is gesturing agents, at 0.39.', 'Two of the others come close, and one of those points down.');
    focusOn(setNav([{ label: 'Read about each study', fn: explore }, { label: 'Judge the claims', plain: true, fn: judge }]));
  });
}

function explore() {
  setPrompt('Choose a bar, or its button, to read what the studies tested.', 'Explore');
  say(); active = -1; paint();
  showChoices(data.findings.map(f => f.name), name => read(data.findings.findIndex(f => f.name === name)));
  setNav([{ label: 'Judge the claims', fn: judge }]);
}

function read(i) {
  if (!revealed) return;
  const f = data.findings[i];
  active = i; paint();
  if (quiz && !quiz.done) { $('.note').innerHTML = `<strong>${f.name}</strong> (${f.source}): ${f.text}`; return; }
  document.querySelectorAll('.choices button').forEach(b => b.setAttribute('aria-pressed', b.dataset.value === f.name));
  say('info', `${f.name}, ${f.stat} = ${minus(f.value)}.`, `${f.text} (${f.source})`);
}

function judge() {
  startQuiz({
    items: data.claims, noun: 'Claim', options: ['Supported', 'Goes too far', 'Contradicted'], mastery: 4,
    prompt: c => `<strong>${c.text}</strong> What does the evidence say?`,
    rightLead: 'Fair verdict.', wrongLead: 'Check what the study tested.',
    answerText: c => `The verdict is "${c.answer}".`,
    onAsk: () => { active = -1; paint(); $('.note').textContent = 'Select a bar to read what that study tested.'; },
    onAnswer: c => { active = c.bar; paint(); },
    onReview: c => { active = c.bar; paint(); },
    onFinish: () => { active = -1; paint(); $('.note').textContent = data.note; },
    restart: predict,
    after: [{ label: 'Read about each study', plain: true, fn: () => { quiz = null; setScore(''); explore(); } }]
  });
}
