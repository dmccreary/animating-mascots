// Slate's Tracing Pipeline Poster
// CANVAS_HEIGHT: 661
// Open the four stages of a tracer, and then match five faults to the stage that causes each one.
// The stages are also the answer buttons, so the pictures stay in view during the quiz.

const NAVY = '#1A237E', INDIGO = '#3F51B5', ORANGE = '#FF9800', CREAM = '#FFF3DC';
const PALETTE = [[63, 81, 181], [255, 152, 0], [255, 243, 220], [26, 35, 126], [255, 255, 255]];
const VIEW = [28, 46, 72], GRID = 36;           // the close view: left, top, and size in Slate's units; pixels per side
let data, faults = [], at = 0, tries = 0, firstTry = 0, missed = [], mode = 'explore';

(async function () {
  data = await (await fetch('data.json')).json();
  const art = buildPoster(data), [soft, flat] = await pixels();
  const pictures = [pixelPicture(soft, flat), stairPicture(flat), curvePicture(), stackPicture()];
  const row = el('div', { class: 'stages', role: 'group', 'aria-label': 'The four stages, in order' });
  data.stages.forEach((s, i) => row.append(el('button', { class: 'stage', 'data-stage': s.name, 'aria-expanded': 'false', onclick: () => press(s) },
    `<b><span class="mark"></span>${i + 1}. ${s.name}</b><span class="picture">${pictures[i]}</span><span class="about shut">${data.hidden}</span>`)));
  art.append(row);
  explore();
})();

function stageButtons() { return [...document.querySelectorAll('.stage')]; }
function clearStages() { for (const b of stageButtons()) { b.disabled = false; b.removeAttribute('aria-disabled'); b.classList.remove('right', 'wrong'); $('.mark', b).textContent = ''; } }

function mark(b, kind, sign) { b.classList.add(kind); $('.mark', b).textContent = sign; }

function explore() {
  mode = 'explore';
  clearStages(); say(); setScore('');
  setPrompt('Open the four stages in order. Then match five faults to the stage that causes each one.');
  setNav([{ label: 'Start the quiz', fn: () => begin(shuffled(data.faults)) }]);
}
function press(stage) {
  if (mode === 'ask') { answer(stage.name); return; }
  if (mode !== 'explore') return;
  const b = stageButtons().find(x => x.dataset.stage === stage.name), words = $('.about', b), open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', open);
  words.classList.toggle('shut', !open);
  words.textContent = open ? stage.text : data.hidden;
}

// ---------- The quiz: unlimited tries, scored on the first ----------

function begin(list) { faults = list; at = 0; firstTry = 0; missed = []; ask(false); }
function faultCard(f) { return `<div class="fault">${FAULTS[f.id](f.alt)}<span><strong>${f.text}.</strong> Choose the stage above that caused it.</span></div>`; }
function count() { setScore(`Correct on the first try: ${firstTry} of ${faults.length}`); }
function ask(moveFocus) {
  mode = 'ask'; tries = 0;
  clearStages(); say(); setNav([]); count();
  setPrompt(faultCard(faults[at]), `Fault ${at + 1} of ${faults.length}`);
  if (moveFocus) focusOn($('.prompt'));
}
function answer(name) {
  const f = faults[at], b = stageButtons().find(x => x.dataset.stage === name);
  if (b.classList.contains('wrong')) return;
  tries++;
  if (name !== f.answer) {
    if (tries === 1) missed.push(f);
    b.setAttribute('aria-disabled', 'true'); mark(b, 'wrong', '✗ ');
    say('bad', `Not ${name.toLowerCase()}.`, `A clue: ${f.why} Try another stage.`);
    return;
  }
  if (tries === 1) firstTry++;
  mode = 'answered';
  mark(b, 'right', '✓ ');
  for (const s of stageButtons()) s.disabled = true;
  say('good', `Yes, ${name.toLowerCase()}.`, f.why);
  count();
  const last = at === faults.length - 1;
  focusOn(setNav([{ label: last ? 'See how you did' : 'Next fault', fn: () => { if (last) finish(); else { at++; ask(true); } } }]));
}
function finish() {
  const n = faults.length, whole = n === data.faults.length;
  mode = 'explore';
  clearStages(); say(); count();
  setPrompt(`<strong>${firstTry} of ${n} on the first try.</strong> ` + (!whole ? 'Those were the ones you missed. Try the whole set again when you are ready.'
    : firstTry >= 4 ? 'You met the goal for this activity.' : 'The goal is 4 of 5. Retry what you missed, and then have another go.'));
  const again = missed.slice();
  setNav([...(again.length ? [{ label: `Retry ${again.length} missed`, fn: () => { begin(shuffled(again)); focusOn($('.prompt')); } }] : []),
    { label: 'Start again', plain: true, fn: () => { begin(shuffled(data.faults)); focusOn($('.prompt')); } }]);
  focusOn($('.prompt'));
}

