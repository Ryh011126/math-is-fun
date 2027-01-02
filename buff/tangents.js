(() => {
  'use strict';

  /* ======================================================================
     基础工具
     ====================================================================== */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOut = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const round1 = v => Math.round((v + Number.EPSILON) * 10) / 10;
  const fmt1 = v => (Math.abs(v) < 0.0005 ? 0 : v).toFixed(1);
  const fmt2 = v => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2);
  const fmtAngle = rad => ((rad * 180) / Math.PI).toFixed(1);
  const nowMs = () => performance.now();
  const reduceMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const C = {
    paper: '#fbf8f0',
    ink: '#17252d',
    inkSoft: '#44565e',
    muted: '#758388',
    blue: '#1d5c86',
    red: '#c8452c',
    redDeep: '#a32f19',
    green: '#1b735c',
    greenDeep: '#145c49',
    gold: '#b07a1f',
    goldDeep: '#7c5412',
    white: '#fffaf0',
  };
  const HALO = 'rgba(251,248,240,0.94)';
  const SANS = '"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif';
  const MATH = '"Cambria Math","STIX Two Text","Times New Roman",serif';
  const MONO = '"JetBrains Mono","Cascadia Code",Consolas,monospace';

  function rgba(hex, a) {
    const h = hex.replace('#', '');
    const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    const n = parseInt(full, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }

  /* ======================================================================
     Canvas 基础设施
     ====================================================================== */
  const layerMap = new WeakMap();
  function getLayer(canvas) {
    let layer = layerMap.get(canvas);
    if (layer) return layer;
    const ctx = canvas.getContext('2d');
    layer = {
      ctx, w: 0, h: 0, dpr: 0,
      prepare() {
        const rect = canvas.getBoundingClientRect();
        const nw = Math.max(1, Math.round(rect.width));
        const nh = Math.max(1, Math.round(rect.height));
        const nd = Math.min(window.devicePixelRatio || 2, 2.5);
        if (nw !== this.w || nh !== this.h || nd !== this.dpr) {
          this.w = nw; this.h = nh; this.dpr = nd;
          canvas.width = Math.round(nw * nd);
          canvas.height = Math.round(nh * nd);
        }
        ctx.setTransform(nd, 0, 0, nd, 0, 0);
        ctx.clearRect(0, 0, nw, nh);
        return { w: nw, h: nh, ctx };
      },
    };
    layerMap.set(canvas, layer);
    return layer;
  }

  function createView(w, h, worldW, worldH, opts = {}) {
    const ox = opts.ox || 0;
    const oy = opts.oy || 0;
    const scale = Math.min(w / worldW, h / worldH);
    return {
      w, h, scale, ox, oy,
      X(x) { return w / 2 + (x - ox) * scale; },
      Y(y) { return h / 2 - (y - oy) * scale; },
      pt(p) { return [w / 2 + (p.x - ox) * scale, h / 2 - (p.y - oy) * scale]; },
    };
  }

  function norm(x, y) {
    const l = Math.hypot(x, y);
    return l < 1e-9 ? null : [x / l, y / l];
  }

  /* ======================================================================
     绘图原语
     ====================================================================== */
  function linePx(ctx, x1, y1, x2, y2, color, width = 1.5, dash = null, alpha = 1) {
    if (alpha <= 0.002) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'butt';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function drawInfiniteLine(ctx, v, line, color, width, alpha = 1, dash = null) {
    if (alpha <= 0.002) return;
    const { n, h } = line;
    const px0 = n.x * h, py0 = n.y * h;
    const tx = -n.y, ty = n.x;
    linePx(ctx, v.X(px0 + tx * 70), v.Y(py0 + ty * 70), v.X(px0 - tx * 70), v.Y(py0 - ty * 70), color, width, dash, alpha);
  }

  function drawCircle(ctx, v, O, r, color, opts = {}) {
    const { fill = 0.055, width = 2.2, alpha = 1, stroke = true, dash = null } = opts;
    if (alpha <= 0.002) return;
    const px = v.X(O.x), py = v.Y(O.y), R = r * v.scale;
    ctx.save();
    ctx.globalAlpha *= alpha;
    if (fill > 0) {
      ctx.beginPath();
      ctx.arc(px, py, R, 0, Math.PI * 2);
      ctx.fillStyle = rgba(color, fill);
      ctx.fill();
    }
    if (stroke) {
      ctx.beginPath();
      ctx.arc(px, py, R, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dash) ctx.setLineDash(dash);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawDot(ctx, x, y, r, color, opts = {}) {
    const { ring = HALO, ringW = 2.2, alpha = 1 } = opts;
    if (alpha <= 0.002) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    if (ring) {
      ctx.beginPath();
      ctx.arc(x, y, r + ringW, 0, Math.PI * 2);
      ctx.fillStyle = ring;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawRightAngle(ctx, v, V, P1, P2, color = C.ink, opts = {}) {
    const { size = 10, alpha = 1, width = 1.4 } = opts;
    if (alpha <= 0.002) return;
    const [vx, vy] = v.pt(V), [x1, y1] = v.pt(P1), [x2, y2] = v.pt(P2);
    const u1 = norm(x1 - vx, y1 - vy), u2 = norm(x2 - vx, y2 - vy);
    if (!u1 || !u2) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = 'miter';
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(vx + u1[0] * size, vy + u1[1] * size);
    ctx.lineTo(vx + (u1[0] + u2[0]) * size, vy + (u1[1] + u2[1]) * size);
    ctx.lineTo(vx + u2[0] * size, vy + u2[1] * size);
    ctx.stroke();
    ctx.restore();
  }

  function drawLabel(ctx, text, x, y, opts = {}) {
    const {
      color = C.ink, size = 13.5, weight = 600, align = 'center', baseline = 'middle',
      font = 'sans', halo = HALO, haloW = 4, alpha = 1,
    } = opts;
    if (alpha <= 0.002) return;
    const family = font === 'math' ? MATH : font === 'mono' ? MONO : SANS;
    const style = font === 'math' ? 'italic ' : '';
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.font = `${style}${weight} ${size}px ${family}`;
    ctx.textAlign = align;
    ctx.textBaseline = baseline;
    if (halo) {
      ctx.lineJoin = 'round';
      ctx.lineWidth = haloW;
      ctx.strokeStyle = halo;
      ctx.strokeText(text, x, y);
    }
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function pointLabel(ctx, text, x, y, color = C.ink, size = 14, dx = 0, dy = 0, alpha = 1) {
    drawLabel(ctx, text, x + dx, y + dy, { color, size, weight: 700, font: 'math', halo: HALO, haloW: 4.5, alpha });
  }

  function rrPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawBadge(ctx, text, x, y, opts = {}) {
    const {
      size = 12.5, weight = 700, font = 'math', bg = '#fffaf0', fg = C.ink,
      border = 'rgba(176,122,31,0.5)', padX = 8, padY = 5, align = 'center', alpha = 1, radius = 8,
    } = opts;
    if (alpha <= 0.002) return null;
    const family = font === 'math' ? MATH : font === 'mono' ? MONO : SANS;
    const style = font === 'math' ? 'italic ' : '';
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.font = `${style}${weight} ${size}px ${family}`;
    const tw = ctx.measureText(text).width;
    const bw = tw + padX * 2, bh = size + padY * 2 + 1;
    let bx = x - bw / 2;
    if (align === 'left') bx = x;
    else if (align === 'right') bx = x - bw;
    const by = y - bh / 2;
    rrPath(ctx, bx, by, bw, bh, Math.min(radius, bh / 2));
    if (bg) { ctx.fillStyle = bg; ctx.fill(); }
    if (border) { ctx.lineWidth = 1.15; ctx.strokeStyle = border; ctx.stroke(); }
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + bw / 2, y + 0.5);
    ctx.restore();
    return { x: bx, y: by, w: bw, h: bh };
  }

  function slicePolyline(points, t) {
    const k = clamp(t, 0, 1);
    if (k >= 1) return points.slice();
    if (k <= 0) return [];
    let total = 0;
    const lens = [];
    for (let i = 1; i < points.length; i++) {
      const l = Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
      lens.push(l);
      total += l;
    }
    let target = total * k;
    const out = [points[0]];
    for (let i = 1; i < points.length; i++) {
      const l = lens[i - 1];
      if (target >= l) {
        out.push(points[i]);
        target -= l;
      } else {
        const f = l < 1e-9 ? 0 : target / l;
        out.push([lerp(points[i - 1][0], points[i][0], f), lerp(points[i - 1][1], points[i][1], f)]);
        break;
      }
    }
    return out;
  }

  function strokePolylinePx(ctx, pts, color, width, dash = null, alpha = 1) {
    if (pts.length < 2 || alpha <= 0.002) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
    ctx.restore();
  }

  function drawParallelMark(ctx, p1, p2, color, alpha = 1, frac = 0.5) {
    const mx = lerp(p1[0], p2[0], frac), my = lerp(p1[1], p2[1], frac);
    const u = norm(p2[0] - p1[0], p2[1] - p1[1]);
    if (!u) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(mx - u[0] * 6 - u[1] * 5, my - u[1] * 6 + u[0] * 5);
    ctx.lineTo(mx + u[0] * 3, my + u[1] * 3);
    ctx.lineTo(mx - u[0] * 6 + u[1] * 5, my - u[1] * 6 - u[0] * 5);
    ctx.stroke();
    ctx.restore();
  }

  function drawTickMark(ctx, p1, p2, frac, color, alpha = 1, half = 5) {
    const mx = lerp(p1[0], p2[0], frac), my = lerp(p1[1], p2[1], frac);
    const u = norm(p2[0] - p1[0], p2[1] - p1[1]);
    if (!u) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mx - u[1] * half, my + u[0] * half);
    ctx.lineTo(mx + u[1] * half, my - u[0] * half);
    ctx.stroke();
    ctx.restore();
  }

  function offsetAwayPx(p1, p2, other, dist) {
    const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
    const u = norm(p2[0] - p1[0], p2[1] - p1[1]);
    if (!u) return [mx, my];
    let nx = -u[1], ny = u[0];
    if (nx * (other[0] - mx) + ny * (other[1] - my) > 0) { nx = -nx; ny = -ny; }
    return [mx + nx * dist, my + ny * dist];
  }

  /* ======================================================================
     圆公切线几何引擎
     ====================================================================== */
  const TOL = 0.015;
  const REL = {
    separate: { key: 'separate', label: '外离', condition: 'd > r₁ + r₂', ext: 2, int: 2, total: 4 },
    'touch-out': { key: 'touch-out', label: '外切', condition: 'd = r₁ + r₂', ext: 2, int: 1, total: 3 },
    intersect: { key: 'intersect', label: '相交', condition: '|r₁ − r₂| < d < r₁ + r₂', ext: 2, int: 0, total: 2 },
    'touch-in': { key: 'touch-in', label: '内切', condition: 'd = |r₁ − r₂|（r₁ ≠ r₂）', ext: 1, int: 0, total: 1 },
    contained: { key: 'contained', label: '内含', condition: 'd < |r₁ − r₂|', ext: 0, int: 0, total: 0 },
    concentric: { key: 'concentric', label: '内含（同心）', condition: 'd = 0，r₁ ≠ r₂', ext: 0, int: 0, total: 0 },
    coincident: { key: 'coincident', label: '同心等圆', condition: 'd = 0，r₁ = r₂', ext: Infinity, int: 0, total: Infinity },
  };

  function relationOf(r1, r2, d) {
    const sum = r1 + r2, diff = Math.abs(r1 - r2);
    if (d <= TOL) return diff <= TOL ? REL.coincident : REL.concentric;
    if (Math.abs(d - sum) <= TOL) return REL['touch-out'];
    if (d > sum + TOL) return REL.separate;
    if (Math.abs(d - diff) <= TOL) return REL['touch-in'];
    if (d > diff + TOL) return REL.intersect;
    return REL.contained;
  }

  function computeConfig(r1, r2, d) {
    const rel = relationOf(r1, r2, d);
    const x1 = -d / 2, x2 = d / 2;
    const O1 = { x: x1, y: 0 }, O2 = { x: x2, y: 0 };
    const makeLines = kind => {
      const count = kind === 'ext' ? rel.ext : rel.int;
      if (!count || !isFinite(count) || d <= TOL) return [];
      const s2 = kind === 'ext' ? 1 : -1;
      const nx = clamp((r1 - s2 * r2) / d, -1, 1);
      const ny = Math.sqrt(Math.max(0, 1 - nx * nx));
      const dirs = ny < 1e-7 ? [{ x: nx, y: 0 }] : [{ x: nx, y: ny }, { x: nx, y: -ny }];
      return dirs.map(n => {
        const h = n.x * x1 + r1;
        const T1 = { x: x1 + r1 * n.x, y: r1 * n.y };
        const T2 = { x: x2 + s2 * r2 * n.x, y: s2 * r2 * n.y };
        return { n, s2, h, T1, T2, len: Math.hypot(T2.x - T1.x, T2.y - T1.y) };
      });
    };
    const extLines = makeLines('ext').sort((a, b) => b.n.y - a.n.y);
    const intLines = makeLines('int').sort((a, b) => b.n.y - a.n.y);
    const sum = r1 + r2, diff = Math.abs(r1 - r2);
    const extLen = (rel.ext === 1 || rel.ext === 2) ? Math.sqrt(Math.max(0, d * d - diff * diff)) : null;
    const intLen = (rel.int === 1 || rel.int === 2) ? Math.sqrt(Math.max(0, d * d - sum * sum)) : null;
    let extAngle = null, intAngle = null;
    if (rel.ext === 2 && d > TOL) extAngle = 2 * Math.asin(clamp(Math.min(diff, extLen) / d, 0, 1));
    if (rel.int === 2 && d > TOL) intAngle = 2 * Math.asin(clamp(Math.min(sum, intLen) / d, 0, 1));
    let P = null, Q = null;
    if (rel.ext === 2 && Math.abs(r1 - r2) > 1e-6) P = { x: (d * (r1 + r2)) / (2 * (r1 - r2)), y: 0 };
    if (rel.int >= 1 && d > TOL) Q = { x: (d * (r1 - r2)) / (2 * (r1 + r2)), y: 0 };
    return { rel, r1, r2, d, x1, x2, O1, O2, extLines, intLines, extLen, intLen, extAngle, intAngle, P, Q, sum, diff };
  }

  const countText = n => (n === Infinity ? '无数条' : `${n} 条`);

  /* ======================================================================
     全局重绘注册
     ====================================================================== */
  const resizeHandlers = new Set();
  let resizeRaf = 0;
  function queueResizeRedraw() {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      resizeHandlers.forEach(fn => { try { fn(); } catch (err) { /* noop */ } });
    });
  }
  window.addEventListener('resize', queueResizeRedraw);

  /* ======================================================================
     顶部导航 · 滚动进度 · 目录高亮 · 入场
     ====================================================================== */
  function initChrome() {
    const progress = $('#scrollProgress');
    const navLinks = $$('.nav a');
    const ids = ['concepts', 'lab', 'proofs', 'equations', 'examples', 'quiz'];
    let ticking = false;
    function update() {
      ticking = false;
      const doc = document.documentElement;
      const y = window.scrollY || doc.scrollTop || 0;
      const max = doc.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = (max > 0 ? clamp(y / max, 0, 1) * 100 : 0) + '%';
      let current = '';
      const probe = y + window.innerHeight * 0.34;
      for (const id of ids) {
        const sec = document.getElementById(id);
        if (!sec) continue;
        const top = sec.getBoundingClientRect().top + y;
        if (top <= probe) current = id;
      }
      if (max > 0 && max - y < 4) current = 'quiz';
      navLinks.forEach(a => {
        const on = a.dataset.nav === current;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  function initReveal() {
    const els = $$('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    els.forEach(el => io.observe(el));
  }

  /* ======================================================================
     Hero 自动演示
     ====================================================================== */
  function initHero() {
    const canvas = $('#heroCanvas');
    if (!canvas) return;
    const layer = getLayer(canvas);
    const badge = $('#heroRelation');
    const badgeText = $('#heroRelationText');
    const r1 = 1.75, r2 = 2.55;
    const keys = [
      { d: 8.4, hold: 950 }, { d: 4.3, hold: 1250 }, { d: 2.9, hold: 1150 }, { d: 0.8, hold: 1250 }, { d: 0.25, hold: 1050 },
      { d: 0.8, hold: 650 }, { d: 2.9, hold: 700 }, { d: 4.3, hold: 900 }, { d: 8.4, hold: 800 },
    ];
    const travel = 980;
    const segments = [];
    for (let i = 0; i < keys.length; i++) {
      const cur = keys[i], nxt = keys[(i + 1) % keys.length];
      segments.push({ a: cur.d, b: cur.d, dur: cur.hold });
      segments.push({ a: cur.d, b: nxt.d, dur: travel });
    }
    const total = segments.reduce((s, seg) => s + seg.dur, 0);
    function distanceAt(t) {
      let time = ((t % total) + total) % total;
      for (const seg of segments) {
        if (time <= seg.dur) {
          const k = seg.dur > 0 ? time / seg.dur : 1;
          return lerp(seg.a, seg.b, easeInOut(clamp(k, 0, 1)));
        }
        time -= seg.dur;
      }
      return segments[0].a;
    }
    let lastRelKey = '';
    function drawAt(t) {
      const { w, h, ctx } = layer.prepare();
      if (w < 2 || h < 2) return;
      const v = createView(w, h, 16, 12.2);
      const d = reduceMotion ? 8.4 : distanceAt(t);
      const cfg = computeConfig(r1, r2, d);
      const rel = cfg.rel;
      if (rel.key !== lastRelKey) {
        lastRelKey = rel.key;
        badge.dataset.rel = rel.key;
        badgeText.textContent = `${rel.label} · ${isFinite(rel.total) ? rel.total : '无数'} 条公切线`.replace('无数 条', '无数条');
      }
      const baseFs = Math.min(14, Math.max(11.5, w * 0.021));
      // 连心线
      if (d > 0.35) linePx(ctx, v.X(cfg.O1.x), v.Y(0), v.X(cfg.O2.x), v.Y(0), rgba(C.ink, 0.48), 1.3, [4, 5]);
      // 圆填充
      drawCircle(ctx, v, cfg.O1, r1, C.blue, { fill: 0.055, stroke: false });
      drawCircle(ctx, v, cfg.O2, r2, C.red, { fill: 0.05, stroke: false });
      // 公切线
      const drawSet = (lines, color) => lines.forEach(line => {
        drawInfiniteLine(ctx, v, line, color, 1.75, 0.88);
        if (line.len > 0.04) {
          const [x1p, y1p] = v.pt(line.T1), [x2p, y2p] = v.pt(line.T2);
          linePx(ctx, x1p, y1p, x2p, y2p, color, 2.9, null, 0.95);
        }
        [line.T1, line.T2].forEach(T => drawDot(ctx, v.X(T.x), v.Y(T.y), 3.6, color, { ringW: 2 }));
      });
      drawSet(cfg.intLines, C.green);
      drawSet(cfg.extLines, C.ink);
      // 圆描边
      drawCircle(ctx, v, cfg.O1, r1, C.blue, { fill: 0, width: 2.3 });
      drawCircle(ctx, v, cfg.O2, r2, C.red, { fill: 0, width: 2.3 });
      // 圆心与标注
      const cy = v.Y(0);
      const o1x = v.X(cfg.O1.x), o2x = v.X(cfg.O2.x);
      drawDot(ctx, o1x, cy, 3.8, C.blue);
      drawDot(ctx, o2x, cy, 3.8, C.red);
      pointLabel(ctx, 'O₁', o1x, cy, C.blue, baseFs + 1, -13, 24);
      pointLabel(ctx, 'O₂', o2x, cy, C.red, baseFs + 1, 14, 24);
      if (d > 0.6) {
        drawBadge(ctx, `d = ${d.toFixed(1)}`, v.X(0), cy + 56, {
          size: baseFs - 1.5, font: 'mono', weight: 700, bg: 'rgba(255,253,248,0.94)',
          fg: C.inkSoft, border: 'rgba(23,37,45,0.16)', padX: 8, padY: 4, radius: 999,
        });
      }
    }
    if (reduceMotion) { drawAt(0); return; }
    let visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }, { threshold: 0.01 }).observe(canvas);
    }
    const start = nowMs();
    function loop(now) {
      if (visible) drawAt(now - start);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ======================================================================
     分类缩略图
     ====================================================================== */
  const MINI_CFG = {
    separate: { r1: 1.45, r2: 2.05, d: 6.2, worldW: 11.6, worldH: 7.25, ox: 0 },
    'touch-out': { r1: 1.5, r2: 2.1, d: 3.6, worldW: 9.6, worldH: 6.0, ox: 0 },
    intersect: { r1: 1.7, r2: 2.15, d: 2.5, worldW: 8.4, worldH: 5.25, ox: 0 },
    'touch-in': { r1: 1.15, r2: 2.35, d: 1.2, worldW: 8.4, worldH: 5.2, ox: 0.6 },
    contained: { r1: 1.05, r2: 2.5, d: 0.55, worldW: 8.2, worldH: 5.4, ox: 0.32 },
  };

  function drawMinis() {
    $$('.mini-canvas').forEach(canvas => {
      const gc = MINI_CFG[canvas.dataset.rel];
      if (!gc) return;
      const layer = getLayer(canvas);
      const { w, h, ctx } = layer.prepare();
      if (w < 2 || h < 2) return;
      const v = createView(w, h, gc.worldW, gc.worldH, { ox: gc.ox });
      const cfg = computeConfig(gc.r1, gc.r2, gc.d);
      linePx(ctx, v.X(cfg.O1.x), v.Y(0), v.X(cfg.O2.x), v.Y(0), rgba(C.ink, 0.3), 1, [3, 4]);
      drawCircle(ctx, v, cfg.O1, gc.r1, C.blue, { fill: 0.065, stroke: false });
      drawCircle(ctx, v, cfg.O2, gc.r2, C.red, { fill: 0.055, stroke: false });
      const drawSet = (lines, color) => lines.forEach(line => {
        drawInfiniteLine(ctx, v, line, color, 1.5, 0.9);
        if (line.len > 0.03) {
          const [x1p, y1p] = v.pt(line.T1), [x2p, y2p] = v.pt(line.T2);
          linePx(ctx, x1p, y1p, x2p, y2p, color, 2.4, null, 0.95);
        }
        [line.T1, line.T2].forEach(T => drawDot(ctx, v.X(T.x), v.Y(T.y), 2.8, color, { ringW: 1.6 }));
      });
      drawSet(cfg.intLines, C.green);
      drawSet(cfg.extLines, C.ink);
      drawCircle(ctx, v, cfg.O1, gc.r1, C.blue, { fill: 0, width: 2 });
      drawCircle(ctx, v, cfg.O2, gc.r2, C.red, { fill: 0, width: 2 });
    });
  }

  /* ======================================================================
     02 互动实验室
     ====================================================================== */
  function initLab() {
    const canvas = $('#labCanvas');
    if (!canvas) return null;
    const layer = getLayer(canvas);

    const stagePill = $('#labStagePill');
    const stageText = $('#labStageRelation');
    const r1Range = $('#r1Range'), r2Range = $('#r2Range'), dRange = $('#dRange');
    const r1Out = $('#r1Out'), r2Out = $('#r2Out'), dOut = $('#dOut');
    const tgInt = $('#tgInt'), tgSeg = $('#tgSeg'), tgAux = $('#tgAux'), tgHom = $('#tgHom');
    const tgIntWrap = $('#tgIntWrap'), tgSegWrap = $('#tgSegWrap'), tgAuxWrap = $('#tgAuxWrap'), tgHomWrap = $('#tgHomWrap');
    const btnReset = $('#labReset');
    const presetBtns = $$('.preset-btn');
    const roCount = $('#roCount'), roRelation = $('#roRelation'), roCondition = $('#roCondition'), roSummary = $('#roSummary');
    const roExtCount = $('#roExtCount'), roIntCount = $('#roIntCount');
    const roExtFormula = $('#roExtFormula'), roIntFormula = $('#roIntFormula');
    const roExtAngle = $('#roExtAngle'), roIntAngle = $('#roIntAngle'), roHom = $('#roHom');

    const WORLD_W = 20, WORLD_H = 12.5;
    const R_MIN = 0.8, R_MAX = 3.4, D_MIN = 0, D_MAX = 12;
    const PRESETS = {
      separate: { r1: 2.0, r2: 3.2, d: 8.4 },
      'touch-out': { r1: 2.0, r2: 3.0, d: 5.0 },
      intersect: { r1: 2.6, r2: 3.4, d: 4.2 },
      'touch-in': { r1: 1.6, r2: 3.2, d: 1.6 },
      contained: { r1: 1.4, r2: 3.2, d: 1.0 },
      coincident: { r1: 2.4, r2: 2.4, d: 0.0 },
    };

    function makeTween(v) {
      return {
        cur: v, from: v, to: v, start: 0, dur: 0,
        set(to, dur = 0, now = nowMs()) {
          if (Math.abs(this.to - to) < 1e-9) return false;
          this.from = this.cur; this.to = to; this.start = now; this.dur = dur;
          if (dur <= 0) this.cur = to;
          return true;
        },
        read(now) {
          if (this.dur <= 0) { this.cur = this.to; return this.cur; }
          const t = clamp((now - this.start) / this.dur, 0, 1);
          this.cur = lerp(this.from, this.to, easeInOut(t));
          if (t >= 1) { this.cur = this.to; this.dur = 0; }
          return this.cur;
        },
      };
    }

    const tw = {
      r1: makeTween(PRESETS.separate.r1), r2: makeTween(PRESETS.separate.r2), d: makeTween(PRESETS.separate.d),
      intA: makeTween(1), segA: makeTween(1), auxA: makeTween(0), homA: makeTween(0),
    };
    const target = { r1: PRESETS.separate.r1, r2: PRESETS.separate.r2, d: PRESETS.separate.d };
    let labVisible = true;
    let hoverO2 = false;
    let labRaf = 0;

    function requestLab() {
      if (!labRaf) labRaf = requestAnimationFrame(labTick);
    }
    function labTick(now) {
      labRaf = 0;
      const more = drawLab(now);
      if (more) requestLab();
    }

    function setFill(el, val, min, max) {
      const pct = clamp((val - min) / (max - min), 0, 1) * 100;
      el.style.setProperty('--fill', pct.toFixed(2) + '%');
    }
    function setToggleState(input, wrap, enabled, reason) {
      input.disabled = !enabled;
      wrap.classList.toggle('is-disabled', !enabled);
      wrap.title = enabled ? '' : reason;
    }
    function updateOverlayTweens(now) {
      const cfg = computeConfig(target.r1, target.r2, target.d);
      const rel = cfg.rel;
      const hasInt = rel.int > 0 && tgInt.checked;
      const hasSeg = (rel.ext === 2 || rel.int === 2) && tgSeg.checked;
      const hasAux = rel.ext === 2 && tgAux.checked;
      const hasHom = Boolean(cfg.P || cfg.Q) && tgHom.checked;
      tw.intA.set(hasInt ? 1 : 0, 240, now);
      tw.segA.set(hasSeg ? 1 : 0, 220, now);
      tw.auxA.set(hasAux ? 1 : 0, 520, now);
      tw.homA.set(hasHom ? 1 : 0, 260, now);
    }

    function syncOutputs(now = nowMs()) {
      const { r1, r2, d } = target;
      const cfg = computeConfig(r1, r2, d);
      const rel = cfg.rel;
      // 滑块与数值
      if (parseFloat(r1Range.value) !== r1) r1Range.value = r1;
      if (parseFloat(r2Range.value) !== r2) r2Range.value = r2;
      if (parseFloat(dRange.value) !== d) dRange.value = d;
      r1Out.textContent = fmt1(r1);
      r2Out.textContent = fmt1(r2);
      dOut.textContent = fmt1(d);
      setFill(r1Range, r1, R_MIN, R_MAX);
      setFill(r2Range, r2, R_MIN, R_MAX);
      setFill(dRange, d, D_MIN, D_MAX);

      // 画布徽标与实时结论
      stagePill.dataset.rel = rel.key;
      stageText.textContent = `${rel.label} · ${countText(rel.total)}公切线`;
      roCount.textContent = countText(rel.total);
      roRelation.textContent = rel.label;
      roCondition.textContent = rel.condition;

      let summary;
      if (rel.key === 'coincident') summary = '两圆重合，任意一条切线都同时与两个圆相切';
      else if (rel.total === 0) summary = '既没有外公切线，也没有内公切线';
      else if (rel.key === 'separate') summary = '两条外公切线 + 两条内公切线 = 4 条';
      else if (rel.key === 'touch-out') summary = '两条外公切线 + 一条内公切线 = 3 条';
      else if (rel.key === 'intersect') summary = '只有两条外公切线，没有内公切线 = 2 条';
      else summary = '两条外公切线合并为一条，没有内公切线 = 1 条';
      roSummary.textContent = summary;

      if (rel.key === 'coincident') {
        roExtCount.textContent = '无数条';
        roExtFormula.textContent = '任意一条切线都与两个圆相切';
      } else if (rel.ext === 0) {
        roExtCount.textContent = '0 条';
        roExtFormula.textContent = rel.key === 'concentric' ? 'd = 0 且 r₁ ≠ r₂，外公切线不存在' : 'd < |r₁ − r₂|，外公切线不存在';
      } else if (rel.ext === 1) {
        roExtCount.textContent = '1 条';
        roExtFormula.textContent = 'l外 = 0（两条外公切线合并为一条）';
      } else {
        roExtCount.textContent = '2 条';
        roExtFormula.textContent = `l外 = √(${fmt1(d)}² − ${fmt1(cfg.diff)}²) ≈ ${fmt2(cfg.extLen)}`;
      }

      if (rel.int === 0) {
        roIntCount.textContent = '0 条';
        if (rel.key === 'coincident' || rel.key === 'concentric') roIntFormula.textContent = 'd = 0 < r₁ + r₂，内公切线不存在';
        else roIntFormula.textContent = `d = ${fmt1(d)} < r₁ + r₂ = ${fmt1(cfg.sum)}，内公切线不存在`;
      } else if (rel.int === 1) {
        roIntCount.textContent = '1 条';
        roIntFormula.textContent = 'l内 = 0（退化为切点处垂直于连心线的公切线）';
      } else {
        roIntCount.textContent = '2 条';
        roIntFormula.textContent = `l内 = √(${fmt1(d)}² − ${fmt1(cfg.sum)}²) ≈ ${fmt2(cfg.intLen)}`;
      }

      roExtAngle.textContent = rel.ext === 2
        ? (cfg.diff <= TOL ? '0°（两线平行）' : `≈ ${fmtAngle(cfg.extAngle)}°`)
        : '—';
      roIntAngle.textContent = rel.int === 2 ? `≈ ${fmtAngle(cfg.intAngle)}°` : (rel.int === 1 ? '—（仅一条）' : '—');

      presetBtns.forEach(btn => {
        const name = btn.dataset.preset;
        let active = rel.key === name;
        if (rel.key === 'concentric' && name === 'contained') active = true;
        btn.classList.toggle('is-current', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      const intAvail = rel.int > 0;
      const segAvail = rel.ext === 2 || rel.int === 2;
      const auxAvail = rel.ext === 2;
      const homAvail = Boolean(cfg.P || cfg.Q);
      setToggleState(tgInt, tgIntWrap, intAvail, '当前位置关系下不存在内公切线');
      setToggleState(tgSeg, tgSegWrap, segAvail, '当前没有可显示的公切线段');
      setToggleState(tgAux, tgAuxWrap, auxAvail, '只有存在两条外公切线时，才能构造辅助直角三角形');
      setToggleState(tgHom, tgHomWrap, homAvail, '当前没有可显示的位似中心');

      let homHTML = '';
      if (homAvail && tgHom.checked) {
        const ratio = `r₁ : r₂ = ${fmt1(r1)} : ${fmt1(r2)}`;
        if (cfg.P && cfg.Q) {
          homHTML = `位似中心：P 外分 O₁O₂，Q 内分 O₁O₂，且 PO₁ : PO₂ = QO₁ : QO₂ = ${ratio}。`;
        } else if (!cfg.P && cfg.Q) {
          homHTML = cfg.diff <= TOL
            ? `r₁ = r₂，两条外公切线平行（外位似中心 P 在无穷远）；内位似中心 Q 平分 O₁O₂（${ratio}）。`
            : `内位似中心 Q 内分 O₁O₂，QO₁ : QO₂ = ${ratio}。`;
        } else if (cfg.P) {
          homHTML = `外位似中心 P 外分 O₁O₂，PO₁ : PO₂ = ${ratio}。`;
        }
      }
      roHom.innerHTML = homHTML;
      roHom.classList.toggle('is-visible', Boolean(homHTML));

      updateOverlayTweens(now);
      requestLab();
    }

    function applyPatch(patch, dur = 220) {
      const now = nowMs();
      if (patch.r1 !== undefined) {
        const v = round1(clamp(patch.r1, R_MIN, R_MAX));
        if (v !== target.r1) { target.r1 = v; tw.r1.set(v, dur, now); }
      }
      if (patch.r2 !== undefined) {
        const v = round1(clamp(patch.r2, R_MIN, R_MAX));
        if (v !== target.r2) { target.r2 = v; tw.r2.set(v, dur, now); }
      }
      if (patch.d !== undefined) {
        const v = round1(clamp(patch.d, D_MIN, D_MAX));
        if (v !== target.d) { target.d = v; tw.d.set(v, dur, now); }
      }
      syncOutputs(now);
    }

    function applyPreset(name) {
      const p = PRESETS[name];
      if (!p) return;
      const now = nowMs();
      target.r1 = p.r1; target.r2 = p.r2; target.d = p.d;
      tw.r1.set(p.r1, 620, now);
      tw.r2.set(p.r2, 620, now);
      tw.d.set(p.d, 680, now);
      syncOutputs(now);
    }

    /* ---------- 拖拽 ---------- */
    let drag = null;
    function hitO2(e) {
      const rect = canvas.getBoundingClientRect();
      const v = createView(rect.width, rect.height, WORLD_W, WORLD_H);
      const px = e.clientX - rect.left, py = e.clientY - rect.top;
      const ox = v.X(target.d / 2), oy = v.Y(0);
      const R = target.r2 * v.scale;
      const dist = Math.hypot(px - ox, py - oy);
      return { hit: dist <= Math.max(R + 22, 44), px, py, v, rect, dist, near: dist <= Math.max(R + 34, 58) };
    }
    canvas.addEventListener('pointerdown', e => {
      const info = hitO2(e);
      const allow = info.near || (e.pointerType === 'mouse' && info.px > info.v.w * 0.5);
      if (!allow) return;
      drag = { pointerId: e.pointerId, v: info.v, rect: info.rect };
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      canvas.classList.add('is-dragging');
      canvas.style.cursor = 'grabbing';
      hoverO2 = true;
      e.preventDefault();
    });
    canvas.addEventListener('pointermove', e => {
      if (drag && e.pointerId === drag.pointerId) {
        const px = e.clientX - drag.rect.left;
        const wx = (px - drag.v.w / 2) / drag.v.scale + drag.v.ox;
        const nd = round1(clamp(2 * wx, D_MIN, D_MAX));
        if (nd !== target.d) applyPatch({ d: nd }, 110);
        e.preventDefault();
        return;
      }
      if (e.pointerType === 'mouse') {
        const info = hitO2(e);
        if (info.near !== hoverO2) { hoverO2 = info.near; requestLab(); }
        canvas.style.cursor = info.near ? 'grab' : 'default';
      }
    });
    function endDrag(e) {
      if (!drag || (e && e.pointerId !== drag.pointerId)) return;
      if (e) { try { canvas.releasePointerCapture(e.pointerId); } catch (err) { /* noop */ } }
      drag = null;
      canvas.classList.remove('is-dragging');
      if (e && e.pointerType === 'mouse') {
        const info = hitO2(e);
        hoverO2 = info.near;
        canvas.style.cursor = info.near ? 'grab' : 'default';
      } else {
        hoverO2 = false;
        canvas.style.cursor = 'default';
      }
      requestLab();
    }
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('pointerleave', () => {
      if (!drag && hoverO2) { hoverO2 = false; canvas.style.cursor = 'default'; requestLab(); }
    });

    /* ---------- 绘制 ---------- */
    function drawAux(ctx, v, cfg, alpha, fs) {
      const line = cfg.extLines[0];
      if (!line) return;
      const n = line.n;
      const A = line.T1, B = line.T2, O1 = cfg.O1, O2 = cfg.O2;
      const E = { x: A.x - cfg.r2 * n.x, y: A.y - cfg.r2 * n.y };
      const Ap = v.pt(A), Bp = v.pt(B), O2p = v.pt(O2), Ep = v.pt(E), O1p = v.pt(O1);
      const aRect = easeOut(clamp(alpha / 0.55, 0, 1));
      const aTri = clamp((alpha - 0.55) / 0.45, 0, 1);
      // 矩形
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(Ap[0], Ap[1]); ctx.lineTo(Bp[0], Bp[1]); ctx.lineTo(O2p[0], O2p[1]); ctx.lineTo(Ep[0], Ep[1]);
      ctx.closePath();
      ctx.fillStyle = rgba(C.gold, 0.065);
      ctx.fill();
      ctx.restore();
      if (aRect > 0.01) {
        const rectPath = [Ap, Bp, O2p, Ep, Ap];
        strokePolylinePx(ctx, slicePolyline(rectPath, aRect), rgba(C.gold, 0.92), 1.8, [6, 5], 1);
      }
      if (aTri <= 0.01) {
        drawDot(ctx, Ep[0], Ep[1], 4, C.gold, { alpha: aRect, ringW: 2.2 });
        pointLabel(ctx, 'E', Ep[0], Ep[1], C.goldDeep, fs + 1.5, -14, 14, aRect);
        return;
      }
      // 直角三角形
      ctx.save();
      ctx.globalAlpha = aTri;
      ctx.beginPath();
      ctx.moveTo(O1p[0], O1p[1]); ctx.lineTo(Ep[0], Ep[1]); ctx.lineTo(O2p[0], O2p[1]);
      ctx.closePath();
      ctx.fillStyle = rgba(C.gold, 0.17);
      ctx.fill();
      linePx(ctx, O1p[0], O1p[1], Ep[0], Ep[1], C.gold, 2.7, null, 1);
      linePx(ctx, Ep[0], Ep[1], O2p[0], O2p[1], C.ink, 2.3, null, 1);
      linePx(ctx, O1p[0], O1p[1], O2p[0], O2p[1], C.ink, 2.3, null, 1);
      drawRightAngle(ctx, v, E, O1, O2, C.goldDeep, { size: 11, alpha: 1, width: 1.6 });
      ctx.restore();
      drawDot(ctx, Ep[0], Ep[1], 4.2, C.gold, { alpha: aTri, ringW: 2.2 });
      pointLabel(ctx, 'E', Ep[0], Ep[1], C.goldDeep, fs + 1.5, -15, 14, aTri);
      const p1 = offsetAwayPx(O1p, Ep, O2p, fs * 1.9 + 4);
      let p2 = offsetAwayPx(Ep, O2p, O1p, fs * 1.9 + 4);
      if (cfg.diff <= 0.04) {
        p2 = [(Ep[0] + O2p[0]) / 2 + (O2p[0] - Ep[0]) * 0.36, (Ep[1] + O2p[1]) / 2 + fs * 2.4];
      }
      if (cfg.diff > 0.04) {
        drawBadge(ctx, cfg.r2 >= cfg.r1 ? 'r₂ − r₁' : 'r₁ − r₂', p1[0], p1[1], {
          size: fs - 0.3, alpha: aTri, bg: '#fffaf0', fg: C.goldDeep, border: 'rgba(176,122,31,.55)', padX: 7, padY: 4,
        });
      }
      drawBadge(ctx, 'l外', p2[0], p2[1], {
        size: fs - 0.3, alpha: aTri, bg: '#fffaf0', fg: C.ink, border: 'rgba(23,37,45,.3)', padX: 8, padY: 4,
      });
      const mid = v.pt({ x: 0, y: 0 });
      drawBadge(ctx, 'd', mid[0], mid[1] - 26, {
        size: fs - 0.3, alpha: aTri, bg: '#fffaf0', fg: C.ink, border: 'rgba(176,122,31,.55)', padX: 8, padY: 4,
      });
    }

    function drawHomothety(ctx, v, cfg, alpha, fs) {
      const cy = v.Y(0);
      if (cfg.P) {
        const pxP = v.X(cfg.P.x);
        if (pxP >= 34 && pxP <= v.w - 34) {
          linePx(ctx, pxP, cy, v.X(cfg.O1.x), cy, rgba(C.gold, 0.8), 1.8, [6, 5], alpha);
          drawDot(ctx, pxP, cy, 4.8, C.gold, { alpha, ringW: 2.4 });
          drawLabel(ctx, 'P', pxP, cy - 18, { color: C.goldDeep, size: clamp(fs * 1.35, 13, 17), weight: 700, font: 'math', alpha });
          drawLabel(ctx, '外位似中心', pxP, cy + 22, {
            color: C.goldDeep, size: Math.max(10, fs - 1.6), weight: 700, font: 'sans', alpha,
          });
        } else {
          const side = cfg.P.x < 0 ? -1 : 1;
          const ax = side < 0 ? 22 : v.w - 22;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = C.gold;
          ctx.beginPath();
          if (side < 0) { ctx.moveTo(ax, cy); ctx.lineTo(ax + 11, cy - 6.5); ctx.lineTo(ax + 11, cy + 6.5); }
          else { ctx.moveTo(ax, cy); ctx.lineTo(ax - 11, cy - 6.5); ctx.lineTo(ax - 11, cy + 6.5); }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          drawLabel(ctx, v.w < 520 ? 'P' : 'P 在远处', ax + (side < 0 ? 14 : -14), cy - 15, {
            color: C.goldDeep, size: v.w < 520 ? clamp(fs * 1.25, 12.5, 15) : Math.max(10.5, fs - 1), weight: 700,
            font: v.w < 520 ? 'math' : 'sans', align: side < 0 ? 'left' : 'right', alpha,
          });
        }
      }
      if (cfg.Q) {
        const qx = v.X(cfg.Q.x);
        drawDot(ctx, qx, cy, 4.8, C.green, { alpha, ringW: 2.4 });
        drawLabel(ctx, 'Q', qx, cy + 19, { color: C.greenDeep, size: clamp(fs * 1.35, 13, 17), weight: 700, font: 'math', alpha });
      }
    }

    function drawCoincident(ctx, v, r1, r2, fs, now) {
      const O = { x: 0, y: 0 };
      drawCircle(ctx, v, O, r1, C.blue, { fill: 0.055, stroke: false });
      drawCircle(ctx, v, O, r2, C.red, { fill: 0, stroke: false });
      const rot = reduceMotion ? 0 : (now * 0.00016) % (Math.PI * 2);
      const count = 6;
      for (let i = 0; i < count; i++) {
        const a = rot + (i * Math.PI) / count;
        const nx = Math.cos(a), ny = Math.sin(a);
        const h = r1;
        linePx(ctx, v.X(h * nx - ny * 70), v.Y(h * ny + nx * 70), v.X(h * nx + ny * 70), v.Y(h * ny - nx * 70), rgba(C.ink, 0.72), 1.6);
        drawDot(ctx, v.X(h * nx), v.Y(h * ny), 3.4, C.ink, { ringW: 2 });
      }
      drawCircle(ctx, v, O, r1, C.blue, { fill: 0, width: 2.3 });
      drawCircle(ctx, v, O, r2, C.red, { fill: 0, width: 2.0, dash: [7, 6], alpha: 0.9 });
      const p = v.pt(O);
      drawDot(ctx, p[0], p[1], 4.4, C.ink);
      pointLabel(ctx, 'O₁ ≡ O₂', p[0], p[1] + 25, C.ink, fs + 1.5);
      drawBadge(ctx, '任意切线都是公切线 · 无数条', p[0], p[1] - r1 * v.scale - 24, {
        size: fs - 0.6, font: 'sans', weight: 700, bg: 'rgba(255,253,248,0.94)', fg: C.inkSoft,
        border: 'rgba(23,37,45,0.16)', padX: 11, padY: 5, radius: 999,
      });
    }

    function drawLab(now) {
      const { w, h, ctx } = layer.prepare();
      const r1 = tw.r1.read(now), r2 = tw.r2.read(now), d = tw.d.read(now);
      const intA = tw.intA.read(now), segA = tw.segA.read(now), auxA = tw.auxA.read(now), homA = tw.homA.read(now);
      let more = false;
      for (const k in tw) { if (tw[k].cur !== tw[k].to) { more = true; break; } }
      if (w < 2 || h < 2) return more;
      const v = createView(w, h, WORLD_W, WORLD_H);
      const cfg = computeConfig(r1, r2, d);
      const rel = cfg.rel;
      const fs = clamp(w * 0.0185, 10.5, 13.5);
      const ptFs = clamp(w * 0.021, 12, 15.5);

      if (rel.key === 'coincident') {
        drawCoincident(ctx, v, r1, r2, fs, now);
        return more || (!reduceMotion && labVisible);
      }

      const cy = v.Y(0);
      // 连心线（贯穿画布，淡）
      linePx(ctx, 0, cy, w, cy, rgba(C.ink, 0.16), 1.1, [3, 6]);
      // 圆填充
      drawCircle(ctx, v, cfg.O1, r1, C.blue, { fill: 0.05, stroke: false });
      drawCircle(ctx, v, cfg.O2, r2, C.red, { fill: 0.045, stroke: false });
      // 切线
      const drawGroup = (lines, color, alpha) => {
        if (alpha <= 0.01 || !lines.length) return;
        lines.forEach(line => drawInfiniteLine(ctx, v, line, color, 1.7, alpha * 0.86));
      };
      if (intA > 0.01) drawGroup(cfg.intLines, C.green, intA);
      if (cfg.extLines.length) drawGroup(cfg.extLines, C.ink, 1);

      // 公切线段
      const drawSegments = (lines, color, alpha) => {
        if (alpha <= 0.01 || segA <= 0.01) return;
        lines.forEach(line => {
          if (line.len <= 0.02) return;
          const [x1p, y1p] = v.pt(line.T1), [x2p, y2p] = v.pt(line.T2);
          linePx(ctx, x1p, y1p, x2p, y2p, color, 0.6 + 2.8 * segA, null, alpha * Math.min(1, segA * 1.4));
        });
      };
      drawSegments(cfg.extLines, C.ink, 1);
      if (intA > 0.01) drawSegments(cfg.intLines, C.green, intA);

      // 辅助三角形
      if (auxA > 0.01 && cfg.extLines.length === 2) drawAux(ctx, v, cfg, auxA, fs);

      // 切点
      const drawDots = (lines, color, alpha) => {
        if (alpha <= 0.01) return;
        lines.forEach(line => {
          [line.T1, line.T2].forEach(T => drawDot(ctx, v.X(T.x), v.Y(T.y), clamp(w * 0.011, 3.4, 4.2), color, { alpha, ringW: 2.1 }));
        });
      };
      if (intA > 0.01) drawDots(cfg.intLines, C.green, intA);
      drawDots(cfg.extLines, C.ink, 1);

      // 位似中心
      if (homA > 0.01) drawHomothety(ctx, v, cfg, homA, fs);

      // 圆描边
      drawCircle(ctx, v, cfg.O1, r1, C.blue, { fill: 0, width: 2.2 });
      drawCircle(ctx, v, cfg.O2, r2, C.red, { fill: 0, width: 2.2 });

      // 圆心与标签
      const o1p = v.pt(cfg.O1), o2p = v.pt(cfg.O2);
      if (d <= 0.02) {
        drawDot(ctx, o1p[0], o1p[1], 4.2, C.ink);
        pointLabel(ctx, 'O₁', o1p[0], o1p[1], C.blue, ptFs, -17, 19);
        pointLabel(ctx, 'O₂', o1p[0], o1p[1], C.red, ptFs, 17, 19);
      } else {
        // O2 可拖拽提示环
        ctx.save();
        ctx.strokeStyle = rgba(C.red, drag || hoverO2 ? 0.9 : 0.36);
        ctx.lineWidth = 1.4;
        ctx.setLineDash([2.5, 3]);
        ctx.beginPath();
        ctx.arc(o2p[0], o2p[1], clamp(w * 0.017, 9, 11.5), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        drawDot(ctx, o1p[0], o1p[1], 4.2, C.blue);
        drawDot(ctx, o2p[0], o2p[1], 4.2, C.red);
        pointLabel(ctx, 'O₁', o1p[0], o1p[1], C.blue, ptFs, -15, -17);
        pointLabel(ctx, 'O₂', o2p[0], o2p[1], C.red, ptFs, 16, -17);
        if (d > 2.4 && auxA <= 0.05 && homA <= 0.05) {
          drawLabel(ctx, `d = ${d.toFixed(1)}`, v.X(0), cy + 40, {
            color: C.inkSoft, size: Math.max(10.5, fs - 1), weight: 700, font: 'sans', halo: HALO, haloW: 4.5,
          });
        }
      }
      return more;
    }

    /* ---------- 事件 ---------- */
    r1Range.addEventListener('input', () => applyPatch({ r1: parseFloat(r1Range.value) }, 140));
    r2Range.addEventListener('input', () => applyPatch({ r2: parseFloat(r2Range.value) }, 140));
    dRange.addEventListener('input', () => applyPatch({ d: parseFloat(dRange.value) }, 140));
    [tgInt, tgSeg, tgAux, tgHom].forEach(el => el.addEventListener('change', () => syncOutputs()));
    presetBtns.forEach(btn => btn.addEventListener('click', () => applyPreset(btn.dataset.preset)));
    btnReset.addEventListener('click', () => {
      tgInt.checked = true; tgSeg.checked = true; tgAux.checked = false; tgHom.checked = false;
      applyPreset('separate');
    });
    $$('.rel-card[data-preset]').forEach(card => {
      card.addEventListener('click', () => {
        applyPreset(card.dataset.preset);
        const lab = document.getElementById('lab');
        if (lab) lab.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      });
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        labVisible = entries[0].isIntersecting;
        if (labVisible) requestLab();
      }, { threshold: 0.01 }).observe(canvas);
    }

    resizeHandlers.add(requestLab);
    syncOutputs();
    return { applyPreset };
  }

  /* ======================================================================
     03 定理与证明
     ====================================================================== */
  const PROOFS = {
    ext: {
      tag: '定理 1 · 外公切线长',
      title: '两条外公切线长相等，且',
      claim: 'l<sub>外</sub> = √(d² − (r₁ − r₂)²)',
      steps: [
        {
          title: '画出外公切线，连半径',
          body: '设一条外公切线分别切两圆于 <span class="m">A、B</span>，半径分别为 <span class="m">r₁、r₂</span>（图中 <span class="m">r₁ &lt; r₂</span>），圆心距 <span class="m">O₁O₂ = d</span>。连接 <span class="m">O₁A、O₂B</span>，则 <span class="m">O₁A ⟂ AB，O₂B ⟂ AB</span>，且 <span class="m">O₁A ∥ O₂B</span>。',
        },
        {
          title: '作平行线，得到矩形',
          body: '过 <span class="m">O₂</span> 作 <span class="m">O₂E ∥ AB</span>，交 <span class="m">O₁A</span> 的延长线于 <span class="m">E</span>。四边形 <span class="m">ABO₂E</span> 有三个直角，是矩形，所以 <span class="m">EO₂ = AB = l<sub>外</sub></span>，<span class="m">AE = BO₂ = r₂</span>。',
        },
        {
          title: '锁定直角三角形',
          body: '在 <span class="m">Rt△O₁EO₂</span> 中，斜边 <span class="m">O₁O₂ = d</span>，一条直角边 <span class="m">EO₂ = l<sub>外</sub></span>，另一条直角边 <span class="m">O₁E = AE − O₁A = r₂ − r₁</span>。',
          formula: 'O₁E = r₂ − r₁，　EO₂ = l<sub>外</sub>，　O₁O₂ = d',
        },
        {
          title: '由勾股定理得公式',
          body: '由 <span class="m">l<sub>外</sub>² + (r₂ − r₁)² = d²</span> 得公式。另一条外公切线可以构造出完全相同的直角三角形，因此两条外公切线段相等。',
          result: 'l<sub>外</sub>² = d² − (r₁ − r₂)²<br>⇒　l<sub>外</sub> = √(d² − (r₁ − r₂)²)',
        },
      ],
      note: '<b>存在条件：</b><span class="m">d ≥ |r₁ − r₂|</span>。当 <span class="m">r₁ = r₂</span> 时，<span class="m">O₁E = 0</span>，两外公切线平行，<span class="m">l<sub>外</sub> = d</span>；当 <span class="m">d = |r₁ − r₂| &gt; 0</span>（内切）时，<span class="m">l<sub>外</sub> = 0</span>，两外公切线合并为一条。',
    },
    int: {
      tag: '定理 2 · 内公切线长',
      title: '两条内公切线长相等，且',
      claim: 'l<sub>内</sub> = √(d² − (r₁ + r₂)²)',
      steps: [
        {
          title: '画出内公切线，连半径',
          body: '设一条内公切线分别切两圆于 <span class="m">C、D</span>，连接 <span class="m">O₁C、O₂D</span>，则 <span class="m">O₁C ⟂ CD，O₂D ⟂ CD</span>。两圆在切线异侧，两条半径指向相反方向。',
        },
        {
          title: '平移半径，拼出矩形',
          body: '过 <span class="m">O₂</span> 作 <span class="m">O₂E ∥ CD</span>，交 <span class="m">O₁C</span> 的延长线于 <span class="m">E</span>。四边形 <span class="m">CDO₂E</span> 是矩形，所以 <span class="m">EO₂ = CD = l<sub>内</sub></span>，且 <span class="m">CE = DO₂ = r₂</span>。',
        },
        {
          title: '两段半径拼成一条直角边',
          body: '点 <span class="m">O₁、C、E</span> 共线，所以 <span class="m">O₁E = O₁C + CE = r₁ + r₂</span>。在 <span class="m">Rt△O₁EO₂</span> 中，斜边为 <span class="m">d</span>，两条直角边为 <span class="m">l<sub>内</sub></span> 与 <span class="m">r₁ + r₂</span>。',
          formula: 'O₁E = r₁ + r₂，　EO₂ = l<sub>内</sub>，　O₁O₂ = d',
        },
        {
          title: '由勾股定理得公式',
          body: '由 <span class="m">l<sub>内</sub>² + (r₁ + r₂)² = d²</span> 得公式。另一条内公切线构造出相同的直角三角形，故两条内公切线长相等。',
          result: 'l<sub>内</sub>² = d² − (r₁ + r₂)²<br>⇒　l<sub>内</sub> = √(d² − (r₁ + r₂)²)',
        },
      ],
      note: '<b>存在条件：</b><span class="m">d ≥ r₁ + r₂</span>。当 <span class="m">d = r₁ + r₂</span>（外切）时，<span class="m">l<sub>内</sub> = 0</span>，两条内公切线合并为切点处垂直于连心线的那一条切线。',
    },
    centers: {
      tag: '定理 3 · 连心线',
      title: '连心线过公切线交点，并平分两外公切线的夹角',
      claim: 'P、O₁、O₂ 共线，且 <span class="nw">PO₁ : PO₂ = r₁ : r₂</span>',
      steps: [
        {
          title: '延长两外公切线交于 P',
          body: '设两圆半径 <span class="m">r₁ &lt; r₂</span>，两条外公切线交于 <span class="m">P</span>，切点分别为 <span class="m">A、A′</span>（圆 <span class="m">O₁</span>）和 <span class="m">B、B′</span>（圆 <span class="m">O₂</span>）。连接 <span class="m">PO₁、PO₂</span>，并作半径 <span class="m">O₁A、O₁A′、O₂B、O₂B′</span>。',
        },
        {
          title: '两次 HL 全等，PO₁ 平分夹角',
          body: '在 <span class="m">Rt△PO₁A</span> 与 <span class="m">Rt△PO₁A′</span> 中，<span class="m">PO₁</span> 公共，<span class="m">O₁A = O₁A′ = r₁</span>，所以 <span class="m">Rt△PO₁A ≌ Rt△PO₁A′（HL）</span>，得 <span class="m">∠APO₁ = ∠O₁PA′</span>。即 <span class="m">PO₁</span> 平分两条外公切线的夹角。',
          formula: 'PA = PA′，　∠APO₁ = ∠O₁PA′',
        },
        {
          title: '角平分线唯一，三点共线',
          body: '同理，<span class="m">Rt△PO₂B ≌ Rt△PO₂B′</span>，<span class="m">PO₂</span> 也平分同一个角。过 <span class="m">P</span> 的角平分线唯一，且两圆都位于角的内部，所以 <span class="m">P、O₁、O₂</span> 共线——连心线经过交点 <span class="m">P</span>，并平分两外公切线的夹角。',
        },
        {
          title: '相似三角形给出位似比',
          body: '在 <span class="m">Rt△PO₁A</span> 与 <span class="m">Rt△PO₂B</span> 中，<span class="m">∠P</span> 公共，故两三角形相似，<span class="m">PO₁ : PO₂ = O₁A : O₂B = r₁ : r₂</span>。所以 <span class="m">P</span> 外分 <span class="m">O₁O₂</span>，是两圆的外位似中心。',
          result: 'PO₁ : PO₂ = r₁ : r₂',
        },
      ],
      note: '<b>内公切线的交点 Q：</b>由 <span class="m">Rt△QO₁C ∽ Rt△QO₂D</span>（对顶角相等）同理可得 <span class="m">QO₁ : QO₂ = r₁ : r₂</span>，且 <span class="m">Q</span> 内分 <span class="m">O₁O₂</span>。<b>当 <span class="m">r₁ = r₂</span> 时，</b>两条外公切线平行，交点 <span class="m">P</span> 趋于无穷远。',
    },
  };

  const PROOF_GEO = {
    ext: { r1: 2.2, r2: 3.4, d: 8.6 },
    int: { r1: 2.2, r2: 3.2, d: 8.0 },
    centers: { r1: 1.5, r2: 3.0, d: 5.0, ox: -1.2 },
  };

  function drawProofExt(ctx, w, h, step, reveal) {
    const G = PROOF_GEO.ext;
    const cfg = computeConfig(G.r1, G.r2, G.d);
    const v = createView(w, h, 18, 10.8);
    const O1 = cfg.O1, O2 = cfg.O2;
    const up = cfg.extLines[0], low = cfg.extLines[1];
    const n = up.n;
    const A = up.T1, B = up.T2;
    const E = { x: A.x - G.r2 * n.x, y: A.y - G.r2 * n.y };
    const rv = easeOut(reveal);
    const base = step === 0 ? rv : 1;
    const s1 = step > 1 ? 1 : step === 1 ? rv : 0;
    const s2 = step > 2 ? 1 : step === 2 ? rv : 0;
    const s3 = step === 3 ? rv : 0;
    const fs = clamp(w * 0.0178, 10.5, 13);
    const pfs = clamp(w * 0.0205, 12, 15.5);
    const O1p = v.pt(O1), O2p = v.pt(O2), Ap = v.pt(A), Bp = v.pt(B), Ep = v.pt(E);

    // 圆填充
    drawCircle(ctx, v, O1, G.r1, C.blue, { fill: 0.05 * base, stroke: false });
    drawCircle(ctx, v, O2, G.r2, C.red, { fill: 0.05 * base, stroke: false });
    // 另一条外公切线：先淡后亮
    const lowA = step === 3 ? lerp(0.16, 0.9, s3) : 0.16;
    drawInfiniteLine(ctx, v, low, C.ink, 1.6, lowA);
    {
      const [ax, ay] = v.pt(low.T1), [bx, by] = v.pt(low.T2);
      linePx(ctx, ax, ay, bx, by, C.ink, step === 3 ? 2.2 + 0.9 * s3 : 2.0, null, step === 3 ? lerp(0.25, 0.95, s3) : 0.25);
    }
    // 连心线
    linePx(ctx, O1p[0], O1p[1], O2p[0], O2p[1], rgba(C.ink, 0.42), 1.3, [4, 5], base);
    // 上方外公切线及切线段
    drawInfiniteLine(ctx, v, up, C.ink, 1.9, 0.92 * base);
    linePx(ctx, Ap[0], Ap[1], Bp[0], Bp[1], C.ink, 3.0 + (step === 3 ? 0.4 * s3 : 0), null, 0.95 * base);
    // 半径
    linePx(ctx, O1p[0], O1p[1], Ap[0], Ap[1], C.blue, 2.1, null, 0.95 * base);
    linePx(ctx, O2p[0], O2p[1], Bp[0], Bp[1], C.red, 2.1, null, 0.95 * base);
    // 圆描边
    drawCircle(ctx, v, O1, G.r1, C.blue, { fill: 0, width: 2.2, alpha: base });
    drawCircle(ctx, v, O2, G.r2, C.red, { fill: 0, width: 2.2, alpha: base });
    // 直角标记
    drawRightAngle(ctx, v, A, O1, B, C.ink, { size: 10, alpha: base, width: 1.5 });
    drawRightAngle(ctx, v, B, O2, A, C.ink, { size: 10, alpha: base, width: 1.5 });

    // 步骤 2：矩形 ABO2E
    if (s1 > 0.001) {
      const poly = [Ap, Bp, O2p, Ep, Ap];
      ctx.save();
      ctx.globalAlpha = s1 * 0.95;
      ctx.beginPath();
      poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
      ctx.closePath();
      ctx.fillStyle = rgba(C.gold, 0.085);
      ctx.fill();
      ctx.restore();
      strokePolylinePx(ctx, slicePolyline(poly, s1), rgba(C.gold, 0.92), 1.9, [6, 5], 1);
      if (s1 > 0.65) {
        const a = clamp((s1 - 0.65) / 0.35, 0, 1);
        drawParallelMark(ctx, Ap, Bp, C.goldDeep, a, 0.72);
        drawParallelMark(ctx, Ep, O2p, C.goldDeep, a, 0.42);
      }
    }
    // 步骤 3：直角三角形 O1 E O2
    if (s2 > 0.001) {
      ctx.save();
      ctx.globalAlpha = s2;
      ctx.beginPath();
      ctx.moveTo(O1p[0], O1p[1]); ctx.lineTo(Ep[0], Ep[1]); ctx.lineTo(O2p[0], O2p[1]);
      ctx.closePath();
      ctx.fillStyle = rgba(C.gold, 0.19);
      ctx.fill();
      ctx.restore();
      linePx(ctx, Ep[0], Ep[1], O2p[0], O2p[1], C.goldDeep, 2.5, null, s2);
      linePx(ctx, Ep[0], Ep[1], O2p[0], O2p[1], C.ink, 2.7, null, s2);
      linePx(ctx, O1p[0], O1p[1], Ep[0], Ep[1], C.gold, 2.9, null, s2);
      linePx(ctx, O1p[0], O1p[1], O2p[0], O2p[1], C.ink, 2.7, null, s2);
      drawRightAngle(ctx, v, E, O1, O2, C.goldDeep, { size: 11, alpha: s2, width: 1.8 });
    }

    // 点
    const dot = (p, color, a, r = 4) => drawDot(ctx, p[0], p[1], r, color, { alpha: a, ringW: 2.2 });
    dot(O1p, C.blue, base);
    dot(O2p, C.red, base);
    dot(Ap, C.ink, base);
    dot(Bp, C.ink, base);
    if (s1 > 0.55) dot(Ep, C.gold, clamp((s1 - 0.55) / 0.45, 0, 1), 4.2);

    // 标签
    pointLabel(ctx, 'A', Ap[0], Ap[1], C.ink, pfs, -15, -12, base);
    pointLabel(ctx, 'B', Bp[0], Bp[1], C.ink, pfs, 14, 16, base);
    pointLabel(ctx, 'O₁', O1p[0], O1p[1], C.blue, pfs, -15, -16, base);
    pointLabel(ctx, 'O₂', O2p[0], O2p[1], C.red, pfs, -2, 20, base);
    if (s1 > 0.45) pointLabel(ctx, 'E', Ep[0], Ep[1], C.goldDeep, pfs, 15, 13, clamp((s1 - 0.45) / 0.55, 0, 1));

    // 步骤 3 的量标注
    if (s2 > 0.5) {
      const a = clamp((s2 - 0.5) / 0.5, 0, 1);
      const b1 = offsetAwayPx(O1p, Ep, O2p, fs * 2.05);
      const b2 = offsetAwayPx(Ep, O2p, O1p, fs * 2.05);
      drawBadge(ctx, 'r₂ − r₁', b1[0], b1[1], { size: fs, alpha: a, bg: '#fffaf0', fg: C.goldDeep, border: 'rgba(176,122,31,.55)' });
      drawBadge(ctx, 'l外', b2[0], b2[1], { size: fs, alpha: a, bg: '#fffaf0', fg: C.ink, border: 'rgba(23,37,45,.3)' });
      drawBadge(ctx, 'd', (O1p[0] + O2p[0]) / 2, (O1p[1] + O2p[1]) / 2 - 24, { size: fs, alpha: a, bg: '#fffaf0', fg: C.ink, border: 'rgba(176,122,31,.55)' });
    }

    // 步骤 4：另一条外公切线也成立
    if (step === 3 && s3 > 0.35) {
      const a = clamp((s3 - 0.35) / 0.65, 0, 1);
      const [a1x, a1y] = v.pt(low.T1), [b1x, b1y] = v.pt(low.T2);
      drawDot(ctx, a1x, a1y, 4, C.ink, { alpha: a, ringW: 2.2 });
      drawDot(ctx, b1x, b1y, 4, C.ink, { alpha: a, ringW: 2.2 });
      drawBadge(ctx, 'AB = A′B′ = l外', (O1p[0] + O2p[0]) / 2 + 10, v.Y(-4.12), {
        size: fs + 0.6, alpha: a, bg: '#fffaf0', fg: C.ink, border: 'rgba(176,122,31,.55)', padX: 12, padY: 5.5,
      });
    }
  }

  function drawProofInt(ctx, w, h, step, reveal) {
    const G = PROOF_GEO.int;
    const cfg = computeConfig(G.r1, G.r2, G.d);
    const v = createView(w, h, 18, 10.8);
    const O1 = cfg.O1, O2 = cfg.O2;
    const up = cfg.intLines[0], low = cfg.intLines[1];
    const n = up.n;
    const Cpt = up.T1, D = up.T2;
    const E = { x: Cpt.x + G.r2 * n.x, y: Cpt.y + G.r2 * n.y };
    const rv = easeOut(reveal);
    const base = step === 0 ? rv : 1;
    const s1 = step > 1 ? 1 : step === 1 ? rv : 0;
    const s2 = step > 2 ? 1 : step === 2 ? rv : 0;
    const s3 = step === 3 ? rv : 0;
    const fs = clamp(w * 0.0178, 10.5, 13);
    const pfs = clamp(w * 0.0205, 12, 15.5);
    const O1p = v.pt(O1), O2p = v.pt(O2), Cp = v.pt(Cpt), Dp = v.pt(D), Ep = v.pt(E);

    drawCircle(ctx, v, O1, G.r1, C.blue, { fill: 0.05 * base, stroke: false });
    drawCircle(ctx, v, O2, G.r2, C.red, { fill: 0.05 * base, stroke: false });
    // 另一条内公切线
    const lowA = step === 3 ? lerp(0.16, 0.9, s3) : 0.16;
    drawInfiniteLine(ctx, v, low, C.green, 1.6, lowA);
    {
      const [ax, ay] = v.pt(low.T1), [bx, by] = v.pt(low.T2);
      linePx(ctx, ax, ay, bx, by, C.green, step === 3 ? 2.2 + 0.9 * s3 : 2.0, null, step === 3 ? lerp(0.25, 0.95, s3) : 0.25);
    }
    // 连心线
    linePx(ctx, O1p[0], O1p[1], O2p[0], O2p[1], rgba(C.ink, 0.42), 1.3, [4, 5], base);
    // 内公切线及切线段
    drawInfiniteLine(ctx, v, up, C.green, 1.9, 0.92 * base);
    linePx(ctx, Cp[0], Cp[1], Dp[0], Dp[1], C.green, 3.1 + (step === 3 ? 0.4 * s3 : 0), null, 0.96 * base);
    // 半径
    linePx(ctx, O1p[0], O1p[1], Cp[0], Cp[1], C.blue, 2.1, null, 0.95 * base);
    linePx(ctx, O2p[0], O2p[1], Dp[0], Dp[1], C.red, 2.1, null, 0.95 * base);
    // 圆描边
    drawCircle(ctx, v, O1, G.r1, C.blue, { fill: 0, width: 2.2, alpha: base });
    drawCircle(ctx, v, O2, G.r2, C.red, { fill: 0, width: 2.2, alpha: base });
    // 直角标记
    drawRightAngle(ctx, v, Cpt, O1, D, C.ink, { size: 10, alpha: base, width: 1.5 });
    drawRightAngle(ctx, v, D, O2, Cpt, C.ink, { size: 10, alpha: base, width: 1.5 });

    // 步骤 2：矩形 CDO2E
    if (s1 > 0.001) {
      const poly = [Cp, Dp, O2p, Ep, Cp];
      ctx.save();
      ctx.globalAlpha = s1 * 0.95;
      ctx.beginPath();
      poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
      ctx.closePath();
      ctx.fillStyle = rgba(C.gold, 0.085);
      ctx.fill();
      ctx.restore();
      strokePolylinePx(ctx, slicePolyline(poly, s1), rgba(C.gold, 0.92), 1.9, [6, 5], 1);
      if (s1 > 0.65) {
        const a = clamp((s1 - 0.65) / 0.35, 0, 1);
        drawParallelMark(ctx, Cp, Dp, C.goldDeep, a, 0.7);
        drawParallelMark(ctx, O2p, Ep, C.goldDeep, a, 0.5);
      }
    }
    // 步骤 3：直角三角形 O1 E O2
    if (s2 > 0.001) {
      ctx.save();
      ctx.globalAlpha = s2;
      ctx.beginPath();
      ctx.moveTo(O1p[0], O1p[1]); ctx.lineTo(Ep[0], Ep[1]); ctx.lineTo(O2p[0], O2p[1]);
      ctx.closePath();
      ctx.fillStyle = rgba(C.gold, 0.18);
      ctx.fill();
      ctx.restore();
      linePx(ctx, O1p[0], O1p[1], Ep[0], Ep[1], C.gold, 2.9, null, s2);
      linePx(ctx, Ep[0], Ep[1], O2p[0], O2p[1], C.ink, 2.7, null, s2);
      linePx(ctx, O1p[0], O1p[1], O2p[0], O2p[1], C.ink, 2.7, null, s2);
      drawRightAngle(ctx, v, E, O1, O2, C.goldDeep, { size: 11, alpha: s2, width: 1.8 });
    }

    const dot = (p, color, a, r = 4) => drawDot(ctx, p[0], p[1], r, color, { alpha: a, ringW: 2.2 });
    dot(O1p, C.blue, base);
    dot(O2p, C.red, base);
    dot(Cp, C.ink, base);
    dot(Dp, C.ink, base);
    if (s1 > 0.55) dot(Ep, C.gold, clamp((s1 - 0.55) / 0.45, 0, 1), 4.2);

    pointLabel(ctx, 'C', Cp[0], Cp[1], C.ink, pfs, -15, 1, base);
    pointLabel(ctx, 'D', Dp[0], Dp[1], C.ink, pfs, 15, 8, base);
    pointLabel(ctx, 'O₁', O1p[0], O1p[1], C.blue, pfs, -14, 19, base);
    pointLabel(ctx, 'O₂', O2p[0], O2p[1], C.red, pfs, 13, 19, base);
    if (s1 > 0.45) pointLabel(ctx, 'E', Ep[0], Ep[1], C.goldDeep, pfs, 16, -9, clamp((s1 - 0.45) / 0.55, 0, 1));

    if (s2 > 0.5) {
      const a = clamp((s2 - 0.5) / 0.5, 0, 1);
      const b1 = offsetAwayPx(O1p, Ep, O2p, fs * 2.25);
      const b2 = offsetAwayPx(Ep, O2p, O1p, fs * 2.0);
      drawBadge(ctx, 'r₁ + r₂', b1[0], b1[1], { size: fs, alpha: a, bg: '#fffaf0', fg: C.goldDeep, border: 'rgba(176,122,31,.55)' });
      drawBadge(ctx, 'l内', b2[0], b2[1], { size: fs, alpha: a, bg: '#fffaf0', fg: C.ink, border: 'rgba(23,37,45,.3)' });
      drawBadge(ctx, 'd', (O1p[0] + O2p[0]) / 2, (O1p[1] + O2p[1]) / 2 + 24, { size: fs, alpha: a, bg: '#fffaf0', fg: C.ink, border: 'rgba(176,122,31,.55)' });
    }

    if (step === 3 && s3 > 0.35) {
      const a = clamp((s3 - 0.35) / 0.65, 0, 1);
      const [c1x, c1y] = v.pt(low.T1), [d1x, d1y] = v.pt(low.T2);
      drawDot(ctx, c1x, c1y, 4, C.green, { alpha: a, ringW: 2.2 });
      drawDot(ctx, d1x, d1y, 4, C.green, { alpha: a, ringW: 2.2 });
      drawBadge(ctx, 'CD = C′D′ = l内', (O1p[0] + O2p[0]) / 2 + 6, v.Y(-4.25), {
        size: fs + 0.6, alpha: a, bg: '#fffaf0', fg: C.ink, border: 'rgba(27,115,92,.45)', padX: 12, padY: 5.5,
      });
    }
  }

  function drawProofCenters(ctx, w, h, step, reveal) {
    const G = PROOF_GEO.centers;
    const cfg = computeConfig(G.r1, G.r2, G.d);
    const v = createView(w, h, 18, 10.8, { ox: G.ox });
    const O1 = cfg.O1, O2 = cfg.O2, P = cfg.P;
    const up = cfg.extLines[0], low = cfg.extLines[1];
    const A = up.T1, B = up.T2, A2 = low.T1, B2 = low.T2;
    const rv = easeOut(reveal);
    const base = step === 0 ? rv : 1;
    const s1 = step > 1 ? 1 : step === 1 ? rv : 0;
    const s2 = step > 2 ? 1 : step === 2 ? rv : 0;
    const s3 = step === 3 ? rv : 0;
    const fs = clamp(w * 0.0178, 10.5, 13);
    const pfs = clamp(w * 0.0205, 12, 15.5);
    const Pp = v.pt(P), O1p = v.pt(O1), O2p = v.pt(O2);
    const Ap = v.pt(A), Bp = v.pt(B), A2p = v.pt(A2), B2p = v.pt(B2);

    // 圆填充
    drawCircle(ctx, v, O1, G.r1, C.blue, { fill: 0.05 * base, stroke: false });
    drawCircle(ctx, v, O2, G.r2, C.red, { fill: 0.05 * base, stroke: false });
    // 连心线（虚线）
    const endP = v.pt({ x: 3.5, y: 0 });
    linePx(ctx, Pp[0], Pp[1], endP[0], endP[1], rgba(C.ink, 0.42), 1.35, [5, 5], base);
    // 两外公切线（从 P 出发的射线）
    const rayEnd = (from, through) => {
      const u = norm(through[0] - from[0], through[1] - from[1]);
      return [from[0] + u[0] * 1600, from[1] + u[1] * 1600];
    };
    const ue = rayEnd(Pp, Bp), le = rayEnd(Pp, B2p);
    linePx(ctx, Pp[0], Pp[1], ue[0], ue[1], C.ink, 1.9, null, 0.9 * base);
    linePx(ctx, Pp[0], Pp[1], le[0], le[1], C.ink, 1.9, null, 0.9 * base);
    // 半径
    const radA = 0.72 * base;
    linePx(ctx, O1p[0], O1p[1], Ap[0], Ap[1], C.blue, 1.7, null, radA);
    linePx(ctx, O1p[0], O1p[1], A2p[0], A2p[1], C.blue, 1.7, null, radA);
    linePx(ctx, O2p[0], O2p[1], Bp[0], Bp[1], C.red, 1.7, null, radA);
    linePx(ctx, O2p[0], O2p[1], B2p[0], B2p[1], C.red, 1.7, null, radA);
    // 圆描边
    drawCircle(ctx, v, O1, G.r1, C.blue, { fill: 0, width: 2.2, alpha: base });
    drawCircle(ctx, v, O2, G.r2, C.red, { fill: 0, width: 2.2, alpha: base });
    // 直角标记
    drawRightAngle(ctx, v, A, O1, P, C.ink, { size: 9, alpha: 0.62 * base, width: 1.4 });
    drawRightAngle(ctx, v, B, O2, P, C.ink, { size: 9, alpha: 0.62 * base, width: 1.4 });
    drawRightAngle(ctx, v, A2, O1, P, C.ink, { size: 9, alpha: 0.62 * base, width: 1.4 });
    drawRightAngle(ctx, v, B2, O2, P, C.ink, { size: 9, alpha: 0.62 * base, width: 1.4 });

    // 步骤 2：全等三角形
    if (s1 > 0.001) {
      ctx.save();
      ctx.globalAlpha = s1;
      const tri = (p, q, r, color, alpha) => {
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.lineTo(r[0], r[1]);
        ctx.closePath();
        ctx.fillStyle = rgba(color, alpha);
        ctx.fill();
      };
      tri(Pp, Ap, O1p, C.gold, 0.22);
      tri(Pp, A2p, O1p, C.blue, 0.14);
      ctx.restore();
      linePx(ctx, Pp[0], Pp[1], Ap[0], Ap[1], C.ink, 2.8, null, s1);
      linePx(ctx, Pp[0], Pp[1], A2p[0], A2p[1], C.ink, 2.8, null, s1);
      linePx(ctx, O1p[0], O1p[1], Ap[0], Ap[1], C.blue, 3.0, null, s1);
      linePx(ctx, O1p[0], O1p[1], A2p[0], A2p[1], C.blue, 3.0, null, s1);
      drawRightAngle(ctx, v, A, O1, P, C.blue, { size: 10, alpha: s1, width: 1.6 });
      drawRightAngle(ctx, v, A2, O1, P, C.blue, { size: 10, alpha: s1, width: 1.6 });
      drawTickMark(ctx, Pp, Ap, 0.6, C.ink, s1, 5.5);
      drawTickMark(ctx, Pp, A2p, 0.6, C.ink, s1, 5.5);
    }
    // 半角 α
    if (s1 > 0.05) {
      const angU = Math.atan2(Ap[1] - Pp[1], Ap[0] - Pp[0]);
      const angL = Math.atan2(A2p[1] - Pp[1], A2p[0] - Pp[0]);
      const R = clamp(h * 0.15, 38, 62);
      ctx.save();
      ctx.globalAlpha = s1;
      ctx.strokeStyle = C.red;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(Pp[0], Pp[1], R, angU, 0); ctx.stroke();
      ctx.beginPath(); ctx.arc(Pp[0], Pp[1], R, 0, angL); ctx.stroke();
      ctx.restore();
      const midU = angU / 2, midL = angL / 2;
      drawLabel(ctx, 'α', Pp[0] + (R + 17) * Math.cos(midU), Pp[1] + (R + 17) * Math.sin(midU), {
        color: C.redDeep, size: pfs + 1, weight: 700, font: 'math', alpha: s1,
      });
      drawLabel(ctx, 'α', Pp[0] + (R + 17) * Math.cos(midL), Pp[1] + (R + 17) * Math.sin(midL), {
        color: C.redDeep, size: pfs + 1, weight: 700, font: 'math', alpha: s1,
      });
    }
    // 步骤 3：加粗连心线
    if (s2 > 0.001) {
      const end2 = v.pt({ x: O2.x + 0.4, y: 0 });
      const t = easeOut(s2);
      linePx(ctx, Pp[0], Pp[1], lerp(Pp[0], end2[0], t), lerp(Pp[1], end2[1], t), C.ink, 3.0, null, 0.95);
    }

    // 点
    const dot = (p, color, a, r = 4) => drawDot(ctx, p[0], p[1], r, color, { alpha: a, ringW: 2.2 });
    dot(Pp, C.gold, base, 4.6);
    dot(O1p, C.blue, base);
    dot(O2p, C.red, base);
    dot(Ap, C.ink, base, 3.8);
    dot(A2p, C.ink, base, 3.8);
    dot(Bp, C.ink, base, 3.8);
    dot(B2p, C.ink, base, 3.8);

    pointLabel(ctx, 'P', Pp[0], Pp[1], C.goldDeep, pfs, -15, -2, base);
    pointLabel(ctx, 'O₁', O1p[0], O1p[1], C.blue, pfs, 0, -18, base);
    pointLabel(ctx, 'O₂', O2p[0], O2p[1], C.red, pfs, 4, 21, base);
    pointLabel(ctx, 'A', Ap[0], Ap[1], C.ink, pfs, 12, -11, base);
    pointLabel(ctx, 'A′', A2p[0], A2p[1], C.ink, pfs, 14, 11, base);
    pointLabel(ctx, 'B', Bp[0], Bp[1], C.ink, pfs, 14, 16, base);
    pointLabel(ctx, 'B′', B2p[0], B2p[1], C.ink, pfs, 14, 16, base);

    // 结论徽标（左上角，避开 DOM 步骤角标）
    if (s2 > 0.4) {
      const a = clamp((s2 - 0.4) / 0.6, 0, 1);
      drawBadge(ctx, 'P、O₁、O₂ 共线', v.X(-8.5), v.Y(4.9), {
        size: fs, alpha: a, align: 'left', font: 'sans', weight: 700, bg: '#fffaf0', fg: C.ink,
        border: 'rgba(176,122,31,.55)', padX: 10, padY: 3.8, radius: 999,
      });
    }
    if (s3 > 0.001) {
      if (w >= 600) {
        const mid = [(Pp[0] + O1p[0]) / 2 + 48, O1p[1]];
        drawBadge(ctx, 'PO₂', mid[0], mid[1] - 15, { size: fs - 0.8, alpha: s3, bg: '#fffaf0', fg: C.redDeep, border: 'rgba(200,69,44,.42)', padX: 7, padY: 3, radius: 7 });
        drawBadge(ctx, 'PO₁', mid[0], mid[1] + 15, { size: fs - 0.8, alpha: s3, bg: '#fffaf0', fg: C.blue, border: 'rgba(29,92,134,.42)', padX: 7, padY: 3, radius: 7 });
      }
      drawBadge(ctx, 'PO₁ : PO₂ = r₁ : r₂', v.X(-8.5), v.Y(3.88), {
        size: fs + 0.2, alpha: s3, align: 'left', bg: '#fbf3e0', fg: C.ink,
        border: 'rgba(176,122,31,.55)', padX: 10, padY: 3.8, radius: 999,
      });
    }
  }

  function initProofs() {
    const canvas = $('#proofCanvas');
    if (!canvas) return null;
    const layer = getLayer(canvas);
    const tabs = $$('.proof-tab');
    const panel = $('#proofPanel');
    const stepBadge = $('#proofStepBadge');
    const dotsEl = $('#proofDots');
    const stepsEl = $('#proofSteps');
    const tagEl = $('#proofTag'), titleEl = $('#proofTitle'), claimEl = $('#proofClaim'), noteEl = $('#proofNote');
    const prevBtn = $('#proofPrev'), nextBtn = $('#proofNext'), playBtn = $('#proofPlay');
    const playIcon = $('#proofPlayIcon'), playLabel = $('#proofPlayLabel'), bar = $('#proofProgressBar');
    const DRAW = { ext: drawProofExt, int: drawProofInt, centers: drawProofCenters };
    const STEP_DUR = 4800;
    const REVEAL_DUR = 780;
    const state = { tab: 'ext', step: 0, playing: false, stepStart: 0, revealStart: -1, ticker: 0 };

    function revealAt(now) {
      if (reduceMotion || state.revealStart < 0) return 1;
      return clamp((now - state.revealStart) / REVEAL_DUR, 0, 1);
    }
    function render(now) {
      const rv = revealAt(now);
      if (state.revealStart >= 0 && rv >= 1) state.revealStart = -1;
      const { w, h, ctx } = layer.prepare();
      if (w < 2 || h < 2) return;
      DRAW[state.tab](ctx, w, h, state.step, rv, now);
    }
    function syncBar(now) {
      const n = PROOFS[state.tab].steps.length;
      let frac;
      if (state.playing) frac = (state.step + clamp((now - state.stepStart) / STEP_DUR, 0, 1)) / n;
      else frac = (state.step + 1) / n;
      bar.style.width = (frac * 100).toFixed(2) + '%';
    }
    function updateStepUI() {
      const n = PROOFS[state.tab].steps.length;
      $$('.proof-step-btn', stepsEl).forEach((btn, i) => {
        const active = i === state.step;
        btn.classList.toggle('is-active', active);
        btn.classList.toggle('is-done', i < state.step);
        btn.setAttribute('aria-expanded', active ? 'true' : 'false');
      });
      $$('.proof-dot', dotsEl).forEach((dot, i) => {
        dot.classList.toggle('is-active', i === state.step);
        dot.classList.toggle('is-done', i < state.step);
        if (i === state.step) dot.setAttribute('aria-current', 'step');
        else dot.removeAttribute('aria-current');
      });
      stepBadge.textContent = `${state.step + 1} / ${n}`;
      prevBtn.disabled = state.step === 0;
      nextBtn.disabled = state.step === n - 1;
      if (state.playing) {
        playIcon.textContent = '❚❚';
        playLabel.textContent = '暂停';
      } else if (state.step === n - 1) {
        playIcon.textContent = '↻';
        playLabel.textContent = '重播';
      } else {
        playIcon.textContent = '▶';
        playLabel.textContent = state.step === 0 ? '自动播放' : '继续播放';
      }
    }
    function buildSteps() {
      const p = PROOFS[state.tab];
      stepsEl.innerHTML = p.steps.map((s, i) => `
        <li>
          <button class="proof-step-btn" type="button" data-step="${i}" aria-expanded="false">
            <span class="ps-no">${i + 1}</span>
            <span class="ps-main">
              <span class="ps-title">${s.title}</span>
              <span class="ps-body">${s.body}${s.formula ? `<span class="step-formula">${s.formula}</span>` : ''}${s.result ? `<span class="step-formula result">${s.result}</span>` : ''}</span>
            </span>
          </button>
        </li>`).join('');
      dotsEl.innerHTML = p.steps.map((s, i) =>
        `<button class="proof-dot" type="button" data-step="${i}" aria-label="第 ${i + 1} 步：${s.title}" title="${i + 1}. ${s.title}"></button>`
      ).join('');
      updateStepUI();
    }
    function tick() {
      state.ticker = 0;
      const now = nowMs();
      if (state.playing) {
        if (now - state.stepStart >= STEP_DUR) {
          if (state.step < PROOFS[state.tab].steps.length - 1) {
            state.step += 1;
            state.stepStart = now;
            state.revealStart = reduceMotion ? -1 : now;
            updateStepUI();
          } else {
            state.playing = false;
            state.revealStart = -1;
            updateStepUI();
          }
        }
      }
      render(now);
      syncBar(now);
      if (state.playing || state.revealStart >= 0) ensureTicker();
    }
    function ensureTicker() {
      if (!state.ticker) state.ticker = requestAnimationFrame(tick);
    }
    function goStep(n) {
      const total = PROOFS[state.tab].steps.length;
      state.playing = false;
      state.step = clamp(n, 0, total - 1);
      const now = nowMs();
      state.revealStart = reduceMotion ? -1 : now;
      updateStepUI();
      render(now);
      syncBar(now);
      if (state.revealStart >= 0) ensureTicker();
    }
    function stopPlaying() {
      state.playing = false;
      state.revealStart = -1;
      const now = nowMs();
      updateStepUI();
      render(now);
      syncBar(now);
    }
    function startPlaying() {
      const total = PROOFS[state.tab].steps.length;
      const now = nowMs();
      if (state.step >= total - 1) {
        state.step = 0;
        state.revealStart = reduceMotion ? -1 : now;
      }
      state.playing = true;
      state.stepStart = now;
      updateStepUI();
      render(now);
      syncBar(now);
      ensureTicker();
    }
    function setTab(tab, opts = {}) {
      if (!PROOFS[tab]) return;
      state.tab = tab;
      state.step = 0;
      state.playing = false;
      const now = nowMs();
      state.revealStart = opts.immediate || reduceMotion ? -1 : now;
      tabs.forEach(t => {
        const on = t.dataset.proof === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      const p = PROOFS[tab];
      tagEl.textContent = p.tag;
      titleEl.textContent = p.title;
      claimEl.innerHTML = p.claim;
      noteEl.innerHTML = p.note;
      buildSteps();
      panel.setAttribute('aria-labelledby', 'tab-' + tab);
      render(now);
      syncBar(now);
      if (state.revealStart >= 0) ensureTicker();
    }

    tabs.forEach((t, idx) => {
      t.addEventListener('click', () => setTab(t.dataset.proof));
      t.addEventListener('keydown', e => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        next.focus();
        setTab(next.dataset.proof);
      });
    });
    stepsEl.addEventListener('click', e => {
      const btn = e.target.closest('.proof-step-btn');
      if (!btn) return;
      const n = Number(btn.dataset.step);
      if (n === state.step && !state.playing) return;
      goStep(n);
    });
    dotsEl.addEventListener('click', e => {
      const dot = e.target.closest('.proof-dot');
      if (!dot) return;
      const n = Number(dot.dataset.step);
      if (n === state.step && !state.playing) return;
      goStep(n);
    });
    prevBtn.addEventListener('click', () => { if (state.step > 0) goStep(state.step - 1); });
    nextBtn.addEventListener('click', () => { if (state.step < PROOFS[state.tab].steps.length - 1) goStep(state.step + 1); });
    playBtn.addEventListener('click', () => { if (state.playing) stopPlaying(); else startPlaying(); });
    $$('[data-open-proof]').forEach(a => {
      a.addEventListener('click', () => setTab(a.dataset.openProof));
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && state.playing) stopPlaying();
    });
    resizeHandlers.add(() => {
      const now = nowMs();
      if (state.playing) state.stepStart = now;
      render(now);
      syncBar(now);
    });

    setTab('ext', { immediate: true });
    return { setTab };
  }

  /* ======================================================================
     04 例 1 示意图
     ====================================================================== */
  function drawEx1() {
    const canvas = $('#ex1Canvas');
    if (!canvas) return;
    const layer = getLayer(canvas);
    const { w, h, ctx } = layer.prepare();
    if (w < 2 || h < 2) return;
    const gc = { r1: 1.5, r2: 4.0, d: 6.5 };
    const cfg = computeConfig(gc.r1, gc.r2, gc.d);
    const v = createView(w, h, 16, 9, { ox: 1.1, oy: 0.15 });
    const fs = clamp(w * 0.022, 11, 14);
    // 连心线
    linePx(ctx, v.X(-6.8), v.Y(0), v.X(9.0), v.Y(0), rgba(C.ink, 0.28), 1.2, [4, 5]);
    // 圆填充
    drawCircle(ctx, v, cfg.O1, gc.r1, C.blue, { fill: 0.055, stroke: false });
    drawCircle(ctx, v, cfg.O2, gc.r2, C.red, { fill: 0.05, stroke: false });
    const drawSet = (lines, color) => lines.forEach(line => {
      drawInfiniteLine(ctx, v, line, color, 1.7, 0.88);
      if (line.len > 0.03) {
        const [x1p, y1p] = v.pt(line.T1), [x2p, y2p] = v.pt(line.T2);
        linePx(ctx, x1p, y1p, x2p, y2p, color, 2.7, null, 0.95);
      }
      [line.T1, line.T2].forEach(T => drawDot(ctx, v.X(T.x), v.Y(T.y), 3.6, color, { ringW: 2 }));
    });
    drawSet(cfg.intLines, C.green);
    drawSet(cfg.extLines, C.ink);
    drawCircle(ctx, v, cfg.O1, gc.r1, C.blue, { fill: 0, width: 2.2 });
    drawCircle(ctx, v, cfg.O2, gc.r2, C.red, { fill: 0, width: 2.2 });
    const o1 = v.pt(cfg.O1), o2 = v.pt(cfg.O2);
    drawDot(ctx, o1[0], o1[1], 4.2, C.blue);
    drawDot(ctx, o2[0], o2[1], 4.2, C.red);
    pointLabel(ctx, 'O₁', o1[0], o1[1], C.blue, fs + 1, -14, 19);
    pointLabel(ctx, 'O₂', o2[0], o2[1], C.red, fs + 1, 15, 19);
    drawBadge(ctx, 'r₁ = 3', o1[0] - 2, o1[1] - 36, {
      size: fs - 1.8, font: 'sans', bg: '#fffaf0', fg: C.blue, border: 'rgba(29,92,134,.35)', padX: 7, padY: 3.5, radius: 8,
    });
    drawBadge(ctx, 'r₂ = 8', o2[0] + 20, o2[1] - 38, {
      size: fs - 1.8, font: 'sans', bg: '#fffaf0', fg: C.red, border: 'rgba(200,69,44,.35)', padX: 7, padY: 3.5, radius: 8,
    });
    drawBadge(ctx, 'd = 13', (o1[0] + o2[0]) / 2, v.Y(0) + 36, {
      size: Math.max(10.5, fs - 2.2), font: 'mono', bg: '#fffaf0', fg: C.inkSoft, border: 'rgba(23,37,45,.18)', padX: 8, padY: 3.5, radius: 999,
    });
  }

  /* ======================================================================
     04 方程视角：由方程判别条数并求公切线方程
     ====================================================================== */
  const EQ_INPUT_IDS = ['eqD1', 'eqE1', 'eqF1', 'eqD2', 'eqE2', 'eqF2'];
  const EQ_PRESETS = {
    classic: [0, 0, -9, -26, 0, 105],
    equal: [6, 0, 5, -6, 0, 5],
    'touch-out': [0, 0, -4, -10, 0, 16],
    intersect: [0, 0, -16, -10, 0, 16],
    'touch-in': [0, 0, -4, -6, 0, -16],
    contained: [0, 0, -1, -2, 0, -15],
    coincident: [0, 0, -4, 0, 0, -4],
  };

  function fmtG(v, n = 2) {
    if (!isFinite(v)) return '—';
    const r = Math.round(v * 10 ** n) / 10 ** n;
    if (Math.abs(r) < 10 ** (-n) / 2) return '0';
    return String(r).replace('-', '−');
  }
  function gcdInt(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) { const t = a % b; a = b; b = t; }
    return a || 1;
  }
  function intFormOfLine(a, b, c) {
    // 只有三项同时落在机器精度附近的整数上才采用整系数，避免把无理数硬凑成整数
    for (let m = 1; m <= 60; m++) {
      const arr = [a * m, b * m, c * m];
      if (arr.every(v => Math.abs(v - Math.round(v)) < 1e-6)) {
        let ints = arr.map(v => Math.round(v));
        const g = ints.reduce((acc, v) => gcdInt(acc, v), 0) || 1;
        if (g > 1) ints = ints.map(v => v / g);
        if (Math.max(...ints.map(v => Math.abs(v))) <= 120) return ints;
      }
    }
    return null;
  }
  function eqStringFromCoefs(a, b, c, dec) {
    const eps = dec ? 0.0005 : 1e-9;
    const terms = [];
    const mk = (v, vn) => {
      if (Math.abs(v) < eps) return;
      const abs = Math.abs(v);
      const str = dec ? abs.toFixed(3) : String(abs);
      const isOne = dec ? str === '1.000' : Math.abs(abs - 1) < 1e-9;
      terms.push({ sign: v < 0 ? '−' : '+', body: (isOne ? '' : str) + vn });
    };
    mk(a, 'x'); mk(b, 'y'); mk(c, '');
    if (!terms.length) return '0 = 0';
    if (terms[0].sign === '−') terms.forEach(t => { t.sign = t.sign === '−' ? '+' : '−'; });
    let out = (terms[0].sign === '−' ? '−' : '') + terms[0].body;
    for (let i = 1; i < terms.length; i++) out += ` ${terms[i].sign} ${terms[i].body}`;
    return out + ' = 0';
  }
  function formatLineEq(n, h) {
    const a = n.x, b = n.y, c = -h;
    const ints = intFormOfLine(a, b, c);
    if (ints) return eqStringFromCoefs(ints[0], ints[1], ints[2], false);
    let A = Math.round(a * 1000) / 1000;
    let B = Math.round(b * 1000) / 1000;
    let C = Math.round(c * 1000) / 1000;
    if (A < -0.0005 || (Math.abs(A) <= 0.0005 && B < -0.0005)) { A = -A; B = -B; C = -C; }
    return eqStringFromCoefs(A + 0, B + 0, C + 0, true);
  }

  function computeGeneralLines(c1, c2) {
    const dx = c2.x - c1.x, dy = c2.y - c1.y;
    const d = Math.hypot(dx, dy);
    const rel = relationOf(c1.r, c2.r, d);
    const out = { rel, d, extLines: [], intLines: [] };
    if (d <= TOL || rel.key === 'coincident' || rel.key === 'concentric') return out;
    const e = { x: dx / d, y: dy / d };
    const ep = { x: -e.y, y: e.x };
    const build = (kind, count) => {
      if (!count || !isFinite(count)) return [];
      const eta = kind === 'ext' ? c1.r - c2.r : c1.r + c2.r;
      const ratio = clamp(eta / d, -1, 1);
      const l = Math.sqrt(Math.max(0, d * d - eta * eta));
      const makeLine = n => {
        const h = n.x * c1.x + n.y * c1.y + c1.r;
        const T1 = { x: c1.x + c1.r * n.x, y: c1.y + c1.r * n.y };
        const T2 = kind === 'ext'
          ? { x: c2.x + c2.r * n.x, y: c2.y + c2.r * n.y }
          : { x: c2.x - c2.r * n.x, y: c2.y - c2.r * n.y };
        return { n, h, T1, T2, len: Math.hypot(T2.x - T1.x, T2.y - T1.y), kind };
      };
      if (count === 1 || l < 1e-7) return [makeLine({ x: ratio * e.x, y: ratio * e.y })];
      const fa = ratio, fb = l / d;
      return [
        makeLine({ x: fa * e.x + fb * ep.x, y: fa * e.y + fb * ep.y }),
        makeLine({ x: fa * e.x - fb * ep.x, y: fa * e.y - fb * ep.y }),
      ];
    };
    out.extLines = build('ext', rel.ext);
    out.intLines = build('int', rel.int);
    return out;
  }

  function initEquations() {
    const canvas = $('#eqCanvas');
    if (!canvas) return;
    const layer = getLayer(canvas);
    const inputs = EQ_INPUT_IDS.map(id => document.getElementById(id));
    const presets = $$('.eq-preset');
    const errEl = $('#eqError');
    const pill = $('#eqStagePill'), stageText = $('#eqStageText');
    const relEl = $('#eqRel'), countEl = $('#eqCount'), calcEl = $('#eqCalc'), testEl = $('#eqTest');
    const listEl = $('#eqLineList'), footEl = $('#eqFootnote'), linesHead = $('.eq-lines-head');
    const state = { valid: false, c1: null, c2: null, cfg: null, lines: [], hover: -1 };
    let raf = 0;

    function requestEq() {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; drawEq(); });
    }

    function setInvalid(msg) {
      state.valid = false;
      state.lines = [];
      state.hover = -1;
      errEl.textContent = msg;
      errEl.hidden = false;
      pill.dataset.rel = 'none';
      stageText.textContent = '方程无效';
      relEl.textContent = '方程无效';
      countEl.hidden = true;
      countEl.textContent = '';
      testEl.hidden = true;
      linesHead.hidden = true;
      calcEl.textContent = '';
      testEl.textContent = '';
      listEl.innerHTML = '';
      footEl.textContent = '请先修改系数，使两个方程都表示实圆（ρ = D² + E² − 4F > 0）。';
      requestEq();
    }

    function compute() {
      const vals = inputs.map(el => parseFloat(el.value));
      const [D1, E1, F1, D2, E2, F2] = vals;
      if (vals.some(v => !isFinite(v))) {
        setInvalid('请填写完整的系数：D₁、E₁、F₁、D₂、E₂、F₂ 都必须是数。');
        return;
      }
      const rho1 = D1 * D1 + E1 * E1 - 4 * F1;
      const rho2 = D2 * D2 + E2 * E2 - 4 * F2;
      if (rho1 <= 1e-9 || rho2 <= 1e-9) {
        const bad = [];
        if (rho1 <= 1e-9) bad.push(`圆 O₁ 的 D₁² + E₁² − 4F₁ = ${fmtG(rho1, 3)} ≤ 0`);
        if (rho2 <= 1e-9) bad.push(`圆 O₂ 的 D₂² + E₂² − 4F₂ = ${fmtG(rho2, 3)} ≤ 0`);
        setInvalid(`方程不表示实圆：${bad.join('；')}。请检查系数。`);
        return;
      }
      const c1 = { x: -D1 / 2, y: -E1 / 2, r: 0.5 * Math.sqrt(rho1) };
      const c2 = { x: -D2 / 2, y: -E2 / 2, r: 0.5 * Math.sqrt(rho2) };
      const cfg = computeGeneralLines(c1, c2);
      const rel = cfg.rel;
      const lines = [
        ...cfg.extLines.map((line, i, arr) => ({ ...line, label: arr.length === 2 ? `外公切线 ${i + 1}` : '外公切线（唯一）' })),
        ...cfg.intLines.map((line, i, arr) => ({ ...line, label: arr.length === 2 ? `内公切线 ${i + 1}` : '内公切线（唯一）' })),
      ];
      state.valid = true;
      state.c1 = c1; state.c2 = c2; state.cfg = cfg; state.lines = lines; state.hover = -1;
      errEl.hidden = true;
      errEl.textContent = '';

      pill.dataset.rel = rel.key;
      stageText.textContent = `${rel.label} · ${countText(rel.total)}公切线`;
      relEl.textContent = rel.label;
      countEl.hidden = false;
      testEl.hidden = false;
      linesHead.hidden = false;
      countEl.textContent = `${countText(rel.total)}公切线`;
      calcEl.textContent = `O₁(${fmtG(c1.x)}, ${fmtG(c1.y)})，r₁ = ${fmtG(c1.r)}；　O₂(${fmtG(c2.x)}, ${fmtG(c2.y)})，r₂ = ${fmtG(c2.r)}；　d = ${fmtG(cfg.d)}`;

      const s = Math.hypot(D1 - D2, E1 - E2);
      const sp1 = Math.sqrt(rho1), sp2 = Math.sqrt(rho2);
      const sum = sp1 + sp2, diff = Math.abs(sp1 - sp2);
      let test = '';
      switch (rel.key) {
        case 'separate': test = `s = ${fmtG(s)} &gt; √ρ₁ + √ρ₂ = ${fmtG(sum)}　⇒　<span class="nw">外离，4 条</span>`; break;
        case 'touch-out': test = `s = ${fmtG(s)} = √ρ₁ + √ρ₂ = ${fmtG(sum)}　⇒　<span class="nw">外切，3 条</span>`; break;
        case 'intersect': test = `|√ρ₁ − √ρ₂| = ${fmtG(diff)} &lt; s = ${fmtG(s)} &lt; √ρ₁ + √ρ₂ = ${fmtG(sum)}　⇒　<span class="nw">相交，2 条</span>`; break;
        case 'touch-in': test = `s = ${fmtG(s)} = |√ρ₁ − √ρ₂| = ${fmtG(diff)} &gt; 0　⇒　<span class="nw">内切，1 条</span>`; break;
        case 'contained': test = `s = ${fmtG(s)} &lt; |√ρ₁ − √ρ₂| = ${fmtG(diff)}　⇒　<span class="nw">内含，0 条</span>`; break;
        case 'concentric': test = `s = 0 &lt; |√ρ₁ − √ρ₂| = ${fmtG(diff)}　⇒　<span class="nw">内含（同心），0 条</span>`; break;
        case 'coincident': test = `s = 0 且 ρ₁ = ρ₂ = ${fmtG(rho1)}　⇒　<span class="nw">两圆重合，无数条</span>`; break;
        default: break;
      }
      testEl.innerHTML = `系数判别：${test}`;

      if (rel.key === 'coincident') {
        listEl.innerHTML = '<li class="eq-empty">两方程表示同一个圆：圆上任意一点的切线都同时与两圆相切，公切线共 <b>无数条</b>。过圆上一点 (x₀, y₀) 的切线为 (x₀ − a)(x − a) + (y₀ − b)(y − b) = r²。</li>';
        footEl.textContent = '判别表把 s = 0 且 ρ₁ = ρ₂ 单列为“无数条”；图中画出其中 6 条切线作为示意。';
      } else if (!lines.length) {
        listEl.innerHTML = '<li class="eq-empty">无论外公切线（η = r₁ − r₂）还是内公切线（η = r₁ + r₂），都满足 |η| &gt; d，方程 n · u = η 无解，所以两圆没有公切线。</li>';
        footEl.textContent = 'l = √(d² − η²) 无实数解，对应这一类公切线不存在。';
      } else {
        listEl.innerHTML = lines.map((line, idx) => `
          <li class="eq-line-item" tabindex="0" data-idx="${idx}">
            <div class="eq-line-top">
              <span class="eq-line-tag ${line.kind === 'ext' ? 'ext' : 'int'}">${line.label}</span>
              <span class="eq-line-eq">${formatLineEq(line.n, line.h)}</span>
            </div>
            <div class="eq-line-pts">切点 T₁(${fmtG(line.T1.x, 3)}, ${fmtG(line.T1.y, 3)})，T₂(${fmtG(line.T2.x, 3)}, ${fmtG(line.T2.y, 3)})</div>
          </li>`).join('');
        footEl.textContent = '能化为较小整数时自动显示整系数，否则保留三位小数；整体乘以同一非零数仍为同一直线。悬停或聚焦某一方程，可在图中高亮对应直线。';
        $$('.eq-line-item', listEl).forEach(el => {
          const idx = Number(el.dataset.idx);
          el.addEventListener('mouseenter', () => { state.hover = idx; requestEq(); });
          el.addEventListener('mouseleave', () => { if (state.hover === idx) { state.hover = -1; requestEq(); } });
          el.addEventListener('focus', () => { state.hover = idx; requestEq(); });
          el.addEventListener('blur', () => { if (state.hover === idx) { state.hover = -1; requestEq(); } });
        });
      }
      requestEq();
    }

    function drawEq() {
      const { w, h, ctx } = layer.prepare();
      if (w < 2 || h < 2) return;
      if (!state.valid) {
        drawLabel(ctx, '方程不表示实圆', w / 2, h / 2 - 9, { color: C.muted, size: clamp(w * 0.03, 12.5, 15.5), weight: 700, font: 'sans' });
        drawLabel(ctx, '请修改上方系数', w / 2, h / 2 + 18, { color: C.muted, size: clamp(w * 0.024, 11, 12.5), weight: 500, font: 'sans' });
        return;
      }
      const { c1, c2, cfg } = state;
      const rel = cfg.rel;
      const minX = Math.min(c1.x - c1.r, c2.x - c2.r), maxX = Math.max(c1.x + c1.r, c2.x + c2.r);
      const minY = Math.min(c1.y - c1.r, c2.y - c2.r), maxY = Math.max(c1.y + c1.r, c2.y + c2.r);
      const spanX = Math.max(maxX - minX, 1e-6), spanY = Math.max(maxY - minY, 1e-6);
      const pad = Math.max(spanX, spanY) * 0.18 + 0.45;
      let vw = spanX + pad * 2, vh = spanY + pad * 2;
      const aspect = w / h;
      if (vw / vh < aspect) vw = vh * aspect; else vh = vw / aspect;
      const v = createView(w, h, vw, vh, { ox: (minX + maxX) / 2, oy: (minY + maxY) / 2 });
      const ptFs = clamp(w * 0.021, 12, 15.5);

      if (rel.key === 'coincident') {
        const O = { x: c1.x, y: c1.y };
        drawCircle(ctx, v, O, c1.r, C.blue, { fill: 0.055, stroke: false });
        const rot = 0.3;
        for (let i = 0; i < 6; i++) {
          const a = rot + (i * Math.PI) / 6;
          const nx = Math.cos(a), ny = Math.sin(a);
          const hval = nx * c1.x + ny * c1.y + c1.r;
          const T = { x: c1.x + c1.r * nx, y: c1.y + c1.r * ny };
          const bx = nx * hval, by = ny * hval;
          linePx(ctx, v.X(bx + ny * 60), v.Y(by - nx * 60), v.X(bx - ny * 60), v.Y(by + nx * 60), rgba(C.ink, 0.7), 1.6);
          drawDot(ctx, v.X(T.x), v.Y(T.y), 3.4, C.ink, { ringW: 2 });
        }
        drawCircle(ctx, v, O, c1.r, C.blue, { fill: 0, width: 2.3 });
        drawCircle(ctx, v, O, c2.r, C.red, { fill: 0, width: 2.0, dash: [7, 6], alpha: 0.9 });
        const p = v.pt(O);
        drawDot(ctx, p[0], p[1], 4.4, C.ink);
        pointLabel(ctx, 'O₁ ≡ O₂', p[0], p[1] + 25, C.ink, ptFs);
        return;
      }

      if (cfg.d > TOL) linePx(ctx, v.X(c1.x), v.Y(c1.y), v.X(c2.x), v.Y(c2.y), rgba(C.ink, 0.36), 1.3, [4, 5]);
      drawCircle(ctx, v, c1, c1.r, C.blue, { fill: 0.05, stroke: false });
      drawCircle(ctx, v, c2, c2.r, C.red, { fill: 0.045, stroke: false });

      // 先画普通直线，再画高亮直线
      const ordered = state.lines.map((line, idx) => ({ line, idx })).sort((a, b) => (a.idx === state.hover ? 1 : 0) - (b.idx === state.hover ? 1 : 0));
      ordered.forEach(({ line, idx }) => {
        const hl = idx === state.hover;
        const dim = state.hover >= 0 && !hl;
        const color = hl ? C.gold : (line.kind === 'ext' ? C.ink : C.green);
        const alpha = dim ? 0.26 : 0.9;
        drawInfiniteLine(ctx, v, line, color, hl ? 2.8 : 1.7, alpha);
        if (line.len > 0.025) {
          const [x1p, y1p] = v.pt(line.T1), [x2p, y2p] = v.pt(line.T2);
          linePx(ctx, x1p, y1p, x2p, y2p, color, hl ? 4.2 : 2.8, null, dim ? 0.22 : 0.95);
        }
      });

      drawCircle(ctx, v, c1, c1.r, C.blue, { fill: 0, width: 2.2 });
      drawCircle(ctx, v, c2, c2.r, C.red, { fill: 0, width: 2.2 });

      state.lines.forEach((line, idx) => {
        const hl = idx === state.hover;
        const dim = state.hover >= 0 && !hl;
        const color = hl ? C.gold : (line.kind === 'ext' ? C.ink : C.green);
        [line.T1, line.T2].forEach(T => drawDot(ctx, v.X(T.x), v.Y(T.y), hl ? 4.7 : clamp(w * 0.01, 3.2, 3.9), color, { alpha: dim ? 0.25 : 1, ringW: 2.1 }));
      });

      const o1 = v.pt(c1), o2 = v.pt(c2);
      drawDot(ctx, o1[0], o1[1], 4.2, C.blue);
      drawDot(ctx, o2[0], o2[1], 4.2, C.red);
      pointLabel(ctx, 'O₁', o1[0], o1[1], C.blue, ptFs, -14, 19);
      pointLabel(ctx, 'O₂', o2[0], o2[1], C.red, ptFs, 15, 19);
    }

    inputs.forEach(el => el.addEventListener('input', () => {
      presets.forEach(b => b.classList.remove('is-active'));
      compute();
    }));
    presets.forEach(btn => btn.addEventListener('click', () => {
      const vals = EQ_PRESETS[btn.dataset.eq];
      if (!vals) return;
      inputs.forEach((el, i) => { el.value = vals[i]; });
      presets.forEach(b => b.classList.toggle('is-active', b === btn));
      compute();
    }));

    resizeHandlers.add(requestEq);
    compute();
  }

  /* ======================================================================
     05 随堂检测
     ====================================================================== */
  const QUIZ_DATA = [
    {
      tag: '位置关系',
      q: '两圆半径分别为 2 和 7，圆心距为 9，则两圆的公切线共有（　）',
      options: ['4 条', '3 条', '2 条', '1 条'],
      answer: 1,
      explain: 'r₁ + r₂ = 2 + 7 = 9 = d，两圆外切。此时有 2 条外公切线和 1 条内公切线（过切点且垂直于连心线），共 <b>3 条</b>。',
    },
    {
      tag: '内公切线长',
      q: '两圆半径分别为 3 和 5，圆心距为 10，则两圆的内公切线长为（　）',
      options: ['6', '8', '2√21', '4'],
      answer: 0,
      explain: '因为 d = 10 &gt; 3 + 5 = 8，内公切线存在。<b>l内 = √(d² − (r₁ + r₂)²) = √(10² − 8²) = √36 = 6</b>。注意不要与外公切线长 √(10² − 2²) = 4√6 混淆。',
    },
    {
      tag: '内切',
      q: '两圆半径分别为 1 和 4，圆心距为 3，则两圆的公切线条数为（　）',
      options: ['4 条', '3 条', '2 条', '1 条'],
      answer: 3,
      explain: '|r₂ − r₁| = 4 − 1 = 3 = d，两圆内切。<b>只有 1 条外公切线</b>（过切点且垂直于连心线），没有内公切线。',
    },
    {
      tag: '概念辨析',
      q: '下列关于公切线的说法中，正确的是（　）',
      options: [
        '两圆外离时，两条外公切线长相等，且等于 √(d² − (r₁ + r₂)²)',
        '两圆外切时，内公切线长为 0，两条内公切线重合为一条',
        '两圆相交时，有一条外公切线和一条内公切线',
        '两圆同心且半径相等时，没有公切线',
      ],
      answer: 1,
      explain: 'A 错：外公切线用半径差 √(d² − (r₁ − r₂)²)；C 错：相交时有 2 条外公切线、0 条内公切线；D 错：同心等圆重合，任意切线都是公切线，共无数条。B 对：d = r₁ + r₂ 时 l内 = 0，两条内公切线合并为切点处的那一条切线。',
    },
  ];

  function initQuiz() {
    const list = $('#quizList');
    if (!list) return;
    const meter = $('#quizMeter'), bar = $('#quizBar');
    const result = $('#quizResult'), qrScore = $('#qrScore'), qrTitle = $('#qrTitle'), qrText = $('#qrText'), resetBtn = $('#quizReset');
    const answers = new Array(QUIZ_DATA.length).fill(null);

    function updateMeter() {
      const done = answers.filter(a => a !== null).length;
      const right = answers.filter((a, i) => a === QUIZ_DATA[i].answer).length;
      meter.innerHTML = `已答 <b>${done}</b> / ${QUIZ_DATA.length} · 答对 <b>${right}</b>`;
      bar.style.width = ((done / QUIZ_DATA.length) * 100) + '%';
      if (done === QUIZ_DATA.length) {
        qrScore.textContent = `${right} / ${QUIZ_DATA.length}`;
        if (right === QUIZ_DATA.length) {
          qrTitle.textContent = '满分！';
          qrText.textContent = '分类、公式与存在条件都已掌握，可以回到实验室试试更极端的半径与距离。';
        } else if (right === QUIZ_DATA.length - 1) {
          qrTitle.textContent = '只差一点！';
          qrText.textContent = '回看错题的解析，重点留意公式中是“减差”还是“加和”，以及等号成立时的合并情形。';
        } else {
          qrTitle.textContent = '再回来看看证明吧';
          qrText.textContent = '建议重看三个证明动画，再到实验室里拖一拖，然后把错题重新做一遍。';
        }
        result.classList.add('is-visible');
      } else {
        result.classList.remove('is-visible');
      }
    }

    function render() {
      list.innerHTML = QUIZ_DATA.map((item, qi) => `
        <article class="quiz-card card" data-q="${qi}">
          <div class="q-head"><span class="q-no-badge">Q${qi + 1}</span><span class="q-tag">${item.tag}</span></div>
          <h3 class="q-text">${item.q}</h3>
          <div class="q-options" role="group" aria-label="第 ${qi + 1} 题选项">
            ${item.options.map((opt, oi) => `
              <button class="q-option" type="button" data-qi="${qi}" data-oi="${oi}">
                <span class="opt-key" aria-hidden="true">${'ABCD'[oi]}</span><span>${opt}</span>
              </button>`).join('')}
          </div>
          <div class="q-explain" hidden></div>
        </article>`).join('');
      updateMeter();
    }

    list.addEventListener('click', e => {
      const btn = e.target.closest('.q-option');
      if (!btn) return;
      const qi = Number(btn.dataset.qi), oi = Number(btn.dataset.oi);
      if (answers[qi] !== null) return;
      answers[qi] = oi;
      const item = QUIZ_DATA[qi];
      const card = btn.closest('.quiz-card');
      const ok = oi === item.answer;
      card.classList.add('is-answered');
      $$('.q-option', card).forEach((b, idx) => {
        b.disabled = true;
        if (idx === item.answer) b.classList.add('is-correct');
        else if (idx === oi) b.classList.add('is-wrong');
        else b.classList.add('is-dim');
      });
      const ex = $('.q-explain', card);
      ex.hidden = false;
      ex.classList.add(ok ? 'is-correct' : 'is-wrong');
      ex.innerHTML = `<div class="qv">${ok ? '✓ 回答正确' : '✗ 再想想'}</div><p>${item.explain}</p>`;
      updateMeter();
    });

    resetBtn.addEventListener('click', () => {
      answers.fill(null);
      render();
      result.classList.remove('is-visible');
    });

    render();
  }

  /* ======================================================================
     启动
     ====================================================================== */
  function init() {
    initChrome();
    initReveal();
    initHero();
    drawMinis();
    initLab();
    initProofs();
    drawEx1();
    initEquations();
    initQuiz();
    resizeHandlers.add(drawMinis);
    resizeHandlers.add(drawEx1);

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(queueResizeRedraw);
      $$('.lab-canvas-holder, .proof-canvas-holder, .rel-fig, .ex-figure, .eq-stage').forEach(el => ro.observe(el));
    }
    queueResizeRedraw();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();