/* Math is Fun · 故事页翻页转场：下一篇向左拉走、从右拉入；上一篇向右推走、从左推入 */
(function () {
  var docEl = document.documentElement;
  var KEY = 'mf_story_nav_dir';
  var script = document.currentScript;
  var base = (script && script.src ? script.src : '').replace(/story-nav\.js(\?.*)?$/, '');
  var reduce = false;
  try { reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}

  var incoming = null;
  try {
    incoming = sessionStorage.getItem(KEY);
    if (incoming) sessionStorage.removeItem(KEY);
  } catch (e) {}
  if (incoming !== 'next' && incoming !== 'prev') incoming = null;
  if (reduce) incoming = null;

  var css = ''
    + 'html.mf-nav-anim{overflow-x:hidden;}'
    + 'html.mf-in-right > body > header.site,html.mf-in-right > body > main.story,html.mf-in-right > body > footer{transform:translate3d(110vw,0,0);}'
    + 'html.mf-in-left > body > header.site,html.mf-in-left > body > main.story,html.mf-in-left > body > footer{transform:translate3d(-110vw,0,0);}'
    + 'html.mf-in-play > body > header.site,html.mf-in-play > body > main.story,html.mf-in-play > body > footer{transform:translate3d(0,0,0);transition:transform .52s cubic-bezier(.22,.61,.36,1);will-change:transform;}'
    + 'html.mf-out-left > body > header.site,html.mf-out-left > body > main.story,html.mf-out-left > body > footer{transform:translate3d(-110vw,0,0);transition:transform .42s cubic-bezier(.55,.06,.68,.19);will-change:transform;}'
    + 'html.mf-out-right > body > header.site,html.mf-out-right > body > main.story,html.mf-out-right > body > footer{transform:translate3d(110vw,0,0);transition:transform .42s cubic-bezier(.55,.06,.68,.19);will-change:transform;}'
    + '.mf-door-peek{transition:opacity .22s ease;}'
    + 'html.mf-nav-anim .mf-door-peek{opacity:0 !important;}'
    + '.mf-puller{position:fixed;top:50%;left:-16px;z-index:850;transform:translateY(-50%);pointer-events:none;user-select:none;opacity:0;animation:mfPullerIn .16s ease-out forwards;filter:drop-shadow(-4px 6px 10px rgba(76,59,39,.16));}'
    + '.mf-puller.mf-puller-r{left:auto;right:-16px;transform:translateY(-50%) scaleX(-1);filter:drop-shadow(4px 6px 10px rgba(76,59,39,.16));}'
    + '.mf-puller img{display:block;height:200px;width:auto;animation:mfTug .32s ease-in-out infinite;}'
    + '@keyframes mfPullerIn{from{opacity:0;}to{opacity:1;}}'
    + '@keyframes mfTug{0%,100%{transform:translateX(0) rotate(0deg);}50%{transform:translateX(-14px) rotate(-2.5deg);}}'
    + '@media (max-width:600px){.mf-puller img{height:150px;}}';
  var style = document.createElement('style');
  style.textContent = css;
  (document.head || docEl).appendChild(style);

  var busy = false, startedIn = false, inTimer = null;

  function addPuller(side) {
    if (!document.body) return;
    var peek = document.querySelector('.mf-door-peek');
    var src = (peek && peek.getAttribute('src')) || (base + '../assets/ip/door/door' + (1 + Math.floor(Math.random() * 4)) + '.webp');
    var d = document.createElement('div');
    d.className = 'mf-puller' + (side === 'right' ? ' mf-puller-r' : '');
    var im = document.createElement('img');
    im.alt = ''; im.src = src; im.draggable = false;
    d.appendChild(im);
    document.body.appendChild(d);
  }
  function removePullers() {
    var ps = document.querySelectorAll('.mf-puller');
    for (var i = 0; i < ps.length; i++) { if (ps[i].parentNode) ps[i].parentNode.removeChild(ps[i]); }
  }
  function finishIn() {
    docEl.classList.remove('mf-in-left', 'mf-in-right', 'mf-in-play', 'mf-nav-anim');
    removePullers();
    busy = false;
  }

  if (incoming) {
    docEl.classList.add(incoming === 'next' ? 'mf-in-right' : 'mf-in-left', 'mf-nav-anim');
    inTimer = setTimeout(function () {
      if (!startedIn) { incoming = null; finishIn(); }
    }, 1600);
  }

  function playIn() {
    if (!incoming || startedIn) return;
    startedIn = true;
    if (inTimer) { clearTimeout(inTimer); inTimer = null; }
    busy = true;
    addPuller(incoming === 'next' ? 'left' : 'right');
    void docEl.offsetWidth;
    docEl.classList.add('mf-in-play');
    var main = document.querySelector('body > main.story');
    var done = false;
    function fin() { if (done) return; done = true; if (main) main.removeEventListener('transitionend', te); finishIn(); }
    function te(ev) { if (ev.target === main && ev.propertyName === 'transform') fin(); }
    if (main) main.addEventListener('transitionend', te);
    setTimeout(fin, 720);
  }

  function playOut(dir, href) {
    if (busy) return;
    busy = true;
    try { sessionStorage.setItem(KEY, dir); } catch (e) {}
    docEl.classList.add('mf-nav-anim', dir === 'next' ? 'mf-out-left' : 'mf-out-right');
    addPuller(dir === 'next' ? 'left' : 'right');
    var main = document.querySelector('body > main.story');
    var going = false;
    function go() { if (going) return; going = true; if (main) main.removeEventListener('transitionend', te); window.location.href = href; }
    function te(ev) { if (ev.target === main && ev.propertyName === 'transform') go(); }
    if (main) main.addEventListener('transitionend', te);
    setTimeout(go, 640);
  }

  function onClick(e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var t = e.target;
    var a = t && t.closest ? t.closest('main.story nav.pager a.next, main.story nav.pager a.prev') : null;
    if (!a) return;
    if (a.target && a.target !== '_self') return;
    if (reduce) return;
    var dir = a.classList.contains('next') ? 'next' : 'prev';
    e.preventDefault();
    if (busy) return;
    playOut(dir, a.href);
  }

  function onReady() {
    if (incoming) playIn();
    document.addEventListener('click', onClick, false);
  }

  window.addEventListener('pageshow', function (ev) {
    if (ev.persisted) {
      busy = false; startedIn = false;
      docEl.classList.remove('mf-nav-anim', 'mf-out-left', 'mf-out-right', 'mf-in-left', 'mf-in-right', 'mf-in-play');
      removePullers();
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady);
  else onReady();
})();
