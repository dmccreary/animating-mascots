// What the App Will Cover
// CANVAS_HEIGHT: 845
// Move the important parts of a portrait video out of the zones that a video app will cover.

const TOP = 0.10, RIGHT = 0.15, BOTTOM = 0.25, STEP = 0.02;     // parts of the frame
let data, frame, parts = {}, chosen = null, shrunk = false, checks = 0, appSeen = false;
const NAMES = { up: '↑', down: '↓', left: '←', right: '→' };
const MOVES = { up: [0, -STEP], down: [0, STEP], left: [-STEP, 0], right: [STEP, 0] };

(async function () {
  data = await (await fetch('data.json')).json();
  const app = data.app;
  buildPoster(data).innerHTML = `<div class="stage">
    <div class="phone"><div class="frame" role="group" aria-label="${data.frameLabel}"><div class="backdrop"></div>
      <div class="app" aria-hidden="true" hidden>
        <div class="zone top"><span>${app.search}</span></div>
        <div class="zone side"><i>♥</i><i>…</i><i>↗</i></div>
        <div class="zone bottom"><b>${app.account}</b><span>${app.blurb}</span><span>♪ ${app.sound}</span></div>
      </div></div></div>
    <div class="desk"><button class="switch" role="switch" aria-checked="false"><i aria-hidden="true"></i>${data.switchLabel}</button>
      <div class="tools" hidden><p class="label" id="list-label">${data.listLabel}</p><div class="list" role="group" aria-labelledby="list-label"></div>
      <p class="label how"></p><div class="moves"></div></div></div></div>`;
  frame = $('.frame');
  $('.switch').addEventListener('click', () => setApp($('.switch').getAttribute('aria-checked') !== 'true'));
  for (const e of data.elements) {
    $('.list').append(el('button', { 'data-id': e.id, onclick: () => choose(e.id) }, e.name));
    if (e.id === 'background') continue;
    const inside = e.id === 'face' ? slateSVG({ brows: true, fingers: true, mouth: 'open', label: 'Slate', front: '<rect class="facebox" x="40" y="60" width="120" height="120" rx="14"/>' }) : e.text || '';
    const node = el('div', { class: `part ${e.id}`, tabindex: 0, role: 'button', 'aria-label': `${e.name}. Move it with the arrow keys.` }, inside);
    node.addEventListener('pointerdown', ev => grab(ev, e.id));
    node.addEventListener('focus', () => choose(e.id));
    frame.insertBefore(node, $('.app'));
    parts[e.id] = { node, ...e };
  }
  frame.insertBefore(parts.shadow.node, parts.face.node);      // the shadow lies behind everything
  frame.addEventListener('keydown', arrowKeys);
  $('.desk').addEventListener('keydown', arrowKeys);
  begin();
})();

function begin() {
  chosen = null; shrunk = false; checks = 0; appSeen = false;
  for (const p of Object.values(parts)) { p.at = [p.x, p.y]; put(p); }
  $('.backdrop').classList.remove('shrunk');
  $('.tools').hidden = true;
  setApp(false);
  setPrompt(data.startPrompt); say(); setScore(''); setNav([]);
  choose(null);
}

function setApp(on) {
  $('.switch').setAttribute('aria-checked', on);
  $('.app').hidden = !on;
  if (on && !appSeen) {
    appSeen = true;
    $('.tools').hidden = false;
    setPrompt(data.workPrompt);
    setScore('Not checked yet');
    setNav([{ label: 'Check my layout', fn: check }]);
  }
}

function choose(id) {
  if (chosen === id && id) return;
  chosen = id;
  for (const p of Object.values(parts)) p.node.classList.toggle('chosen', p.id === id);
  for (const b of document.querySelectorAll('.list button')) b.setAttribute('aria-pressed', b.dataset.id === id);
  $('.how').textContent = id ? (id === 'background' ? 'The background can run to the edges or stay in the safe area.' : data.howTo) : '';
  const box = $('.moves');
  box.innerHTML = '';
  if (id === 'background') box.append(el('button', { onclick: resize }, shrunk ? 'Run it to every edge' : 'Shrink it to the safe area'));
  else if (id) for (const way of ['left', 'up', 'down', 'right']) box.append(el('button', { 'aria-label': `Move ${way}`, onclick: () => nudge(...MOVES[way]) }, NAMES[way]));
}
function resize() {
  shrunk = !shrunk;
  $('.backdrop').classList.toggle('shrunk', shrunk);
  say();
  chosen = null; choose('background');
  focusOn($('.moves button'));
}

