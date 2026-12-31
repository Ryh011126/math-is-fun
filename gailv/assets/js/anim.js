/* Math is Fun · 概率与统计讲义 —— 8 个交互动画（Canvas）
   每个动画的解析结果均由公式直接计算，并与页面/脚本校验值一致。 */
(function () {
  'use strict';
  var C = {
    accent: '#966038', accentDark: '#704325', bar: '#ead3b3', barHL: '#c9a06f', barHL2: '#dcc3a0',
    sage: '#526e63', sageSoft: 'rgba(82,110,99,0.14)', red: '#b23b2c', ink: '#292b28',
    muted: '#74746d', grid: '#ded7ca', paper: '#fffdf9', orig: '#6f8595', blue: '#3d5a80'
  };
  var CN_FONT = '"Microsoft YaHei","PingFang SC",system-ui,sans-serif';
  var SERIF = 'Georgia,"Times New Roman",serif';

  function $(id) { return document.getElementById(id); }
  function prep(id) {
    var c = $(id); if (!c) return null;
    if (!c.dataset.dpr) {
      var dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
      c.dataset.w = c.width; c.dataset.h = c.height; c.dataset.dpr = dpr;
      c.width = c.dataset.w * dpr; c.height = c.dataset.h * dpr;
    }
    var W = +c.dataset.w, H = +c.dataset.h;
    var ctx = c.getContext('2d');
    ctx.setTransform(+c.dataset.dpr, 0, 0, +c.dataset.dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    return { c: c, ctx: ctx, W: W, H: H };
  }
  function line(ctx, x1, y1, x2, y2, color, w, dash) {
    ctx.save(); ctx.beginPath(); ctx.strokeStyle = color || C.ink; ctx.lineWidth = w || 1;
    if (dash) ctx.setLineDash(dash);
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function circle(ctx, x, y, r, fill, stroke, sw) {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw || 1.2; ctx.stroke(); }
    ctx.restore();
  }
  function text(ctx, s, x, y, o) {
    o = o || {};
    ctx.save();
    ctx.font = (o.weight || 'normal') + ' ' + (o.size || 12) + 'px ' + (o.font || CN_FONT);
    ctx.fillStyle = o.color || C.ink;
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = o.baseline || 'alphabetic';
    ctx.fillText(s, x, y);
    ctx.restore();
  }
  function fmt(x, d) {
    if (d === undefined) d = 2;
    var v = (+x).toFixed(d);
    if (v.indexOf('.') >= 0) v = v.replace(/0+$/, '').replace(/\.$/, '');
    if (v === '-0') v = '0';
    return v;
  }
  function r6(x) { return Math.round(x * 1e6) / 1e6; }
  function lgamma(z) {
    var g = 7, p = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z);
    z -= 1; var x = p[0];
    for (var i = 1; i < g + 2; i++) x += p[i] / (z + i);
    var t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  function lnC(n, k) {
    if (k < 0 || k > n || n < 0) return -Infinity;
    return lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1);
  }
  function erf(x) {
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.5 * x);
    var tau = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 +
      t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 +
        t * (-0.82215223 + t * 0.17087277)))))))));
    return s * (1 - tau);
  }
  function erfc(x) { return 1 - erf(x); }
  function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }

  /* ================= 动画 1：频率分布直方图 ================= */
  function initHist() {
    var cv = $('cv-hist'), out = $('hist-out'); if (!cv || !out) return;
    var bins = [[0, 10], [10, 20], [20, 30], [30, 40], [40, 50], [50, 60], [60, 70], [70, 80], [80, 90]];
    var h = [0.001, 0.002, 0.012, 0.017, 0.023, 0.020, 0.017, 0.006, 0.002];
    var d = 10, N = 100, ymax = 0.027;
    var L = 70, R = 20, T = 22, B = 46, W = 660, H = 330, pw = W - L - R, ph = H - T - B;
    var mu = 0; for (var i = 0; i < h.length; i++) mu += (bins[i][0] + 5) * (h[i] * d);
    var showMed = false, showMean = false;
    var med = 0, acc = 0;
    for (var j = 0; j < h.length; j++) {
      var f = h[j] * d;
      if (acc + f >= 0.5) { med = bins[j][0] + (0.5 - acc) / f * d; break; }
      acc += f;
    }
    var kEl = $('hist-k'), medBtn = $('hist-med'), meanBtn = $('hist-mean');
    function draw() {
      var p = prep('cv-hist'); if (!p) return; var ctx = p.ctx;
      var k = +kEl.value;
      var sx = pw / 90, sy = ph / ymax;
      var yt = [0, 0.005, 0.010, 0.015, 0.020, 0.025];
      for (var t = 0; t < yt.length; t++) {
        var y = T + ph - yt[t] * sy;
        line(ctx, L, y, L + pw, y, C.grid, 1, [3, 3]);
        text(ctx, yt[t].toFixed(3), L - 7, y + 4, { size: 11, color: C.muted, align: 'right', font: SERIF });
      }
      for (var i = 0; i < bins.length; i++) {
        var x = L + bins[i][0] * sx, w = d * sx, hh = h[i] * sy;
        ctx.fillStyle = (i === k) ? C.barHL : C.bar;
        ctx.fillRect(x, T + ph - hh, w, hh);
        ctx.strokeStyle = (i === k) ? C.accentDark : C.accent; ctx.lineWidth = (i === k) ? 2 : 1.3;
        ctx.strokeRect(x, T + ph - hh, w, hh);
        text(ctx, (bins[i][0] + 5).toString(), x + w / 2 + (k === i ? 0 : 0), T + ph - hh - 5, { size: 10.5, color: C.muted, align: 'center', font: SERIF });
      }
      line(ctx, L, T + ph, L + pw, T + ph, C.ink, 1.5);
      line(ctx, L, T - 4, L, T + ph, C.ink, 1.5);
      for (var v = 0; v <= 90; v += 10) {
        var xx = L + v * sx;
        line(ctx, xx, T + ph, xx, T + ph + 4, C.ink, 1.1);
        text(ctx, v.toString(), xx, T + ph + 17, { size: 11, color: C.muted, align: 'center', font: SERIF });
      }
      text(ctx, '年龄 / 岁', L + pw / 2, H - 9, { size: 12, color: C.muted, align: 'center' });
      ctx.save(); ctx.translate(19, T + ph / 2); ctx.rotate(-Math.PI / 2);
      text(ctx, '频率/组距', 0, 0, { size: 12, color: C.muted, align: 'center' }); ctx.restore();
      if (showMean) {
        var mx = L + mu * sx;
        line(ctx, mx, T + 4, mx, T + ph, C.sage, 2, [7, 4]);
        text(ctx, '平均数≈' + fmt(mu, 1), mx + 5, T + 16, { size: 12, color: C.sage, weight: 'bold' });
      }
      if (showMed) {
        var dx = L + med * sx;
        line(ctx, dx, T + 4, dx, T + ph, C.red, 2, [4, 3]);
        text(ctx, '中位数≈' + fmt(med, 1), dx + 5, T + 34, { size: 12, color: C.red, weight: 'bold' });
      }
      var fk = r6(h[k] * d), cum = 0; for (var q = 0; q <= k; q++) cum += r6(h[q] * d);
      out.innerHTML = '第 ' + (k + 1) + ' 组 [' + bins[k][0] + ', ' + bins[k][1] + ')：组距 <b>d = 10</b>，高 <b>h = ' + h[k].toFixed(3) +
        '</b>，面积 = h × d = <b>' + fk.toFixed(3) + '</b>，所以频率 = <b>' + fk.toFixed(3) + '</b>，频数 = 100 × ' + fk.toFixed(3) + ' = <b>' + Math.round(fk * 100) +
        '</b> 人；累计频率 = <b>' + cum.toFixed(2) + '</b>。所有 9 组面积之和 = <b>1</b>。' +
        (showMed ? ' 累计频率首次达到 0.5 的是 [40,50) 组：中位数 ≈ 40 + (0.5−0.32)/0.23 × 10 ≈ <b>' + fmt(med, 2) + '</b>。' : '') +
        (showMean ? ' 平均数 = Σ 组中值×频率 = <b>' + fmt(mu, 1) + '</b>。' : '');
    }
    kEl.addEventListener('input', draw);
    medBtn.addEventListener('click', function () { showMed = !showMed; medBtn.classList.toggle('on', showMed); draw(); });
    meanBtn.addEventListener('click', function () { showMean = !showMean; meanBtn.classList.toggle('on', showMean); draw(); });
    draw();
  }

  /* ================= 动画 2：线性变换与数字特征 ================= */
  function initVar() {
    var cv = $('cv-var'), out = $('var-out'); if (!cv || !out) return;
    var X = [3, 5, 5, 6, 8, 9];
    var mean = 6, med = 5.5, v0 = 4, s0 = 2, r0 = 6;
    var aEl = $('var-a'), bEl = $('var-b');
    var W = 660, H = 360, L = 46, R = 24, pw = W - L - R;
    function row(ctx, yAxis, values, lo, hi, color, meanVal, medVal, label, tag) {
      var sx = pw / (hi - lo);
      function X2(v) { return L + (v - lo) * sx; }
      line(ctx, L, yAxis, L + pw, yAxis, C.ink, 1.4);
      var step = (hi - lo) > 24 ? 4 : ((hi - lo) > 12 ? 2 : 1);
      var start = Math.ceil(lo / step) * step;
      for (var t = start; t <= hi + 1e-9; t += step) {
        line(ctx, X2(t), yAxis - 4, X2(t), yAxis + 4, C.muted, 1);
        text(ctx, fmt(t, 1), X2(t), yAxis + 18, { size: 10.5, color: C.muted, align: 'center', font: SERIF });
      }
      text(ctx, label, L, yAxis - 54, { size: 12.5, color: color, weight: 'bold' });
      text(ctx, tag, L + pw, yAxis - 54, { size: 11, color: C.muted, align: 'right' });
      // 均值线
      var mx = X2(meanVal);
      line(ctx, mx, yAxis - 36, mx, yAxis + 8, color, 1.6, [5, 4]);
      text(ctx, '平均 ' + fmt(meanVal, 2), mx, yAxis - 38, { size: 11, color: color, align: 'center', weight: 'bold' });
      // 中位数标记（菱形）
      var dx = X2(medVal);
      ctx.save(); ctx.translate(dx, yAxis + 30); ctx.rotate(Math.PI / 4); ctx.fillStyle = C.sage;
      ctx.fillRect(-4, -4, 8, 8); ctx.restore();
      text(ctx, '中位 ' + fmt(medVal, 2), dx, yAxis + 48, { size: 10.5, color: C.sage, align: 'center' });
      // 数据点（重叠的点在垂直方向稍微错开）
      var cnt = {};
      for (var i = 0; i < values.length; i++) {
        var v = values[i], key = v.toFixed(3), c = cnt[key] || 0; cnt[key] = c + 1;
        var cx = X2(v), cy = yAxis - 12 - c * 11;
        line(ctx, cx, yAxis, cx, cy + 5, color, 1, [2, 2]);
        circle(ctx, cx, cy, 5.4, color, C.paper, 1.4);
      }
    }
    function draw() {
      var p = prep('cv-var'); if (!p) return; var ctx = p.ctx;
      var a = +aEl.value, b = +bEl.value;
      var Y = X.map(function (x) { return a + b * x; });
      var meanY = a + b * mean, medY = a + b * med, varY = b * b * v0, stdY = Math.abs(b) * s0, rY = Math.abs(b) * r0;
      row(ctx, 84, X, -1, 11, C.orig, mean, med, '原数据 x', '（3, 5, 5, 6, 8, 9）');
      var lo = Math.min.apply(null, Y), hi = Math.max.apply(null, Y);
      var pad = Math.max(1, (hi - lo) * 0.15);
      lo = Math.floor(lo - pad); hi = Math.ceil(hi + pad);
      if (hi - lo > 40) { lo = Math.min.apply(null, Y) - 1; hi = Math.max.apply(null, Y) + 1; }
      row(ctx, 268, Y, lo, hi, C.accent, meanY, medY, '新数据 y = ' + fmt(a, 1) + (b >= 0 ? ' + ' : ' − ') + fmt(Math.abs(b), 1) + 'x', '（各数据整体平移、伸缩）');
      out.innerHTML = '取 <b>a = ' + fmt(a, 1) + '</b>，<b>b = ' + fmt(b, 1) + '</b>：平均数 ȳ = a + b x̄ = ' + fmt(meanY, 2) +
        '；中位数 = a + b·中位数 = ' + fmt(medY, 2) + '；方差 s<sub>y</sub>² = b²·s² = ' + fmt(b, 1) + '² × 4 = <b>' + fmt(varY, 2) +
        '</b>；标准差 s<sub>y</sub> = |b|·s = <b>' + fmt(stdY, 2) + '</b>；极差 = |b| × 6 = <b>' + fmt(rY, 2) + '</b>。' +
        (Math.abs(b) === 1 ? '（|b| = 1：离散程度不变。）' : '') + (b === 0 ? '（b = 0 时所有数据重合，方差为 0。）' : '');
    }
    aEl.addEventListener('input', draw); bEl.addEventListener('input', draw);
    $('var-reset').addEventListener('click', function () { aEl.value = 0; bEl.value = 1; draw(); });
    $('var-demo').addEventListener('click', function () { aEl.value = -3; bEl.value = 2; draw(); });
    draw();
  }

  /* ================= 动画 3：全概率与贝叶斯 ================= */
  function initBayes() {
    var cv = $('cv-bayes'), out = $('bay-out'); if (!cv || !out) return;
    var paEl = $('bay-pa'), pbaEl = $('bay-pba'), pbnEl = $('bay-pbn');
    function pill(ctx, s, x, y, color, bold) {
      ctx.save();
      ctx.font = (bold ? 'bold ' : 'normal ') + '11.5px ' + CN_FONT;
      var w = ctx.measureText(s).width;
      ctx.fillStyle = 'rgba(255,253,249,0.94)';
      ctx.fillRect(x - w / 2 - 4, y - 11, w + 8, 16);
      ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(s, x, y + 1);
      ctx.restore();
    }
    function edge(ctx, x1, y1, x2, y2, p, hl) {
      ctx.save();
      ctx.beginPath(); ctx.strokeStyle = hl ? C.accent : '#bba992';
      ctx.lineWidth = Math.max(1.3, Math.min(8, p * 8.5));
      if (!hl) ctx.setLineDash([5, 4]);
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
    }
    function draw() {
      var p = prep('cv-bayes'); if (!p) return; var ctx = p.ctx;
      var pa = +paEl.value, pba = +pbaEl.value, pbn = +pbnEl.value;
      var pan = 1 - pa, pbnBar = 1 - pbn;
      var pAB = pa * pba, pAnB = pan * pbn, pB = pAB + pAnB;
      var pAbarB = pa * (1 - pba), pAnBarB = pan * (1 - pbn);
      var pAgB = pAB / pB;
      var root = { x: 46, y: 176 };
      var a = { x: 214, y: 96 }, an = { x: 214, y: 256 };
      var leaves = [
        { x: 408, y: 54, from: a, pr: pba, p: pAB, hl: true, lab: 'B', cond: 'A' },
        { x: 408, y: 132, from: a, pr: 1 - pba, p: pAbarB, hl: false, lab: 'B̄', cond: 'A' },
        { x: 408, y: 222, from: an, pr: pbn, p: pAnB, hl: true, lab: 'B', cond: 'Ā' },
        { x: 408, y: 300, from: an, pr: 1 - pbn, p: pAnBarB, hl: false, lab: 'B̄', cond: 'Ā' }
      ];
      // 第一层边与标签
      edge(ctx, root.x + 8, root.y - 5, a.x - 24, a.y + 6, pa, false);
      edge(ctx, root.x + 8, root.y + 5, an.x - 24, an.y - 6, pan, false);
      pill(ctx, 'P(A)=' + fmt(pa, 2), (root.x + a.x) / 2 + 4, (root.y + a.y) / 2 - 10, C.muted, false);
      pill(ctx, 'P(Ā)=' + fmt(pan, 2), (root.x + an.x) / 2 + 4, (root.y + an.y) / 2 + 22, C.muted, false);
      // 第二层边与标签
      for (var i = 0; i < leaves.length; i++) {
        var lf = leaves[i];
        edge(ctx, lf.from.x + 24, lf.from.y + (lf.y < lf.from.y ? -5 : 5), lf.x - 17, lf.y + (lf.y < lf.from.y ? 5 : -5), lf.pr, lf.hl);
        var lx = (lf.from.x + lf.x) / 2 + 14, ly = (lf.from.y + lf.y) / 2 + (lf.y < lf.from.y ? -8 : 20);
        pill(ctx, 'P(' + lf.lab + '|' + lf.cond + ')=' + fmt(lf.pr, 2), lx, ly, lf.hl ? C.accentDark : C.muted, lf.hl);
        text(ctx, (lf.hl ? '→ ' : '→ ') + fmt(lf.p, 4), lf.x + 22, lf.y + 4, { size: 12, color: lf.hl ? C.accentDark : C.muted, weight: lf.hl ? 'bold' : 'normal', font: SERIF });
      }
      circle(ctx, root.x, root.y, 5.5, C.ink);
      circle(ctx, a.x, a.y, 22, C.accent, C.paper, 2); text(ctx, 'A', a.x, a.y + 5, { size: 15, color: '#fff', align: 'center', weight: 'bold', font: SERIF });
      circle(ctx, an.x, an.y, 22, C.orig, C.paper, 2); text(ctx, 'Ā', an.x, an.y + 5, { size: 15, color: '#fff', align: 'center', weight: 'bold', font: SERIF });
      for (var k = 0; k < leaves.length; k++) {
        var Lf = leaves[k];
        circle(ctx, Lf.x, Lf.y, 16, Lf.hl ? C.accentDark : '#cfc3b4', C.paper, 2);
        text(ctx, Lf.lab, Lf.x, Lf.y + 4.5, { size: 13, color: '#fff', align: 'center', weight: 'bold', font: SERIF });
      }
      text(ctx, '第一阶段：先发生 A 或 Ā', 30, 22, { size: 11.5, color: C.muted });
      text(ctx, '第二阶段：再发生 B 或 B̄（右侧为“路径概率 = 沿途相乘”）', 250, 22, { size: 11.5, color: C.muted });
      out.innerHTML = '设 P(A)=' + fmt(pa, 2) + '，P(B|A)=' + fmt(pba, 2) + '，P(B|Ā)=' + fmt(pbn, 2) + '。' +
        '<b>全概率</b>：P(B) = P(A)P(B|A) + P(Ā)P(B|Ā) = ' + fmt(pa, 2) + '×' + fmt(pba, 2) + ' + ' + fmt(pan, 2) + '×' + fmt(pbn, 2) +
        ' = ' + fmt(pAB, 4) + ' + ' + fmt(pAnB, 4) + ' = <b>' + fmt(pB, 4) + '</b>。' +
        '<b>贝叶斯</b>：P(A|B) = P(AB)/P(B) = ' + fmt(pAB, 4) + ' / ' + fmt(pB, 4) + ' = <b>' + fmt(pAgB, 4) + '</b>。' +
        '（图中粗线为通往 B 的两条路径，它们的概率之和就是 P(B)；P(A|B) 是“A→B”路径在这两条路径中所占的比例。）';
    }
    paEl.addEventListener('input', draw); pbaEl.addEventListener('input', draw); pbnEl.addEventListener('input', draw);
    $('bay-reset').addEventListener('click', function () { paEl.value = 0.40; pbaEl.value = 0.90; pbnEl.value = 0.20; draw(); });
    draw();
  }

  /* ================= 动画 4：二项分布与超几何分布 ================= */
  function initBin() {
    var cv = $('cv-bin'), out = $('bin-out'); if (!cv || !out) return;
    var mode = 'b';
    var mb = $('bin-mode-b'), mh = $('bin-mode-h'), gb = $('bin-grp-b'), gh = $('bin-grp-h');
    var nEl = $('bin-n'), pEl = $('bin-p'), NEl = $('hy-N'), MEl = $('hy-M'), nhEl = $('hy-n');
    function binPmf(n, p) {
      var arr = [], q = 1 - p, pk = Math.pow(q, n);
      arr.push(pk);
      for (var k = 0; k < n; k++) { pk = pk * (n - k) / (k + 1) * (p / q); arr.push(pk); }
      return arr;
    }
    function hypPmf(N, M, n) {
      var arr = [], lc = lnC(N, n);
      for (var k = 0; k <= n; k++) {
        var lo = Math.max(0, n - (N - M)), hi = Math.min(n, M);
        if (k < lo || k > hi) { arr.push(0); continue; }
        arr.push(Math.exp(lnC(M, k) + lnC(N - M, n - k) - lc));
      }
      return arr;
    }
    function draw() {
      var p = prep('cv-bin'); if (!p) return; var ctx = p.ctx;
      var probs, comp = null, title, info;
      var N = +NEl.value, M = +MEl.value, nh = +nhEl.value;
      MEl.max = N; nhEl.max = Math.min(20, N);
      if (+MEl.value > N) { MEl.value = N; M = N; }
      if (+nhEl.value > N) { nhEl.value = N; nh = N; }
      if (mode === 'b') {
        var n = +nEl.value, pr = +pEl.value;
        probs = binPmf(n, pr);
        title = '二项分布 B(n = ' + n + ', p = ' + fmt(pr, 2) + ')';
        var Ex = n * pr, Dx = n * pr * (1 - pr);
        info = '二项分布 B(' + n + ', ' + fmt(pr, 2) + ')：E(X) = np = <b>' + fmt(Ex, 2) + '</b>，D(X) = np(1−p) = <b>' + fmt(Dx, 2) + '</b>。';
      } else {
        probs = hypPmf(N, M, nh);
        comp = binPmf(nh, M / N);
        title = '超几何分布 H(N = ' + N + ', M = ' + M + ', n = ' + nh + ')';
        var ph = M / N, Eh = nh * ph, Dh = nh * ph * (1 - ph) * (N - nh) / (N - 1);
        var Db = nh * ph * (1 - ph);
        info = '超几何分布 H(' + N + ', ' + M + ', ' + nh + ')：E(X) = nM/N = <b>' + fmt(Eh, 2) + '</b>，D(X) = n·(M/N)(1−M/N)·(N−n)/(N−1) = <b>' + fmt(Dh, 3) +
          '</b>；同样 p = M/N = ' + fmt(ph, 3) + ' 的二项近似方差为 ' + fmt(Db, 3) + '，修正因子 (N−n)/(N−1) = ' + fmt((N - nh) / (N - 1), 3) + '。空心柱为二项近似 B(' + nh + ', ' + fmt(ph, 2) + ')。';
      }
      var nMax = probs.length - 1, sum = 0, mx = 0, kMode = 0;
      for (var i = 0; i < probs.length; i++) { sum += probs[i]; if (probs[i] > mx) { mx = probs[i]; kMode = i; } }
      var L = 52, R = 18, T = 26, B = 46, W = 660, H = 330, pw = W - L - R, ph2 = H - T - B;
      var ymax = Math.max(mx, comp ? Math.max.apply(null, comp) : 0) * 1.18;
      var slot = pw / (nMax + 1), bw = Math.max(4, Math.min(34, slot * 0.72));
      function Xc(k) { return L + slot * (k + 0.5); }
      function Yc(v) { return T + ph2 - v / ymax * ph2; }
      var yt = [0, ymax / 2, ymax];
      for (var t = 0; t < 3; t++) {
        line(ctx, L, Yc(yt[t]), L + pw, Yc(yt[t]), C.grid, 1, [3, 3]);
        text(ctx, fmt(yt[t], 2), L - 7, Yc(yt[t]) + 4, { size: 11, color: C.muted, align: 'right', font: SERIF });
      }
      line(ctx, L, T + ph2, L + pw, T + ph2, C.ink, 1.5);
      line(ctx, L, T - 2, L, T + ph2, C.ink, 1.5);
      var labStep = nMax <= 12 ? 1 : (nMax <= 20 ? 2 : 5);
      for (var k = 0; k <= nMax; k++) {
        if (k % labStep !== 0 && k !== nMax) continue;
        var xx = Xc(k);
        line(ctx, xx, T + ph2, xx, T + ph2 + 4, C.ink, 1);
        text(ctx, k.toString(), xx, T + ph2 + 17, { size: 11, color: C.muted, align: 'center', font: SERIF });
      }
      if (comp) {
        for (var j = 0; j <= nMax; j++) {
          var yc = Yc(comp[j]);
          ctx.save(); ctx.fillStyle = C.sageSoft; ctx.strokeStyle = C.sage; ctx.lineWidth = 1.3;
          ctx.fillRect(Xc(j) - bw / 2, yc, bw, T + ph2 - yc); ctx.strokeRect(Xc(j) - bw / 2, yc, bw, T + ph2 - yc);
          ctx.restore();
        }
      }
      for (var q = 0; q <= nMax; q++) {
        var yq = Yc(probs[q]);
        ctx.fillStyle = comp ? 'rgba(150,96,56,0.72)' : (q === kMode ? C.accentDark : C.barHL);
        ctx.fillRect(Xc(q) - bw / 2, yq, bw, T + ph2 - yq);
        ctx.strokeStyle = C.accentDark; ctx.lineWidth = 1.2;
        ctx.strokeRect(Xc(q) - bw / 2, yq, bw, T + ph2 - yq);
      }
      text(ctx, title, L, 18, { size: 12.5, color: C.accentDark, weight: 'bold' });
      text(ctx, 'k（成功次数）', L + pw - 4, T + ph2 + 34, { size: 11, color: C.muted, align: 'right' });
      out.innerHTML = info + ' 概率和 = <b>' + fmt(sum, 4) + '</b>（应为 1）；最可能取到的值是 <b>k = ' + kMode + '</b>（P = ' + fmt(mx, 4) + '）。';
    }
    mb.addEventListener('click', function () { mode = 'b'; mb.classList.add('on'); mb.classList.remove('ghost'); mh.classList.remove('on'); mh.classList.add('ghost'); gb.style.display = 'inline-flex'; gh.style.display = 'none'; draw(); });
    mh.addEventListener('click', function () { mode = 'h'; mh.classList.add('on'); mh.classList.remove('ghost'); mb.classList.remove('on'); mb.classList.add('ghost'); gh.style.display = 'inline-flex'; gb.style.display = 'none'; draw(); });
    [nEl, pEl, NEl, MEl, nhEl].forEach(function (el) { el.addEventListener('input', draw); });
    draw();
  }

  /* ================= 动画 5：正态分布与 3σ 原则 ================= */
  function initNorm() {
    var cv = $('cv-norm'), out = $('norm-out'); if (!cv || !out) return;
    var muEl = $('norm-mu'), sgEl = $('norm-sigma');
    var W = 660, H = 330, L = 40, R = 20, T = 24, B = 44, pw = W - L - R, ph = H - T - B;
    var XR = 8;
    function pdf(x, mu, sg) { var d = (x - mu) / sg; return Math.exp(-0.5 * d * d) / (sg * Math.sqrt(2 * Math.PI)); }
    function integ(mu, sg, a, b) {
      var n = 400, h = (b - a) / n, s = pdf(a, mu, sg) + pdf(b, mu, sg);
      for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * pdf(a + i * h, mu, sg);
      return s * h / 3;
    }
    function draw() {
      var p = prep('cv-norm'); if (!p) return; var ctx = p.ctx;
      var mu = +muEl.value, sg = +sgEl.value;
      var peak = pdf(mu, mu, sg), ymax = peak * 1.2;
      function X(x) { return L + (x + XR) / (2 * XR) * pw; }
      function Y(y) { return T + ph - y / ymax * ph; }
      var bands = [[3, '#efe3d2'], [2, '#e4d1b8'], [1, '#d8bf9e']];
      for (var b = 0; b < 3; b++) {
        var k = bands[b][0], xl = mu - k * sg, xr = mu + k * sg, N = 200;
        ctx.beginPath(); ctx.moveTo(X(Math.max(-XR, xl)), Y(0));
        for (var i = 0; i <= N; i++) { var x = xl + (xr - xl) * i / N; ctx.lineTo(X(x), Y(pdf(x, mu, sg))); }
        ctx.lineTo(X(Math.min(XR, xr)), Y(0)); ctx.closePath();
        ctx.fillStyle = bands[b][1]; ctx.fill();
      }
      ctx.beginPath();
      for (var j = 0; j <= 400; j++) {
        var xx = -XR + 2 * XR * j / 400, yy = Y(pdf(xx, mu, sg));
        if (j === 0) ctx.moveTo(X(xx), yy); else ctx.lineTo(X(xx), yy);
      }
      ctx.strokeStyle = C.accentDark; ctx.lineWidth = 2.4; ctx.stroke();
      line(ctx, L, Y(0), L + pw, Y(0), C.ink, 1.4);
      line(ctx, X(mu), T - 2, X(mu), Y(0) + 4, C.ink, 1.2);
      for (var m = -3; m <= 3; m++) {
        var xv = mu + m * sg; if (xv < -XR || xv > XR) continue;
        line(ctx, X(xv), Y(0), X(xv), Y(0) + 4, C.ink, 1.1);
        text(ctx, m === 0 ? 'μ' : (m < 0 ? 'μ−' + (-m) + 'σ' : 'μ+' + m + 'σ'), X(xv), Y(0) + 17, { size: 11, color: C.muted, align: 'center', font: SERIF });
      }
      text(ctx, 'f(x) 峰值 = ' + fmt(peak, 3), L, 17, { size: 11.5, color: C.muted });
      text(ctx, 'μ = ' + fmt(mu, 1) + '，σ = ' + fmt(sg, 2), L + 165, 17, { size: 12, color: C.accentDark, weight: 'bold' });
      var p1 = integ(mu, sg, mu - sg, mu + sg), p2 = integ(mu, sg, mu - 2 * sg, mu + 2 * sg), p3 = integ(mu, sg, mu - 3 * sg, mu + 3 * sg);
      var t1 = erf(1 / Math.SQRT2), t2 = erf(2 / Math.SQRT2), t3 = erf(3 / Math.SQRT2);
      var half = integ(mu, sg, mu - 12 * sg, mu);
      text(ctx, '68.27%', X(mu), Y(peak * 0.80), { size: 11.5, color: C.accentDark, align: 'center', weight: 'bold', font: SERIF });
      out.innerHTML = 'μ = ' + fmt(mu, 1) + '，σ = ' + fmt(sg, 2) + '：数值积分得 P(μ−σ &lt; X ≤ μ+σ) ≈ <b>' + fmt(p1, 4) + '</b>（理论 ' + fmt(t1, 4) +
        '）；P(μ−2σ &lt; X ≤ μ+2σ) ≈ <b>' + fmt(p2, 4) + '</b>（理论 ' + fmt(t2, 4) + '）；P(μ−3σ &lt; X ≤ μ+3σ) ≈ <b>' + fmt(p3, 4) +
        '</b>（理论 ' + fmt(t3, 4) + '）；P(X ≤ μ) ≈ ' + fmt(half, 4) + '。曲线下总面积 = <b>1</b>，σ 只改变“胖瘦”，不改变总面积。';
    }
    muEl.addEventListener('input', draw); sgEl.addEventListener('input', draw);
    $('norm-reset').addEventListener('click', function () { muEl.value = 0; sgEl.value = 1; draw(); });
    draw();
  }

  /* ================= 动画 6：最小二乘回归 ================= */
  function initOLS() {
    var cv = $('cv-ols'), out = $('ols-out'); if (!cv || !out) return;
    var X = [0.04, 0.06, 0.04, 0.08, 0.08, 0.05, 0.05, 0.07, 0.07, 0.06];
    var Y = [0.25, 0.40, 0.22, 0.54, 0.51, 0.34, 0.36, 0.46, 0.42, 0.40];
    var n = X.length, xb = 0, yb = 0, Sxx = 0, Syy = 0, Sxy = 0;
    for (var i = 0; i < n; i++) { xb += X[i]; yb += Y[i]; }
    xb /= n; yb /= n;
    for (var j = 0; j < n; j++) { Sxx += (X[j] - xb) * (X[j] - xb); Syy += (Y[j] - yb) * (Y[j] - yb); Sxy += (X[j] - xb) * (Y[j] - yb); }
    var bStar = Sxy / Sxx, aStar = yb - bStar * xb, Qmin = Syy - Sxy * Sxy / Sxx;
    var bEl = $('ols-b'), W = 660, H = 350, L = 62, R = 22, T = 26, B = 48, pw = W - L - R, ph = H - T - B;
    var xr = [0.03, 0.09], yr = [0.15, 0.60];
    function Xp(x) { return L + (x - xr[0]) / (xr[1] - xr[0]) * pw; }
    function Yp(y) { return T + ph - (y - yr[0]) / (yr[1] - yr[0]) * ph; }
    function draw() {
      var p = prep('cv-ols'); if (!p) return; var ctx = p.ctx;
      var b = +bEl.value, a = yb - b * xb;
      var xt = [0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09], yt = [0.15, 0.25, 0.35, 0.45, 0.55];
      for (var t = 0; t < yt.length; t++) {
        line(ctx, L, Yp(yt[t]), L + pw, Yp(yt[t]), C.grid, 1, [3, 3]);
        text(ctx, yt[t].toFixed(2), L - 7, Yp(yt[t]) + 4, { size: 11, color: C.muted, align: 'right', font: SERIF });
      }
      for (var s = 0; s < xt.length; s++) {
        line(ctx, Xp(xt[s]), T, Xp(xt[s]), T + ph, C.grid, 1, [3, 3]);
        text(ctx, xt[s].toFixed(2), Xp(xt[s]), T + ph + 17, { size: 11, color: C.muted, align: 'center', font: SERIF });
      }
      line(ctx, L, T + ph, L + pw, T + ph, C.ink, 1.5);
      line(ctx, L, T - 4, L, T + ph, C.ink, 1.5);
      text(ctx, '根部横截面积 x / m²', L + pw / 2, H - 9, { size: 12, color: C.muted, align: 'center' });
      ctx.save(); ctx.translate(16, T + ph / 2); ctx.rotate(-Math.PI / 2);
      text(ctx, '材积量 y / m³', 0, 0, { size: 12, color: C.muted, align: 'center' }); ctx.restore();
      var SSE = 0;
      // 残差线
      for (var i = 0; i < n; i++) {
        var yhat = a + b * X[i]; SSE += (Y[i] - yhat) * (Y[i] - yhat);
        line(ctx, Xp(X[i]), Yp(Y[i]), Xp(X[i]), Yp(Math.max(yr[0], Math.min(yr[1], yhat))), 'rgba(178,59,44,0.75)', 1.6);
      }
      // 回归直线
      var x1 = xr[0], x2 = xr[1], y1 = a + b * x1, y2 = a + b * x2;
      // 裁剪到 y 范围
      var xa = x1, xb2 = x2;
      if (y1 < yr[0]) { xa = (yr[0] - a) / b; y1 = yr[0]; }
      if (y1 > yr[1]) { xa = (yr[1] - a) / b; y1 = yr[1]; }
      if (y2 < yr[0]) { xb2 = (yr[0] - a) / b; y2 = yr[0]; }
      if (y2 > yr[1]) { xb2 = (yr[1] - a) / b; y2 = yr[1]; }
      if (b === 0) { line(ctx, Xp(x1), Yp(y1), Xp(x2), Yp(y2), C.sage, 2.4); }
      else if (b > 0 && xb2 > xa) line(ctx, Xp(xa), Yp(y1), Xp(xb2), Yp(y2), C.sage, 2.4);
      // 数据点
      for (var k = 0; k < n; k++) circle(ctx, Xp(X[k]), Yp(Y[k]), 4.6, C.accent, C.paper, 1.2);
      // 样本中心
      ctx.save(); ctx.translate(Xp(xb), Yp(yb)); ctx.rotate(Math.PI / 4); ctx.fillStyle = C.ink; ctx.fillRect(-4.2, -4.2, 8.4, 8.4); ctx.restore();
      text(ctx, '样本中心 (0.06, 0.39)', Xp(xb) + 12, Yp(yb) + 28, { size: 11, color: C.ink });
      text(ctx, 'ŷ = ' + fmt(a, 3) + (b >= 0 ? ' + ' : ' − ') + fmt(Math.abs(b), 1) + 'x', L + 10, T + 14, { size: 13, color: C.sage, weight: 'bold', font: SERIF });
      var R2 = 1 - SSE / Syy;
      out.innerHTML = '当前 <b>b = ' + fmt(b, 1) + '</b>，a = ȳ − b·x̄ = ' + fmt(a, 3) + '：残差平方和 Q = Σ(yᵢ − ŷᵢ)² = <b>' + fmt(SSE, 4) + '</b>，R² = 1 − Q/S<sub>yy</sub> = <b>' + fmt(R2, 3) +
        '</b>。最小二乘解 b = S<sub>xy</sub>/S<sub>xx</sub> = 0.0134/0.002 = <b>6.7</b> 时，Q 取最小值 <b>' + fmt(Qmin, 4) + '</b>（R² = ' + fmt(1 - Qmin / Syy, 3) +
        '）。只要 b ≠ 6.7，Q 都比它大——这就是“最小二乘”。';
    }
    bEl.addEventListener('input', draw);
    $('ols-best').addEventListener('click', function () { bEl.value = 6.7; draw(); });
    draw();
  }

  /* ================= 动画 7：χ² 临界值 ================= */
  function initChi() {
    var cv = $('cv-chi2'), out = $('chi-out'); if (!cv || !out) return;
    var xEl = $('chi-x'), W = 660, H = 320, L = 48, R = 22, T = 26, B = 44, pw = W - L - R, ph = H - T - B;
    var XMAX = 15, YMAX = 0.55;
    function pdf(x) { return x <= 0 ? 0 : Math.exp(-x / 2) / Math.sqrt(2 * Math.PI * x); }
    function Xp(x) { return L + x / XMAX * pw; }
    function Yp(y) { return T + ph - y / YMAX * ph; }
    function draw() {
      var p = prep('cv-chi2'); if (!p) return; var ctx = p.ctx;
      var x0 = +xEl.value, xc = Math.min(x0, XMAX);
      // 右尾阴影
      var xs = Math.max(xc, 0.5);
      ctx.beginPath(); ctx.moveTo(Xp(xc), Yp(0)); ctx.lineTo(Xp(xs), Yp(0));
      for (var i = 0; i <= 200; i++) { var x = xs + (XMAX - xs) * i / 200; ctx.lineTo(Xp(x), Yp(pdf(x))); }
      ctx.lineTo(Xp(XMAX), Yp(0)); ctx.closePath(); ctx.fillStyle = 'rgba(150,96,56,0.38)'; ctx.fill();
      // 曲线
      ctx.beginPath(); var started = false;
      for (var j = 0; j <= 500; j++) { var xx = 0.5 + (XMAX - 0.5) * j / 500, yy = Yp(pdf(xx)); if (!started) { ctx.moveTo(Xp(xx), yy); started = true; } else ctx.lineTo(Xp(xx), yy); }
      ctx.strokeStyle = C.accentDark; ctx.lineWidth = 2.4; ctx.stroke();
      line(ctx, L, Yp(0), L + pw, Yp(0), C.ink, 1.4);
      for (var t = 0; t <= 15; t += 3) {
        line(ctx, Xp(t), Yp(0), Xp(t), Yp(0) + 4, C.ink, 1.1); text(ctx, t.toString(), Xp(t), Yp(0) + 17, { size: 11, color: C.muted, align: 'center', font: SERIF });
      }
      var yt = [0.1, 0.2, 0.3, 0.4, 0.5];
      for (var k = 0; k < yt.length; k++) text(ctx, yt[k].toFixed(1), L - 7, Yp(yt[k]) + 4, { size: 11, color: C.muted, align: 'right', font: SERIF });
      // 临界值竖线
      var crit = [[3.841, '3.841'], [6.635, '6.635'], [10.828, '10.828']];
      for (var c = 0; c < crit.length; c++) {
        var cx = Xp(crit[c][0]);
        line(ctx, cx, T + 14, cx, Yp(0), C.muted, 1.2, [4, 3]);
        text(ctx, crit[c][1], cx, T + 10, { size: 11, color: C.muted, align: 'center', font: SERIF });
      }
      // 当前位置
      var cx0 = Xp(xc);
      line(ctx, cx0, T + 20, cx0, Yp(0), C.red, 2.2);
      circle(ctx, cx0, Yp(pdf(xc)), 3.6, C.red);
      text(ctx, 'χ² = ' + fmt(x0, 3), Math.min(cx0 + 6, W - 76), Yp(pdf(xc)) - 10, { size: 12, color: C.red, weight: 'bold', font: SERIF });
      var pval = erfc(Math.sqrt(x0 / 2));
      var concl;
      if (x0 >= 10.828) concl = 'p &lt; 0.001 → 有 <b>99.9%</b> 的把握认为两变量有关';
      else if (x0 >= 6.635) concl = 'p &lt; 0.01 → 有 <b>99%</b> 的把握认为两变量有关（未达 99.9%）';
      else if (x0 >= 3.841) concl = 'p &lt; 0.05 → 有 <b>95%</b> 的把握认为两变量有关（未达 99%）';
      else concl = 'p ≥ 0.05 → <b>没有 95% 的把握</b>认为两变量有关';
      out.innerHTML = 'χ² = <b>' + fmt(x0, 3) + '</b>：右尾概率 p = P(χ² ≥ ' + fmt(x0, 3) + ') ≈ <b>' + (pval < 0.0001 ? pval.toExponential(2) : fmt(pval, 4)) + '</b>。' + concl + '。' +
        '（默认值 6.4 来自 2023 全国甲卷理 19：p ≈ ' + fmt(erfc(Math.sqrt(3.2)), 4) + '，95% 把握但不足 99%。）';
    }
    xEl.addEventListener('input', draw);
    $('chi-384').addEventListener('click', function () { xEl.value = 3.841; draw(); });
    $('chi-664').addEventListener('click', function () { xEl.value = 6.635; draw(); });
    $('chi-108').addEventListener('click', function () { xEl.value = 10.828; draw(); });
    draw();
  }

  /* ================= 动画 8：投篮递推 ================= */
  function initMarkov() {
    var cv = $('cv-markov'), out = $('mk-out'); if (!cv || !out) return;
    var nEl = $('mk-n'), W = 660, H = 330, L = 48, R = 22, T = 26, B = 46, pw = W - L - R, ph = H - T - B;
    function pi(i) { return 1 / 3 + (1 / 6) * Math.pow(2 / 5, i - 1); }
    function draw() {
      var p = prep('cv-markov'); if (!p) return; var ctx = p.ctx;
      var n = +nEl.value, NMAX = 15, ymax = 0.58;
      function X(k) { return L + (k - 0.5) / NMAX * pw; }
      function Y(v) { return T + ph - v / ymax * ph; }
      var yt = [0, 0.1, 0.2, 0.3, 0.4, 0.5];
      for (var t = 0; t < yt.length; t++) {
        line(ctx, L, Y(yt[t]), L + pw, Y(yt[t]), C.grid, 1, [3, 3]);
        text(ctx, yt[t].toFixed(1), L - 7, Y(yt[t]) + 4, { size: 11, color: C.muted, align: 'right', font: SERIF });
      }
      line(ctx, L, T + ph, L + pw, T + ph, C.ink, 1.5);
      line(ctx, L, T - 2, L, T + ph, C.ink, 1.5);
      // 极限线 1/3
      line(ctx, L, Y(1 / 3), L + pw, Y(1 / 3), C.sage, 1.8, [7, 4]);
      text(ctx, '极限 1/3 ≈ 0.3333', L + pw - 6, Y(1 / 3) - 7, { size: 11.5, color: C.sage, align: 'right', weight: 'bold' });
      var slot = pw / NMAX, bw = Math.min(32, slot * 0.68);
      var sum = 0;
      for (var i = 1; i <= NMAX; i++) {
        var v = pi(i); if (i <= n) sum += v;
        var cx = X(i), yy = Y(v);
        ctx.fillStyle = i <= n ? (i === n ? C.accentDark : C.barHL) : 'rgba(201,160,111,0.28)';
        ctx.fillRect(cx - bw / 2, yy, bw, T + ph - yy);
        ctx.strokeStyle = i <= n ? C.accentDark : 'rgba(150,96,56,0.35)'; ctx.lineWidth = 1.2;
        ctx.strokeRect(cx - bw / 2, yy, bw, T + ph - yy);
        if (i <= n) {
          // 折线连接
        }
        line(ctx, cx, T + ph, cx, T + ph + 4, C.ink, 1);
        text(ctx, i.toString(), cx, T + ph + 17, { size: 10.5, color: i === n ? C.accentDark : C.muted, align: 'center', font: SERIF, weight: i === n ? 'bold' : 'normal' });
      }
      // 连续点线
      ctx.beginPath();
      for (var j = 1; j <= n; j++) { var cxj = X(j), yj = Y(pi(j)); if (j === 1) ctx.moveTo(cxj, yj); else ctx.lineTo(cxj, yj); }
      ctx.strokeStyle = C.accentDark; ctx.lineWidth = 1.6; ctx.stroke();
      for (var j2 = 1; j2 <= n; j2++) circle(ctx, X(j2), Y(pi(j2)), 3, C.accentDark, C.paper, 1);
      text(ctx, 'pᵢ（第 i 次由甲投篮的概率）', L, 18, { size: 12, color: C.accentDark, weight: 'bold' });
      text(ctx, 'i（第 i 次投篮）', L + pw, T + ph + 34, { size: 11, color: C.muted, align: 'right' });
      var Eform = n / 3 + (5 / 18) * (1 - Math.pow(2 / 5, n));
      var cap = 0; for (var k = 1; k <= n; k++) cap += pi(k);
      out.innerHTML = 'n = ' + n + '：p<sub>' + n + '</sub> = 1/3 + (1/6)(2/5)<sup>' + (n - 1) + '</sup> ≈ <b>' + fmt(pi(n), 4) + '</b>（极限 1/3 ≈ 0.3333）。' +
        'E(Y) = Σp<sub>i</sub> = n/3 + (5/18)[1 − (2/5)<sup>n</sup>] = <b>' + fmt(Eform, 4) + '</b>（逐项相加得 ' + fmt(cap, 4) + '，两者一致）。' +
        '前几项：' + [1, 2, 3, 4, 5].map(function (i) { return 'p' + i + '=' + fmt(pi(i), 3); }).join('，') + '……';
    }
    nEl.addEventListener('input', draw);
    $('mk-reset').addEventListener('click', function () { nEl.value = 8; draw(); });
    draw();
  }

  function initAll() {
    try { initHist(); } catch (e) { }
    try { initVar(); } catch (e) { }
    try { initBayes(); } catch (e) { }
    try { initBin(); } catch (e) { }
    try { initNorm(); } catch (e) { }
    try { initOLS(); } catch (e) { }
    try { initChi(); } catch (e) { }
    try { initMarkov(); } catch (e) { }
    document.documentElement.setAttribute('data-anim', '1');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll);
  else initAll();
})();