// ---------- Pictures of the stages, made by tracing a close view of Slate ----------

const picture = (box, inside, label = '') => `<svg viewBox="${box}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${inside}</svg>`;

// Draw Slate very small, so that the browser blends the edges, and then snap each pixel to the palette.
async function pixels() {
  const drawing = slateSVG({ box: `${VIEW[0]} ${VIEW[1]} ${VIEW[2]} ${VIEW[2]}` }).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${GRID}" height="${GRID}" `);
  const image = new Image();
  await new Promise(done => { image.onload = image.onerror = done; image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(drawing); });
  const c = Object.assign(document.createElement('canvas'), { width: GRID, height: GRID }).getContext('2d');
  c.fillStyle = 'white'; c.fillRect(0, 0, GRID, GRID); c.drawImage(image, 0, 0, GRID, GRID);
  const p = c.getImageData(0, 0, GRID, GRID).data, soft = [], flat = [];
  for (let i = 0; i < GRID * GRID; i++) {
    const rgb = [p[4 * i], p[4 * i + 1], p[4 * i + 2]], far = q => q.reduce((sum, v, k) => sum + (v - rgb[k]) ** 2, 0);
    soft.push(rgb.join());
    flat.push(PALETTE.reduce((best, q) => far(q) < far(best) ? q : best).join());
  }
  return [soft, flat];
}
function pixelPicture(soft, flat) {
  let cells = '';
  for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++)
    cells += `<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="rgb(${(x + y < GRID ? soft : flat)[y * GRID + x]})"/>`;
  return picture(`0 0 ${GRID} ${GRID}`, `${cells}<path d="M 0 ${GRID} L ${GRID} 0" stroke="#FFF" stroke-width=".9"/><path d="M 0 ${GRID} L ${GRID} 0" stroke="#B3261E" stroke-width=".4"/>`);
}
function stairPicture(flat) {
  let d = '';
  for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) {
    if (x + 1 < GRID && flat[y * GRID + x] !== flat[y * GRID + x + 1]) d += `M${x + 1} ${y}v1`;
    if (y + 1 < GRID && flat[y * GRID + x] !== flat[(y + 1) * GRID + x]) d += `M${x} ${y + 1}h1`;
  }
  return picture(`0 0 ${GRID} ${GRID}`, `<rect width="${GRID}" height="${GRID}" fill="#FFF"/><path d="${d}" stroke="#B84100" stroke-width=".35" stroke-linecap="square" fill="none"/>`);
}
function curvePicture() {
  const line = `fill="none" stroke="${NAVY}" stroke-width="1.3"`;
  const dots = list => list.map(([x, y]) => `<rect x="${x - 1.7}" y="${y - 1.7}" width="3.4" height="3.4" fill="#FF9800" stroke="${NAVY}" stroke-width=".7"/>`).join('');
  const turned = 'transform="rotate(-10 46 58)"';
  return picture(VIEW.concat(VIEW[2]).join(' '), `<rect x="0" y="0" width="200" height="200" fill="#FFF"/>
    <path d="M 40 190 V 74 Q 40 60 54 60 H 200" ${line}/><path d="M 52 190 V 78 Q 52 72 58 72 H 200" ${line}/>
    <ellipse cx="80" cy="105" rx="12" ry="15" ${line}/><circle cx="82" cy="108" r="5" ${line}/>
    <g ${turned}><path d="M 200 40 H 43 Q 40 40 40 43 V 58 H 200" fill="#FFF" stroke="${NAVY}" stroke-width="1.3"/>
      <path d="M 58 40 l -12 18 M 74 40 l -12 18 M 92 40 l -12 18 M 108 40 l -12 18" ${line}/>${dots([[58, 40], [74, 40], [92, 40], [46, 58], [62, 58], [80, 58]])}</g>
    ${dots([[40, 74], [54, 60], [52, 78], [58, 72], [80, 90], [92, 105], [80, 120], [68, 105]])}`);
}
function stackPicture() {
  const sheet = (y, inside) => `<g transform="translate(18 ${y}) matrix(.72 -.16 .42 .4 0 0)"><rect x="24" y="44" width="152" height="152" rx="4" fill="#FFFFFF" fill-opacity=".82" stroke="#7986CB" stroke-width="2" stroke-dasharray="6 4"/>${inside}</g>`;
  const ink = `stroke="${NAVY}" stroke-width="4"`;
  return picture('22 -4 224 224', sheet(119, `<rect x="40" y="60" width="120" height="120" rx="14" fill="${INDIGO}" ${ink}/>`)
    + sheet(77, `<rect x="52" y="72" width="96" height="96" rx="6" fill="${CREAM}" ${ink}/>`)
    + sheet(35, [80, 120].map(x => `<ellipse cx="${x}" cy="105" rx="12" ry="15" fill="#FFF" ${ink}/><circle cx="${x}" cy="108" r="5" fill="${NAVY}"/>`).join(''))
    + sheet(-7, `<path d="${MOUTHS.smile}" fill="${NAVY}"/>`));
}

