/* Math is Fun · 故事页：随机在文章边框旁放一张“门框探头”贴图 */
(function () {
  if (window.__mfDoorPeek) return;
  window.__mfDoorPeek = true;
  var script = document.currentScript;
  var base = (script ? script.src : '').replace(/story-ip\.js(\?.*)?$/, '');
  var css = ''
    + 'main.story article{position:relative;}'
    + '.mf-door-peek{position:absolute;right:-98px;top:44px;height:200px;width:auto;display:block;pointer-events:none;user-select:none;filter:drop-shadow(0 6px 10px rgba(76,59,39,.16));animation:mfDoorIn .4s ease-out;transform-origin:80% 100%;}'
    + '@keyframes mfDoorIn{0%{opacity:0;transform:translateX(-14px) rotate(-4deg);}100%{opacity:1;transform:none;}}'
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
    img.src = base + 'door/door' + n + '.png';
    article.appendChild(img);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place); else place();
})();
