/* ===== js/core.js ===== */
/* Core helpers shared by all interactive exhibits */
(function () {
  'use strict';

  const MR = (window.MR = window.MR || {});

  MR.C = {
    paper: '#F4EFE3',
    paper2: '#EDE6D7',
    card: '#FBF8F1',
    cardStrong: '#FFFDF8',
    ink: '#14231F',
    ink2: '#2E3E38',
    ink3: '#58665F',
    ink4: '#87928C',
    line: 'rgba(20,35,31,0.13)',
    lineStrong: 'rgba(20,35,31,0.26)',
    grid: 'rgba(20,35,31,0.06)',
    teal: '#1C6B63',
    tealBright: '#2E8E82',
    tealHalo: 'rgba(28,107,99,0.14)',
    orange: '#D9552A',
    orangeDeep: '#B4411B',
    orangeSoft: 'rgba(217,85,42,0.14)',
    orangeLine: 'rgba(217,85,42,0.42)',
    gold: '#C8922E',
    goldStroke: 'rgba(170,116,24,0.55)',
    goldFill: 'rgba(200,146,46,0.16)',
    goldStem: 'rgba(176,120,26,0.82)',
    blue: '#2F6690',
    blueFill: 'rgba(47,102,144,0.62)',
    warm: '#F3A173'
  };

  MR.FONTS = {
    sans: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
    serif: '"Noto Serif SC", "Songti SC", "SimSun", serif',
    mono: '"JetBrains Mono", "SFMono-Regular", Consolas, monospace',
    display: '"Fraunces", "Noto Serif SC", Georgia, serif'
  };

  MR.reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  MR.$ = $;
  MR.$$ = $$;

  MR.clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  MR.lerp = (a, b, t) => a + (b - a) * t;
  MR.sum = (arr) => arr.reduce((s, v) => s + v, 0);
  MR.mean = (arr) => (arr.length ? MR.sum(arr) / arr.length : 0);
  MR.easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  MR.easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  MR.fmt = function (v, digits) {
    if (v == null || !isFinite(v)) return '—';
    const d = digits == null ? 2 : digits;
    const p = Math.pow(10, d);
    let x = Math.round(v * p) / p;
    if (Object.is(x, -0) || Math.abs(x) < 0.5 / p) x = 0;
    return x.toFixed(d).replace('-', '−');
  };

  MR.signed = function (v, digits) {
    const d = digits == null ? 2 : digits;
    const p = Math.pow(10, d);
    if (Math.abs(v) < 0.5 / p) return (0).toFixed(d);
    return (v > 0 ? '+' : '−') + Math.abs(v).toFixed(d);
  };

  MR.texNum = function (v, digits) {
    const d = digits == null ? 2 : digits;
    const p = Math.pow(10, d);
    let x = Math.round(v * p) / p;
    if (Object.is(x, -0) || Math.abs(x) < 0.5 / p) x = 0;
    return x.toFixed(d);
  };

  MR.eqTex = function (a, b) {
    let s = '\\hat{y} = ' + MR.texNum(a);
    if (Math.abs(b) >= 0.005) {
      s += (b >= 0 ? ' + ' : ' - ') + MR.texNum(Math.abs(b)) + '\\,x';
    } else {
      s += ' + 0\\,x';
    }
    return s;
  };

  MR.tex = function (el, tex, display) {
    if (!el) return;
    if (!window.katex) { el.textContent = tex; return; }
    try {
      window.katex.render(tex, el, { displayMode: !!display, throwOnError: false, strict: 'ignore' });
    } catch (err) {
      el.textContent = tex;
    }
  };

  MR.setText = function (el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  };

  MR.setBadge = function (el, text, cls) {
    if (!el) return;
    el.className = 'state-badge' + (cls ? ' ' + cls : '');
    const span = el.querySelector('span');
    if (span && span.textContent !== text) span.textContent = text;
  };

  /* ---------- Statistics ---------- */

  MR.medianInfo = function (values) {
    const s = values.slice().sort((a, b) => a - b);
    const n = s.length;
    if (!n) return { median: 0, lo: 0, hi: 0, even: false };
    if (n % 2 === 1) {
      const m = s[(n - 1) / 2];
      return { median: m, lo: m, hi: m, even: false };
    }
    const lo = s[n / 2 - 1];
    const hi = s[n / 2];
    return { median: (lo + hi) / 2, lo, hi, even: true };
  };

  MR.ols = function (points) {
    const n = points.length;
    let sx = 0, sy = 0;
    for (let i = 0; i < n; i++) { sx += points[i].x; sy += points[i].y; }
    const xbar = n ? sx / n : 0;
    const ybar = n ? sy / n : 0;
    let Sxx = 0, Syy = 0, Sxy = 0;
    for (let i = 0; i < n; i++) {
      const dx = points[i].x - xbar;
      const dy = points[i].y - ybar;
      Sxx += dx * dx;
      Syy += dy * dy;
      Sxy += dx * dy;
    }
    const degenerate = Sxx < 1e-9;
    const flatY = Syy < 1e-9;
    const b = degenerate ? 0 : Sxy / Sxx;
    const a = ybar - b * xbar;
    let sse = 0;
    for (let i = 0; i < n; i++) {
      const e = points[i].y - (a + b * points[i].x);
      sse += e * e;
    }
    const r = (!degenerate && !flatY) ? Sxy / Math.sqrt(Sxx * Syy) : NaN;
    const r2 = (!flatY) ? MR.clamp(1 - sse / Syy, 0, 1) : NaN;
    return { n, xbar, ybar, Sxx, Syy, Sxy, a, b, sse, r, r2, degenerate, flatY };
  };

  MR.normalPdf = function (x, mu, sigma) {
    if (!(sigma > 0)) return 0;
    const z = (x - mu) / sigma;
    return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
  };

  MR.rng = function (seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  MR.gaussian = function (rnd) {
    const r = rnd || Math.random;
    let u = 0, v = 0;
    while (u === 0) u = r();
    while (v === 0) v = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };

  /* ---------- Canvas ---------- */

  MR.roundRectPath = function (ctx, x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r == null ? 8 : r, Math.abs(w) / 2, Math.abs(h) / 2));
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  };

  MR.drawPill = function (ctx, text, x, y, opts) {
    const o = opts || {};
    const font = o.font || ('600 11px ' + MR.FONTS.sans);
    const h = o.h || 22;
    const padX = o.padX == null ? 9 : o.padX;
    ctx.save();
    ctx.font = font;
    const tw = ctx.measureText(text).width;
    const w = tw + padX * 2;
    let bx = x;
    if (o.align === 'center') bx = x - w / 2;
    else if (o.align === 'right') bx = x - w;
    const by = y - h / 2;
    MR.roundRectPath(ctx, bx, by, w, h, o.radius == null ? 9 : o.radius);
    if (o.bg) { ctx.fillStyle = o.bg; ctx.fill(); }
    if (o.border) { ctx.strokeStyle = o.border; ctx.lineWidth = o.lw || 1; ctx.stroke(); }
    ctx.fillStyle = o.color || MR.C.card;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + w / 2, by + h / 2 + (o.dy == null ? 0.5 : o.dy));
    ctx.restore();
    return { x: bx, y: by, w: w, h: h };
  };

  MR.dashedLine = function (ctx, x1, y1, x2, y2, color, width, dash) {
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash(dash || [4, 4]);
    ctx.strokeStyle = color || MR.C.lineStrong;
    ctx.lineWidth = width || 1;
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  };

  MR.setupCanvas = function (canvas, drawFn) {
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let cssW = 1, cssH = 1;

    function measure() {
      const rect = canvas.getBoundingClientRect();
      cssW = Math.max(1, rect.width);
      cssH = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.round(cssW * dpr);
      const ph = Math.round(cssH * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function run() {
      measure();
      ctx.clearRect(0, 0, cssW, cssH);
      drawFn(ctx, cssW, cssH);
    }

    function paint() {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      run();
    }

    function request() {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; run(); });
    }

    if (window.ResizeObserver) {
      const ro = new ResizeObserver(request);
      ro.observe(canvas);
    }
    window.addEventListener('resize', request);

    return { ctx: ctx, request: request, paint: paint, size: function () { return { w: cssW, h: cssH }; } };
  };

  MR.pointerPos = function (canvas, evt) {
    const rect = canvas.getBoundingClientRect();
    return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
  };

  MR.updateRangeFill = function (input) {
    if (!input) return;
    const min = parseFloat(input.min || '0');
    const max = parseFloat(input.max || '100');
    const val = parseFloat(input.value);
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    input.style.setProperty('--fill', MR.clamp(pct, 0, 100).toFixed(1) + '%');
  };
})();

/* ===== js/static-math.js ===== */
/* Typeset static \( ... \) and \[ ... \] formulas before the labs inject dynamic KaTeX output */
(function () {
  'use strict';
  if (typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false,
      strict: 'ignore',
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option']
    });
  } catch (err) {
    /* keep the page readable even if typesetting fails */
  }
})();