// ---------- Pictures of the faults ----------

const eyeArt = (outline, extra = '') => `<rect x="0" y="0" width="170" height="104" fill="${CREAM}"/>${extra}${outline}<circle cx="89" cy="57" r="13" fill="${NAVY}"/>`;
const stripes = `<path d="M 42 20 h 20 l -16 60 h -20 Z M 84 20 h 20 l -16 60 h -20 Z M 126 20 h 20 l -16 60 h -20 Z" fill="${CREAM}"/>`;
const stickArt = d => `<clipPath id="stick"><path d="${d}"/></clipPath><g clip-path="url(#stick)"><rect width="170" height="104" fill="${ORANGE}"/>${stripes}</g><path d="${d}" fill="none" stroke="${NAVY}" stroke-width="4"/>`;
const FAULTS = {
  rings: alt => picture('0 0 170 104', eyeArt(`<ellipse cx="85" cy="52" rx="32" ry="38" fill="#FFF" stroke="${NAVY}" stroke-width="7"/>`,
    `<ellipse cx="85" cy="52" rx="40.5" ry="46.5" fill="none" stroke="#C9B9A6" stroke-width="2.6"/><ellipse cx="85" cy="52" rx="37.8" ry="43.8" fill="none" stroke="#7D6E86" stroke-width="2.8"/>`)
    + `<ellipse cx="85" cy="52" rx="27.2" ry="33.2" fill="none" stroke="#8A8398" stroke-width="2.6"/><ellipse cx="85" cy="52" rx="24.6" ry="30.6" fill="none" stroke="#CFCBD6" stroke-width="2.4"/>`, alt),
  bent: alt => picture('0 0 170 104', stickArt('M 10 58 L 58 42 L 108 41 L 156 22 L 161 46 L 112 66 L 62 65 L 15 83 Z'), alt),
  wobbly: alt => {
    const points = Array.from({ length: 30 }, (_, i) => { const a = i / 30 * 2 * Math.PI, r = i % 2 ? 1.05 : 0.95; return [85 + 32 * r * Math.cos(a), 52 + 38 * r * Math.sin(a)]; });
    const middle = (p, q) => `${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2}`;
    const d = `M ${middle(points[29], points[0])} ` + points.map((p, i) => `Q ${p.join(' ')} ${middle(p, points[(i + 1) % 30])}`).join(' ') + ' Z';
    return picture('0 0 170 104', eyeArt(`<path d="${d}" fill="#FFF" stroke="${NAVY}" stroke-width="5"/>`) + points.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.2" fill="${ORANGE}"/>`).join(''), alt);
  },
  melted: alt => picture('0 0 170 104', `<g transform="rotate(-10 85 52)">${stickArt('M 26 38 C 60 33 110 33 146 38 C 166 42 166 64 146 67 C 110 71 60 71 24 67 C 4 64 6 42 26 38 Z')}</g>`, alt),
  hidden: alt => {
    const arm = 'M 42 122 C 20 134 26 162 88 160', body = slateSVG({ armL: 0 });
    // Keep Slate's own shapes, but replace the left arm with one that reaches across the front and is painted too early.
    const parts = new DOMParser().parseFromString(body, 'text/html').querySelector('svg');
    parts.querySelector('.arm-left').innerHTML = `<path d="${arm}" fill="none" stroke="${INDIGO}" stroke-width="9" stroke-linecap="round"/>`;
    return picture('-2 62 200 122', parts.innerHTML + `<path d="${arm}" fill="none" stroke="#B3261E" stroke-width="3" stroke-dasharray="6 5"/><circle cx="97" cy="160" r="9" fill="none" stroke="#B3261E" stroke-width="3" stroke-dasharray="6 5"/>`, alt);
  }
};
