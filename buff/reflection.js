
/* ==========================================================================
   反射实验室 · 交互与动画
   --------------------------------------------------------------------------
   Sections:
   1. helpers
   2. geometry (axis / line / reflection)
   3. canvas helpers
   4. HeroScene            hero loop animation
   5. LabScene             draggable reflection lab
   6. case thumbnails
   7. Demo3D               rotation around an axis in 3D
   8. browser experiment + histogram
   9. scroll UI, reveal, init
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ 1. helpers */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOut = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const TAU = Math.PI * 2;
  const prefersReduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const COL = {
    ink: '#172033',
    ink2: '#3c4660',
    ink3: '#5f6980',
    muted: '#7f879b',
    indigo: '#3d4fd6',
    coral: '#e4572e',
    teal: '#0d8f82',
    amber: '#c98a12',
    grid: '#ebe6dc',
    gridAxis: '#d6d0c2',
  };

  function hexToRgba(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }
  function mixColor(c1, c2, t) {
    const p = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
    const a = p(c1), b = p(c2);
    return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`;
  }
  function fmtNum(v, digits = 3) {
    const eps = 0.5 * Math.pow(10, -digits);
    let s = (Math.abs(v) < eps ? 0 : v).toFixed(digits);
    if (s.indexOf('-') !== -1) s = s.replace('-', '−');
    return s;
  }
  function buildEquation(a, b, c) {
    const rnd = v => { const r = Math.round(v * 1000) / 1000; return Object.is(r, -0) ? 0 : r; };
    const terms = [];
    const push = (val, name) => {
      if (Math.abs(val) < 1e-9) return;
      const sign = val < 0 ? '−' : '+';
      const mag = Math.abs(val);
      const num = name ? (Math.abs(mag - 1) < 1e-9 ? '' : String(mag)) : String(mag);
      terms.push({ sign, text: num + name });
    };
    push(rnd(a), 'x'); push(rnd(b), 'y'); push(rnd(c), '');
    if (!terms.length) return '0 = 0';
    let out = (terms[0].sign === '−' ? '−' : '') + terms[0].text;
    for (let i = 1; i < terms.length; i++) out += ' ' + terms[i].sign + ' ' + terms[i].text;
    return out + ' = 0';
  }
  const SUP_MAP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function superscript(n) { return String(n).split('').map(ch => SUP_MAP[ch] || ch).join(''); }
  function sciText(x, digits = 1) {
    if (!isFinite(x) || x === 0) return '0';
    let e = Math.floor(Math.log10(Math.abs(x)));
    let s = (x / Math.pow(10, e)).toFixed(digits);
    if (parseFloat(s) >= 10) { e += 1; s = (x / Math.pow(10, e)).toFixed(digits); }
    return `${s}×10${superscript(e)}`;
  }

  /* ------------------------------------------------------------------ 2. geometry */
  // Axis through A, B. Normal is the unit vector obtained by rotating direction by -90°.
  function axisFromPoints(A, B) {
    const dx = B.x - A.x, dy = B.y - A.y;
    const len = Math.hypot(dx, dy) || 1;
    const tx = dx / len, ty = dy / len;
    const nx = ty, ny = -tx;
    return { tx, ty, nx, ny, w: -(nx * A.x + ny * A.y), theta: Math.atan2(dy, dx) };
  }
  // Line through C, D with unit normal (a, b) = (ty, -tx).
  function lineFromPoints(P, Q) {
    const dx = Q.x - P.x, dy = Q.y - P.y;
    const len = Math.hypot(dx, dy) || 1;
    const tx = dx / len, ty = dy / len;
    const a = ty, b = -tx;
    return { a, b, c: -(a * P.x + b * P.y), tx, ty };
  }
  // Line image under reflection about the (unit-normal) axis. s = 1 in the live model.
  function imageLine(line, ax) {
    const lam = 2 * (line.a * ax.nx + line.b * ax.ny);
    return {
      a: line.a - lam * ax.nx,
      b: line.b - lam * ax.ny,
      c: line.c - lam * ax.w,
      lam,
    };
  }
  function reflectPoint(x, y, ax) {
    const r = 2 * (ax.nx * x + ax.ny * y + ax.w);
    return { x: x - r * ax.nx, y: y - r * ax.ny };
  }
  function relationInfo(ax, ln, C) {
    const k = ln.a * ax.nx + ln.b * ax.ny;
    const ak = Math.abs(k);
    let rel = 'intersect';
    if (ak < 0.005) rel = 'perp';
    else if (ak > 0.9998) {
      const dist = Math.abs(ax.nx * C.x + ax.ny * C.y + ax.w);
      rel = dist < 0.012 ? 'coincident' : 'parallel';
    }
    return { rel, k };
  }

  /* ------------------------------------------------------------------ 3. canvas helpers */
  function fitCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, rect.width), h = Math.max(1, rect.height);
    const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function createView(w, h, halfW, halfH) {
    const scale = Math.max(1e-6, Math.min(w / (2 * halfW), h / (2 * halfH)));
    const cx = w / 2, cy = h / 2;
    return {
      scale, w, h,
      xHalf: w / (2 * scale),
      yHalf: h / (2 * scale),
      X: x => cx + x * scale,
      Y: y => cy - y * scale,
      wx: px => (px - cx) / scale,
      wy: py => (cy - py) / scale,
      pt: p => ({ x: cx + p.x * scale, y: cy - p.y * scale }),
    };
  }

  // Clip line p + t*d to the view rectangle. Returns the chord endpoints in world coords.
  function clipLine(p, d, xHalf, yHalf, pad = 0.25) {
    const xmin = -xHalf + pad, xmax = xHalf - pad;
    const ymin = -yHalf + pad, ymax = yHalf - pad;
    let tmin = -1e9, tmax = 1e9;
    const pass = (p0, d0, lo, hi) => {
      if (Math.abs(d0) < 1e-12) return p0 >= lo && p0 <= hi;
      let t1 = (lo - p0) / d0, t2 = (hi - p0) / d0;
      if (t1 > t2) { const t = t1; t1 = t2; t2 = t; }
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      return true;
    };
    if (!pass(p.x, d.x, xmin, xmax)) return null;
    if (!pass(p.y, d.y, ymin, ymax)) return null;
    if (tmax <= tmin) return null;
    return {
      t1: tmin, t2: tmax,
      p1: { x: p.x + d.x * tmin, y: p.y + d.y * tmin },
      p2: { x: p.x + d.x * tmax, y: p.y + d.y * tmax },
    };
  }

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawPill(ctx, text, x, y, color, opt = {}) {
    const size = opt.size || 12;
    const padX = opt.padX ?? 7, padY = opt.padY ?? 4;
    ctx.save();
    ctx.font = opt.font || `${opt.weight || 600} ${size}px "JetBrains Mono", "SFMono-Regular", Consolas, monospace`;
    const tw = ctx.measureText(text).width;
    const w = tw + padX * 2, h = size + padY * 2;
    const tr = typeof ctx.getTransform === 'function' ? ctx.getTransform() : null;
    const cw = tr && tr.a ? ctx.canvas.width / tr.a : ctx.canvas.width;
    const cx = clamp(x, w / 2 + 2, Math.max(w / 2 + 2, cw - w / 2 - 2));
    roundRect(ctx, cx - w / 2, y - h / 2, w, h, opt.radius ?? 7);
    ctx.fillStyle = opt.bg || 'rgba(255,255,255,0.93)';
    ctx.fill();
    if (opt.border !== false) {
      ctx.strokeStyle = opt.border || 'rgba(23,32,51,0.09)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, y + 0.5);
    ctx.restore();
  }

  function chordLabelPos(view, chord, frac = 0.86) {
    const x1 = view.X(chord.p1.x), y1 = view.Y(chord.p1.y);
    const x2 = view.X(chord.p2.x), y2 = view.Y(chord.p2.y);
    let dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    let px = -dy, py = dx;
    if (py > 0 || (Math.abs(py) < 0.01 && px > 0)) { px = -px; py = -py; }
    const ax = x1 + (x2 - x1) * frac, ay = y1 + (y2 - y1) * frac;
    return {
      x: clamp(ax + px * 19, 24, view.w - 24),
      y: clamp(ay + py * 19, 20, view.h - 20),
    };
  }

  function drawLineLabel(ctx, view, chord, text, color, frac = 0.86) {
    if (!chord) return;
    const pos = chordLabelPos(view, chord, frac);
    drawPill(ctx, text, pos.x, pos.y, color, {
      size: 14,
      padX: 8,
      padY: 3,
      font: 'italic 700 15px "Noto Serif SC", Georgia, serif',
      radius: 8,
    });
  }

  function drawGrid(ctx, view, opt = {}) {
    const { w, h, xHalf, yHalf } = view;
    ctx.save();
    const x0 = Math.ceil(-xHalf), x1 = Math.floor(xHalf);
    const y0 = Math.ceil(-yHalf), y1 = Math.floor(yHalf);
    ctx.lineWidth = 1;
    ctx.strokeStyle = opt.grid || COL.grid;
    ctx.beginPath();
    for (let x = x0; x <= x1; x++) {
      const sx = Math.round(view.X(x)) + 0.5;
      ctx.moveTo(sx, 0); ctx.lineTo(sx, h);
    }
    for (let y = y0; y <= y1; y++) {
      const sy = Math.round(view.Y(y)) + 0.5;
      ctx.moveTo(0, sy); ctx.lineTo(w, sy);
    }
    ctx.stroke();
    ctx.strokeStyle = opt.axis || COL.gridAxis;
    ctx.lineWidth = 1.2;
    const axX = Math.round(view.X(0)) + 0.5, axY = Math.round(view.Y(0)) + 0.5;
    ctx.beginPath();
    ctx.moveTo(0, axY); ctx.lineTo(w, axY);
    ctx.moveTo(axX, 0); ctx.lineTo(axX, h);
    ctx.stroke();
    if (opt.ticks) {
      ctx.font = '500 10px "JetBrains Mono", Consolas, monospace';
      ctx.fillStyle = '#9aa1b4';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const xmax = Math.floor(xHalf - 0.45);
      for (let x = -xmax; x <= xmax; x++) {
        if (x === 0 || Math.abs(x) % 2 !== 0) continue;
        ctx.fillText(String(x).replace('-', '−'), view.X(x), clamp(axY + 4, 2, h - 14));
      }
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      const ymax = Math.floor(yHalf - 0.45);
      for (let y = -ymax; y <= ymax; y++) {
        if (y === 0 || Math.abs(y) % 2 !== 0) continue;
        ctx.fillText(String(y).replace('-', '−'), clamp(axX - 5, 18, w - 2), view.Y(y));
      }
    }
    ctx.restore();
  }

  function strokeChord(ctx, view, chord, color, width, dash) {
    if (!chord) return;
    const a = view.pt(chord.p1), b = view.pt(chord.p2);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.restore();
  }

  function glowDot(ctx, p, color, r) {
    ctx.save();
    const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3.4);
    grd.addColorStop(0, hexToRgba(color, 0.26));
    grd.addColorStop(1, hexToRgba(color, 0));
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r * 3.4, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#fff';
    ctx.stroke();
    ctx.restore();
  }

  function watchVisibility(el, cb) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    const io = new IntersectionObserver(entries => {
      for (const en of entries) cb(en.isIntersecting);
    }, { rootMargin: '80px 0px' });
    io.observe(el);
  }

  /* ------------------------------------------------------------------ 4. HeroScene */
  class HeroScene {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = null;
      this.w = 0; this.h = 0;
      this.view = null;
      this.visible = true;
      this.geom = this.buildGeometry();
      if ('ResizeObserver' in window) new ResizeObserver(() => this.resize()).observe(canvas);
      else window.addEventListener('resize', () => this.resize());
      this.resize();
    }
    buildGeometry() {
      const A = { x: -3.6, y: -2.35 }, B = { x: 3.55, y: 2.18 };
      const ax = axisFromPoints(A, B);
      const P0 = { x: 0.0, y: 1.02 };
      const phi = -15 * Math.PI / 180;
      const dir = { x: Math.cos(phi), y: Math.sin(phi) };
      const ln = lineFromPoints(P0, { x: P0.x + dir.x, y: P0.y + dir.y });
      const img = imageLine(ln, ax);
      const n2 = img.a * img.a + img.b * img.b;
      const ptImg = { x: -img.c * img.a / n2, y: -img.c * img.b / n2 };
      return { ax, P0, dir, ln, img, ptImg, dirImg: { x: img.b, y: -img.a } };
    }
    resize() {
      const { ctx, w, h } = fitCanvas(this.canvas);
      if (w <= 1 || h <= 1) return;
      this.ctx = ctx; this.w = w; this.h = h;
      this.view = createView(w, h, 4.6, 3.75);
      this.render(performance.now());
    }
    render(now) {
      if (!this.ctx || !this.view) return;
      const ctx = this.ctx, view = this.view, g = this.geom;
      ctx.clearRect(0, 0, this.w, this.h);
      drawGrid(ctx, view, { grid: '#ede9df', axis: '#dcd6c8', ticks: false });

      const xH = view.xHalf, yH = view.yHalf;
      const cAxis = clipLine({ x: -g.ax.w * g.ax.nx, y: -g.ax.w * g.ax.ny }, { x: g.ax.tx, y: g.ax.ty }, xH, yH, 0.5);
      const cLine = clipLine(g.P0, g.dir, xH, yH, 0.5);
      const cImg = clipLine(g.ptImg, g.dirImg, xH, yH, 0.5);

      if (cAxis) {
        const a1 = view.pt(cAxis.p1), a2 = view.pt(cAxis.p2);
        ctx.save();
        ctx.strokeStyle = 'rgba(228,87,46,0.075)';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
        ctx.restore();
      }

      strokeChord(ctx, view, cImg, COL.teal, 2.6);
      strokeChord(ctx, view, cLine, COL.indigo, 2.6);
      strokeChord(ctx, view, cAxis, COL.coral, 2.3);

      drawLineLabel(ctx, view, cLine, 'l', COL.indigo, 0.88);
      drawLineLabel(ctx, view, cImg, 'l′', COL.teal, 0.3);
      drawLineLabel(ctx, view, cAxis, 'm', COL.coral, 0.84);

      const s = 3.0 * Math.sin((now / 1000) * 0.8);
      const P = { x: g.P0.x + g.dir.x * s, y: g.P0.y + g.dir.y * s };
      const Q = reflectPoint(P.x, P.y, g.ax);
      const sp = view.pt(P), sq = view.pt(Q);
      const sm = view.pt({ x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 });

      ctx.save();
      ctx.strokeStyle = 'rgba(50,60,86,0.32)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(sq.x, sq.y); ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.beginPath(); ctx.arc(sm.x, sm.y, 3.4, 0, TAU);
      ctx.fillStyle = '#fff'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = COL.coral; ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.beginPath(); ctx.arc(sq.x, sq.y, 6, 0, TAU);
      ctx.fillStyle = 'rgba(13,143,130,0.12)'; ctx.fill();
      ctx.lineWidth = 1.8; ctx.strokeStyle = 'rgba(13,143,130,0.55)'; ctx.stroke();
      ctx.restore();

      glowDot(ctx, sp, COL.indigo, 5.4);
      glowDot(ctx, sq, COL.teal, 5.4);

      if (Math.hypot(sp.x - sq.x, sp.y - sq.y) > 66) {
        drawPill(ctx, 'P', clamp(sp.x - 20, 16, this.w - 16), clamp(sp.y - 19, 14, this.h - 14), COL.indigo, { size: 11 });
        drawPill(ctx, 'P′', clamp(sq.x + 21, 16, this.w - 16), clamp(sq.y + 19, 14, this.h - 14), COL.teal, { size: 11 });
      }
    }
  }

  /* ------------------------------------------------------------------ 5. LabScene */
  const PRESETS = {
    intersect: { A: { x: -3.4, y: -1.4 }, B: { x: 3.0, y: 2.2 }, C: { x: -3.2, y: 2.2 }, D: { x: -1.0, y: 1.5 } },
    perp: { A: { x: -3.4, y: -1.4 }, B: { x: 3.0, y: 2.2 }, C: { x: 1.3, y: -1.8 }, D: { x: 0.221, y: 0.118 } },
    parallel: { A: { x: -3.4, y: -1.4 }, B: { x: 3.0, y: 2.2 }, C: { x: -2.6, y: -0.2 }, D: { x: -0.508, y: 0.977 } },
    coincident: { A: { x: -3.4, y: -1.4 }, B: { x: 3.0, y: 2.2 }, C: { x: -2.2, y: -0.725 }, D: { x: 1.6, y: 1.4125 } },
    origin: { A: { x: -3.0, y: -1.5 }, B: { x: 3.0, y: 1.5 }, C: { x: -3.0, y: 2.0 }, D: { x: 1.0, y: 1.0 } },
  };
  const REL_TEXT = {
    intersect: '一般相交',
    perp: '垂直 · l′ = l',
    parallel: '平行 · 等距翻折',
    coincident: '重合 · l′ = l',
  };
  function cloneState(p) {
    return { A: { ...p.A }, B: { ...p.B }, C: { ...p.C }, D: { ...p.D } };
  }
  function makeMatrix(el) {
    if (!el) return [];
    el.innerHTML = '<span class="bracket"></span><div class="matrix-grid">' + '<span></span>'.repeat(9) + '</div><span class="bracket"></span>';
    return Array.from(el.querySelectorAll('.matrix-grid span'));
  }

  class LabScene {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = null;
      this.w = 0; this.h = 0;
      this.view = null;
      this.state = cloneState(PRESETS.intersect);
      this.handles = ['A', 'B', 'C', 'D'];
      this.drag = null;
      this.hover = null;
      this.move = null;
      this.flip = { active: false, t: 0, start: 0, dur: 2700 };
      this.dirty = true;

      this.out = {
        badge: $('#relationBadge'),
        eqL: $('#eqL'), eqM: $('#eqM'), eqLp: $('#eqLp'),
        lambda: $('#lambdaVal'),
        vecL: $('#vecL'), vecM: $('#vecM'), vecLp: $('#vecLp'),
      };
      this.matR = makeMatrix($('#matR'));
      this.matRT = makeMatrix($('#matRT'));

      this.bind();
      if ('ResizeObserver' in window) new ResizeObserver(() => this.resize()).observe(canvas);
      else window.addEventListener('resize', () => this.resize());
      this.applyPreset('intersect', false);
      this.resize();
    }

    geom() {
      const ax = axisFromPoints(this.state.A, this.state.B);
      const ln = lineFromPoints(this.state.C, this.state.D);
      const img = imageLine(ln, ax);
      return { ax, ln, img };
    }

    refresh() {
      this.updatePanel();
      this.dirty = true;
    }

    updatePanel() {
      const { ax, ln, img } = this.geom();
      const u = ax.nx, v = ax.ny, w = ax.w;
      const { rel } = relationInfo(ax, ln, this.state.C);

      this.out.badge.dataset.rel = rel;
      this.out.badge.textContent = REL_TEXT[rel];

      this.out.eqL.textContent = buildEquation(ln.a, ln.b, ln.c);
      this.out.eqM.textContent = buildEquation(u, v, w);
      this.out.eqLp.textContent = buildEquation(img.a, img.b, img.c);
      this.out.lambda.textContent = fmtNum(img.lam, 3);

      this.out.vecL.textContent = `${fmtNum(ln.a)}, ${fmtNum(ln.b)}, ${fmtNum(ln.c)}`;
      this.out.vecM.textContent = `${fmtNum(u)}, ${fmtNum(v)}, ${fmtNum(w)}`;
      this.out.vecLp.textContent = `${fmtNum(img.a)}, ${fmtNum(img.b)}, ${fmtNum(img.c)}`;

      // axis coefficients are unit-normalized in the live panel, so s = 1:
      // R = I - 2 m0 mᵀ,  Rᵀ = I - 2 m m0ᵀ
      const Rv = [
        1 - 2 * u * u, -2 * u * v, -2 * u * w,
        -2 * u * v, 1 - 2 * v * v, -2 * v * w,
        0, 0, 1,
      ];
      const RTv = [
        1 - 2 * u * u, -2 * u * v, 0,
        -2 * u * v, 1 - 2 * v * v, 0,
        -2 * u * w, -2 * v * w, 1,
      ];
      for (let i = 0; i < 9; i++) {
        if (this.matR[i]) this.matR[i].textContent = fmtNum(Rv[i], 2);
        if (this.matRT[i]) this.matRT[i].textContent = fmtNum(RTv[i], 2);
      }
    }

    applyPreset(name, animate = true) {
      const p = PRESETS[name];
      if (!p) return;
      $$('.preset-group .chip-btn').forEach(btn => {
        const on = btn.dataset.preset === name;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      this.flip.active = false;
      this.flip.t = 0;
      const target = cloneState(p);
      if (!animate || prefersReduced) {
        this.state = target;
        this.move = null;
        this.refresh();
        return;
      }
      this.move = { from: cloneState(this.state), to: target, start: performance.now(), dur: 760 };
    }

    playFlip() {
      const f = this.flip;
      f.active = !prefersReduced;
      f.t = prefersReduced ? 1 : 0;
      f.start = performance.now();
      this.dirty = true;
      this.updatePanel();
    }

    resize() {
      const { ctx, w, h } = fitCanvas(this.canvas);
      if (w <= 1 || h <= 1) return;
      this.ctx = ctx; this.w = w; this.h = h;
      this.view = createView(w, h, w < 540 ? 5.8 : 6.85, 4.9);
      this.dirty = true;
    }

    localPos(e) {
      const r = this.canvas.getBoundingClientRect();
      return { px: e.clientX - r.left, py: e.clientY - r.top };
    }
    pick(px, py) {
      if (!this.view) return null;
      let best = null, bestD = 28;
      for (const h of this.handles) {
        const p = this.state[h];
        const d = Math.hypot(px - this.view.X(p.x), py - this.view.Y(p.y));
        if (d < bestD) { bestD = d; best = h; }
      }
      return best;
    }
    bind() {
      const c = this.canvas;
      c.addEventListener('pointerdown', e => {
        const { px, py } = this.localPos(e);
        const h = this.pick(px, py);
        if (!h) return;
        e.preventDefault();
        this.move = null;
        this.drag = h;
        this.flip.active = false;
        this.flip.t = 0;
        $$('.preset-group .chip-btn').forEach(btn => {
          btn.classList.remove('is-active');
          btn.setAttribute('aria-pressed', 'false');
        });
        try { c.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
        c.style.cursor = 'grabbing';
        this.refresh();
      });
      c.addEventListener('pointermove', e => {
        const { px, py } = this.localPos(e);
        if (this.drag) {
          const h = this.drag;
          const p = this.state[h];
          const partner = h === 'A' ? 'B' : h === 'B' ? 'A' : h === 'C' ? 'D' : 'C';
          const q = this.state[partner];
          const wx = clamp(this.view.wx(px), -this.view.xHalf + 0.45, this.view.xHalf - 0.45);
          const wy = clamp(this.view.wy(py), -this.view.yHalf + 0.45, this.view.yHalf - 0.45);
          if (Math.hypot(wx - q.x, wy - q.y) >= 0.55) {
            p.x = wx; p.y = wy;
            this.refresh();
          }
        } else {
          const h = this.pick(px, py);
          if (h !== this.hover) {
            this.hover = h;
            c.style.cursor = h ? 'grab' : 'default';
            this.dirty = true;
          }
        }
      });
      const end = e => {
        if (!this.drag) return;
        this.drag = null;
        try { c.releasePointerCapture(e.pointerId); } catch (err) { /* noop */ }
        const { px, py } = this.localPos(e);
        c.style.cursor = this.pick(px, py) ? 'grab' : 'default';
        this.refresh();
      };
      c.addEventListener('pointerup', end);
      c.addEventListener('pointercancel', end);
      c.addEventListener('pointerleave', () => {
        if (!this.drag && this.hover) { this.hover = null; this.dirty = true; }
      });
    }

    frame(now) {
      if (!this.ctx) return;
      if (this.move) {
        const m = this.move;
        const raw = clamp((now - m.start) / m.dur, 0, 1);
        const t = easeInOut(raw);
        for (const h of this.handles) {
          this.state[h].x = lerp(m.from[h].x, m.to[h].x, t);
          this.state[h].y = lerp(m.from[h].y, m.to[h].y, t);
        }
        this.updatePanel();
        this.dirty = true;
        if (raw >= 1) {
          this.state = cloneState(m.to);
          this.move = null;
        }
      }
      if (this.flip.active) {
        const f = this.flip;
        f.t = clamp((now - f.start) / f.dur, 0, 1);
        this.dirty = true;
        if (f.t >= 1) f.active = false;
      }
      if (this.dirty) {
        this.dirty = false;
        this.render(now);
      }
    }

    render(now) {
      if (!this.ctx || !this.view) return;
      const ctx = this.ctx, view = this.view, st = this.state;
      const { ax, ln, img } = this.geom();
      const { rel } = relationInfo(ax, ln, st.C);
      const xH = view.xHalf, yH = view.yHalf;

      ctx.clearRect(0, 0, this.w, this.h);
      drawGrid(ctx, view, { ticks: true });

      const cAxis = clipLine({ x: -ax.w * ax.nx, y: -ax.w * ax.ny }, { x: ax.tx, y: ax.ty }, xH, yH, 0.35);
      const cLine = clipLine(st.C, { x: ln.tx, y: ln.ty }, xH, yH, 0.35);
      const n2 = img.a * img.a + img.b * img.b;
      const pImg = { x: -img.c * img.a / n2, y: -img.c * img.b / n2 };
      const cImg = clipLine(pImg, { x: img.b, y: -img.a }, xH, yH, 0.35);

      // soft mirror band along the axis
      if (cAxis) {
        const a1 = view.pt(cAxis.p1), a2 = view.pt(cAxis.p2);
        ctx.save();
        ctx.strokeStyle = 'rgba(228,87,46,0.07)';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
        ctx.restore();
      }

      // image line (halo when it coincides with the original line)
      if (rel === 'perp' || rel === 'coincident') {
        ctx.save();
        ctx.globalAlpha = 0.4;
        strokeChord(ctx, view, cImg, COL.teal, 8);
        ctx.restore();
      }
      strokeChord(ctx, view, cImg, COL.teal, 2.6);
      strokeChord(ctx, view, cLine, COL.indigo, 2.4);
      strokeChord(ctx, view, cAxis, COL.coral, 2.3);

      if (rel === 'perp' || rel === 'coincident') {
        // lines coincide: one combined label avoids overprinting two pills
        drawLineLabel(ctx, view, cLine, 'l = l′', COL.indigo, 0.7);
        drawLineLabel(ctx, view, cAxis, 'm', COL.coral, 0.86);
      } else {
        drawLineLabel(ctx, view, cLine, 'l', COL.indigo, 0.88);
        drawLineLabel(ctx, view, cImg, 'l′', COL.teal, 0.86);
        drawLineLabel(ctx, view, cAxis, 'm', COL.coral, 0.83);
      }

      // sample pairs on l, their reflections and the flip animation
      const sampleChord = clipLine(st.C, { x: ln.tx, y: ln.ty }, xH, yH, 0.72) || cLine;
      if (sampleChord) {
        const fracs = [0.1, 0.3, 0.5, 0.7, 0.9];
        const n = fracs.length;
        const T = this.flip.t;
        const stagger = 0.07;
        const span = 1 + stagger * (n - 1);
        for (let i = 0; i < n; i++) {
          const fr = fracs[i];
          const P = {
            x: lerp(sampleChord.p1.x, sampleChord.p2.x, fr),
            y: lerp(sampleChord.p1.y, sampleChord.p2.y, fr),
          };
          const Q = reflectPoint(P.x, P.y, ax);
          // keep the picture tidy: skip samples whose image falls outside the view
          if (Math.abs(Q.x) > xH - 0.12 || Math.abs(Q.y) > yH - 0.12) continue;
          const M = { x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 };
          const local = easeInOut(clamp(T * span - stagger * i, 0, 1));
          const CUR = { x: lerp(P.x, Q.x, local), y: lerp(P.y, Q.y, local) };
          const sp = view.pt(P), sq = view.pt(Q), sm = view.pt(M), sc = view.pt(CUR);

          // dashed perpendicular connector
          ctx.save();
          ctx.strokeStyle = 'rgba(60,70,96,0.30)';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([4.5, 4.5]);
          ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(sq.x, sq.y); ctx.stroke();
          ctx.restore();

          // midpoint on axis (small filled dot to stay distinct from draggable handles)
          ctx.save();
          ctx.beginPath(); ctx.arc(sm.x, sm.y, 2.5, 0, TAU);
          ctx.fillStyle = COL.coral; ctx.fill();
          ctx.lineWidth = 1.4; ctx.strokeStyle = '#fff'; ctx.stroke();
          ctx.restore();

          // image ghost ring
          ctx.save();
          ctx.beginPath(); ctx.arc(sq.x, sq.y, 4.2, 0, TAU);
          ctx.fillStyle = 'rgba(13,143,130,0.14)'; ctx.fill();
          ctx.lineWidth = 1.6; ctx.strokeStyle = COL.teal; ctx.stroke();
          ctx.restore();

          // original sample point
          ctx.save();
          ctx.globalAlpha = local > 0.02 ? 0.32 : 1;
          ctx.beginPath(); ctx.arc(sp.x, sp.y, 3.4, 0, TAU);
          ctx.fillStyle = COL.indigo; ctx.fill();
          ctx.restore();

          // travelling dot
          if (local > 0.001) {
            glowDot(ctx, sc, mixColor(COL.indigo, COL.teal, local), 5);
          }
        }
      }

      // handles
      const defs = [
        { h: 'A', color: COL.coral }, { h: 'B', color: COL.coral },
        { h: 'C', color: COL.indigo }, { h: 'D', color: COL.indigo },
      ];
      for (const d of defs) {
        const p = st[d.h];
        const sx = view.X(p.x), sy = view.Y(p.y);
        const active = this.hover === d.h || this.drag === d.h;
        const r = active ? 9.4 : 8;
        ctx.save();
        if (active) {
          ctx.beginPath(); ctx.arc(sx, sy, r + 6, 0, TAU);
          ctx.fillStyle = hexToRgba(d.color, 0.14); ctx.fill();
        }
        ctx.shadowColor = 'rgba(23,32,51,0.26)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 3;
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, TAU);
        ctx.fillStyle = '#fff'; ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        ctx.lineWidth = 3; ctx.strokeStyle = d.color; ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.font = '700 11px "JetBrains Mono", Consolas, monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = 'rgba(251,250,246,0.96)';
        ctx.strokeText(d.h, sx + 13, sy - 13);
        ctx.fillStyle = d.color;
        ctx.fillText(d.h, sx + 13, sy - 13);
        ctx.restore();
      }
    }
  }

  /* ------------------------------------------------------------------ 6. case thumbnails */
  function drawCaseThumb(canvas, name) {
    const p = PRESETS[name];
    if (!p || !canvas) return;
    const { ctx, w, h } = fitCanvas(canvas);
    if (w <= 1 || h <= 1) return;
    const view = createView(w, h, 4.6, 2.9);
    ctx.clearRect(0, 0, w, h);

    const ax = axisFromPoints(p.A, p.B);
    const ln = lineFromPoints(p.C, p.D);
    const img = imageLine(ln, ax);
    const { rel } = relationInfo(ax, ln, p.C);

    const cAxis = clipLine({ x: -ax.w * ax.nx, y: -ax.w * ax.ny }, { x: ax.tx, y: ax.ty }, view.xHalf, view.yHalf, 0.3);
    const cLine = clipLine(p.C, { x: ln.tx, y: ln.ty }, view.xHalf, view.yHalf, 0.3);
    const n2 = img.a * img.a + img.b * img.b;
    const pImg = { x: -img.c * img.a / n2, y: -img.c * img.b / n2 };
    const cImg = clipLine(pImg, { x: img.b, y: -img.a }, view.xHalf, view.yHalf, 0.3);

    const axA = view.pt({ x: -ax.w * ax.nx, y: -ax.w * ax.ny });
    const axB = view.pt({ x: -ax.w * ax.nx + ax.tx, y: -ax.w * ax.ny + ax.ty });
    ctx.save();
    ctx.strokeStyle = 'rgba(228,87,46,0.07)';
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(axA.x, axA.y); ctx.lineTo(axB.x, axB.y); ctx.stroke();
    ctx.restore();

    if (rel === 'perp' || rel === 'coincident') {
      ctx.save();
      ctx.globalAlpha = 0.42;
      strokeChord(ctx, view, cImg, COL.teal, 8);
      ctx.restore();
    } else {
      strokeChord(ctx, view, cImg, COL.teal, 2.4);
    }
    strokeChord(ctx, view, cLine, COL.indigo, 2.3);
    strokeChord(ctx, view, cAxis, COL.coral, 2.1);
  }

  /* ------------------------------------------------------------------ 7. Demo3D */
  class Demo3D {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = null;
      this.w = 0; this.h = 0;
      this.visible = true;
      this.geom = this.build();
      if ('ResizeObserver' in window) new ResizeObserver(() => this.resize()).observe(canvas);
      else window.addEventListener('resize', () => this.resize());
      this.resize();
    }
    build() {
      const P0 = { x: 1.55, y: 0.2, z: 0 };
      let d = { x: 0.55, y: 0.18, z: 0.82 };
      const dl = Math.hypot(d.x, d.y, d.z) || 1;
      d = { x: d.x / dl, y: d.y / dl, z: d.z / dl };
      return { P0, d, axisTop: 2.3, axisBot: -2.3 };
    }
    resize() {
      const { ctx, w, h } = fitCanvas(this.canvas);
      if (w <= 1 || h <= 1) return;
      this.ctx = ctx; this.w = w; this.h = h;
      this.render(performance.now());
    }
    project(p) {
      const sc = Math.min(this.w / 6.3, this.h / 6.9) * 1.03;
      const ix = (p.x - p.y) * 0.866;
      const iy = (p.x + p.y) * 0.36 - p.z * 0.9;
      return { x: this.w * 0.5 + ix * sc, y: this.h * 0.52 + iy * sc };
    }
    rotZ(p, th) {
      const c = Math.cos(th), s = Math.sin(th);
      return { x: p.x * c - p.y * s, y: p.x * s + p.y * c, z: p.z };
    }
    render(now) {
      if (!this.ctx) return;
      const ctx = this.ctx, w = this.w, h = this.h, g = this.geom;
      let theta;
      if (prefersReduced) theta = Math.PI;
      else {
        const u = ((now / 1000) / 8.6) % 1;
        theta = Math.PI * (0.5 - 0.5 * Math.cos(TAU * u));
      }
      ctx.clearRect(0, 0, w, h);

      const P0 = g.P0, r0 = Math.hypot(P0.x, P0.y);

      // orbit of P0 around the axis (dashed)
      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(23,32,51,0.14)';
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = TAU * i / 72;
        const p = this.project({ x: r0 * Math.cos(a), y: r0 * Math.sin(a), z: 0 });
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.restore();

      // rotation axis (z axis)
      const aTop = this.project({ x: 0, y: 0, z: g.axisTop });
      const aBot = this.project({ x: 0, y: 0, z: g.axisBot });
      ctx.save();
      ctx.strokeStyle = COL.coral;
      ctx.lineWidth = 2.3;
      ctx.lineCap = 'round';
      ctx.setLineDash([8, 7]);
      ctx.beginPath(); ctx.moveTo(aTop.x, aTop.y); ctx.lineTo(aBot.x, aBot.y); ctx.stroke();
      ctx.restore();

      // original line ℓ
      const e1 = { x: P0.x + g.d.x * 1.85, y: P0.y + g.d.y * 1.85, z: P0.z + g.d.z * 1.85 };
      const e2 = { x: P0.x - g.d.x * 1.85, y: P0.y - g.d.y * 1.85, z: P0.z - g.d.z * 1.85 };
      const o1 = this.project(e1), o2 = this.project(e2);
      ctx.save();
      ctx.strokeStyle = 'rgba(61,79,214,0.62)';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(o1.x, o1.y); ctx.lineTo(o2.x, o2.y); ctx.stroke();
      ctx.restore();

      // swept arc of P0 from 0 to theta
      ctx.save();
      ctx.strokeStyle = 'rgba(201,138,18,0.9)';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const steps = Math.max(2, Math.ceil(Math.abs(theta) / (Math.PI / 44)));
      for (let i = 0; i <= steps; i++) {
        const a = theta * i / steps;
        const p = this.project({ x: r0 * Math.cos(a), y: r0 * Math.sin(a), z: 0 });
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.restore();

      // moving line S(θ)ℓ
      const m1 = this.project(this.rotZ(e1, theta));
      const m2 = this.project(this.rotZ(e2, theta));
      ctx.save();
      ctx.strokeStyle = COL.teal;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.shadowColor = 'rgba(13,143,130,0.3)';
      ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(m1.x, m1.y); ctx.lineTo(m2.x, m2.y); ctx.stroke();
      ctx.restore();

      // points P0 and its rotating image
      glowDot(ctx, this.project(P0), COL.indigo, 5);
      glowDot(ctx, this.project(this.rotZ(P0, theta)), COL.teal, 5.2);

      // readout
      ctx.save();
      ctx.font = '600 12px "JetBrains Mono", Consolas, monospace';
      ctx.fillStyle = '#5f6980';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(`θ = ${(theta / Math.PI).toFixed(2)} π`, 12, 12);
      ctx.restore();
      drawPill(ctx, '轴', aTop.x + 26, aTop.y + 2, COL.coral, { size: 11 });
    }
  }

  /* ------------------------------------------------------------------ 8. browser experiment */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function runExperiment(seed) {
    const rand = mulberry32(seed);
    const rr = (lo, hi) => lo + (hi - lo) * rand();
    const N = 5000, S = 4;
    const LOG_LO = -17, LOG_HI = -12, BIN_W = 0.5;
    const BINS = Math.round((LOG_HI - LOG_LO) / BIN_W);
    const bins = new Array(BINS).fill(0);
    let maxResid = 0, maxInv = 0, maxDist = 0, maxPerp = 0, maxTwice = 0;

    for (let it = 0; it < N; it++) {
      let a = rr(-3, 3), b = rr(-3, 3);
      const c = rr(-5, 5);
      if (Math.hypot(a, b) < 0.35) a += 1.2;
      let u = rr(-3, 3), v = rr(-3, 3);
      const w = rr(-5, 5);
      if (Math.hypot(u, v) < 0.35) v += 1.2;

      const s = u * u + v * v;
      const k = 2 * (a * u + b * v) / s;
      const L2 = [a - k * u, b - k * v, c - k * w];
      const n2 = Math.hypot(L2[0], L2[1]);
      const n1 = Math.hypot(a, b);
      const rootS = Math.sqrt(s);
      let caseMax = 0;

      for (let j = 0; j < S; j++) {
        const tt = rr(-10, 10);
        let px, py;
        if (Math.abs(b) >= Math.abs(a)) { px = tt; py = -(a * tt + c) / b; }
        else { py = tt; px = -(b * tt + c) / a; }

        const r = 2 * (u * px + v * py + w) / s;
        const qx = px - r * u, qy = py - r * v;

        const resid = Math.abs(L2[0] * qx + L2[1] * qy + L2[2]) / n2;
        caseMax = Math.max(caseMax, resid);
        maxResid = Math.max(maxResid, resid);

        const r2 = 2 * (u * qx + v * qy + w) / s;
        const rx = qx - r2 * u, ry = qy - r2 * v;
        maxInv = Math.max(maxInv, Math.hypot(rx - px, ry - py));

        const d1 = Math.abs(u * px + v * py + w) / rootS;
        const d2 = Math.abs(u * qx + v * qy + w) / rootS;
        maxDist = Math.max(maxDist, Math.abs(d1 - d2));

        const dx = qx - px, dy = qy - py, len = Math.hypot(dx, dy);
        if (len > 1e-9) {
          maxPerp = Math.max(maxPerp, Math.abs(dx * v - dy * u) / (len * rootS));
        }

        const k2 = 2 * (L2[0] * u + L2[1] * v) / s;
        const L3 = [L2[0] - k2 * u, L2[1] - k2 * v, L2[2] - k2 * w];
        const n3 = Math.hypot(L3[0], L3[1]);
        const c1 = [a / n1, b / n1, c / n1];
        const c3 = [L3[0] / n3, L3[1] / n3, L3[2] / n3];
        const sgn = (c1[0] * c3[0] + c1[1] * c3[1]) < 0 ? -1 : 1;
        maxTwice = Math.max(
          maxTwice,
          Math.abs(c1[0] - sgn * c3[0]),
          Math.abs(c1[1] - sgn * c3[1]),
          Math.abs(c1[2] - sgn * c3[2])
        );
      }

      const logv = clamp(Math.log10(Math.max(caseMax, 1e-18)), LOG_LO, LOG_HI - 1e-9);
      const bi = clamp(Math.floor((logv - LOG_LO) / BIN_W), 0, BINS - 1);
      bins[bi] += 1;
    }
    return { N, S, maxResid, maxInv, maxDist, maxPerp, maxTwice, bins, LOG_LO, LOG_HI, BIN_W };
  }

  function drawHistogram(canvas, data) {
    if (!canvas || !data) return;
    const { ctx, w, h } = fitCanvas(canvas);
    if (w <= 1 || h <= 1) return;
    ctx.clearRect(0, 0, w, h);

    const bins = data.bins;
    const padL = 36, padR = 12, padT = 14, padB = 42;
    const plotW = Math.max(10, w - padL - padR);
    const plotH = Math.max(10, h - padT - padB);
    const rawMax = Math.max(1, ...bins);
    const half = rawMax / 2;
    const pow = Math.pow(10, Math.floor(Math.log10(Math.max(1, half))));
    const f = half / pow;
    const niceF = f <= 1 ? 1 : f <= 1.5 ? 1.5 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 3 ? 3 : f <= 4 ? 4 : f <= 5 ? 5 : f <= 8 ? 8 : 10;
    const mid = niceF * pow;
    const top = mid * 2;

    ctx.save();
    ctx.font = '500 10px "JetBrains Mono", Consolas, monospace';
    ctx.fillStyle = 'rgba(178,188,210,0.78)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 2; i++) {
      const y = Math.round(padT + plotH * (1 - i / 2)) + 0.5;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
      ctx.fillText(String(Math.round(top * i / 2)), padL - 7, y);
    }

    const bw = plotW / bins.length;
    const gap = Math.min(8, bw * 0.28);
    const grad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
    grad.addColorStop(0, '#84a0ff');
    grad.addColorStop(1, 'rgba(84,108,232,0.35)');
    for (let i = 0; i < bins.length; i++) {
      const bh = (bins[i] / top) * plotH;
      if (bh < 0.5) continue;
      const x = padL + i * bw + gap / 2;
      const bwidth = Math.max(2, bw - gap);
      ctx.fillStyle = grad;
      roundRect(ctx, x, padT + plotH - bh, bwidth, bh, Math.min(5, bwidth / 2));
      ctx.fill();
    }

    // x ticks: 10^-16 ... 10^-12
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = 'rgba(178,188,210,0.82)';
    for (let v = -16; v <= -12; v++) {
      const x = padL + ((v - data.LOG_LO) / (data.LOG_HI - data.LOG_LO)) * plotW;
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath(); ctx.moveTo(x, padT + plotH); ctx.lineTo(x, padT + plotH + 4); ctx.stroke();
      ctx.fillText('10' + superscript(v), x, padT + plotH + 8);
    }
    ctx.fillStyle = 'rgba(160,172,198,0.72)';
    ctx.textAlign = 'left';
    ctx.fillText('每组取最大残差 · log₁₀ 刻度', padL, padT + plotH + 25);
    ctx.restore();
  }

  function initVerification() {
    const canvas = $('#histCanvas');
    const rerun = $('#rerunBtn');
    let lastData = runExperiment(20260101);
    const apply = data => {
      lastData = data;
      const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
      set('statCases', '5 000');
      set('statPts', '20 000');
      set('statMaxRes', sciText(data.maxResid, 1));
      set('mInv', sciText(data.maxInv, 1));
      set('mDist', sciText(data.maxDist, 1));
      set('mPerp', sciText(data.maxPerp, 1));
      set('mTwice', sciText(data.maxTwice, 1));
      drawHistogram(canvas, data);
    };
    apply(lastData);
    if (rerun) {
      let runs = 0;
      rerun.addEventListener('click', () => {
        runs += 1;
        rerun.disabled = true;
        rerun.textContent = '运行中…';
        requestAnimationFrame(() => setTimeout(() => {
          try {
            const seed = (((Date.now() & 0x7fffffff) ^ (runs * 2654435761)) >>> 0);
            apply(runExperiment(seed));
          } catch (err) {
            console.error('experiment failed', err);
          }
          rerun.disabled = false;
          rerun.textContent = '已重跑 ✓';
          setTimeout(() => { rerun.textContent = '重新运行随机实验'; }, 1500);
        }, 30));
      });
    }
    return { redraw: () => drawHistogram(canvas, lastData) };
  }

  /* ------------------------------------------------------------------ 9. scroll UI / reveal / init */
  function setupReveal() {
    $$('.stagger').forEach(group => {
      Array.from(group.children).forEach((child, i) => {
        child.classList.add('reveal');
        child.style.setProperty('--d', `${Math.min(i, 7) * 70}ms`);
      });
    });
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window) || prefersReduced) {
      els.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      for (const en of entries) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    els.forEach(el => io.observe(el));
  }

  function renderMath() {
    if (typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
        ],
        throwOnError: false,
        strict: 'ignore',
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'option'],
      });
    } catch (err) {
      console.error('KaTeX render failed', err);
    }
  }

  function setupScrollUI() {
    const header = $('#siteHeader');
    const bar = $('#scrollProgress');
    const navLinks = $$('.nav a');
    const sectionIds = ['problem', 'model', 'lab', 'proof', 'cases', 'verify', 'extend'];
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
    const railItems = $$('.rail-item');
    const proofCards = $$('.proof-card');
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? clamp(y / max, 0, 1) : 0;
      if (bar) bar.style.transform = `scaleX(${p})`;
      if (header) header.classList.toggle('is-scrolled', y > 12);

      let current = '';
      const probe = y + 150;
      for (const sec of sections) {
        const top = sec.getBoundingClientRect().top + y;
        if (top <= probe) current = sec.id;
      }
      navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + current));

      if (railItems.length && proofCards.length) {
        let activeId = proofCards[0].id;
        for (const card of proofCards) {
          if (card.getBoundingClientRect().top <= y + 190) activeId = card.id;
        }
        railItems.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + activeId));
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  function init() {
    try { setupReveal(); } catch (err) { console.error(err); }
    renderMath();
    try { setupScrollUI(); } catch (err) { console.error(err); }

    let hero = null, lab = null, demo3d = null, verifyState = null;

    const heroCanvas = $('#heroCanvas');
    if (heroCanvas) {
      try {
        hero = new HeroScene(heroCanvas);
        watchVisibility(heroCanvas, v => {
          hero.visible = v;
          if (v) hero.render(performance.now());
        });
      } catch (err) { console.error(err); }
    }

    const labCanvas = $('#labCanvas');
    if (labCanvas) {
      try {
        lab = new LabScene(labCanvas);
        $$('.preset-group .chip-btn').forEach(btn => {
          btn.addEventListener('click', () => lab.applyPreset(btn.dataset.preset, true));
        });
        const playBtn = $('#playFlip');
        if (playBtn) playBtn.addEventListener('click', () => lab.playFlip());
        const resetBtn = $('#resetLab');
        if (resetBtn) resetBtn.addEventListener('click', () => lab.applyPreset('intersect', true));
        $$('[data-goto-preset]').forEach(btn => {
          btn.addEventListener('click', () => {
            const name = btn.dataset.gotoPreset;
            lab.applyPreset(name, true);
            const target = document.getElementById('lab');
            if (target) target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
          });
        });
      } catch (err) { console.error(err); }
    }

    try {
      $$('.case-canvas').forEach(c => {
        const draw = () => drawCaseThumb(c, c.dataset.case);
        draw();
        if ('ResizeObserver' in window) {
          let raf = 0;
          new ResizeObserver(() => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(draw);
          }).observe(c);
        }
      });
    } catch (err) { console.error(err); }

    try { verifyState = initVerification(); } catch (err) { console.error(err); }

    const demoCanvas = $('#demo3d');
    if (demoCanvas) {
      try {
        demo3d = new Demo3D(demoCanvas);
        watchVisibility(demoCanvas, v => {
          demo3d.visible = v;
          if (v) demo3d.render(performance.now());
        });
      } catch (err) { console.error(err); }
    }

    window.addEventListener('load', () => {
      try {
        if (hero) hero.resize();
        if (lab) { lab.resize(); lab.refresh(); }
        if (demo3d) demo3d.resize();
        if (verifyState) verifyState.redraw();
        $$('.case-canvas').forEach(c => drawCaseThumb(c, c.dataset.case));
      } catch (err) { console.error(err); }
    });

    function tick(now) {
      if (hero && hero.visible) hero.render(now);
      if (lab) lab.frame(now);
      if (demo3d && demo3d.visible && !prefersReduced) demo3d.render(now);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    // Handy for debugging / automated checks
    window.__reflectionLab = {
      get lab() { return lab; },
      get hero() { return hero; },
      get demo3d() { return demo3d; },
      runExperiment,
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