/* ===== js/hero.js ===== */
/* Hero exhibit: a regression line swinging around the sample centroid */
(function () {
  'use strict';
  const MR = window.MR;
  const C = MR.C;
  const F = MR.FONTS;

  const canvas = document.getElementById('hero-canvas');
  if (!canvas || !MR) return;
  const sseEl = document.getElementById('heroSse');

  const raw = [
    [1.1, 2.2], [1.9, 3.6], [2.7, 3.0], [3.5, 4.9], [4.3, 5.3], [5.1, 6.0],
    [5.9, 7.3], [6.7, 6.8], [7.5, 8.3], [8.3, 9.4], [9.0, 8.8]
  ];
  const data = raw.map(function (p) { return { x: p[0], y: p[1] }; });
  const stats = MR.ols(data);
  const AMP = 0.34;
  let phase = 0.85;
  let slope = stats.b + AMP * Math.sin(phase);
  let mode = 'auto';
  let manualTarget = slope;
  let resumeAt = 0;
  let dragging = false;
  let visible = true;
  let raf = 0;
  let lastTs = 0;
  let lastClock = 1.2;

  function layout(w, h) {
    const small = w < 430;
    const L = small ? 34 : 44;
    const R = small ? 14 : 18;
    const T = small ? 22 : 28;
    const B = small ? 32 : 36;
    return { L: L, R: R, T: T, B: B, pw: w - L - R, ph: h - T - B };
  }

  function drawScene(ctx, w, h, clock) {
    const g = layout(w, h);
    const xPix = function (x) { return g.L + (x / 10) * g.pw; };
    const yPix = function (y) { return g.T + (1 - y / 10) * g.ph; };

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.card;
    ctx.fillRect(0, 0, w, h);

    /* grid */
    ctx.save();
    for (let i = 0; i <= 10; i++) {
      const gx = Math.round(xPix(i)) + 0.5;
      const gy = Math.round(yPix(i)) + 0.5;
      ctx.beginPath();
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(20,35,31,0.075)' : 'rgba(20,35,31,0.04)';
      ctx.lineWidth = 1;
      ctx.moveTo(gx, g.T);
      ctx.lineTo(gx, g.T + g.ph);
      ctx.moveTo(g.L, gy);
      ctx.lineTo(g.L + g.pw, gy);
      ctx.stroke();
    }
    ctx.restore();

    /* axes */
    ctx.save();
    ctx.strokeStyle = 'rgba(20,35,31,0.24)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(g.L, g.T);
    ctx.lineTo(g.L, g.T + g.ph);
    ctx.lineTo(g.L + g.pw, g.T + g.ph);
    ctx.stroke();
    ctx.fillStyle = C.ink4;
    ctx.font = '500 9.5px ' + F.mono;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let i = 0; i <= 10; i += 2) {
      ctx.fillText(String(i), xPix(i), g.T + g.ph + 10);
    }
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 10; i += 2) {
      ctx.fillText(String(i), g.L - 9, yPix(i));
    }
    ctx.restore();

    const cx = xPix(stats.xbar);
    const cy = yPix(stats.ybar);

    /* mean guides */
    MR.dashedLine(ctx, cx, cy, g.L, cy, 'rgba(217,85,42,0.34)', 1.15, [3, 4]);
    MR.dashedLine(ctx, cx, cy, cx, g.T + g.ph, 'rgba(217,85,42,0.34)', 1.15, [3, 4]);

    ctx.save();
    ctx.beginPath();
    ctx.rect(g.L, g.T, g.pw, g.ph);
    ctx.clip();

    /* residual stems */
    let sse = 0;
    for (let i = 0; i < data.length; i++) {
      const p = data[i];
      const pred = stats.ybar + slope * (p.x - stats.xbar);
      const px = xPix(p.x);
      const py = yPix(p.y);
      const ly = yPix(pred);
      const e = p.y - pred;
      sse += e * e;
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(200,146,46,0.78)';
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      ctx.moveTo(px, py);
      ctx.lineTo(px, ly);
      ctx.stroke();
      ctx.beginPath();
      ctx.fillStyle = C.gold;
      ctx.arc(px, ly, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    MR.setText(sseEl, sse.toFixed(1));

    /* regression line, clipped to the plot area */
    const xL = -g.L / (g.pw / 10);
    const xR = 10 + g.R / (g.pw / 10);
    const yL = stats.ybar + slope * (xL - stats.xbar);
    const yR = stats.ybar + slope * (xR - stats.xbar);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(20,35,31,0.07)';
    ctx.lineWidth = 12;
    ctx.moveTo(g.L, yPix(stats.ybar + slope * (invX(g.L, g) - stats.xbar)));
    ctx.lineTo(g.L + g.pw, yPix(stats.ybar + slope * (invX(g.L + g.pw, g) - stats.xbar)));
    ctx.stroke();
    ctx.beginPath();
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 3.1;
    ctx.moveTo(xPix(xL), yPix(yL));
    ctx.lineTo(xPix(xR), yPix(yR));
    ctx.stroke();
    ctx.restore();

    /* data points */
    for (let i = 0; i < data.length; i++) {
      const p = data[i];
      const px = xPix(p.x);
      const py = yPix(p.y);
      ctx.beginPath();
      ctx.fillStyle = C.tealHalo;
      ctx.arc(px, py, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = C.teal;
      ctx.arc(px, py, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = C.card;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    /* pivot */
    const pulse = (Math.sin(clock * 2.1) + 1) / 2;
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(217,85,42,' + (0.3 - pulse * 0.16).toFixed(3) + ')';
    ctx.lineWidth = 1.5;
    ctx.arc(cx, cy, 11 + pulse * 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.fillStyle = C.card;
    ctx.arc(cx, cy, 8.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.fillStyle = C.orange;
    ctx.arc(cx, cy, 3.4, 0, Math.PI * 2);
    ctx.fill();

    /* pivot label */
    ctx.save();
    ctx.font = '600 11px ' + F.sans;
    const labelText = '重心 P(x̄, ȳ)';
    const tw = ctx.measureText(labelText).width + 20;
    let lx = cx + 15;
    let align = 'left';
    if (lx + tw > w - 10) { lx = cx - 15; align = 'right'; }
    let ly = cy - 29;
    if (ly - 11 < 8) ly = cy + 28;
    MR.drawPill(ctx, labelText, lx, ly, { align: align, bg: C.ink, color: C.card, font: '600 11px ' + F.sans, h: 23, padX: 10 });
    ctx.restore();

    /* small axis names */
    ctx.save();
    ctx.fillStyle = C.ink4;
    ctx.font = 'italic 12px ' + F.display;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('x', w - g.R - 9, h - 17);
    ctx.restore();
  }

  function invX(px, g) { return ((px - g.L) / g.pw) * 10; }
  function invY(py, g) { return (1 - (py - g.T) / g.ph) * 10; }

  const stage = MR.setupCanvas(canvas, function (ctx, w, h) {
    drawScene(ctx, w, h, MR.reduceMotion ? 0.9 : lastClock);
  });

  function tick(ts) {
    raf = 0;
    if (!visible) return;
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;
    lastClock = ts / 1000;
    if (mode === 'manual') {
      if (!dragging && performance.now() > resumeAt) {
        mode = 'auto';
        phase = Math.asin(MR.clamp((slope - stats.b) / AMP, -1, 1));
      } else {
        slope += (manualTarget - slope) * Math.min(1, dt * 13);
      }
    }
    if (mode === 'auto') {
      phase += dt * 0.48;
      const autoSlope = stats.b + AMP * Math.sin(phase);
      slope += (autoSlope - slope) * Math.min(1, dt * 9);
    }
    stage.paint();
    raf = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (MR.reduceMotion || raf) return;
    visible = true;
    lastTs = 0;
    raf = requestAnimationFrame(tick);
  }
  function stopLoop() {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  function updateTargetFromEvent(evt) {
    const p = MR.pointerPos(canvas, evt);
    const g = layout(canvas.getBoundingClientRect().width || 600, canvas.getBoundingClientRect().height || 430);
    const dx = invX(p.x, g) - stats.xbar;
    const dy = invY(p.y, g) - stats.ybar;
    const dxSafe = Math.abs(dx) < 0.55 ? (dx < 0 ? -0.55 : 0.55) : dx;
    manualTarget = MR.clamp(dy / dxSafe, 0.08, 1.75);
  }

  canvas.addEventListener('pointerdown', function (evt) {
    if (evt.button != null && evt.button !== 0) return;
    dragging = true;
    mode = 'manual';
    try { canvas.setPointerCapture(evt.pointerId); } catch (e) {}
    canvas.classList.add('dragging');
    updateTargetFromEvent(evt);
    resumeAt = performance.now() + 5200;
    if (MR.reduceMotion) {
      slope = manualTarget;
      lastClock = 0.9;
      stage.paint();
    }
  });
  canvas.addEventListener('pointermove', function (evt) {
    if (!dragging) return;
    updateTargetFromEvent(evt);
    resumeAt = performance.now() + 5200;
    if (MR.reduceMotion) {
      slope = manualTarget;
      stage.paint();
    }
  });
  function endDrag(evt) {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove('dragging');
    try { if (evt && canvas.hasPointerCapture(evt.pointerId)) canvas.releasePointerCapture(evt.pointerId); } catch (e) {}
    resumeAt = performance.now() + 4200;
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) startLoop(); else stopLoop();
    }, { threshold: 0.04 });
    io.observe(canvas);
  }

  /* initial paint + loop */
  stage.paint();
  if (MR.reduceMotion) {
    slope = stats.b + AMP * Math.sin(0.9);
    manualTarget = slope;
    lastClock = 0.9;
    stage.paint();
  } else {
    startLoop();
  }
})();

/* ===== js/lab-mean.js ===== */
/* Lab 01 — one-dimensional representative value, squared vs absolute loss */
(function () {
  'use strict';
  const MR = window.MR;
  if (!MR) return;
  const C = MR.C;
  const F = MR.FONTS;

  const lineCanvas = document.getElementById('mean-line-canvas');
  const lossCanvas = document.getElementById('mean-loss-canvas');
  if (!lineCanvas || !lossCanvas) return;

  const PRESETS = {
    balanced: { values: [1.8, 2.5, 3.0, 3.5, 4.2, 4.8, 5.1, 6.1, 7.4], startC: 6.3 },
    outlier: { values: [1.6, 2.2, 2.8, 3.1, 3.7, 4.3, 5.0, 9.4], startC: 6.0 },
    symmetric: { values: [1.5, 2.5, 3.5, 4.0, 5.0, 6.0, 6.5, 7.5, 8.5], startC: 2.7 }
  };

  const state = {
    values: PRESETS.balanced.values.slice(),
    c: PRESETS.balanced.startC,
    mode: 'l2',
    preset: 'balanced',
    drag: null,
    hover: null,
    anim: null,
    raf: 0
  };
  const scale = { max: 1 };

  const el = {
    badge: document.getElementById('meanBadge'),
    gauge: document.getElementById('meanGauge'),
    gaugeTitle: document.getElementById('meanGaugeTitle'),
    gaugeValue: document.getElementById('meanGaugeValue'),
    gaugeLeft: document.getElementById('meanGaugeLeft'),
    gaugeMid: document.getElementById('meanGaugeMid'),
    gaugeRight: document.getElementById('meanGaugeRight'),
    needle: document.getElementById('meanNeedle'),
    c: document.getElementById('meanC'),
    optLabel: document.getElementById('meanOptLabel'),
    opt: document.getElementById('meanOpt'),
    lossLabel: document.getElementById('meanLossLabel'),
    loss: document.getElementById('meanLoss'),
    gap: document.getElementById('meanGap'),
    lossFoot: document.getElementById('meanLossFoot'),
    autoBtn: document.getElementById('meanAuto'),
    resetBtn: document.getElementById('meanReset')
  };
  const lossBtns = MR.$$('[data-loss]', document.getElementById('labMean'));
  const presetBtns = MR.$$('[data-preset]', document.getElementById('labMean'));

  /* ---------- math ---------- */

  function lossAt(cv, mode, values) {
    const v = values || state.values;
    const m = mode || state.mode;
    let s = 0;
    for (let i = 0; i < v.length; i++) {
      const e = v[i] - cv;
      s += m === 'l2' ? e * e : Math.abs(e);
    }
    return s;
  }

  function targetInfo() {
    const vals = state.values;
    const meanV = MR.mean(vals);
    const med = MR.medianInfo(vals);
    if (state.mode === 'l2') {
      return { mean: meanV, median: med.median, lo: med.lo, hi: med.hi, even: med.even, optimal: meanV, minLoss: lossAt(meanV, 'l2') };
    }
    return { mean: meanV, median: med.median, lo: med.lo, hi: med.hi, even: med.even, optimal: med.median, minLoss: lossAt(med.median, 'l1') };
  }

  function computeScale() {
    let max = 0;
    for (let i = 0; i <= 240; i++) {
      const cv = (i / 240) * 10;
      const v = lossAt(cv);
      if (v > max) max = v;
    }
    scale.max = Math.max(max * 1.08, 0.5);
  }

  /* ---------- layout ---------- */

  function lineGeom(w, h) {
    const compact = w < 430;
    const padL = compact ? 22 : 30;
    const padR = compact ? 16 : 24;
    const pw = w - padL - padR;
    const axisY = Math.round(h * 0.46);
    return {
      compact: compact,
      padL: padL,
      padR: padR,
      pw: pw,
      axisY: axisY,
      handleY: compact ? 42 : 46,
      xPix: function (v) { return padL + (v / 10) * pw; },
      invX: function (px) { return ((px - padL) / pw) * 10; }
    };
  }

  /* ---------- draw: number line ---------- */

  function drawLine(ctx, w, h) {
    const values = state.values;
    const n = values.length;
    const c = state.c;
    const mode = state.mode;
    const g = lineGeom(w, h);
    const xPix = g.xPix;
    const cx = xPix(c);
    const axisY = g.axisY;
    const handleY = g.handleY;
    const lanesTop = handleY + 22;
    const lanesBottom = axisY - 28;
    const blockBase = h - 18;
    const blockZoneTop = axisY + 36;
    const blockMax = Math.min(64, Math.max(28, blockBase - blockZoneTop - 4));
    const pxPerData = g.pw / 10;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.card;
    ctx.fillRect(0, 0, w, h);

    /* soft wash behind the candidate pillar */
    const grad = ctx.createLinearGradient(cx - 46, 0, cx + 46, 0);
    grad.addColorStop(0, 'rgba(217,85,42,0)');
    grad.addColorStop(0.5, 'rgba(217,85,42,0.055)');
    grad.addColorStop(1, 'rgba(217,85,42,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(Math.max(g.padL, cx - 46), handleY, Math.min(92, w - g.padL - g.padR), blockBase - handleY - 4);

    /* caption + shelf for squared-error blocks */
    ctx.save();
    ctx.font = '500 9.5px ' + F.mono;
    ctx.fillStyle = C.ink4;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(mode === 'l2' ? '方块面积 ∝ eᵢ²' : '条形长度 ∝ |eᵢ|', w - g.padR, blockZoneTop + 2);
    ctx.strokeStyle = 'rgba(20,35,31,0.09)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(g.padL, blockBase + 1.5);
    ctx.lineTo(w - g.padR, blockBase + 1.5);
    ctx.stroke();
    ctx.restore();

    if (mode === 'l2') {
      for (let i = 0; i < n; i++) {
        const e = values[i] - c;
        const err = Math.abs(e);
        const side = MR.clamp(err * pxPerData * 0.52, 3, blockMax);
        let x0 = xPix(values[i]) - side / 2;
        x0 = MR.clamp(x0, 4, w - 4 - side);
        const y0 = blockBase - side;
        MR.roundRectPath(ctx, x0, y0, side, side, Math.min(4, side * 0.22));
        ctx.fillStyle = 'rgba(200,146,46,0.16)';
        ctx.fill();
        if (side > 4) {
          ctx.strokeStyle = 'rgba(170,116,24,0.5)';
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
        if (err < 0.07) {
          ctx.beginPath();
          ctx.fillStyle = 'rgba(200,146,46,0.6)';
          ctx.arc(xPix(values[i]), blockBase - 4, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      for (let i = 0; i < n; i++) {
        const e = values[i] - c;
        const width = MR.clamp(Math.abs(e) * pxPerData, 4, g.pw);
        let x0 = MR.clamp(xPix(values[i]) - width / 2, g.padL, w - g.padR - width);
        MR.roundRectPath(ctx, x0, blockBase - 11, width, 10, 5);
        ctx.fillStyle = 'rgba(200,146,46,0.18)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(170,116,24,0.48)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    /* candidate pillar */
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(217,85,42,0.86)';
    ctx.lineWidth = 1.6;
    ctx.moveTo(cx, handleY);
    ctx.lineTo(cx, axisY - 1);
    ctx.stroke();

    /* error lanes (torque bars) */
    for (let i = 0; i < n; i++) {
      const laneY = n === 1 ? (lanesTop + lanesBottom) / 2 : lanesTop + (i / (n - 1)) * (lanesBottom - lanesTop);
      const px = xPix(values[i]);
      const diff = px - cx;
      const active = state.drag && state.drag.type === 'point' && state.drag.idx === i;
      const hovered = state.hover && state.hover.type === 'point' && state.hover.idx === i;
      if (Math.abs(diff) < 3) {
        ctx.beginPath();
        ctx.fillStyle = 'rgba(217,85,42,0.55)';
        ctx.arc(cx, laneY, 2.3, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      const x0 = Math.min(cx, px);
      const wBar = Math.abs(diff);
      ctx.globalAlpha = active || hovered ? 1 : 0.86;
      MR.roundRectPath(ctx, x0, laneY - 2.6, wBar, 5.2, 2.6);
      ctx.fillStyle = values[i] > c ? 'rgba(217,85,42,0.58)' : 'rgba(47,102,144,0.56)';
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    /* number line + ticks */
    ctx.save();
    ctx.strokeStyle = 'rgba(20,35,31,0.3)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(g.padL, axisY + 0.5);
    ctx.lineTo(w - g.padR, axisY + 0.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(w - g.padR - 8, axisY - 4);
    ctx.lineTo(w - g.padR, axisY + 0.5);
    ctx.lineTo(w - g.padR - 8, axisY + 5);
    ctx.stroke();
    ctx.font = '500 9.5px ' + F.mono;
    ctx.fillStyle = C.ink4;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let t = 0; t <= 10; t++) {
      const tx = xPix(t);
      const major = t % 2 === 0;
      ctx.beginPath();
      ctx.strokeStyle = major ? 'rgba(20,35,31,0.32)' : 'rgba(20,35,31,0.18)';
      ctx.lineWidth = 1;
      ctx.moveTo(tx, axisY - (major ? 4 : 2));
      ctx.lineTo(tx, axisY + (major ? 5 : 3));
      ctx.stroke();
      ctx.fillText(String(t), tx, axisY + 12);
    }
    ctx.restore();

    /* data beads */
    for (let i = 0; i < n; i++) {
      const px = xPix(values[i]);
      const active = state.drag && state.drag.type === 'point' && state.drag.idx === i;
      const hovered = state.hover && state.hover.type === 'point' && state.hover.idx === i;
      ctx.beginPath();
      ctx.fillStyle = C.tealHalo;
      ctx.arc(px, axisY, active ? 15 : 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = C.teal;
      ctx.arc(px, axisY, active ? 8.4 : 7.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = C.card;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      if (active || hovered) {
        ctx.beginPath();
        ctx.strokeStyle = active ? C.orange : 'rgba(217,85,42,0.55)';
        ctx.lineWidth = 1.8;
        ctx.arc(px, axisY, active ? 13 : 12, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    /* candidate handle */
    ctx.save();
    ctx.shadowColor = 'rgba(20,35,31,0.22)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    ctx.beginPath();
    ctx.fillStyle = C.orange;
    ctx.arc(cx, handleY, 10.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.fillStyle = C.card;
    ctx.arc(cx, handleY, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.strokeStyle = C.card;
    ctx.lineWidth = 2.4;
    ctx.arc(cx, handleY, 10.5, 0, Math.PI * 2);
    ctx.stroke();

    /* c label pill */
    const cText = 'c = ' + MR.fmt(c);
    const hoverC = state.hover && state.hover.type === 'c';
    ctx.font = '600 11px ' + F.mono;
    const pillW = ctx.measureText(cText).width + 16;
    let lx = cx + 17;
    let align = 'left';
    if (lx + pillW > w - 6) { lx = cx - 17; align = 'right'; }
    MR.drawPill(ctx, cText, lx, handleY, {
      align: align,
      bg: hoverC || (state.drag && state.drag.type === 'c') ? C.ink : C.cardStrong,
      color: hoverC || (state.drag && state.drag.type === 'c') ? C.card : C.orangeDeep,
      border: C.orangeLine,
      font: '600 11px ' + F.mono,
      h: 22,
      padX: 8
    });

    /* tooltip while dragging a data point */
    if (state.drag && state.drag.type === 'point') {
      const idx = state.drag.idx;
      const px = xPix(values[idx]);
      const tx = MR.clamp(px, 44, w - 44);
      MR.drawPill(ctx, 'x = ' + MR.fmt(values[idx]), tx, axisY + 38, {
        align: 'center', bg: C.ink, color: C.card, font: '600 11px ' + F.mono, h: 22, padX: 9
      });
    }
  }

  /* ---------- draw: loss curve ---------- */

  function drawLoss(ctx, w, h) {
    const mode = state.mode;
    const c = state.c;
    const t = targetInfo();
    const compact = w < 390;
    const padL = compact ? 22 : 28;
    const padR = compact ? 12 : 16;
    const padT = 42;
    const padB = 78;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const xPix = function (cv) { return padL + (cv / 10) * pw; };
    const yPix = function (v) { return padT + ph * (1 - MR.clamp(v / scale.max, 0, 1.04)); };

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.card;
    ctx.fillRect(0, 0, w, h);

    /* grid */
    ctx.save();
    ctx.strokeStyle = 'rgba(20,35,31,0.065)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    for (let i = 0; i <= 4; i++) {
      const gy = Math.round(padT + (ph * i) / 4) + 0.5;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(padL + pw, gy);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(20,35,31,0.24)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL + 0.5, padT - 4);
    ctx.lineTo(padL + 0.5, padT + ph + 0.5);
    ctx.lineTo(padL + pw, padT + ph + 0.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(padL - 3.5, padT + 3.5);
    ctx.lineTo(padL + 0.5, padT - 4);
    ctx.lineTo(padL + 4.5, padT + 3.5);
    ctx.stroke();
    ctx.restore();

    /* x ticks */
    ctx.save();
    ctx.font = '500 9.5px ' + F.mono;
    ctx.fillStyle = C.ink4;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let tx = 0; tx <= 10; tx += 2) {
      ctx.fillText(String(tx), xPix(tx), padT + ph + 9);
    }
    ctx.textAlign = 'right';
    ctx.fillText('c', padL + pw, padT + ph + 24);
    ctx.restore();

    /* median interval band (L1, even n) */
    if (mode === 'l1' && t.even && t.hi - t.lo > 1e-6) {
      const bx1 = xPix(t.lo);
      const bx2 = xPix(t.hi);
      ctx.fillStyle = 'rgba(28,107,99,0.08)';
      ctx.fillRect(bx1, padT, bx2 - bx1, ph);
      ctx.save();
      ctx.strokeStyle = 'rgba(28,107,99,0.75)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx1, yPix(t.minLoss));
      ctx.lineTo(bx2, yPix(t.minLoss));
      ctx.stroke();
      ctx.restore();
    }

    /* curve samples */
    const steps = 180;
    const pts = [];
    let maxC = 0;
    for (let i = 0; i <= steps; i++) {
      const cc = (i / steps) * 10;
      const vv = lossAt(cc);
      pts.push([xPix(cc), yPix(vv)]);
      if (vv > maxC) maxC = vv;
    }

    /* area fill */
    const grad = ctx.createLinearGradient(0, padT, 0, padT + ph);
    grad.addColorStop(0, 'rgba(217,85,42,0.2)');
    grad.addColorStop(1, 'rgba(217,85,42,0.015)');
    ctx.beginPath();
    ctx.moveTo(pts[0][0], padT + ph);
    for (let i = 0; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineTo(pts[pts.length - 1][0], padT + ph);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    /* curve stroke */
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
      else ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    /* optimal marker */
    const ox = xPix(t.optimal);
    const oy = yPix(t.minLoss);
    MR.dashedLine(ctx, ox, oy, ox, padT + ph, 'rgba(28,107,99,0.55)', 1.3, [4, 4]);
    ctx.beginPath();
    ctx.fillStyle = C.teal;
    ctx.arc(ox, oy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = C.card;
    ctx.lineWidth = 2;
    ctx.stroke();

    const optLabel = mode === 'l2' ? 'x̄ = ' + MR.fmt(t.mean) : (t.even ? 'Me = ' + MR.fmt(t.median) : 'Me = ' + MR.fmt(t.median));
    ctx.font = '600 10.5px ' + F.mono;
    const optW = ctx.measureText(optLabel).width + 18;
    let olx = MR.clamp(ox, padL + optW / 2 + 2, w - 10 - optW / 2);
    MR.drawPill(ctx, optLabel, olx, padT + 12, {
      align: 'center', bg: C.teal, color: C.card, font: '600 10.5px ' + F.mono, h: 22, padX: 9
    });

    /* tangent line at current c (L2 only) */
    const curY = lossAt(c);
    const dotX = xPix(c);
    const dotY = yPix(curY);
    if (mode === 'l2') {
      const m = 2 * state.values.length * (c - t.mean);
      const delta = 0.85;
      const c1 = MR.clamp(c - delta, 0, 10);
      const c2 = MR.clamp(c + delta, 0, 10);
      const y1 = curY + m * (c1 - c);
      const y2 = curY + m * (c2 - c);
      ctx.save();
      ctx.beginPath();
      ctx.rect(padL, padT, pw, ph);
      ctx.clip();
      ctx.beginPath();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(20,35,31,0.45)';
      ctx.lineWidth = 1.4;
      ctx.moveTo(xPix(c1), yPix(y1));
      ctx.lineTo(xPix(c2), yPix(y2));
      ctx.stroke();
      ctx.restore();
    }

    /* current marker + label */
    if (Math.abs(c - t.optimal) > 0.05) {
      MR.dashedLine(ctx, dotX, dotY, dotX, padT + ph, 'rgba(217,85,42,0.36)', 1.2, [3, 3]);
    }
    ctx.beginPath();
    ctx.fillStyle = C.cardStrong;
    ctx.arc(dotX, dotY, 5.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.fillStyle = C.orange;
    ctx.arc(dotX, dotY, 2.2, 0, Math.PI * 2);
    ctx.fill();

    if (Math.abs(c - t.optimal) > 0.22) {
      const label = 'c = ' + MR.fmt(c);
      ctx.font = '600 10.5px ' + F.mono;
      const lw = ctx.measureText(label).width + 18;
      let llx = dotX + 11;
      let lalign = 'left';
      if (llx + lw > w - 8) { llx = dotX - 11; lalign = 'right'; }
      let lly = dotY - 20;
      if (lly - 11 < padT + 2) lly = dotY + 21;
      MR.drawPill(ctx, label, llx, lly, {
        align: lalign, bg: C.cardStrong, color: C.orangeDeep, border: C.orangeLine, font: '600 10.5px ' + F.mono, h: 22, padX: 9
      });
    }
  }

  /* ---------- UI ---------- */

  function updateCopy() {
    const t = targetInfo();
    lossBtns.forEach(function (b) { b.classList.toggle('active', b.dataset.loss === state.mode); });
    presetBtns.forEach(function (b) { b.classList.toggle('active', b.dataset.preset === state.preset); });

    if (state.mode === 'l2') {
      el.optLabel.textContent = '平均数 x̄';
      el.lossLabel.textContent = '平方误差和 Q(c)';
      el.gaugeTitle.innerHTML = '净力矩 Σ(x<sub>i</sub> − c)';
      el.gaugeLeft.textContent = '← 偏左';
      el.gaugeMid.textContent = '平衡';
      el.gaugeRight.textContent = '偏右 →';
      el.lossFoot.innerHTML = '<strong>平方损失 L2</strong> · 二次函数开口向上，谷底唯一：c = x̄；切线斜率 f′(c) = 2n(c − x̄) 在谷底归零。';
      el.opt.title = '';
    } else {
      el.optLabel.textContent = t.even ? '中位数区间中点' : '中位数 Me';
      el.lossLabel.textContent = '绝对误差和 L(c)';
      el.gaugeTitle.textContent = '左右点数（不含恰好落在 c 的点）';
      el.gaugeLeft.textContent = '← 左侧更多';
      el.gaugeMid.textContent = '各占一半';
      el.gaugeRight.textContent = '右侧更多 →';
      if (t.even) {
        el.lossFoot.innerHTML = '<strong>绝对损失 L1</strong> · 最优解不唯一：[' + MR.fmt(t.lo) + ', ' + MR.fmt(t.hi) + '] 内任意 c 都使 L(c) 最小，中点 ' + MR.fmt(t.optimal) + ' 只是其中之一。';
        el.opt.title = '最优区间 [' + MR.fmt(t.lo) + ', ' + MR.fmt(t.hi) + ']';
      } else {
        el.lossFoot.innerHTML = '<strong>绝对损失 L1</strong> · 分段线性，谷底出现在中位数 c = ' + MR.fmt(t.optimal) + '；左右两侧点数恰好各占一半。';
        el.opt.title = '';
      }
    }
  }

  function updateUI() {
    const t = targetInfo();
    const n = state.values.length;
    const c = state.c;
    const loss = lossAt(c);
    const gap = Math.max(0, loss - t.minLoss);

    MR.setText(el.c, MR.fmt(c));
    MR.setText(el.opt, MR.fmt(t.optimal));
    MR.setText(el.loss, MR.fmt(loss));
    MR.setText(el.gap, MR.fmt(gap));

    let pos = 0;
    let balanced = false;
    let badgeText = '';
    let gaugeValue = '';

    if (state.mode === 'l2') {
      const torque = n * (t.mean - c);
      balanced = Math.abs(torque) < 0.02;
      pos = MR.clamp(torque / Math.max(1, n * 2.8), -1, 1);
      gaugeValue = MR.signed(torque);
      badgeText = balanced ? '力矩平衡 · 已达谷底' : '尚未平衡 · 拖动支点';
    } else {
      let left = 0, right = 0;
      for (let i = 0; i < n; i++) {
        if (state.values[i] < c - 1e-9) left++;
        else if (state.values[i] > c + 1e-9) right++;
      }
      balanced = left <= n / 2 + 1e-9 && right <= n / 2 + 1e-9;
      pos = MR.clamp((right - left) / Math.max(1, n / 2), -1, 1);
      gaugeValue = '左 ' + left + ' : ' + right + ' 右';
      badgeText = balanced ? '左右各半 · 已达谷底' : '尚未最优 · 拖动支点';
    }

    MR.setText(el.gaugeValue, gaugeValue);
    el.needle.style.left = (50 + pos * 46).toFixed(2) + '%';
    el.gauge.classList.toggle('balanced', balanced);
    MR.setBadge(el.badge, badgeText, balanced ? 'ok' : 'warn');
  }

  let lineStage, lossStage;

  function renderNow() {
    updateUI();
    if (lineStage) lineStage.paint();
    if (lossStage) lossStage.paint();
  }

  function render() {
    updateUI();
    if (lineStage) lineStage.request();
    if (lossStage) lossStage.request();
  }

  /* ---------- animation ---------- */

  function cancelAnim() {
    if (state.anim) { cancelAnimationFrame(state.anim.raf); state.anim = null; }
  }

  function animateTo(target) {
    cancelAnim();
    if (Math.abs(target - state.c) < 0.004) {
      state.c = target;
      renderNow();
      return;
    }
    if (MR.reduceMotion) {
      state.c = target;
      renderNow();
      return;
    }
    const from = state.c;
    const start = performance.now();
    const dur = 880;
    const anim = { raf: 0 };
    state.anim = anim;
    function step(now) {
      const t = MR.clamp((now - start) / dur, 0, 1);
      state.c = from + (target - from) * MR.easeInOutCubic(t);
      renderNow();
      if (t < 1) {
        anim.raf = requestAnimationFrame(step);
      } else {
        state.c = target;
        state.anim = null;
        renderNow();
      }
    }
    anim.raf = requestAnimationFrame(step);
  }

  /* ---------- interactions ---------- */

  function hitPoint(px, py, g) {
    let best = -1;
    let bestD = 1e9;
    for (let i = 0; i < state.values.length; i++) {
      const dx = Math.abs(g.xPix(state.values[i]) - px);
      const dy = Math.abs(py - g.axisY);
      if (dx < 15 && dy < 22 && dx < bestD) { best = i; bestD = dx; }
    }
    return best;
  }

  lineCanvas.addEventListener('pointerdown', function (evt) {
    if (evt.button != null && evt.button !== 0) return;
    cancelAnim();
    const p = MR.pointerPos(lineCanvas, evt);
    const rect = lineCanvas.getBoundingClientRect();
    const g = lineGeom(rect.width, rect.height);
    const idx = hitPoint(p.x, p.y, g);
    try { lineCanvas.setPointerCapture(evt.pointerId); } catch (e) {}
    if (idx >= 0) {
      state.drag = { type: 'point', idx: idx, startPx: p.x, moved: false };
    } else {
      state.c = MR.clamp(g.invX(p.x), 0.2, 9.8);
      state.drag = { type: 'c' };
    }
    state.hover = null;
    lineCanvas.style.cursor = 'grabbing';
    render();
  });

  lineCanvas.addEventListener('pointermove', function (evt) {
    const p = MR.pointerPos(lineCanvas, evt);
    const rect = lineCanvas.getBoundingClientRect();
    const g = lineGeom(rect.width, rect.height);
    if (state.drag) {
      if (state.drag.type === 'point') {
        if (Math.abs(p.x - state.drag.startPx) > 0.8) state.drag.moved = true;
        if (state.drag.moved) {
          state.values[state.drag.idx] = MR.clamp(g.invX(p.x), 0.2, 9.8);
          if (state.preset !== null) { state.preset = null; updateCopy(); }
          computeScale();
          render();
        }
      } else {
        state.c = MR.clamp(g.invX(p.x), 0.2, 9.8);
        render();
      }
      return;
    }
    const idx = hitPoint(p.x, p.y, g);
    const cx = g.xPix(state.c);
    let hover = null;
    if (idx >= 0) hover = { type: 'point', idx: idx };
    else if (Math.abs(p.x - cx) < 16) hover = { type: 'c' };
    lineCanvas.style.cursor = idx >= 0 ? 'grab' : 'ew-resize';
    const changed = (hover && !state.hover) || (!hover && state.hover) ||
      (hover && state.hover && (hover.type !== state.hover.type || hover.idx !== state.hover.idx));
    if (changed) { state.hover = hover; render(); }
  });

  function endDrag(evt) {
    if (!state.drag) return;
    state.drag = null;
    state.hover = null;
    lineCanvas.style.cursor = 'ew-resize';
    try { if (evt && lineCanvas.hasPointerCapture(evt.pointerId)) lineCanvas.releasePointerCapture(evt.pointerId); } catch (e) {}
    render();
  }
  lineCanvas.addEventListener('pointerup', endDrag);
  lineCanvas.addEventListener('pointercancel', endDrag);
  lineCanvas.addEventListener('pointerleave', function () {
    if (!state.drag && state.hover) { state.hover = null; render(); }
  });

  lossBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (state.mode === btn.dataset.loss) return;
      cancelAnim();
      state.mode = btn.dataset.loss;
      computeScale();
      updateCopy();
      renderNow();
    });
  });

  presetBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      cancelAnim();
      const key = btn.dataset.preset;
      const p = PRESETS[key];
      if (!p) return;
      state.values = p.values.slice();
      state.c = p.startC;
      state.preset = key;
      state.drag = null;
      state.hover = null;
      computeScale();
      updateCopy();
      renderNow();
    });
  });

  el.autoBtn.addEventListener('click', function () {
    const t = targetInfo();
    animateTo(t.optimal);
  });

  el.resetBtn.addEventListener('click', function () {
    cancelAnim();
    const key = state.preset && PRESETS[state.preset] ? state.preset : 'balanced';
    const p = PRESETS[key];
    state.values = p.values.slice();
    state.c = p.startC;
    state.preset = key;
    state.drag = null;
    state.hover = null;
    computeScale();
    updateCopy();
    renderNow();
  });

  lineStage = MR.setupCanvas(lineCanvas, drawLine);
  lossStage = MR.setupCanvas(lossCanvas, drawLoss);

  computeScale();
  updateCopy();
  updateUI();
  requestAnimationFrame(function () {
    lineStage.paint();
    lossStage.paint();
  });
  lineStage.paint();
  lossStage.paint();
})();

/* ===== js/lab-regression.js ===== */
/* Lab 02 — translate, then rotate: two degrees of freedom of a simple regression line */
(function () {
  'use strict';
  const MR = window.MR;
  if (!MR) return;
  const C = MR.C;
  const F = MR.FONTS;

  const canvas = document.getElementById('reg-canvas');
  const lossCanvas = document.getElementById('reg-loss-canvas');
  if (!canvas || !lossCanvas) return;

  const RAW = [
    [1.0, 2.1], [1.8, 3.3], [2.5, 4.2], [3.3, 4.0], [4.0, 5.6], [4.8, 5.4],
    [5.6, 6.9], [6.4, 6.6], [7.2, 8.2], [8.1, 8.0], [9.0, 9.3]
  ];
  const OFFSET_A = 1.6;
  const OFFSET_B = 0.95;

  let points = RAW.map(function (p) { return { x: p[0], y: p[1] }; });
  let stats = MR.ols(points);
  let mode = 'translate';
  let a = stats.a + OFFSET_A;
  let b = stats.b - OFFSET_B;
  let drag = null;
  let anim = null;
  let lastEq = '';

  const el = {
    badge: document.getElementById('regBadge'),
    stepChip: document.getElementById('regStepChip'),
    stepTitle: document.getElementById('regStepTitle'),
    stepDesc: document.getElementById('regStepDesc'),
    eq: document.getElementById('regEquation'),
    paramLabel: document.getElementById('regParamLabel'),
    paramVal: document.getElementById('regParamVal'),
    targetLabel: document.getElementById('regTargetLabel'),
    targetVal: document.getElementById('regTargetVal'),
    auxLabel: document.getElementById('regAuxLabel'),
    auxVal: document.getElementById('regAuxVal'),
    sseVal: document.getElementById('regSSEVal'),
    sseSub: document.getElementById('regSSESub'),
    lossTitle: document.getElementById('regLossTitle'),
    lossMin: document.getElementById('regLossMin'),
    sliderLabel: document.getElementById('regSliderLabel'),
    sliderOut: document.getElementById('regSliderOut'),
    slider: document.getElementById('regSlider'),
    autoBtn: document.getElementById('regAuto'),
    newBtn: document.getElementById('regNewData'),
    footnote: document.getElementById('regFootnote')
  };
  const modeBtns = MR.$$('[data-reg-mode]', document.getElementById('labReg'));

  /* ---------- math helpers ---------- */

  function ranges() {
    const halfA = 2.4;
    const halfB = Math.max(1.6, 0.42 * Math.abs(stats.b) + 1.1);
    return {
      aMin: stats.a - halfA, aMax: stats.a + halfA,
      bMin: stats.b - halfB, bMax: stats.b + halfB
    };
  }

  function paramDomain() {
    const r = ranges();
    return mode === 'translate' ? [r.aMin, r.aMax] : [r.bMin, r.bMax];
  }

  function currentLine() {
    if (mode === 'translate') return { a: a, b: stats.b };
    return { a: stats.ybar - b * stats.xbar, b: b };
  }

  function paramValue() {
    return mode === 'translate' ? a : b;
  }

  function targetValue() {
    return mode === 'translate' ? stats.a : stats.b;
  }

  function clampParams() {
    const r = ranges();
    a = MR.clamp(a, r.aMin, r.aMax);
    b = MR.clamp(b, r.bMin, r.bMax);
  }

  function resetOffTarget() {
    const r = ranges();
    if (mode === 'translate') a = MR.clamp(stats.a + OFFSET_A, r.aMin, r.aMax);
    else b = MR.clamp(stats.b - OFFSET_B, r.bMin, r.bMax);
  }

  function sseOf(line) {
    let s = 0;
    for (let i = 0; i < points.length; i++) {
      const e = points[i].y - (line.a + line.b * points[i].x);
      s += e * e;
    }
    return s;
  }

  function lossFn() {
    if (mode === 'translate') {
      return function (v) { return stats.sse + stats.n * Math.pow(v - stats.a, 2); };
    }
    return function (v) { return stats.sse + stats.Sxx * Math.pow(v - stats.b, 2); };
  }

  function generateRandomData() {
    const n = 11;
    const slope = 0.55 + Math.random() * 0.5;
    const intercept = 0.8 + Math.random() * 1.25;
    const noise = 0.42 + Math.random() * 0.3;
    const out = [];
    for (let i = 0; i < n; i++) {
      let x = 0.95 + (8.1 * i) / (n - 1) + (Math.random() - 0.5) * 0.52;
      x = MR.clamp(x, 0.6, 9.4);
      let y = intercept + slope * x + MR.gaussian() * noise;
      y = MR.clamp(y, 0.9, 10.15);
      out.push({ x: x, y: y });
    }
    return out;
  }

  function setRich(node, html) {
    if (!node) return;
    node.innerHTML = html;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(node, {
          delimiters: [{ left: '\\(', right: '\\)', display: false }],
          throwOnError: false,
          strict: 'ignore'
        });
      } catch (err) {}
    }
  }

  /* ---------- geometry ---------- */

  function regGeom(w, h) {
    const compact = w < 480;
    const L = compact ? 36 : 44;
    const R = compact ? 14 : 20;
    const T = compact ? 48 : 56;
    const B = compact ? 60 : 72;
    const pw = w - L - R;
    const ph = h - T - B;
    return {
      compact: compact, L: L, R: R, T: T, B: B, pw: pw, ph: ph,
      xMax: 10, yMax: 11,
      xPix: function (x) { return L + (x / 10) * pw; },
      yPix: function (y) { return T + (1 - y / 11) * ph; },
      invX: function (px) { return ((px - L) / pw) * 10; },
      invY: function (py) { return (1 - (py - T) / ph) * 11; }
    };
  }

  /* ---------- draw: scatter + line ---------- */

  function drawReg(ctx, w, h) {
    const g = regGeom(w, h);
    const line = currentLine();
    const cx = g.xPix(stats.xbar);
    const cy = g.yPix(stats.ybar);

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.card;
    ctx.fillRect(0, 0, w, h);

    /* grid */
    ctx.save();
    for (let i = 0; i <= 10; i++) {
      const gx = Math.round(g.xPix(i)) + 0.5;
      ctx.beginPath();
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(20,35,31,0.072)' : 'rgba(20,35,31,0.032)';
      ctx.lineWidth = 1;
      ctx.moveTo(gx, g.T);
      ctx.lineTo(gx, g.T + g.ph);
      ctx.stroke();
    }
    for (let j = 0; j <= 11; j++) {
      const gy = Math.round(g.yPix(j)) + 0.5;
      ctx.beginPath();
      ctx.strokeStyle = j % 2 === 0 ? 'rgba(20,35,31,0.072)' : 'rgba(20,35,31,0.032)';
      ctx.lineWidth = 1;
      ctx.moveTo(g.L, gy);
      ctx.lineTo(g.L + g.pw, gy);
      ctx.stroke();
    }
    /* axes */
    ctx.strokeStyle = 'rgba(20,35,31,0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(g.L, g.T);
    ctx.lineTo(g.L, g.T + g.ph);
    ctx.lineTo(g.L + g.pw, g.T + g.ph);
    ctx.stroke();
    /* tick labels */
    ctx.fillStyle = C.ink4;
    ctx.font = '500 9.5px ' + F.mono;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let i = 0; i <= 10; i += 2) ctx.fillText(String(i), g.xPix(i), g.T + g.ph + 10);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let j = 0; j <= 10; j += 2) ctx.fillText(String(j), g.L - 9, g.yPix(j));
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = 'italic 12px ' + F.display;
    ctx.fillText('x', w - g.R - 8, h - 19);
    ctx.textAlign = 'center';
    ctx.fillText('y', g.L - 18, g.T - 16);
    ctx.restore();

    /* plot contents clipped to plotting rectangle */
    ctx.save();
    ctx.beginPath();
    ctx.rect(g.L, g.T, g.pw, g.ph);
    ctx.clip();

    /* squared residual blocks, built on each vertical residual */
    const unitY = g.ph / 11;
    const maxSide = g.compact ? 38 : 48;
    const yScale = unitY * 0.56;
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const pred = line.a + line.b * p.x;
      const px = g.xPix(p.x);
      const py = g.yPix(p.y);
      const ly = g.yPix(pred);
      const e = p.y - pred;
      const side = Math.min(maxSide, Math.abs(e) * yScale);
      if (side > 2.5) {
        const midY = (py + ly) / 2;
        MR.roundRectPath(ctx, px + 1, midY - side / 2, side, side, Math.min(4, side * 0.18));
        ctx.fillStyle = C.goldFill;
        ctx.fill();
        ctx.strokeStyle = 'rgba(170,116,24,0.44)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    /* residual stems */
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const pred = line.a + line.b * p.x;
      const px = g.xPix(p.x);
      const py = g.yPix(p.y);
      const ly = g.yPix(pred);
      ctx.beginPath();
      ctx.strokeStyle = C.goldStem;
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.moveTo(px, py);
      ctx.lineTo(px, ly);
      ctx.stroke();
      ctx.beginPath();
      ctx.fillStyle = C.gold;
      ctx.arc(px, ly, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    /* mean guides */
    MR.dashedLine(ctx, cx, cy, g.L, cy, 'rgba(217,85,42,0.34)', 1.2, [3, 4]);
    MR.dashedLine(ctx, cx, cy, cx, g.T + g.ph, 'rgba(217,85,42,0.34)', 1.2, [3, 4]);

    /* regression line, clipped to plot rect */
    const xL = g.invX(g.L - 3);
    const xR = g.invX(w - g.R + 3);
    const yL = line.a + line.b * xL;
    const yR = line.a + line.b * xR;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(20,35,31,0.065)';
    ctx.lineWidth = 11;
    ctx.moveTo(g.L - 3, g.yPix(yL));
    ctx.lineTo(w - g.R + 3, g.yPix(yR));
    ctx.stroke();
    ctx.beginPath();
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 3.1;
    ctx.moveTo(g.L - 3, g.yPix(yL));
    ctx.lineTo(w - g.R + 3, g.yPix(yR));
    ctx.stroke();

    /* translation gap bracket at x = x-bar */
    if (mode === 'translate') {
      const lineAtXbar = line.a + line.b * stats.xbar;
      const lineYPix = g.yPix(lineAtXbar);
      const gap = stats.a - a; /* e-bar = y-bar - line(x-bar) */
      if (Math.abs(gap) > 0.045 && Math.abs(lineYPix - cy) > 4) {
        MR.dashedLine(ctx, cx, cy, cx, lineYPix, 'rgba(217,85,42,0.92)', 2, [5, 4]);
        ctx.save();
        ctx.strokeStyle = 'rgba(217,85,42,0.92)';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - 6, lineYPix);
        ctx.lineTo(cx + 6, lineYPix);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();

    /* rotation hinge arcs (not clipped, always near centroid) */
    if (mode === 'rotate') {
      ctx.save();
      ctx.strokeStyle = 'rgba(217,85,42,0.68)';
      ctx.fillStyle = 'rgba(217,85,42,0.68)';
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      const R = 23;
      ctx.beginPath();
      ctx.arc(cx, cy, R, -1.22, -0.36);
      ctx.stroke();
      drawArrowHead(ctx, cx + R * Math.cos(-0.34), cy + R * Math.sin(-0.34), -0.34 + Math.PI / 2, 5.2);
      ctx.beginPath();
      ctx.arc(cx, cy, R, Math.PI - 1.22, Math.PI - 0.36);
      ctx.stroke();
      drawArrowHead(ctx, cx + R * Math.cos(Math.PI - 0.34), cy + R * Math.sin(Math.PI - 0.34), Math.PI - 0.34 + Math.PI / 2, 5.2);
      ctx.restore();
    }

    /* sample points */
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const px = g.xPix(p.x);
      const py = g.yPix(p.y);
      ctx.beginPath();
      ctx.fillStyle = C.tealHalo;
      ctx.arc(px, py, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = C.teal;
      ctx.arc(px, py, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = C.card;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    /* centroid pivot */
    const pulse = (Math.sin(performance.now() / 480) + 1) / 2;
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(217,85,42,' + (0.32 - pulse * 0.17).toFixed(3) + ')';
    ctx.lineWidth = 1.5;
    ctx.arc(cx, cy, 11.5 + pulse * 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.fillStyle = C.card;
    ctx.arc(cx, cy, 8.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.fillStyle = C.orange;
    ctx.arc(cx, cy, 3.4, 0, Math.PI * 2);
    ctx.fill();

    /* centroid label */
    const labelText = '重心 (x̄, ȳ)';
    ctx.font = '600 11px ' + F.sans;
    const tW = ctx.measureText(labelText).width + 20;
    let lx = cx + 15;
    let align = 'left';
    let labelOnRight = true;
    if (lx + tW > w - g.R - 4) { lx = cx - 15; align = 'right'; labelOnRight = false; }
    let ly = cy - 29;
    if (ly - 11 < g.T + 4) ly = cy + 29;
    MR.drawPill(ctx, labelText, lx, ly, {
      align: align, bg: C.ink, color: C.card, font: '600 11px ' + F.sans, h: 23, padX: 10
    });

    /* e-bar pill while translating — placed on the opposite side of the centroid label */
    if (mode === 'translate') {
      const lineAtXbar = line.a + line.b * stats.xbar;
      const lineYPix = g.yPix(lineAtXbar);
      const gap = stats.a - a;
      if (Math.abs(gap) > 0.045 && Math.abs(lineYPix - cy) > 26) {
        const label = 'ē = ' + MR.signed(gap);
        ctx.font = '600 11px ' + F.mono;
        const lw = ctx.measureText(label).width + 18;
        const by = MR.clamp((cy + lineYPix) / 2, g.T + 18, g.T + g.ph - 18);
        if (labelOnRight) {
          MR.drawPill(ctx, label, cx - 13, by, {
            align: 'right', bg: C.orange, color: '#FFF9EF', font: '600 11px ' + F.mono, h: 23, padX: 9
          });
        } else {
          const bx = Math.min(cx + 13, w - g.R - 2 - lw);
          MR.drawPill(ctx, label, bx, by, {
            align: 'left', bg: C.orange, color: '#FFF9EF', font: '600 11px ' + F.mono, h: 23, padX: 9
          });
        }
      }
    }
  }

  function drawArrowHead(ctx, x, y, angle, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(size, 0);
    ctx.lineTo(-size * 0.55, -size * 0.62);
    ctx.lineTo(-size * 0.55, size * 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* ---------- draw: mini loss parabola ---------- */

  function drawLoss(ctx, w, h) {
    const padL = 20, padR = 14, padT = 9, padB = 21;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const dom = paramDomain();
    const fn = lossFn();
    const xPix = function (v) { return padL + ((v - dom[0]) / (dom[1] - dom[0])) * pw; };

    let maxV = 0;
    for (let i = 0; i <= 80; i++) {
      const v = dom[0] + ((dom[1] - dom[0]) * i) / 80;
      const lv = fn(v);
      if (lv > maxV) maxV = lv;
    }
    const yMax = Math.max(1e-6, maxV * 1.08);
    const yPix = function (v) { return padT + ph * (1 - MR.clamp(v / yMax, 0, 1)); };

    ctx.clearRect(0, 0, w, h);

    /* baseline */
    ctx.save();
    ctx.strokeStyle = 'rgba(20,35,31,0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT + ph + 0.5);
    ctx.lineTo(padL + pw, padT + ph + 0.5);
    ctx.stroke();
    ctx.restore();

    /* curve */
    const pts = [];
    for (let i = 0; i <= 90; i++) {
      const v = dom[0] + ((dom[1] - dom[0]) * i) / 90;
      pts.push([xPix(v), yPix(fn(v))]);
    }
    const grad = ctx.createLinearGradient(0, padT, 0, padT + ph);
    grad.addColorStop(0, 'rgba(217,85,42,0.18)');
    grad.addColorStop(1, 'rgba(217,85,42,0.015)');
    ctx.beginPath();
    ctx.moveTo(pts[0][0], padT + ph);
    for (let i = 0; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineTo(pts[pts.length - 1][0], padT + ph);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
      else ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 2.2;
    ctx.lineJoin = 'round';
    ctx.stroke();

    /* optimum */
    const tVal = targetValue();
    const ox = xPix(tVal);
    const oy = yPix(stats.sse);
    MR.dashedLine(ctx, ox, oy, ox, padT + ph, 'rgba(28,107,99,0.5)', 1.15, [3, 3]);
    ctx.beginPath();
    ctx.fillStyle = C.teal;
    ctx.arc(ox, oy, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = C.card;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    /* current */
    const cur = MR.clamp(paramValue(), dom[0], dom[1]);
    const dxx = xPix(cur);
    const dyy = yPix(fn(cur));
    ctx.beginPath();
    ctx.fillStyle = C.cardStrong;
    ctx.arc(dxx, dyy, 5.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.fillStyle = C.orange;
    ctx.arc(dxx, dyy, 2, 0, Math.PI * 2);
    ctx.fill();

    /* optimum label below axis */
    const label = (mode === 'translate' ? 'a* = ' : 'b̂ = ') + MR.fmt(tVal);
    ctx.save();
    ctx.font = '600 9.5px ' + F.mono;
    ctx.fillStyle = C.teal;
    ctx.textBaseline = 'top';
    const tw = ctx.measureText(label).width;
    let tx = MR.clamp(ox, padL + tw / 2, padL + pw - tw / 2);
    ctx.textAlign = 'center';
    ctx.fillText(label, tx, padT + ph + 6);
    ctx.restore();
  }

  /* ---------- side copy ---------- */

  function updateModeCopy() {
    modeBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.regMode === mode);
    });
    if (mode === 'translate') {
      el.stepChip.textContent = 'STEP 01 · 平移自由度';
      el.stepTitle.textContent = '先让直线经过重心';
      setRich(el.stepDesc, '锁住最优斜率 \\(\\hat b\\)，只让直线上下移动。此时 \\(Q(a)=Q_{\\min}+n(a-a^{*})^2\\) 的谷底 \\(a^{*}=\\bar y-\\hat b\\bar x\\) 正好让直线经过 \\((\\bar x,\\bar y)\\)。');
      el.paramLabel.textContent = '当前截距 a';
      el.targetLabel.textContent = '最优截距 a*';
      el.auxLabel.textContent = '残差均值 ē';
      el.lossTitle.textContent = '平方误差和 SSE 随截距 a 的变化';
      el.sliderLabel.textContent = '截距 a';
      setRich(el.footnote, '平移时，残差均值 \\(\\bar e=\\bar y-(a+\\hat b\\bar x)\\) 衡量直线偏离重心多少。\\(\\bar e=0\\) 时平方误差和最小，直线正过重心。');
    } else {
      el.stepChip.textContent = 'STEP 02 · 旋转自由度';
      el.stepTitle.textContent = '再绕重心旋转，找到斜率';
      setRich(el.stepDesc, '把直线钉在 \\((\\bar x,\\bar y)\\) 上，只改变斜率 \\(b\\)。此时 \\(Q(b)=Q_{\\min}+S_{xx}(b-\\hat b)^2\\) 的谷底 \\(\\hat b=S_{xy}/S_{xx}\\) 就是最优斜率。');
      el.paramLabel.textContent = '当前斜率 b';
      el.targetLabel.textContent = '最优斜率 b̂';
      el.auxLabel.textContent = '相关系数 r';
      el.lossTitle.textContent = '平方误差和 SSE 随斜率 b 的变化';
      el.sliderLabel.textContent = '斜率 b';
      setRich(el.footnote, '钉住重心后，旋转是唯一剩下的自由度。斜率每偏离 \\(\\hat b\\) 一点，平方误差和就按 \\(S_{xx}(b-\\hat b)^2\\) 上升。');
    }
    MR.setText(el.lossMin, '最小 ' + MR.fmt(stats.sse));
    MR.setText(el.sseSub, '最小 ' + MR.fmt(stats.sse));
  }

  function syncSliderBounds() {
    const dom = paramDomain();
    el.slider.min = dom[0].toFixed(3);
    el.slider.max = dom[1].toFixed(3);
    el.slider.step = '0.001';
  }

  function updateUI() {
    const line = currentLine();
    const sse = sseOf(line);
    const isTrans = mode === 'translate';
    const param = paramValue();
    const target = targetValue();
    const near = Math.abs(param - target) < 0.03;

    let auxVal;
    let badgeText;
    let badgeCls = '';

    if (isTrans) {
      const ebar = stats.a - a;
      auxVal = MR.signed(ebar);
      badgeText = near ? '正过重心 · 残差均值为 0' : '直线未过重心 · 残差均值 ≠ 0';
      badgeCls = near ? 'ok' : 'warn';
    } else {
      auxVal = isFinite(stats.r) ? MR.fmt(stats.r) : '—';
      badgeText = near ? '已钉住重心 · 斜率最优' : '已钉住重心 · 绕心旋转中';
      badgeCls = near ? 'ok' : '';
    }

    const eq = MR.eqTex(line.a, line.b);
    if (eq !== lastEq) { MR.tex(el.eq, eq); lastEq = eq; }

    MR.setText(el.paramVal, MR.fmt(param));
    MR.setText(el.targetVal, MR.fmt(target));
    MR.setText(el.auxVal, auxVal);
    MR.setText(el.sseVal, MR.fmt(sse));
    MR.setText(el.sseSub, '最小 ' + MR.fmt(stats.sse));
    MR.setText(el.sliderOut, MR.fmt(param));
    MR.setBadge(el.badge, badgeText, badgeCls);

    const dom = paramDomain();
    const dv = MR.clamp(param, dom[0], dom[1]);
    if (Math.abs(parseFloat(el.slider.value) - dv) > 1e-4) el.slider.value = dv.toFixed(3);
    MR.updateRangeFill(el.slider);
  }

  let regStage, lossStage;

  function renderNow() {
    updateUI();
    if (regStage) regStage.paint();
    if (lossStage) lossStage.paint();
  }

  function render() {
    updateUI();
    if (regStage) regStage.request();
    if (lossStage) lossStage.request();
  }

  /* ---------- animation ---------- */

  function cancelAnim() {
    if (anim) { cancelAnimationFrame(anim.raf); anim = null; }
  }

  function animateTo(target) {
    cancelAnim();
    const current = paramValue();
    if (Math.abs(target - current) < 0.004) {
      if (mode === 'translate') a = target; else b = target;
      renderNow();
      return;
    }
    if (MR.reduceMotion) {
      if (mode === 'translate') a = target; else b = target;
      renderNow();
      return;
    }
    const isTrans = mode === 'translate';
    const from = current;
    const start = performance.now();
    const dur = 900;
    const obj = { raf: 0 };
    anim = obj;
    function step(now) {
      const t = MR.clamp((now - start) / dur, 0, 1);
      const val = from + (target - from) * MR.easeInOutCubic(t);
      if (isTrans) a = val; else b = val;
      renderNow();
      if (t < 1) {
        obj.raf = requestAnimationFrame(step);
      } else {
        if (isTrans) a = target; else b = target;
        anim = null;
        renderNow();
      }
    }
    obj.raf = requestAnimationFrame(step);
  }

  /* ---------- events ---------- */

  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const next = btn.dataset.regMode;
      if (next === mode) return;
      cancelAnim();
      mode = next;
      drag = null;
      canvas.classList.remove('dragging');
      resetOffTarget();
      lastEq = '';
      updateModeCopy();
      syncSliderBounds();
      renderNow();
    });
  });

  el.slider.addEventListener('input', function () {
    cancelAnim();
    const v = parseFloat(el.slider.value);
    if (mode === 'translate') a = v; else b = v;
    clampParams();
    render();
  });

  el.autoBtn.addEventListener('click', function () {
    animateTo(targetValue());
  });

  el.newBtn.addEventListener('click', function () {
    cancelAnim();
    points = generateRandomData();
    stats = MR.ols(points);
    resetOffTarget();
    lastEq = '';
    drag = null;
    updateModeCopy();
    syncSliderBounds();
    renderNow();
  });

  canvas.addEventListener('pointerdown', function (evt) {
    if (evt.button != null && evt.button !== 0) return;
    cancelAnim();
    const p = MR.pointerPos(canvas, evt);
    const rect = canvas.getBoundingClientRect();
    const g = regGeom(rect.width, rect.height);
    try { canvas.setPointerCapture(evt.pointerId); } catch (e) {}
    if (mode === 'translate') {
      drag = { type: 'translate', startA: a, startY: g.invY(p.y), startPx: p.x };
    } else {
      drag = { type: 'rotate', startPx: p.x, startPy: p.y, moved: false };
    }
    canvas.classList.add('dragging');
  });

  canvas.addEventListener('pointermove', function (evt) {
    if (!drag) return;
    const p = MR.pointerPos(canvas, evt);
    const rect = canvas.getBoundingClientRect();
    const g = regGeom(rect.width, rect.height);
    if (drag.type === 'translate') {
      const dy = g.invY(p.y) - drag.startY;
      a = MR.clamp(drag.startA + dy, ranges().aMin, ranges().aMax);
      render();
    } else {
      if (Math.abs(p.x - drag.startPx) + Math.abs(p.y - drag.startPy) > 1.5) drag.moved = true;
      const dx = g.invX(p.x) - stats.xbar;
      const dy = g.invY(p.y) - stats.ybar;
      if (Math.abs(dx) >= 0.32) {
        b = MR.clamp(dy / dx, ranges().bMin, ranges().bMax);
        render();
      }
    }
  });

  function endDrag(evt) {
    if (!drag) return;
    drag = null;
    canvas.classList.remove('dragging');
    try { if (evt && canvas.hasPointerCapture(evt.pointerId)) canvas.releasePointerCapture(evt.pointerId); } catch (e) {}
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  regStage = MR.setupCanvas(canvas, drawReg);
  lossStage = MR.setupCanvas(lossCanvas, drawLoss);

  resetOffTarget();
  clampParams();
  updateModeCopy();
  syncSliderBounds();
  updateUI();
  regStage.paint();
  lossStage.paint();
})();

/* ===== js/lab-sampling.js ===== */
/* Lab 03 — sampling distribution of the sample mean */
(function () {
  'use strict';
  const MR = window.MR;
  if (!MR) return;
  const C = MR.C;
  const F = MR.FONTS;

  const popCanvas = document.getElementById('pop-canvas');
  const histCanvas = document.getElementById('hist-canvas');
  if (!popCanvas || !histCanvas) return;

  const BINS = 40;
  const BIN_W = 10 / BINS;
  const INITIAL_SAMPLES = 120;

  const POPS = {
    skew: {
      short: '右偏',
      title: '总体分布 · 右偏',
      meta: 'μ = 2.50 · σ = 1.94',
      mean: 2.5,
      sd: Math.sqrt(3.75),
      maxPdf: 0.30,
      pdf: function (x) { return x >= 0 && x <= 10 ? 0.3 * Math.pow(1 - x / 10, 2) : 0; },
      sample: function () { return 10 * (1 - Math.pow(1 - Math.random(), 1 / 3)); },
      note: '单个样本 Xᵢ 的分布明显右偏，大多数值挤在左侧，但期望 μ 仍是 2.50。'
    },
    bimodal: {
      short: '双峰',
      title: '总体分布 · 双峰',
      meta: 'μ = 5.00 · σ = 2.31',
      mean: 5.0,
      sd: Math.sqrt(5.33),
      maxPdf: 0.30,
      pdf: function (x) {
        if (x < 0 || x > 10) return 0;
        return 0.5 * MR.normalPdf(x, 2.8, 0.7) + 0.5 * MR.normalPdf(x, 7.2, 0.7);
      },
      sample: function () {
        const v = Math.random() < 0.5 ? 2.8 + MR.gaussian() * 0.7 : 7.2 + MR.gaussian() * 0.7;
        return MR.clamp(v, 0, 10);
      },
      note: '总体分成两簇，均值 μ = 5.00 落在两峰之间——均值不等于“最常见”，却是平衡中心。'
    },
    uniform: {
      short: '均匀',
      title: '总体分布 · 均匀',
      meta: 'μ = 5.00 · σ = 2.89',
      mean: 5.0,
      sd: 10 / Math.sqrt(12),
      maxPdf: 0.10,
      pdf: function (x) { return x >= 0 && x <= 10 ? 0.1 : 0; },
      sample: function () { return Math.random() * 10; },
      note: '每个数值同样常见，分布对称；样本均值的分布会迅速呈现钟形。'
    }
  };

  const state = {
    popKey: 'skew',
    n: 12,
    means: [],
    counts: new Int32Array(BINS),
    sumM: 0,
    sumM2: 0,
    pending: 0,
    batchRaf: 0
  };

  const el = {
    slider: document.getElementById('sampleNSlider'),
    nOut: document.getElementById('sampleNOut'),
    batchBtn: document.getElementById('sampBatch'),
    oneBtn: document.getElementById('sampOne'),
    clearBtn: document.getElementById('sampClear'),
    popTitle: document.getElementById('popTitle'),
    popMeta: document.getElementById('popMeta'),
    popNote: document.getElementById('popNote'),
    count: document.getElementById('sampCount'),
    mean: document.getElementById('sampMean'),
    se: document.getElementById('sampSE'),
    sd: document.getElementById('sampSD')
  };
  const popBtns = MR.$$('[data-pop]', document.getElementById('popSwitch'));

  function currentPop() { return POPS[state.popKey]; }

  function binOf(v) {
    return MR.clamp(Math.floor(v / BIN_W), 0, BINS - 1);
  }

  function addSamples(k) {
    const p = currentPop();
    const n = state.n;
    for (let j = 0; j < k; j++) {
      let s = 0;
      for (let i = 0; i < n; i++) s += p.sample();
      const m = s / n;
      state.means.push(m);
      state.sumM += m;
      state.sumM2 += m * m;
      state.counts[binOf(m)]++;
    }
  }

  function cancelBatch() {
    if (state.batchRaf) { cancelAnimationFrame(state.batchRaf); state.batchRaf = 0; }
    state.pending = 0;
  }

  function reset(populate) {
    cancelBatch();
    state.means = [];
    state.counts = new Int32Array(BINS);
    state.sumM = 0;
    state.sumM2 = 0;
    if (populate) addSamples(INITIAL_SAMPLES);
    renderNow();
  }

  /* ---------- drawing ---------- */

  function drawPop(ctx, w, h) {
    const p = currentPop();
    const L = 36, R = 14, T = 16, B = 30;
    const pw = w - L - R;
    const ph = h - T - B;
    const xPix = function (x) { return L + (x / 10) * pw; };
    const yMax = p.maxPdf * 1.22;
    const yPix = function (d) { return T + ph * (1 - d / yMax); };

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.card;
    ctx.fillRect(0, 0, w, h);

    /* vertical grid */
    ctx.save();
    for (let i = 0; i <= 10; i += 2) {
      const gx = Math.round(xPix(i)) + 0.5;
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(20,35,31,0.06)';
      ctx.lineWidth = 1;
      ctx.moveTo(gx, T);
      ctx.lineTo(gx, T + ph);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(20,35,31,0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(L, T + ph + 0.5);
    ctx.lineTo(L + pw, T + ph + 0.5);
    ctx.stroke();
    ctx.restore();

    /* density curve + fill */
    const pts = [];
    const steps = 180;
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * 10;
      pts.push([xPix(x), yPix(p.pdf(x))]);
    }
    const grad = ctx.createLinearGradient(0, T, 0, T + ph);
    grad.addColorStop(0, 'rgba(28,107,99,0.25)');
    grad.addColorStop(1, 'rgba(28,107,99,0.025)');
    ctx.beginPath();
    ctx.moveTo(pts[0][0], T + ph);
    for (let i = 0; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineTo(pts[pts.length - 1][0], T + ph);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
      else ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.strokeStyle = C.teal;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    /* mean line */
    const mx = xPix(p.mean);
    MR.dashedLine(ctx, mx, T, mx, T + ph, 'rgba(217,85,42,0.9)', 1.6, [5, 4]);

    const muText = 'μ = ' + MR.fmt(p.mean);
    ctx.font = '600 10.5px ' + F.mono;
    const tw = ctx.measureText(muText).width + 18;
    const px = MR.clamp(mx, L + tw / 2, L + pw - tw / 2);
    MR.drawPill(ctx, muText, px, T + 11, {
      align: 'center', bg: C.orange, color: '#FFF9EF', font: '600 10.5px ' + F.mono, h: 22, padX: 9
    });

    /* x ticks */
    ctx.save();
    ctx.fillStyle = C.ink4;
    ctx.font = '500 9.5px ' + F.mono;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let i = 0; i <= 10; i += 2) ctx.fillText(String(i), xPix(i), T + ph + 9);
    ctx.restore();
  }

  function drawHist(ctx, w, h) {
    const p = currentPop();
    const N = state.means.length;
    const se = p.sd / Math.sqrt(state.n);
    const compact = w < 470;
    const L = compact ? 34 : 40, R = 14, T = 18, B = 36;
    const pw = w - L - R;
    const ph = h - T - B;
    const xPix = function (x) { return L + (x / 10) * pw; };

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.card;
    ctx.fillRect(0, 0, w, h);

    let maxBin = 0;
    for (let i = 0; i < BINS; i++) if (state.counts[i] > maxBin) maxBin = state.counts[i];
    const normPeak = N > 0 ? N * BIN_W * MR.normalPdf(p.mean, p.mean, se) : 0;
    const yMax = Math.max(1, maxBin, normPeak) * 1.16;
    const yPix = function (c) { return T + ph * (1 - c / yMax); };

    /* horizontal grid + y labels */
    ctx.save();
    ctx.font = '500 9.5px ' + F.mono;
    ctx.fillStyle = C.ink4;
    ctx.strokeStyle = 'rgba(20,35,31,0.06)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    for (let k = 0; k <= 4; k++) {
      const yy = Math.round(T + (ph * k) / 4) + 0.5;
      ctx.beginPath();
      ctx.moveTo(L, yy);
      ctx.lineTo(L + pw, yy);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(Math.round(yMax)), L - 7, T + 3);
    ctx.fillText(String(Math.round(yMax / 2)), L - 7, T + ph / 2);
    ctx.fillText('0', L - 7, T + ph - 2);
    ctx.restore();

    /* axes */
    ctx.save();
    ctx.strokeStyle = 'rgba(20,35,31,0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(L, T);
    ctx.lineTo(L, T + ph);
    ctx.lineTo(L + pw, T + ph);
    ctx.stroke();
    ctx.fillStyle = C.ink4;
    ctx.font = '500 9.5px ' + F.mono;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let i = 0; i <= 10; i += 2) ctx.fillText(String(i), xPix(i), T + ph + 9);
    ctx.restore();

    /* mean line behind bars */
    const mx = xPix(p.mean);
    MR.dashedLine(ctx, mx, T, mx, T + ph, 'rgba(217,85,42,0.8)', 1.5, [5, 4]);

    /* bars */
    const bw = pw / BINS;
    const barGrad = ctx.createLinearGradient(0, T, 0, T + ph);
    barGrad.addColorStop(0, 'rgba(28,107,99,0.9)');
    barGrad.addColorStop(1, 'rgba(46,142,130,0.62)');
    for (let i = 0; i < BINS; i++) {
      const c = state.counts[i];
      if (!c) continue;
      const x0 = L + i * bw + (bw > 8 ? 1.2 : 0.7);
      const bwid = Math.max(1, bw - (bw > 8 ? 2.4 : 1.4));
      const yTop = yPix(c);
      const bh = T + ph - yTop;
      MR.roundRectPath(ctx, x0, yTop, bwid, bh, Math.min(3, bwid / 2, bh));
      ctx.fillStyle = barGrad;
      ctx.fill();
    }

    /* normal overlay */
    if (N > 0) {
      const npts = 200;
      ctx.save();
      ctx.beginPath();
      ctx.rect(L, T, pw, ph + 0.5);
      ctx.clip();
      ctx.beginPath();
      for (let i = 0; i <= npts; i++) {
        const x = (i / npts) * 10;
        const cy = T + ph * (1 - (N * BIN_W * MR.normalPdf(x, p.mean, se)) / yMax);
        if (i === 0) ctx.moveTo(xPix(x), cy);
        else ctx.lineTo(xPix(x), cy);
      }
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2.4;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    }

    /* mean pill */
    const muText = 'μ = ' + MR.fmt(p.mean);
    ctx.font = '600 10.5px ' + F.mono;
    const tw = ctx.measureText(muText).width + 18;
    const plx = MR.clamp(mx, L + tw / 2 + 2, L + pw - tw / 2);
    MR.drawPill(ctx, muText, plx, T + 13, {
      align: 'center', bg: C.cardStrong, color: C.orangeDeep, border: C.orangeLine, font: '600 10.5px ' + F.mono, h: 22, padX: 9
    });

    /* empty hint */
    if (N === 0) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const cx = L + pw / 2;
      const cy = T + ph / 2;
      MR.roundRectPath(ctx, cx - 148, cy - 30, 296, 60, 14);
      ctx.fillStyle = 'rgba(251,248,241,0.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(20,35,31,0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = C.ink2;
      ctx.font = '600 13px ' + F.sans;
      ctx.fillText('这里还空着', cx, cy - 9);
      ctx.fillStyle = C.ink3;
      ctx.font = '400 11.5px ' + F.sans;
      ctx.fillText('点击「抽 200 组」，看样本均值如何聚拢', cx, cy + 12);
      ctx.restore();
    }
  }

  /* ---------- UI ---------- */

  function updateUI() {
    const p = currentPop();
    const N = state.means.length;
    const se = p.sd / Math.sqrt(state.n);
    MR.setText(el.count, String(N));
    MR.setText(el.se, MR.fmt(se));
    if (!N) {
      MR.setText(el.mean, '—');
      MR.setText(el.sd, '—');
    } else {
      const meanM = state.sumM / N;
      const sdM = N > 1 ? Math.sqrt(Math.max(0, (state.sumM2 - N * meanM * meanM) / (N - 1))) : NaN;
      MR.setText(el.mean, MR.fmt(meanM));
      MR.setText(el.sd, N > 1 ? MR.fmt(sdM) : '—');
    }
  }

  function updatePopCopy() {
    const p = currentPop();
    popBtns.forEach(function (b) { b.classList.toggle('active', b.dataset.pop === state.popKey); });
    el.popTitle.textContent = p.title;
    el.popMeta.textContent = p.meta;
    el.popNote.textContent = p.note;
    MR.setText(el.nOut, String(state.n));
    MR.updateRangeFill(el.slider);
  }

  let popStage, histStage;

  function renderNow() {
    updateUI();
    if (popStage) popStage.paint();
    if (histStage) histStage.paint();
  }

  function render() {
    updateUI();
    if (popStage) popStage.request();
    if (histStage) histStage.request();
  }

  /* ---------- batch animation ---------- */

  function stepBatch() {
    state.batchRaf = 0;
    const chunk = Math.min(6, state.pending);
    state.pending -= chunk;
    if (chunk > 0) addSamples(chunk);
    renderNow();
    if (state.pending > 0) {
      state.batchRaf = requestAnimationFrame(stepBatch);
    }
  }

  function addAnimated(k) {
    state.pending = Math.min(3000, state.pending + k);
    if (!state.batchRaf) state.batchRaf = requestAnimationFrame(stepBatch);
  }

  /* ---------- events ---------- */

  popBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.dataset.pop === state.popKey) return;
      state.popKey = btn.dataset.pop;
      updatePopCopy();
      reset(true);
    });
  });

  el.slider.addEventListener('input', function () {
    const v = parseInt(el.slider.value, 10);
    state.n = MR.clamp(isFinite(v) ? v : 12, 2, 60);
    el.nOut.textContent = String(state.n);
    MR.updateRangeFill(el.slider);
    reset(true);
  });

  el.batchBtn.addEventListener('click', function () {
    addAnimated(200);
  });

  el.oneBtn.addEventListener('click', function () {
    addSamples(1);
    renderNow();
  });

  el.clearBtn.addEventListener('click', function () {
    reset(false);
  });

  popStage = MR.setupCanvas(popCanvas, drawPop);
  histStage = MR.setupCanvas(histCanvas, drawHist);

  updatePopCopy();
  reset(true);
  popStage.paint();
  histStage.paint();
})();

/* ===== js/lab-sandbox.js ===== */
/* Lab 04 — open sandbox: drag, add and delete points while OLS refits in real time */
(function () {
  'use strict';
  const MR = window.MR;
  if (!MR) return;
  const C = MR.C;
  const F = MR.FONTS;

  const canvas = document.getElementById('sandbox-canvas');
  if (!canvas) return;

  const PRESETS = {
    class: [
      [1.2, 2.8], [2.4, 3.4], [3.1, 5.2], [4.3, 4.4], [5.0, 6.3], [5.9, 6.0],
      [7.1, 7.6], [7.8, 8.4], [8.9, 8.0]
    ],
    outlier: [
      [1.2, 2.8], [2.4, 3.4], [3.1, 5.2], [4.3, 4.4], [5.0, 6.3], [5.9, 6.0],
      [7.1, 7.6], [7.8, 8.4], [8.9, 8.0], [9.1, 1.7]
    ],
    flat: [
      [1.2, 5.6], [2.0, 4.1], [2.9, 6.3], [3.6, 4.8], [4.4, 5.7], [5.1, 5.0],
      [5.9, 6.1], [6.7, 4.4], [7.4, 5.4], [8.2, 6.0], [9.0, 4.8]
    ]
  };

  function toPoints(rows) {
    return rows.map(function (r) { return { x: r[0], y: r[1] }; });
  }
  function generateRandom() {
    const out = [];
    const n = 10;
    const slope = -0.8 + Math.random() * 1.95;
    const noise = 0.8 + Math.random() * 0.55;
    for (let i = 0; i < n; i++) {
      let x = 1.15 + (7.7 * i) / (n - 1) + (Math.random() - 0.5) * 0.55;
      x = MR.clamp(x, 0.7, 9.3);
      let y = 5.1 + slope * (x - 5) + MR.gaussian() * noise;
      y = MR.clamp(y, 0.9, 9.2);
      out.push({ x: x, y: y });
    }
    return out;
  }

  const state = {
    points: toPoints(PRESETS.class),
    stats: null,
    selected: null,
    hover: -1,
    drag: null,
    preset: 'class',
    lastEq: '',
    lastPS: ''
  };
  state.stats = MR.ols(state.points);

  const el = {
    badge: document.getElementById('sbBadge'),
    equation: document.getElementById('sbEquation'),
    pointSlope: document.getElementById('sbPointSlope'),
    n: document.getElementById('sbN'),
    center: document.getElementById('sbCenter'),
    slope: document.getElementById('sbSlope'),
    r: document.getElementById('sbR'),
    r2: document.getElementById('sbR2'),
    sse: document.getElementById('sbSSE'),
    add: document.getElementById('sbAdd'),
    del: document.getElementById('sbDelete'),
    reset: document.getElementById('sbReset')
  };
  const presetBtns = MR.$$('[data-sb-preset]', document.getElementById('labSandbox'));

  const MAX_POINTS = 24;
  const MIN_POINTS = 3;

  function geom(w, h) {
    const compact = w < 480;
    const L = compact ? 36 : 44;
    const R = compact ? 14 : 22;
    const T = compact ? 48 : 56;
    const B = compact ? 62 : 68;
    const pw = w - L - R;
    const ph = h - T - B;
    return {
      compact: compact, L: L, R: R, T: T, B: B, pw: pw, ph: ph,
      xPix: function (x) { return L + (x / 10) * pw; },
      yPix: function (y) { return T + (1 - y / 10) * ph; },
      invX: function (px) { return ((px - L) / pw) * 10; },
      invY: function (py) { return (1 - (py - T) / ph) * 10; }
    };
  }

  /* ---------- draw ---------- */

  function drawArrowHead(ctx, x, y, angle, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(size, 0);
    ctx.lineTo(-size * 0.55, -size * 0.62);
    ctx.lineTo(-size * 0.55, size * 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function draw(ctx, w, h) {
    const g = geom(w, h);
    const st = state.stats;
    const pts = state.points;
    const line = { a: st.degenerate ? st.ybar : st.a, b: st.degenerate ? 0 : st.b };
    const cx = g.xPix(st.xbar);
    const cy = g.yPix(st.ybar);

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = C.card;
    ctx.fillRect(0, 0, w, h);

    /* grid */
    ctx.save();
    for (let i = 0; i <= 10; i++) {
      const gx = Math.round(g.xPix(i)) + 0.5;
      const gy = Math.round(g.yPix(i)) + 0.5;
      ctx.beginPath();
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(20,35,31,0.07)' : 'rgba(20,35,31,0.03)';
      ctx.lineWidth = 1;
      ctx.moveTo(gx, g.T);
      ctx.lineTo(gx, g.T + g.ph);
      ctx.moveTo(g.L, gy);
      ctx.lineTo(g.L + g.pw, gy);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(20,35,31,0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(g.L, g.T);
    ctx.lineTo(g.L, g.T + g.ph);
    ctx.lineTo(g.L + g.pw, g.T + g.ph);
    ctx.stroke();

    ctx.fillStyle = C.ink4;
    ctx.font = '500 9.5px ' + F.mono;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let i = 0; i <= 10; i += 2) ctx.fillText(String(i), g.xPix(i), g.T + g.ph + 10);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let j = 0; j <= 10; j += 2) ctx.fillText(String(j), g.L - 9, g.yPix(j));
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = 'italic 12px ' + F.display;
    ctx.fillText('x', w - g.R - 8, h - 19);
    ctx.restore();

    /* plot contents, clipped */
    ctx.save();
    ctx.beginPath();
    ctx.rect(g.L, g.T, g.pw, g.ph);
    ctx.clip();

    const unitY = g.ph / 10;
    const maxSide = g.compact ? 34 : 42;
    const yScale = unitY * 0.52;

    /* squared residual blocks */
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const pred = line.a + line.b * p.x;
      const px = g.xPix(p.x);
      const py = g.yPix(p.y);
      const ly = g.yPix(pred);
      const e = p.y - pred;
      const side = Math.min(maxSide, Math.abs(e) * yScale);
      if (side > 2.4) {
        const midY = (py + ly) / 2;
        MR.roundRectPath(ctx, px + 1, midY - side / 2, side, side, Math.min(3.5, side * 0.18));
        ctx.fillStyle = 'rgba(200,146,46,0.15)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(170,116,24,0.42)';
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }
    }

    /* residual stems */
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const pred = line.a + line.b * p.x;
      const px = g.xPix(p.x);
      const py = g.yPix(p.y);
      const ly = g.yPix(pred);
      if (Math.abs(py - ly) > 0.8) {
        ctx.beginPath();
        ctx.strokeStyle = C.goldStem;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.moveTo(px, py);
        ctx.lineTo(px, ly);
        ctx.stroke();
        ctx.beginPath();
        ctx.fillStyle = C.gold;
        ctx.arc(px, ly, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* centroid guides */
    MR.dashedLine(ctx, cx, cy, g.L, cy, 'rgba(217,85,42,0.34)', 1.15, [3, 4]);
    MR.dashedLine(ctx, cx, cy, cx, g.T + g.ph, 'rgba(217,85,42,0.34)', 1.15, [3, 4]);

    /* regression line */
    const xL = g.invX(g.L - 3);
    const xR = g.invX(w - g.R + 3);
    const yL = line.a + line.b * xL;
    const yR = line.a + line.b * xR;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(20,35,31,0.06)';
    ctx.lineWidth = 10;
    ctx.moveTo(g.L - 3, g.yPix(yL));
    ctx.lineTo(w - g.R + 3, g.yPix(yR));
    ctx.stroke();
    ctx.beginPath();
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 3;
    ctx.moveTo(g.L - 3, g.yPix(yL));
    ctx.lineTo(w - g.R + 3, g.yPix(yR));
    ctx.stroke();
    ctx.restore();

    /* points */
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const px = g.xPix(p.x);
      const py = g.yPix(p.y);
      const sel = state.selected === i;
      const hov = state.hover === i;
      ctx.beginPath();
      ctx.fillStyle = sel ? 'rgba(217,85,42,0.14)' : C.tealHalo;
      ctx.arc(px, py, sel ? 13.5 : 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = C.teal;
      ctx.arc(px, py, sel ? 7.4 : 6.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = C.card;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      if (sel) {
        ctx.beginPath();
        ctx.strokeStyle = C.orange;
        ctx.lineWidth = 2;
        ctx.arc(px, py, 12.5, 0, Math.PI * 2);
        ctx.stroke();
      } else if (hov) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(217,85,42,0.5)';
        ctx.lineWidth = 1.5;
        ctx.arc(px, py, 11.5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    /* centroid pivot */
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(217,85,42,0.2)';
    ctx.lineWidth = 1.5;
    ctx.arc(cx, cy, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.fillStyle = C.card;
    ctx.arc(cx, cy, 8.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = C.orange;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.fillStyle = C.orange;
    ctx.arc(cx, cy, 3.4, 0, Math.PI * 2);
    ctx.fill();

    /* centroid label */
    ctx.font = '600 11px ' + F.sans;
    const labelText = '重心 (x̄, ȳ)';
    const tW = ctx.measureText(labelText).width + 20;
    let lx = cx + 15;
    let align = 'left';
    if (lx + tW > w - g.R - 4) { lx = cx - 15; align = 'right'; }
    let ly = cy - 29;
    if (ly - 11 < g.T + 4) ly = cy + 29;
    MR.drawPill(ctx, labelText, lx, ly, {
      align: align, bg: C.ink, color: C.card, font: '600 11px ' + F.sans, h: 23, padX: 10
    });

    /* selected point coordinate pill */
    if (state.selected != null && pts[state.selected]) {
      const p = pts[state.selected];
      const px = g.xPix(p.x);
      const py = g.yPix(p.y);
      const text = '#' + (state.selected + 1) + ' (' + MR.fmt(p.x) + ', ' + MR.fmt(p.y) + ')';
      ctx.font = '600 10.5px ' + F.mono;
      const pw = ctx.measureText(text).width + 18;
      let bx = px + 14;
      let balign = 'left';
      if (bx + pw > w - 8) { bx = px - 14; balign = 'right'; }
      let by = py - 26;
      if (by - 11 < 6) by = py + 28;
      MR.drawPill(ctx, text, bx, by, {
        align: balign, bg: C.orange, color: '#FFF9EF', font: '600 10.5px ' + F.mono, h: 22, padX: 9
      });
    }
  }

  /* ---------- UI ---------- */

  function updateChips() {
    presetBtns.forEach(function (b) {
      b.classList.toggle('active', b.dataset.sbPreset === state.preset);
    });
  }

  function centeredTex(ybar, b, xbar) {
    let s = '\\hat{y} - ' + MR.texNum(ybar) + ' = ';
    if (Math.abs(b) < 0.005) {
      s += '0';
    } else {
      s += (b > 0 ? '' : '-') + MR.texNum(Math.abs(b)) + '\\,(x ';
      s += (xbar >= 0 ? '- ' + MR.texNum(xbar) : '+ ' + MR.texNum(Math.abs(xbar))) + ')';
    }
    return s;
  }

  function updateUI() {
    const st = state.stats;
    const n = state.points.length;
    const line = { a: st.degenerate ? st.ybar : st.a, b: st.degenerate ? 0 : st.b };

    let eq;
    let ps;
    if (st.degenerate) {
      eq = '\\hat{y} = ' + MR.texNum(st.ybar) + '\\quad(\\text{斜率不唯一})';
      ps = '所有 x 相同，斜率不可唯一确定；水平线 ŷ = ȳ 仍经过重心。';
    } else {
      eq = MR.eqTex(line.a, line.b);
      ps = centeredTex(st.ybar, st.b, st.xbar);
    }
    if (eq !== state.lastEq) {
      MR.tex(el.equation, eq);
      state.lastEq = eq;
    }
    if (ps !== state.lastPS) {
      if (st.degenerate) el.pointSlope.textContent = ps;
      else MR.tex(el.pointSlope, ps);
      state.lastPS = ps;
    }

    MR.setText(el.n, String(n));
    MR.setText(el.center, '(' + MR.fmt(st.xbar) + ', ' + MR.fmt(st.ybar) + ')');
    MR.setText(el.slope, st.degenerate ? '不唯一' : MR.fmt(st.b));
    MR.setText(el.r, isFinite(st.r) ? MR.fmt(st.r) : '—');
    MR.setText(el.r2, isFinite(st.r2) && !st.degenerate ? MR.fmt(st.r2) : '—');
    MR.setText(el.sse, MR.fmt(st.sse));

    el.del.disabled = state.selected == null || n <= MIN_POINTS;
    el.add.disabled = n >= MAX_POINTS;

    let badgeText;
    let badgeCls = '';
    if (state.drag) {
      badgeText = '拖动中 · 实时重算';
      badgeCls = 'warn';
    } else if (state.selected != null) {
      badgeText = '已选中 #' + (state.selected + 1) + ' · 可拖动或删除';
      badgeCls = 'ok';
    } else if (st.degenerate) {
      badgeText = '所有 x 相同 · 斜率不唯一';
      badgeCls = 'warn';
    } else {
      badgeText = '拖动数据点试试';
    }
    MR.setBadge(el.badge, badgeText, badgeCls);
  }

  function renderNow() {
    updateUI();
    stage.paint();
  }
  function render() {
    updateUI();
    stage.request();
  }

  /* ---------- dataset operations ---------- */

  function recalc(clearCache) {
    state.stats = MR.ols(state.points);
    state.lastEq = '';
    state.lastPS = '';
    if (clearCache) { state.selected = null; state.hover = -1; state.drag = null; }
  }

  function loadPreset(key) {
    if (key === 'random') state.points = generateRandom();
    else if (PRESETS[key]) state.points = toPoints(PRESETS[key]);
    else return;
    state.preset = key;
    recalc(true);
    updateChips();
    renderNow();
  }

  function addPointAt(x, y) {
    if (state.points.length >= MAX_POINTS) return;
    state.points.push({ x: MR.clamp(x, 0.3, 9.7), y: MR.clamp(y, 0.3, 9.7) });
    state.selected = state.points.length - 1;
    state.preset = null;
    state.stats = MR.ols(state.points);
    state.lastEq = '';
    state.lastPS = '';
    updateChips();
    renderNow();
  }

  function addSmartPoint() {
    if (state.points.length >= MAX_POINTS) return;
    let best = { x: 2, y: 8 };
    let bestD = -1;
    for (let gx = 1; gx <= 9; gx++) {
      for (let gy = 1; gy <= 9; gy++) {
        let minD = 1e9;
        for (let i = 0; i < state.points.length; i++) {
          const dx = state.points[i].x - gx;
          const dy = state.points[i].y - gy;
          const d = dx * dx + dy * dy;
          if (d < minD) minD = d;
        }
        if (minD > bestD) { bestD = minD; best = { x: gx, y: gy }; }
      }
    }
    const jx = (((state.points.length * 37) % 9) - 4) * 0.035;
    const jy = (((state.points.length * 53) % 9) - 4) * 0.035;
    addPointAt(best.x + jx, best.y + jy);
  }

  function deleteSelected() {
    if (state.selected == null || state.points.length <= MIN_POINTS) return;
    state.points.splice(state.selected, 1);
    state.selected = null;
    state.hover = -1;
    state.preset = null;
    recalc(false);
    updateChips();
    renderNow();
  }

  /* ---------- interactions ---------- */

  function hitPoint(px, py, g) {
    let best = -1;
    let bestD = 18 * 18;
    for (let i = 0; i < state.points.length; i++) {
      const dx = g.xPix(state.points[i].x) - px;
      const dy = g.yPix(state.points[i].y) - py;
      const d = dx * dx + dy * dy;
      if (d <= bestD) { bestD = d; best = i; }
    }
    return best;
  }

  function pointerGeom(evt) {
    const p = MR.pointerPos(canvas, evt);
    const rect = canvas.getBoundingClientRect();
    return { p: p, g: geom(rect.width, rect.height) };
  }

  canvas.addEventListener('pointerdown', function (evt) {
    if (evt.button != null && evt.button !== 0) return;
    const pg = pointerGeom(evt);
    try { canvas.focus({ preventScroll: true }); } catch (e) { canvas.focus(); }
    const idx = hitPoint(pg.p.x, pg.p.y, pg.g);
    if (idx >= 0) {
      state.selected = idx;
      state.drag = { idx: idx, moved: false, startX: pg.p.x, startY: pg.p.y };
      try { canvas.setPointerCapture(evt.pointerId); } catch (e) {}
      canvas.classList.add('dragging');
    } else {
      state.selected = null;
      state.drag = null;
    }
    render();
  });

  canvas.addEventListener('pointermove', function (evt) {
    const pg = pointerGeom(evt);
    if (state.drag) {
      const idx = state.drag.idx;
      if (Math.abs(pg.p.x - state.drag.startX) + Math.abs(pg.p.y - state.drag.startY) > 1.2) state.drag.moved = true;
      if (state.drag.moved) {
        state.points[idx] = {
          x: MR.clamp(pg.g.invX(pg.p.x), 0.25, 9.75),
          y: MR.clamp(pg.g.invY(pg.p.y), 0.25, 9.75)
        };
        if (state.preset !== null) { state.preset = null; updateChips(); }
        state.stats = MR.ols(state.points);
        state.lastEq = '';
        state.lastPS = '';
        render();
      }
      return;
    }
    const idx = hitPoint(pg.p.x, pg.p.y, pg.g);
    canvas.style.cursor = idx >= 0 ? 'grab' : 'crosshair';
    if (idx !== state.hover) {
      state.hover = idx;
      stage.request();
    }
  });

  function endDrag(evt) {
    if (!state.drag) return;
    state.drag = null;
    canvas.classList.remove('dragging');
    try { if (evt && canvas.hasPointerCapture(evt.pointerId)) canvas.releasePointerCapture(evt.pointerId); } catch (e) {}
    render();
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', function () {
    if (!state.drag && state.hover !== -1) { state.hover = -1; stage.request(); }
  });

  canvas.addEventListener('dblclick', function (evt) {
    const pg = pointerGeom(evt);
    const p = pg.p;
    const g = pg.g;
    if (p.x < g.L || p.x > g.L + g.pw || p.y < g.T || p.y > g.T + g.ph) return;
    if (hitPoint(p.x, p.y, g) >= 0) return;
    if (state.points.length >= MAX_POINTS) return;
    addPointAt(g.invX(p.x), g.invY(p.y));
  });

  canvas.addEventListener('keydown', function (evt) {
    if (evt.key === 'Delete' || evt.key === 'Backspace') {
      if (state.selected != null && state.points.length > MIN_POINTS) {
        evt.preventDefault();
        deleteSelected();
      }
    }
  });

  el.add.addEventListener('click', addSmartPoint);
  el.del.addEventListener('click', deleteSelected);
  el.reset.addEventListener('click', function () { loadPreset('class'); });

  presetBtns.forEach(function (btn) {
    btn.addEventListener('click', function () { loadPreset(btn.dataset.sbPreset); });
  });

  const stage = MR.setupCanvas(canvas, draw);
  updateChips();
  renderNow();
})();

/* ===== js/main.js ===== */
/* Page chrome: navigation, reading progress, reveal animations, proof tabs */
(function () {
  'use strict';
  const MR = window.MR;
  if (!MR) return;
  const $ = MR.$;
  const $$ = MR.$$;

  /* ---------- header & scroll progress ---------- */
  const header = $('#siteHeader');
  const progress = $('#scrollProgress');
  let scrollTick = false;

  function onScroll() {
    scrollTick = false;
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('scrolled', y > 10);
    if (progress) {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      progress.style.width = (MR.clamp(y / max, 0, 1) * 100).toFixed(2) + '%';
    }
  }
  window.addEventListener('scroll', function () {
    if (!scrollTick) { scrollTick = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- mobile menu ---------- */
  const toggle = $('#menuToggle');
  const menu = $('#mobileMenu');
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.hidden = !open;
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (evt) {
      if (evt.target.closest('a')) setMenu(false);
    });
    document.addEventListener('click', function (evt) {
      if (!menu.hidden && !evt.target.closest('#mobileMenu') && !evt.target.closest('#menuToggle')) setMenu(false);
    });
    document.addEventListener('keydown', function (evt) {
      if (evt.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && !menu.hidden) setMenu(false);
    });
  }

  /* ---------- active nav link ---------- */
  const navLinks = $$('.main-nav a[data-nav]');
  const sections = navLinks.map(function (a) { return document.getElementById(a.dataset.nav); }).filter(Boolean);
  function setActiveNav(id) {
    navLinks.forEach(function (a) { a.classList.toggle('active', a.dataset.nav === id); });
  }
  if ('IntersectionObserver' in window && sections.length) {
    const navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
    }, { rootMargin: '-36% 0px -56% 0px', threshold: 0 });
    sections.forEach(function (s) { navIO.observe(s); });
  }

  /* ---------- reveal on scroll ---------- */
  const revealEls = $$('.reveal');
  if (MR.reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    const revealIO = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -5% 0px' });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------- proof theatre tabs ---------- */
  const tabs = $$('.proof-tab');
  const panels = $$('.proof-panel');
  function activateProof(key, moveFocus) {
    tabs.forEach(function (tab) {
      const on = tab.dataset.proof === key;
      tab.classList.toggle('active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if (on && moveFocus) tab.focus();
    });
    panels.forEach(function (panel) {
      const on = panel.id === 'proof-panel-' + key;
      panel.classList.toggle('active', on);
      if (on) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
    });
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { activateProof(tab.dataset.proof, false); });
    tab.addEventListener('keydown', function (evt) {
      let next = -1;
      if (evt.key === 'ArrowDown' || evt.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (evt.key === 'ArrowUp' || evt.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (evt.key === 'Home') next = 0;
      else if (evt.key === 'End') next = tabs.length - 1;
      if (next >= 0) {
        evt.preventDefault();
        activateProof(tabs[next].dataset.proof, true);
      }
    });
  });

  /* ---------- range fill sync (all sliders) ---------- */
  $$('input[type="range"].range').forEach(function (input) {
    MR.updateRangeFill(input);
    input.addEventListener('input', function () { MR.updateRangeFill(input); });
  });

  /* ---------- redraw canvases once webfonts are ready ---------- */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      window.dispatchEvent(new Event('resize'));
    }).catch(function () {});
  }
})();
