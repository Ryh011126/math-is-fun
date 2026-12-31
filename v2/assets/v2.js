/* Math is Fun · v2 增强脚本：阅读进度条、回到顶部、链接预取提示 */
(function () {
  if (window.__v2Init) return; window.__v2Init = true;
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  ready(function () {
    // 1) 顶部阅读进度条
    var bar = document.createElement('div');
    bar.className = 'v2-progress';
    bar.style.cssText = 'position:fixed;left:0;top:0;height:3px;width:0;z-index:999;background:linear-gradient(90deg,#a4531c,#c3903f);transition:width .08s linear;pointer-events:none;border-radius:0 3px 3px 0;';
    document.body.appendChild(bar);
    // 2) 回到顶部按钮
    var top = document.createElement('button');
    top.className = 'v2-top';
    top.type = 'button';
    top.setAttribute('aria-label', '回到顶部');
    top.textContent = '↑';
    top.style.cssText = 'position:fixed;right:24px;bottom:168px;z-index:880;width:38px;height:38px;border-radius:50%;border:1px solid #d3c5ae;background:rgba(255,253,248,.94);color:#7c3c11;font-size:16px;line-height:1;cursor:pointer;box-shadow:0 6px 16px -8px rgba(90,50,10,.35);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;';
    top.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
    document.body.appendChild(top);
    var raf = false;
    function update() {
      raf = false;
      var d = document.documentElement;
      var h = d.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, window.pageYOffset / h)) : 0;
      bar.style.width = (p * 100).toFixed(2) + '%';
      var show = window.pageYOffset > 480;
      top.style.opacity = show ? '1' : '0';
      top.style.pointerEvents = show ? 'auto' : 'none';
    }
    window.addEventListener('scroll', function () { if (!raf) { raf = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  });
})();
