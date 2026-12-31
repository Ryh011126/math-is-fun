/* Math is Fun · 个人 IP 悬浮窗（雪碧图走路动画 / 悬停招手 / 可拖动 / 去去去） */
(function () {
  if (window.__mfIpWidget) return;
  window.__mfIpWidget = true;
  var script = document.currentScript;
  var base = (script ? script.src : '').replace(/widget\.js(\?.*)?$/, '');
  var root = base.replace(/assets\/ip\/$/, '');
  var css = ''
    + '.mf-ip-widget{position:fixed;right:22px;bottom:24px;z-index:900;display:flex;flex-direction:column;align-items:flex-end;gap:8px;touch-action:none;user-select:none;font-family:"Microsoft YaHei","PingFang SC",sans-serif;}'
    + '.mf-ip-widget .mf-ip-menu{display:flex;flex-direction:column;gap:6px;align-items:flex-end;opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .18s,transform .18s;}'
    + '.mf-ip-widget:hover .mf-ip-menu,.mf-ip-widget.open .mf-ip-menu{opacity:1;transform:none;pointer-events:auto;}'
    + '.mf-ip-widget .mf-ip-item{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;background:#fffdf9;border:1px solid #ded7ca;border-radius:18px;color:#704325;font-size:13px;text-decoration:none;box-shadow:0 4px 14px rgba(76,59,39,.16);white-space:nowrap;cursor:pointer;font-family:inherit;}'
    + '.mf-ip-widget .mf-ip-item:hover{background:#f1e5d6;}'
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
    + '@media (max-width:640px){.mf-ip-widget .mf-ip-btn{width:58px;height:93px;}}';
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
    try { if (h) localStorage.setItem(HKEY, '1'); else localStorage.removeItem(HKEY); } catch (e) {}
  }
  var hideBtn = wrap.querySelector('#mf-ip-hide');
  if (hideBtn) hideBtn.addEventListener('click', function (ev) { ev.stopPropagation(); wrap.classList.remove('open'); setHidden(true); });
  restore.addEventListener('click', function () { setHidden(false); });
  try { if (localStorage.getItem(HKEY) === '1') setHidden(true); } catch (e) {}

  var btn = wrap.querySelector('.mf-ip-btn');
  var greet = btn.querySelector('.mf-ip-greet'); if (greet) { greet.decoding = 'async'; greet.loading = 'lazy'; }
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
})();
