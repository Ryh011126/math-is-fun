/* Math is Fun · 个人 IP 悬浮窗（雪碧图走路动画 / 悬停招手 / 可拖动 / 章节目录 / 夜间模式 / 去去去） */
(function () {
  if (window.__mfIpWidget) return;
  window.__mfIpWidget = true;
  var docEl = document.documentElement;
  var script = document.currentScript;
  var base = (script ? script.src : '').replace(/widget\.js(\?.*)?$/, '');
  var root = base.replace(/assets\/ip\/$/, '');
  var DKEY = 'mf_dark';
  var css = ''
    + '.mf-ip-widget{position:fixed;right:22px;bottom:24px;z-index:900;display:flex;flex-direction:column;align-items:flex-end;gap:8px;touch-action:none;user-select:none;font-family:"Microsoft YaHei","PingFang SC",sans-serif;}'
    + '.mf-ip-widget .mf-ip-menu{display:flex;flex-direction:column;gap:6px;align-items:flex-end;opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .18s,transform .18s;}'
    + '.mf-ip-widget:hover .mf-ip-menu,.mf-ip-widget.open .mf-ip-menu{opacity:1;transform:none;pointer-events:auto;}'
    + '.mf-ip-widget.toc-open .mf-ip-menu{opacity:0 !important;transform:translateY(8px) !important;pointer-events:none !important;}'
    + '.mf-ip-widget .mf-ip-item{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;background:#fffdf9;border:1px solid #ded7ca;border-radius:18px;color:#704325;font-size:13px;text-decoration:none;box-shadow:0 4px 14px rgba(76,59,39,.16);white-space:nowrap;cursor:pointer;font-family:inherit;}'
    + '.mf-ip-widget .mf-ip-item:hover{background:#f1e5d6;}'
    + '.mf-ip-widget .mf-ip-item[hidden]{display:none !important;}'
    + '.mf-ip-widget .mf-ip-btn{position:relative;width:74px;height:118px;padding:0;border:0;background:none;cursor:grab;filter:drop-shadow(0 6px 10px rgba(76,59,39,.22));transition:transform .15s;}'
    + '.mf-ip-widget .mf-ip-btn:hover{transform:translateY(-3px);}'
    + '.mf-ip-widget .mf-ip-walk{position:absolute;inset:0;overflow:hidden;}'
    + '.mf-ip-widget .mf-ip-walk img{display:block;width:700%;max-width:none;height:100%;object-fit:fill;pointer-events:none;animation:mfWalk 1.47s steps(7) infinite;}'
    + '.mf-ip-widget .mf-ip-greet{position:absolute;inset:0;display:none;width:100%;height:100%;object-fit:contain;pointer-events:none;transform-origin:50% 100%;}'
    + '.mf-ip-widget:hover .mf-ip-walk,.mf-ip-widget.open .mf-ip-walk,.mf-ip-widget:hover .mf-ip-greet,.mf-ip-widget.open .mf-ip-greet{display:none;}'
    + '.mf-ip-widget:hover .mf-ip-greet,.mf-ip-widget.open .mf-ip-greet{display:block;animation:mfSway .9s ease-in-out infinite;}'
    + '@keyframes mfWalk{from{transform:translateX(0);}to{transform:translateX(-100%);}}'
    + '@keyframes mfSway{0%,100%{transform:rotate(-5deg);}50%{transform:rotate(5deg);}}'
    + '.mf-ip-widget.dragging .mf-ip-btn{cursor:grabbing;}'
    + '.mf-ip-restore{position:fixed;right:18px;bottom:18px;z-index:900;display:none;align-items:center;gap:6px;padding:7px 14px;background:#fffdf9;border:1px solid #ded7ca;border-radius:18px;color:#704325;font-size:13px;box-shadow:0 4px 14px rgba(76,59,39,.16);cursor:pointer;font-family:"Microsoft YaHei","PingFang SC",sans-serif;}'
    + '.mf-ip-restore:hover{background:#f1e5d6;}'
    /* 章节目录面板 */
    + '.mf-ip-widget .mf-ip-toc{position:absolute;right:0;bottom:126px;width:min(282px,calc(100vw - 28px));max-height:min(62vh,440px);background:#fffdf9;border:1px solid #ded7ca;border-radius:16px;box-shadow:0 10px 30px rgba(76,59,39,.22);display:none;flex-direction:column;overflow:hidden;}'
    + '.mf-ip-widget .mf-ip-toc.show{display:flex;}'
    + '.mf-ip-toc-hd{display:flex;align-items:center;justify-content:space-between;padding:10px 10px 8px 16px;font-size:13px;font-weight:700;color:#704325;border-bottom:1px solid #eee5d7;letter-spacing:.04em;flex:none;}'
    + '.mf-ip-toc-x{border:0;background:none;font-size:18px;line-height:1;color:#a58a6a;cursor:pointer;padding:2px 7px;border-radius:8px;font-family:inherit;}'
    + '.mf-ip-toc-x:hover{background:#f1e5d6;color:#704325;}'
    + '.mf-ip-toc-list{overflow-y:auto;padding:6px 6px 8px;overscroll-behavior:contain;}'
    + '.mf-ip-toc-list a{display:block;padding:8px 10px;border-radius:9px;font-size:13px;line-height:1.5;color:#5b5145;text-decoration:none;}'
    + '.mf-ip-toc-list a:hover{background:#f5ebdc;color:#704325;}'
    + '.mf-ip-toc-list a.on{background:#f1e2cd;color:#8a4a18;font-weight:700;}'
    + '@media (max-width:640px){.mf-ip-widget .mf-ip-btn{width:58px;height:93px;}.mf-ip-widget .mf-ip-toc{bottom:101px;}}'
    /* 夜间模式下的悬浮窗 */
    + 'html.mf-dark .mf-ip-widget .mf-ip-item{background:#221d18;border-color:#3b3128;color:#e3c9a8;box-shadow:0 4px 14px rgba(0,0,0,.45);}'
    + 'html.mf-dark .mf-ip-widget .mf-ip-item:hover{background:#2f261e;}'
    + 'html.mf-dark .mf-ip-restore{background:#221d18;border-color:#3b3128;color:#e3c9a8;}'
    + 'html.mf-dark .mf-ip-restore:hover{background:#2f261e;}'
    + 'html.mf-dark .mf-ip-widget .mf-ip-toc{background:#221d18;border-color:#3b3128;box-shadow:0 10px 30px rgba(0,0,0,.5);}'
    + 'html.mf-dark .mf-ip-toc-hd{color:#eec9a0;border-bottom-color:#332a21;}'
    + 'html.mf-dark .mf-ip-toc-x{color:#9a8b78;}'
    + 'html.mf-dark .mf-ip-toc-x:hover{background:#332a21;color:#eec9a0;}'
    + 'html.mf-dark .mf-ip-toc-list a{color:#cfc4b3;}'
    + 'html.mf-dark .mf-ip-toc-list a:hover{background:#2d251d;color:#f0d3ae;}'
    + 'html.mf-dark .mf-ip-toc-list a.on{background:#3a2c1d;color:#f0b27a;}'
    + 'html.mf-dark .mf-ip-widget .mf-ip-btn{background:#f4eee2;border-radius:16px;}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var wrap = document.createElement('div');
  wrap.className = 'mf-ip-widget';
  wrap.id = 'mf-ip-widget';
  wrap.innerHTML = '<div class="mf-ip-menu">'
    + '<button class="mf-ip-item" type="button" id="mf-ip-toc" hidden>\u2630 章节目录</button>'
    + '<button class="mf-ip-item" type="button" id="mf-ip-dark">\u263E 夜间模式</button>'
    + '<a class="mf-ip-item" href="' + root + 'index.html" title="返回网站入口页">&#8962; 返回入口页</a>'
    + '<button class="mf-ip-item" type="button" id="mf-ip-hide">去去去</button>'
    + '</div>'
    + '<div class="mf-ip-toc" id="mf-ip-toc-panel" role="dialog" aria-label="章节目录">'
    + '<div class="mf-ip-toc-hd"><span>章节目录</span><button class="mf-ip-toc-x" type="button" aria-label="关闭目录">\u00D7</button></div>'
    + '<div class="mf-ip-toc-list" id="mf-ip-toc-list"></div>'
    + '</div>'
    + '<button class="mf-ip-btn" type="button" aria-label="快捷菜单">'
    + '<span class="mf-ip-walk"><img src="' + base + 'walk-sprite.webp" alt="个人 IP" draggable="false"></span>'
    + '<img class="mf-ip-greet" src="' + base + 'zhaoshou.webp" alt="" draggable="false">'
    + '</button>';
  document.body.appendChild(wrap);
  var restore = document.createElement('button');
  restore.type = 'button';
  restore.className = 'mf-ip-restore';
  restore.textContent = '叫回来';
  document.body.appendChild(restore);
  var HKEY = 'mf_ip_hidden';
  function setHidden(h) {
    wrap.style.display = h ? 'none' : '';
    restore.style.display = h ? 'inline-flex' : 'none';
    if (h) { wrap.classList.remove('open'); closeToc(); }
    try { if (h) localStorage.setItem(HKEY, '1'); else localStorage.removeItem(HKEY); } catch (e) {}
  }
  var hideBtn = wrap.querySelector('#mf-ip-hide');
  if (hideBtn) hideBtn.addEventListener('click', function (ev) { ev.stopPropagation(); setHidden(true); });
  restore.addEventListener('click', function () { setHidden(false); });
  try { if (localStorage.getItem(HKEY) === '1') setHidden(true); } catch (e) {}

  var btn = wrap.querySelector('.mf-ip-btn');
  var greet = btn.querySelector('.mf-ip-greet'); if (greet) { greet.decoding = 'async'; greet.loading = 'lazy'; }

  /* ---------- 夜间模式 ---------- */
  var darkBtn = wrap.querySelector('#mf-ip-dark');
  var darkOn = docEl.classList.contains('mf-dark');
  try { if (localStorage.getItem(DKEY) === '1') darkOn = true; } catch (e) {}
  function applyDark(on) {
    darkOn = !!on;
    docEl.classList.toggle('mf-dark', darkOn);
    if (darkBtn) darkBtn.textContent = darkOn ? '\u263C 日间模式' : '\u263E 夜间模式';
    try { localStorage.setItem(DKEY, darkOn ? '1' : '0'); } catch (e) {}
  }
  applyDark(darkOn);
  if (darkBtn) darkBtn.addEventListener('click', function (ev) { ev.stopPropagation(); applyDark(!darkOn); });

  /* ---------- 章节目录 ---------- */
  var tocBtn = wrap.querySelector('#mf-ip-toc');
  var panel = wrap.querySelector('#mf-ip-toc-panel');
  var listEl = wrap.querySelector('#mf-ip-toc-list');
  function collectToc() {
    var links = document.querySelectorAll('aside.chapters nav a[href^="#"]');
    if (!links.length) links = document.querySelectorAll('#chapter-nav a[href^="#"]');
    var out = [];
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (!a.getAttribute('href') || a.getAttribute('href') === '#') continue;
      out.push(a);
    }
    return out;
  }
  function tocLabel(a) {
    var c = a.cloneNode(true);
    var rm = c.querySelectorAll('.cnt,.badge,.tag');
    for (var i = 0; i < rm.length; i++) { if (rm[i].parentNode) rm[i].parentNode.removeChild(rm[i]); }
    var num = c.querySelector('.nav-number');
    if (num) num.textContent = num.textContent.trim() + ' ';
    return (c.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function refreshTocBtn() {
    if (!tocBtn) return;
    var has = collectToc().length > 0;
    tocBtn.hidden = !has;
    if (!has && panel && panel.classList.contains('show')) closeToc();
  }
  function closeToc() {
    if (panel) panel.classList.remove('show');
    wrap.classList.remove('toc-open');
  }
  function openToc() {
    var links = collectToc();
    if (!links.length) return;
    if (listEl) listEl.innerHTML = '';
    for (var i = 0; i < links.length; i++) {
      (function (real) {
        var a = document.createElement('a');
        a.href = real.getAttribute('href');
        a.textContent = tocLabel(real);
        if (real.classList.contains('on') || real.classList.contains('active')) a.className = 'on';
        a.addEventListener('click', function (ev) {
          ev.preventDefault();
          closeToc();
          wrap.classList.remove('open');
          try { real.click(); } catch (e) { window.location.hash = real.getAttribute('href'); }
        });
        if (listEl) listEl.appendChild(a);
      })(links[i]);
    }
    panel.classList.add('show');
    wrap.classList.add('open', 'toc-open');
    var r = wrap.getBoundingClientRect();
    var pw = panel.offsetWidth || 282;
    if (r.right - pw < 8) { panel.style.right = 'auto'; panel.style.left = '0'; }
    else { panel.style.right = '0'; panel.style.left = 'auto'; }
  }
  if (tocBtn) tocBtn.addEventListener('click', function (ev) {
    ev.stopPropagation();
    if (panel.classList.contains('show')) { closeToc(); return; }
    openToc();
  });
  var tocX = wrap.querySelector('.mf-ip-toc-x');
  if (tocX) tocX.addEventListener('click', function (ev) { ev.stopPropagation(); closeToc(); });
  refreshTocBtn();
  wrap.addEventListener('mouseenter', refreshTocBtn);
  window.addEventListener('hashchange', function () { if (panel && panel.classList.contains('show')) closeToc(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel && panel.classList.contains('show')) closeToc(); });

  /* ---------- 拖动 / 打开 ---------- */
  var KEY = 'mf_ip_widget_pos';
  function applyPos(left, top) {
    var w = wrap.offsetWidth || 74, h = wrap.offsetHeight || 118;
    left = Math.max(4, Math.min(window.innerWidth - w - 4, left));
    top = Math.max(4, Math.min(window.innerHeight - h - 4, top));
    wrap.style.left = left + 'px';
    wrap.style.top = top + 'px';
    wrap.style.right = 'auto';
    wrap.style.bottom = 'auto';
  }
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved.left === 'number') applyPos(saved.left, saved.top);
  } catch (e) {}
  var dragging = false, moved = false, sx = 0, sy = 0, ox = 0, oy = 0;
  btn.addEventListener('pointerdown', function (e) {
    var r = wrap.getBoundingClientRect();
    dragging = true; moved = false; sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
    wrap.classList.add('dragging');
    try { btn.setPointerCapture(e.pointerId); } catch (err) {}
  });
  btn.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    if (moved) applyPos(ox + dx, oy + dy);
  });
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    wrap.classList.remove('dragging');
    if (moved) {
      try {
        var r = wrap.getBoundingClientRect();
        localStorage.setItem(KEY, JSON.stringify({ left: r.left, top: r.top }));
      } catch (err) {}
    } else {
      wrap.classList.toggle('open');
      if (!wrap.classList.contains('open')) closeToc();
      refreshTocBtn();
    }
  }
  btn.addEventListener('pointerup', endDrag);
  btn.addEventListener('pointercancel', endDrag);
  document.addEventListener('click', function (e) {
    if (wrap.classList.contains('open') && !wrap.contains(e.target)) { wrap.classList.remove('open'); closeToc(); }
    else if (panel && panel.classList.contains('show') && !wrap.contains(e.target)) closeToc();
  });
  window.addEventListener('resize', function () {
    if (wrap.style.left) applyPos(parseFloat(wrap.style.left), parseFloat(wrap.style.top));
  });
})();
