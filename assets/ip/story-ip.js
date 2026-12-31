/* Math is Fun · 故事页：随机在文章边框旁放一张“门框探头”贴图 */
(function () {
  if (window.__mfDoorPeek) return;
  window.__mfDoorPeek = true;
  var script = document.currentScript;
  var base = (script ? script.src : '').replace(/story-ip\.js(\?.*)?$/, '');
  var css = ''
    + 'main.story article{position:relative;}'
    + '.mf-door-peek{position:absolute;right:100%;top:44px;margin-right:-16px;height:200px;width:auto;display:block;pointer-events:none;user-select:none;filter:drop-shadow(-4px 6px 10px rgba(76,59,39,.16));animation:mfDoorIn .45s ease-out;transform-origin:100% 100%;}'
    + '@keyframes mfDoorIn{0%{opacity:0;transform:translateX(16px) rotate(5deg);}60%{opacity:1;transform:translateX(-3px) rotate(-1.5deg);}100%{opacity:1;transform:none;}}'
    + '@media (max-width:1040px){.mf-door-peek{display:none;}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  function place() {
    var article = document.querySelector('main.story article');
    if (!article || article.querySelector('.mf-door-peek')) return;
    var n = 1 + Math.floor(Math.random() * 4);
    var img = document.createElement('img');
    img.className = 'mf-door-peek';
    img.alt = '';
    img.loading = 'lazy'; img.decoding = 'async';
    img.src = base + 'door/door' + n + '.webp';
    article.appendChild(img);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place); else place();
})();
