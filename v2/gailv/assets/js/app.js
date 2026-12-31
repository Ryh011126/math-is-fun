/* Math is Fun · 概率与统计讲义 —— 路由、展开/收起、公式渲染 */
(function () {
  'use strict';

  /* ---------- 1. 公式渲染（KaTeX，本地资源，离线可用） ---------- */
  function renderMath() {
    if (!window.renderMathInElement || !window.katex) return;
    var macros = {
      '\\C': '\\mathrm{C}',
      '\\A': '\\mathrm{A}',
      '\\dx': '\\mathrm{d}x',
      '\\Var': '\\operatorname{Var}',
      '\\E': '\\operatorname{E}'
    };
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false,
      strict: 'ignore',
      trust: false,
      macros: macros
    });
  }

  /* ---------- 2. 题目解析展开 / 收起 ---------- */
  function flip(btn) {
    var r = btn.nextElementSibling;
    if (!r || !r.classList.contains('reveal')) return;
    var hide = !r.hasAttribute('hidden');
    if (hide) { r.setAttribute('hidden', ''); } else { r.removeAttribute('hidden'); }
    btn.textContent = hide ? '展开解析' : '收起解析';
    btn.classList.toggle('open', !hide);
  }
  function setAll(open) {
    var btns = document.querySelectorAll('button.toggle');
    for (var i = 0; i < btns.length; i++) {
      var r = btns[i].nextElementSibling;
      if (!r) continue;
      if (open) { r.removeAttribute('hidden'); } else { r.setAttribute('hidden', ''); }
      btns[i].textContent = open ? '收起解析' : '展开解析';
      btns[i].classList.toggle('open', open);
    }
  }

  /* ---------- 3. 章节切换 ---------- */
  function initRouter() {
    var sections = document.querySelectorAll('main > section');
    if (!sections.length) return;
    function activate(id) {
      var found = null;
      for (var i = 0; i < sections.length; i++) if (sections[i].id === id) found = sections[i];
      if (!found) found = sections[0];
      for (var j = 0; j < sections.length; j++) sections[j].classList.toggle('active', sections[j] === found);
      var links = document.querySelectorAll('aside.chapters nav a');
      for (var k = 0; k < links.length; k++) links[k].classList.toggle('on', links[k].getAttribute('href') === '#' + found.id);
      var title = found.getAttribute('data-title');
      document.title = title ? title + ' · 概率与统计讲义' : 'Math is Fun · 概率与统计讲义';
    }
    function go(hash, keepScroll) {
      if (!hash) { activate(sections[0].id); if (!keepScroll) window.scrollTo(0, 0); return; }
      var el = document.getElementById(hash);
      if (!el) { activate(sections[0].id); return; }
      var sec = el.closest ? el.closest('section') : null;
      activate(sec ? sec.id : sections[0].id);
      if (el.tagName.toLowerCase() === 'section') { window.scrollTo(0, 0); }
      else { setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 30); }
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var h = a.getAttribute('href').slice(1);
      if (!h) return;
      if (!document.getElementById(h)) return;
      e.preventDefault();
      try { history.pushState(null, '', '#' + h); } catch (err) { }
      go(h);
      var aside = document.getElementById('mf-aside');
      if (aside && aside.classList.contains('open')) aside.classList.remove('open');
    });
    window.addEventListener('hashchange', function () { go(location.hash.slice(1)); });
    go(location.hash.slice(1), true);
  }

  /* ---------- 4. 初始化 ---------- */
  function init() {
    renderMath();
    var btns = document.querySelectorAll('button.toggle');
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener('click', function () { flip(this); });
    var ga = document.getElementById('expand-all');
    var gc = document.getElementById('collapse-all');
    if (ga) ga.addEventListener('click', function () { setAll(true); });
    if (gc) gc.addEventListener('click', function () { setAll(false); });
    var menu = document.getElementById('mf-menu');
    var aside = document.getElementById('mf-aside');
    if (menu && aside) menu.addEventListener('click', function () { aside.classList.toggle('open'); });
    initRouter();
    var top = document.getElementById('back-top');
    if (top) {
      top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 420); }, { passive: true });
    }
    document.documentElement.setAttribute('data-ready', '1');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
