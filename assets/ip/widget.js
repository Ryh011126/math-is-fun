/* Math is Fun · 个人 IP 悬浮窗：可拖动，鼠标放上去展开快捷按钮（目前：返回入口页） */
(function () {
  if (window.__mfIpWidget) return;
  window.__mfIpWidget = true;
  var script = document.currentScript;
  var src = script ? script.src : '';
  var base = src.replace(/widget\.js(\?.*)?$/, '');
  var root = base.replace(/assets\/ip\/$/, '');
  var css = ''
    + '.mf-ip-widget{position:fixed;right:22px;bottom:24px;z-index:900;display:flex;flex-direction:column;align-items:flex-end;gap:8px;touch-action:none;user-select:none;font-family:"Microsoft YaHei","PingFang SC",sans-serif;}'
    + '.mf-ip-widget .mf-ip-menu{display:flex;flex-direction:column;gap:6px;align-items:flex-end;opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .18s,transform .18s;}'
    + '.mf-ip-widget:hover .mf-ip-menu,.mf-ip-widget.open .mf-ip-menu{opacity:1;transform:none;pointer-events:auto;}'
    + '.mf-ip-widget .mf-ip-item{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;background:#fffdf9;border:1px solid #ded7ca;border-radius:18px;color:#704325;font-size:13px;text-decoration:none;box-shadow:0 4px 14px rgba(76,59,39,.16);white-space:nowrap;cursor:pointer;}'
    + '.mf-ip-widget .mf-ip-item:hover{background:#f1e5d6;}'
    + '.mf-ip-widget .mf-ip-btn{width:74px;height:auto;padding:0;border:0;background:none;cursor:grab;filter:drop-shadow(0 6px 10px rgba(76,59,39,.22));transition:transform .15s;}'
    + '.mf-ip-widget .mf-ip-btn:hover{transform:translateY(-3px) rotate(-2deg);}'
    + '.mf-ip-widget .mf-ip-btn img{display:block;width:100%;height:auto;pointer-events:none;}'
    + '.mf-ip-widget .mf-ip-btn img.hover{display:none;}'
    + '.mf-ip-widget:hover .mf-ip-btn img.idle,.mf-ip-widget.open .mf-ip-btn img.idle{display:none;}'
    + '.mf-ip-widget:hover .mf-ip-btn img.hover,.mf-ip-widget.open .mf-ip-btn img.hover{display:block;transform-origin:50% 100%;animation:mfSway .9s ease-in-out infinite;}'
    + '@keyframes mfSway{0%,100%{transform:rotate(-5deg);}50%{transform:rotate(5deg);}}'
    + '.mf-ip-widget.dragging .mf-ip-btn{cursor:grabbing;}'
    + '.mf-ip-restore{position:fixed;right:18px;bottom:18px;z-index:900;display:none;align-items:center;gap:6px;padding:7px 14px;background:#fffdf9;border:1px solid #ded7ca;border-radius:18px;color:#704325;font-size:13px;box-shadow:0 4px 14px rgba(76,59,39,.16);cursor:pointer;font-family:"Microsoft YaHei","PingFang SC",sans-serif;}'
    + '.mf-ip-restore:hover{background:#f1e5d6;}'
    + '@media (max-width:640px){.mf-ip-widget .mf-ip-btn{width:58px;}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var wrap = document.createElement('div');
  wrap.className = 'mf-ip-widget';
  wrap.id = 'mf-ip-widget';
  wrap.innerHTML = '<div class="mf-ip-menu">'
    + '<a class="mf-ip-item" href="' + root + 'index.html" title="返回网站入口页">&#8962; 返回入口页</a>'
    + '<button class="mf-ip-item" type="button" id="mf-ip-hide">去去去</button>'
    + '</div>'
    + '<button class="mf-ip-btn" type="button" aria-label="快捷菜单"><img class="idle" src="' + base + 'walk/frame1.png" alt="个人 IP"><img class="hover" src="' + base + 'zhaoshou.png" alt="个人 IP"></button>';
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
    try { if (h) localStorage.setItem(HKEY, '1'); else localStorage.removeItem(HKEY); } catch (e) {}
  }
  var hideBtn = wrap.querySelector('#mf-ip-hide');
  if (hideBtn) hideBtn.addEventListener('click', function (ev) { ev.stopPropagation(); wrap.classList.remove('open'); setHidden(true); });
  restore.addEventListener('click', function () { setHidden(false); });
  try { if (localStorage.getItem(HKEY) === '1') setHidden(true); } catch (e) {}

  var btn = wrap.querySelector('.mf-ip-btn');
  var idleImg = btn.querySelector('img.idle');
  var frames = [];
  for (var fi = 1; fi <= 7; fi++) frames.push(base + 'walk/frame' + fi + '.png');
  for (var fj = 0; fj < frames.length; fj++) { var pre = new Image(); pre.src = frames[fj]; }
  var frameIdx = 0;
  setInterval(function () {
    if (wrap.matches(':hover') || wrap.classList.contains('open') || dragging) return;
    frameIdx = (frameIdx + 1) % frames.length;
    idleImg.src = frames[frameIdx];
  }, 210);
  var KEY = 'mf_ip_widget_pos';
  function applyPos(left, top) {
    var w = wrap.offsetWidth || 74, h = wrap.offsetHeight || 100;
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
  function endDrag(e) {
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
    }
  }
  btn.addEventListener('pointerup', endDrag);
  btn.addEventListener('pointercancel', endDrag);
  document.addEventListener('click', function (e) {
    if (wrap.classList.contains('open') && !wrap.contains(e.target)) wrap.classList.remove('open');
  });
  window.addEventListener('resize', function () {
    if (wrap.style.left) applyPos(parseFloat(wrap.style.left), parseFloat(wrap.style.top));
  });
  // 拖到某处后，如果页面底部有“展开解析”等按钮，悬浮窗仍保持最上层
})();
