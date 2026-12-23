/* rig.js: Slate the clapperboard as a traced, rigged SVG puppet.

   Traced by hand from docs/img/mascot/neutral.png; coordinates are that picture's pixels.

     var slate = SlateRig.create(element, narration);   // narration is optional
     slate.draw(ms);                                    // any moment, in any order
     slate.pose({mouth:'D', blink:1, gesture:'wave'});  // a still, for check sheets

   Every picture is a pure function of the time (and the narration and seed), so a renderer
   can seek to any frame and always get the same one. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var C = { navy: '#161d6e', indigo: '#404cae', orange: '#ff8f00', cream: '#fdedd3', white: '#fdfdfd' };
  var LINE = 10;

  function el(tag, at, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function part(name, parent) { return el('g', { 'data-part': name }, parent); }
  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function smooth(x) { x = clamp(x); return x * x * (3 - 2 * x); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function random(seed) { /* mulberry32: the same seed always gives the same list */
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  /* ---------- mouth: the nine-shape chart ----------
     w half-width, c corner height, t/b middle of the upper/lower lip, r roundness,
     tt/tb upper/lower teeth, g tongue size, gy tongue raised. Rest smile = 40 wide by half. */
  var MOUTH = {
    X: { w: 40, c: 0, t: 14.5, b: 14.5, r: 0, tt: 0, tb: 0, g: 0, gy: 0 },
    A: { w: 36, c: 4, t: 10, b: 10, r: 0, tt: 0, tb: 0, g: 0, gy: 0 },
    B: { w: 40, c: 1, t: 7, b: 27, r: .15, tt: 10, tb: 9, g: 0, gy: 0 },
    C: { w: 38, c: 1, t: 5, b: 36, r: .25, tt: 10, tb: 0, g: .7, gy: 0 },
    D: { w: 38, c: 0, t: 1, b: 48, r: .4, tt: 11, tb: 0, g: 1, gy: 0 },
    E: { w: 25, c: 10, t: -2, b: 38, r: .95, tt: 6, tb: 0, g: .6, gy: 0 },
    F: { w: 14, c: 15, t: 1, b: 31, r: 1, tt: 0, tb: 0, g: 0, gy: 0 },
    G: { w: 35, c: 2, t: 8, b: 23, r: .1, tt: 12, tb: 0, g: 0, gy: 0 },
    H: { w: 37, c: 1, t: 3, b: 38, r: .35, tt: 7, tb: 0, g: .9, gy: 13 }
  };
  var SOUND = { M: 'A', B: 'A', P: 'A', F: 'G', V: 'G', L: 'H', W: 'F', UW: 'F', OW: 'EF', AO: 'E', ER: 'E',
    UH: 'E', R: 'E', OY: 'EB', AA: 'D', AY: 'DB', AW: 'DF', AE: 'C', EH: 'C', AH: 'C', EY: 'CB', IH: 'C',
    IY: 'B', Y: 'B', SH: 'E', ZH: 'E', CH: 'E', JH: 'E' }; /* any other consonant: teeth (B) */
  var LIPS = 'AGF';
  var LAG = 48, MIN = 70, GAP = 120, MOVE = 75; /* ms; the same values as make_mouth.py */

  function mouthKeys(segments) {
    var seq = [];
    segments.forEach(function (s) {
      s.pieces.forEach(function (w) {
        (w.phonemes || []).forEach(function (p, i, all) {
          var shapes = SOUND[p.p] || 'B';
          if (p.p === 'HH' && all[i + 1]) shapes = (SOUND[all[i + 1].p] || 'B')[0];
          var a = p.startMs + LAG, b = p.endMs + LAG;
          for (var k = 0; k < shapes.length; k++)
            seq.push([a + (b - a) * k / shapes.length, a + (b - a) * (k + 1) / shapes.length, shapes[k]]);
        });
      });
    });
    var keys = [[0, 'X']], end = 0;
    seq.forEach(function (q) {
      var from = q[0], last = keys[keys.length - 1];
      if (end && from - end >= GAP) { keys.push([end + 60, 'X']); last = keys[keys.length - 1]; }
      end = q[1];
      if (last[1] === q[2]) return;
      if (from - last[0] < MIN && keys.length > 1) {       /* too close to see both */
        if (LIPS.indexOf(q[2]) >= 0) from = last[0] + MIN; /* lip shapes are never dropped */
        else return;
      }
      keys.push([Math.max(from, last[0] + 1), q[2]]);
    });
    if (end) keys.push([Math.max(end, keys[keys.length - 1][0] + MIN), 'X']);
    return keys;
  }

  function mouthAt(keys, ms) {
    var i = 0;
    while (i + 1 < keys.length && keys[i + 1][0] <= ms) i++;
    var a = keys[i], b = keys[i + 1], s = Object.assign({ name: a[1] }, MOUTH[a[1]]);
    if (!b) return s;
    var d = Math.min(MOVE, (b[0] - a[0]) * .7), x = (ms - (b[0] - d)) / d;
    if (x <= 0) return s;
    var q = MOUTH[b[1]], y = smooth(x);
    Object.keys(q).forEach(function (k) { s[k] = mix(s[k], q[k], y); });
    if (x > .5) s.name = b[1];
    return s;
  }

  function lip(s, y, o, back) {
    var hx = .2 * (1 - s.r), hy = mix(.8, .55, s.r), m = .45 + .1 * s.r, w = s.w, c = s.c + o;
    y += o;
    var p = [[-w, c], [-w * (1 - hx), c + (y - c) * hy], [-w * m, y], [0, y], [w * m, y], [w * (1 - hx), c + (y - c) * hy], [w, c]];
    if (back) p.reverse();
    p = p.map(function (v) { return v[0].toFixed(2) + ' ' + v[1].toFixed(2); });
    return p[0] + ' C' + p[1] + ' ' + p[2] + ' ' + p[3] + ' C' + p[4] + ' ' + p[5] + ' ' + p[6];
  }

  /* ---------- the pose library: per arm, [elbow x, y, wrist x, y, hand angle, hand shape] ----------
     Written for the arm on the viewer's left; the right arm is mirrored when drawn. */
  var REST = { left: [135, 690, 108, 835, 0, 'open'], right: [135, 690, 108, 835, 0, 'open'], stick: -9, brow: 0, lift: 0 };
  var POSES = {
    rest: REST,
    wave: { left: REST.left, right: [60, 700, 70, 520, 180, 'open'], stick: -26, brow: -12, lift: 0 },
    point: { left: REST.left, right: [40, 650, 85, 500, 180, 'point'], stick: -18, brow: -16, lift: 0 },
    celebrate: { left: [60, 650, 70, 470, 168, 'open'], right: [60, 650, 70, 470, 168, 'open'], stick: -46, brow: -18, lift: -55 },
    clap: { left: [100, 700, 75, 800, 25, 'open'], right: [100, 700, 75, 800, 25, 'open'], stick: 0, brow: 6, lift: 0 }
  };
  var TRIGGER = { hi: 'wave', hello: 'wave', welcome: 'wave', look: 'point', tip: 'point', watch: 'point',
    together: 'clap', action: 'clap', yes: 'celebrate', hooray: 'celebrate', play: 'celebrate' };
  var LEAD = 200, IN = 250, HOLD = 650, OUT = 300;

  function gestures(segments) {
    var list = [], free = 0;
    segments.forEach(function (s) {
      s.pieces.forEach(function (w) {
        var name = TRIGGER[w.text.toLowerCase().replace(/[^a-z]/g, '')];
        var at = w.startMs - LEAD;
        if (!name || at < free) return; /* collision rule: a busy body skips the new cue */
        list.push({ name: name, at: Math.max(0, at) });
        free = at + IN + HOLD + OUT;
      });
    });
    return list;
  }

  function blend(a, b, t) {
    function arm(p, q) { return p.map(function (v, i) { return typeof v === 'number' ? mix(v, q[i], t) : (t > .5 ? q[i] : v); }); }
    return { left: arm(a.left, b.left), right: arm(a.right, b.right),
      stick: mix(a.stick, b.stick, t), brow: mix(a.brow, b.brow, t), lift: mix(a.lift, b.lift, t) };
  }

  /* ---------- the drawing ---------- */
  var HANDS = { /* wrist at 0,0, fingers down, thumb toward the body */
    open: 'M-32 -12 C-4 -28 28 -18 40 8 C48 24 58 28 72 38 C94 54 82 82 58 74 L40 62 C52 88 58 112 50 132 C42 152 18 146 16 126 L12 100 C14 130 14 160 -8 164 C-30 168 -36 142 -32 112 C-36 136 -46 156 -66 150 C-86 142 -82 118 -72 96 C-90 108 -108 98 -100 78 C-90 56 -66 40 -58 24 C-52 6 -44 -6 -32 -12 Z',
    point: 'M-32 -12 C-4 -28 30 -18 42 8 C52 28 70 34 68 52 C66 70 46 70 34 62 C46 80 40 100 20 98 C22 112 8 124 -8 114 L-10 176 C-12 202 -46 202 -48 176 L-48 92 C-66 76 -68 40 -56 18 C-50 4 -42 -6 -32 -12 Z'
  };

  var count = 0;
  function create(host, narration, opts) {
    var id = 'slate' + (count++), seed = (opts && opts.seed) || 7;
    var segments = (narration && narration.segments) || [];
    var keys = mouthKeys(segments), cues = gestures(segments);

    var svg = el('svg', { viewBox: '-110 -420 1370 1630', width: '100%', height: '100%', preserveAspectRatio: 'xMidYMax meet' });
    host.appendChild(svg);
    var line = { stroke: C.navy, 'stroke-width': LINE, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
    function shape(tag, at, parent, fill) { return el(tag, Object.assign({ fill: fill }, line, at), parent); }

    var root = part('slate', svg);
    var legs = part('legs', root);
    [[390, 462], [665, 735]].forEach(function (x, i) {
      var side = part(i ? 'leg-right' : 'leg-left', legs);
      var mid = (x[0] + x[1]) / 2;
      shape('path', { d: 'M' + (mid - 31) + ' 880 L' + (mid - 31) + ' 1075 L' + (mid + 31) + ' 1075 L' + (mid + 31) + ' 880 Z' }, side, C.indigo);
    });
    var feet = part('feet', root);
    shape('path', { d: 'M293 1140 C295 1095 345 1068 398 1068 C408 1084 448 1084 458 1070 C488 1076 508 1108 508 1140 C508 1160 494 1168 470 1169 L330 1169 C300 1168 293 1160 293 1140 Z' }, part('shoe-left', feet), C.orange);
    shape('path', { d: 'M614 1140 C614 1108 634 1076 664 1070 C674 1084 714 1084 724 1068 C777 1068 828 1095 830 1140 C830 1160 822 1168 792 1169 L652 1169 C628 1168 614 1160 614 1140 Z' }, part('shoe-right', feet), C.orange);

    var body = part('body', root);
    var backArms = part('arms', body);
    function arm(name) {
      var g = part('arm-' + name, backArms);
      return { out: el('path', { fill: 'none', stroke: C.navy, 'stroke-width': 62, 'stroke-linecap': 'round' }, g),
        fill: el('path', { fill: 'none', stroke: C.indigo, 'stroke-width': 42, 'stroke-linecap': 'round' }, g) };
    }
    var arms = { left: arm('left'), right: arm('right') };

    var board = part('board', body);
    shape('rect', { x: 222, y: 230, width: 690, height: 690, rx: 52 }, board, C.indigo);
    shape('rect', { x: 269, y: 284, width: 595, height: 590, rx: 30 }, board, C.cream);

    var clapper = part('clapper', body);
    var stick = part('stick', clapper);
    var bar = 'M214 232 C214 170 254 126 326 126 L916 126 Q946 126 946 156 L946 202 Q946 232 916 232 Z';
    el('path', { d: bar }, el('clipPath', { id: id + 'bar' }, el('defs', {}, stick)));
    el('path', { d: bar, fill: C.cream }, stick);
    var stripes = el('g', { 'clip-path': 'url(#' + id + 'bar)' }, stick);
    [305, 505, 705].concat([882]).forEach(function (x, i) {
      el('path', { d: 'M' + x + ' 120 h' + (i === 3 ? 140 : 100) + ' l70 120 h-' + (i === 3 ? 140 : 100) + ' Z', fill: C.orange }, stripes);
    });
    shape('path', { d: bar }, stick, 'none');
    shape('circle', { cx: 236, cy: 243, r: 46 }, part('hinge', clapper), C.orange);

    var face = part('face', body);
    function brow(name, d) {
      return el('path', { d: d, fill: 'none', stroke: C.navy, 'stroke-width': 31, 'stroke-linecap': 'round' }, part('brow-' + name, face));
    }
    var brows = [brow('left', 'M384 372 Q432 330 488 344'), brow('right', 'M655 344 Q711 330 754 372')];
    function eye(name, cx) {
      var g = part('eye-' + name, face), cy = 527, rx = 85, ry = 116;
      el('ellipse', { cx: cx, cy: cy, rx: rx }, el('clipPath', { id: id + name }, el('defs', {}, g))).setAttribute('ry', ry);
      el('ellipse', { cx: cx, cy: cy, rx: rx, ry: ry, fill: C.white }, g);
      var inside = el('g', { 'clip-path': 'url(#' + id + name + ')' }, g);
      var pupil = el('ellipse', { rx: 39, ry: 45, fill: C.navy }, part('pupil-' + name, inside));
      var lid = el('rect', { x: cx - rx - 5, y: cy - ry - 5, width: 2 * rx + 10, fill: C.cream }, part('lid-' + name, inside));
      var under = el('rect', { x: cx - rx - 5, width: 2 * rx + 10, fill: C.cream }, part('lid-under-' + name, inside));
      var lash = el('path', { fill: 'none', stroke: C.navy, 'stroke-width': LINE }, inside);
      shape('ellipse', { cx: cx, cy: cy, rx: rx, ry: ry }, g, 'none');
      return { cx: cx, home: name === 'left' ? 476 : 660, pupil: pupil, lid: lid, under: under, lash: lash };
    }
    var eyes = [eye('left', 456), eye('right', 682)];

    var mouth = part('mouth', face);
    var scale = 129 / 40;
    var clip = el('path', {}, el('clipPath', { id: id + 'lips' }, el('defs', {}, mouth)));
    var mg = el('g', { transform: 'translate(566 700) scale(' + scale + ')' }, mouth);
    var inner = el('g', { 'clip-path': 'url(#' + id + 'lips)' }, mg);
    var dark = el('path', { fill: '#2a1030' }, inner);
    var tongue = el('ellipse', { cx: 0, fill: '#f0683c' }, part('tongue', inner));
    var teethLow = el('path', { fill: '#fff' }, part('teeth-lower', inner));
    var teethUp = el('path', { fill: '#fff' }, part('teeth-upper', inner));
    var lips = el('path', { fill: 'none', stroke: C.navy, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, mg);

    var front = part('hands', body);
    function hand(name) {
      var g = part('hand-' + name, front);
      return shape('path', {}, g, C.cream);
    }
    var hands = { left: hand('left'), right: hand('right') };

    /* blinks and glances: one fixed list per seed, long enough for any clip here */
    var rnd = random(seed), blinks = [], looks = [[0, 0, 0]], t = 1200;
    while (t < 600000) { blinks.push(t); t += 2500 + rnd() * 2500; }
    t = 0;
    while (t < 600000) { t += 1800 + rnd() * 2600; looks.push(rnd() < .55 ? [t, 0, 0] : [t, (rnd() - .5) * 34, (rnd() - .5) * 22]); }

    function blinkAt(ms) {
      for (var i = 0; i < blinks.length && blinks[i] <= ms; i++) {
        var x = ms - blinks[i];
        if (x < 70) return x / 70;
        if (x < 110) return 1;
        if (x < 200) return 1 - (x - 110) / 90;
      }
      return 0;
    }
    function lookAt(ms) {
      var i = 0;
      while (i + 1 < looks.length && looks[i + 1][0] <= ms) i++;
      var a = looks[Math.max(0, i - 1)], b = looks[i], y = smooth((ms - b[0]) / 120);
      return [mix(a[1], b[1], y), mix(a[2], b[2], y)];
    }
    function poseAt(ms) {
      for (var i = 0; i < cues.length; i++) {
        var x = ms - cues[i].at;
        if (x < 0 || x >= IN + HOLD + OUT) continue;
        var k = x < IN ? smooth(x / IN) : x < IN + HOLD ? 1 : 1 - smooth((x - IN - HOLD) / OUT);
        var p = blend(REST, POSES[cues[i].name], k);
        if (cues[i].name === 'wave') p.right[4] += 18 * Math.sin(x / 90) * k;
        return p;
      }
      return blend(REST, REST, 0);
    }

    function paint(pose, m, blink, look, breath) {
      var y = pose.lift + breath * -6;
      body.setAttribute('transform', 'translate(0 ' + y.toFixed(2) + ')');
      feet.setAttribute('transform', 'translate(0 ' + pose.lift.toFixed(2) + ')');
      legs.setAttribute('transform', 'translate(0 ' + pose.lift.toFixed(2) + ')');
      stick.setAttribute('transform', 'rotate(' + pose.stick.toFixed(2) + ' 236 243)');
      ['left', 'right'].forEach(function (side) {
        var a = pose[side], flip = side === 'right';
        var X = function (x) { return flip ? 1134 - x : x; };
        var d = 'M' + X(235) + ' 625 Q' + X(a[0]).toFixed(1) + ' ' + a[1].toFixed(1) + ' ' + X(a[2]).toFixed(1) + ' ' + a[3].toFixed(1);
        arms[side].out.setAttribute('d', d);
        arms[side].fill.setAttribute('d', d);
        hands[side].setAttribute('d', HANDS[a[5]]);
        hands[side].setAttribute('transform', 'translate(' + X(a[2]).toFixed(1) + ' ' + a[3].toFixed(1) + ') scale(' + (flip ? -1 : 1) + ' 1) rotate(' + a[4].toFixed(1) + ')');
      });
      brows.forEach(function (b) { b.setAttribute('transform', 'translate(0 ' + pose.brow.toFixed(2) + ')'); });
      eyes.forEach(function (e) {
        e.pupil.setAttribute('cx', (e.home + look[0]).toFixed(2));
        e.pupil.setAttribute('cy', (530 + look[1]).toFixed(2));
        var edge = mix(406, 556, blink), low = mix(648, 556, blink); /* the lids meet below the middle */
        e.lid.setAttribute('height', Math.max(0, edge - 406).toFixed(2));
        e.under.setAttribute('y', low.toFixed(2));
        e.under.setAttribute('height', Math.max(0, 648 - low).toFixed(2));
        e.lash.setAttribute('d', 'M' + (e.cx - 90) + ' ' + (edge - 8) + ' Q' + e.cx + ' ' + (edge + 14) + ' ' + (e.cx + 90) + ' ' + (edge - 8));
        e.lash.style.display = blink > .05 ? '' : 'none';
      });
      var gap = m.b - m.t;
      var d = 'M' + lip(m, m.t, 0) + ' L' + lip(m, m.b, 0, true) + 'Z';
      clip.setAttribute('d', d);
      dark.setAttribute('d', d);
      lips.setAttribute('d', d);
      lips.setAttribute('stroke-width', (20 / scale * (1 - .4 * Math.min(1, gap / 22))).toFixed(2));
      var tt = Math.min(m.tt, gap * .6), tb = Math.min(m.tb, gap * .47);
      teethUp.setAttribute('d', 'M' + lip(m, m.t, -12) + ' L' + lip(m, m.t, tt, true) + 'Z');
      teethLow.setAttribute('d', 'M' + lip(m, m.b, -tb) + ' L' + lip(m, m.b, 12, true) + 'Z');
      teethUp.style.display = m.tt > .5 ? '' : 'none';
      teethLow.style.display = m.tb > .5 ? '' : 'none';
      tongue.setAttribute('rx', Math.max(0, m.w * .62 * Math.min(1, m.g + .2)));
      tongue.setAttribute('ry', Math.max(0, 14 * m.g));
      tongue.setAttribute('cy', m.b + 3 - m.gy);
      tongue.style.display = m.g > .05 ? '' : 'none';
      svg.setAttribute('data-mouth', m.name);
    }

    var rig = {
      svg: svg,
      keys: keys,
      cues: cues,
      blinks: blinks,
      draw: function (ms) {
        paint(poseAt(ms), mouthAt(keys, ms), blinkAt(ms), lookAt(ms), Math.sin(ms / 1000 * 2 * Math.PI / 3.6));
      },
      pose: function (o) {
        o = o || {};
        var name = o.mouth || 'X';
        paint(blend(POSES[o.gesture || 'rest'], POSES[o.gesture || 'rest'], 0),
          Object.assign({ name: name }, MOUTH[name]), o.blink || 0, o.look || [0, 0], 0);
      }
    };
    rig.draw(0);
    return rig;
  }

  window.SlateRig = { create: create, shapes: Object.keys(MOUTH), poses: Object.keys(POSES) };
})();