// ---------- Moving ----------

function put(p) {
  const w = p.node.offsetWidth / frame.clientWidth, h = p.node.offsetHeight / frame.clientHeight;
  p.at = [Math.max(0, Math.min(1 - w, p.at[0])), Math.max(0, Math.min(1 - h, p.at[1]))];
  p.node.style.left = `${p.at[0] * 100}%`;
  p.node.style.top = `${p.at[1] * 100}%`;
}
function nudge(dx, dy) {
  const p = parts[chosen];
  if (!p || !appSeen) return;
  p.at = [p.at[0] + dx, p.at[1] + dy];
  put(p); say();
}
function arrowKeys(e) {
  const way = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key];
  if (!way || !parts[chosen]) return;
  e.preventDefault();
  nudge(...MOVES[way]);
}
function grab(e, id) {
  if (!appSeen) return;
  const p = parts[id], start = [e.clientX, e.clientY], from = p.at.slice();
  choose(id);
  p.node.setPointerCapture(e.pointerId);
  const move = v => { p.at = [from[0] + (v.clientX - start[0]) / frame.clientWidth, from[1] + (v.clientY - start[1]) / frame.clientHeight]; put(p); say(); };
  const drop = () => { p.node.removeEventListener('pointermove', move); };
  p.node.addEventListener('pointermove', move);
  p.node.addEventListener('pointerup', drop, { once: true });
  p.node.addEventListener('pointercancel', drop, { once: true });
}

// ---------- Checking ----------

// The part that must be seen. For Slate, that is the board with the face, and not the hands or shoes.
const boxOf = p => (p.id === 'face' ? $('.facebox', p.node) : p.node).getBoundingClientRect();
function zonesHit(p) {
  const f = frame.getBoundingClientRect(), b = boxOf(p), slack = 0.6, hit = [];
  if (b.top < f.top + f.height * TOP - slack) hit.push('top');
  if (b.right > f.right - f.width * RIGHT + slack) hit.push('right');
  if (b.bottom > f.bottom - f.height * BOTTOM + slack) hit.push('bottom');
  return hit;
}
function overlaps() {
  const list = Object.values(parts).filter(p => p.safe), out = [];
  list.forEach((p, i) => list.slice(i + 1).forEach(q => {
    const a = boxOf(p), b = boxOf(q);
    if (a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2) out.push(`${p.name} and ${q.name.toLowerCase()}`);
  }));
  return out;
}
function check() {
  checks++;
  setApp(true);
  const must = Object.values(parts).filter(p => p.safe), covered = must.filter(p => zonesHit(p).length);
  const zone = h => h.map(z => data.zones[z]).join(' and ');
  const edge = shrunk ? `<br>• <strong>Background color:</strong> ${data.elements.find(e => e.id === 'background').why} It may be covered.` : '';
  setScore(`Safe: ${4 - covered.length} of 4`);
  if (covered.length) {
    say('bad', 'Take two!', covered.map(p => `<br>✗ <strong>${p.name}</strong> is in ${zone(zonesHit(p))}. ${p.why}`).join('') + edge);
    focusOn(setNav([{ label: 'Check my layout', fn: check }]));
    return;
  }
  const clash = overlaps(), idle = data.elements.find(e => e.id === 'shadow');
  say('good', 'Nothing important is covered.', `All four important elements are inside the safe area, and you met the goal for this activity. ${shrunk ? '' : 'The background could stay. It should run to every edge.'} The shadow did not have to move. ${idle.why}${clash.length ? `<br>One more repair, because these overlap: ${clash.join('; ')}.` : ''}${edge}`);
  focusOn(setNav([{ label: 'Check my layout', fn: check }, { label: 'Start again', plain: true, fn: () => { begin(); focusOn($('.prompt')); } }]));
}
