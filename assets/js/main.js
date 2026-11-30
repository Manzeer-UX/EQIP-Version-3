/* EQIP v2 — vanilla port of the v1 page behaviour
   (loader, split text, reveals, highlight, nav, mobile menu, question,
   horizontal use-case track, stories, tilt cards, evidence trail, WebGL scene). */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { a = a == null ? 0 : a; b = b == null ? 1 : b; return Math.min(b, Math.max(a, v)); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var raf = function (fn) { var id = 0; return function () { if (!id) id = requestAnimationFrame(function () { id = 0; fn(); }); }; };

  /* ---------- Text splitting ---------- */
  function splitWords(el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var wi = document.createElement('span'); wi.className = 'wi'; wi.style.setProperty('--i', i++);
            wi.textContent = part; w.appendChild(wi); frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) walk(child);
      });
    })(el);
  }
  $$('[data-split]').forEach(splitWords);

  $$('[data-highlight]').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = '';
    words.forEach(function (w, k) {
      var s = document.createElement('span'); s.className = 'hw';
      s.textContent = w + (k < words.length - 1 ? ' ' : '');
      el.appendChild(s);
    });
  });

  $$('.question__q').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = '';
    words.forEach(function (w) {
      var outer = document.createElement('span');
      var q = document.createElement('span'); q.className = 'qw'; q.setAttribute('aria-hidden', 'true'); q.textContent = w;
      outer.appendChild(q); outer.appendChild(document.createTextNode(' '));
      el.appendChild(outer);
    });
  });

  /* ---------- Marquee: repeat content so the -50% loop is seamless ---------- */
  $$('.marquee__track').forEach(function (t) {
    var html = t.innerHTML; t.innerHTML = html + html + html + html;
  });

  /* ---------- Mobile menu (built from primary nav) ---------- */
  var arrow = '<svg class="mobile-menu__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"></path></svg>';
  var primary = $$('.nav__links a');
  var mLinks = document.querySelector('.mobile-menu__links');
  primary.forEach(function (a, k) {
    var m = document.createElement('a');
    m.href = a.getAttribute('href'); m.tabIndex = -1;
    m.innerHTML = '<span class="mobile-menu__idx">' + String(k + 1).padStart(2, '0') + '</span><span class="mobile-menu__label">' + a.textContent + '</span>' + arrow;
    mLinks.appendChild(m);
  });
  var menu = document.getElementById('mobile-menu');
  var toggle = document.querySelector('.nav__toggle');
  var menuItems = [document.querySelector('.mobile-menu__eyebrow')].concat($$('.mobile-menu__links a'), [document.querySelector('.mobile-menu__foot')]);
  var menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    root.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
    menuItems.forEach(function (el, k) {
      el.style.transitionDelay = open ? (k === 0 ? 120 : 180 + 55 * (k - 1)) + 'ms' : '0ms';
    });
    $$('a', menu).forEach(function (a) { a.tabIndex = open ? 0 : -1; });
    nav.classList.toggle('is-hidden', false);
  }
  toggle.addEventListener('click', function () { setMenu(!menuOpen); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- Nav state ---------- */
  var nav = document.querySelector('.nav');
  var lastY = window.scrollY;
  function onNavScroll() {
    var y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 30);
    if (y > lastY + 4 && y > 520 && !menuOpen) nav.classList.add('is-hidden');
    else if (y < lastY - 4) nav.classList.remove('is-hidden');
    lastY = y;
  }
  onNavScroll();
  window.addEventListener('scroll', onNavScroll, { passive: true });

  var allNavLinks = primary.concat($$('.mobile-menu__links a'));
  var sectIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var id = e.target.id;
      allNavLinks.forEach(function (a) {
        if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-active', e.isIntersecting);
      });
    });
  }, { rootMargin: '-48% 0px -48% 0px' });
  primary.forEach(function (a) { var t = document.getElementById(a.getAttribute('href').slice(1)); if (t) sectIO.observe(t); });

  /* ---------- Anchor scrolling ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var href = a.getAttribute('href');
    e.preventDefault();
    if (href.length < 2) return;
    var behavior = reduced ? 'auto' : 'smooth';
    if (href === '#top') window.scrollTo({ top: 0, behavior: behavior });
    else { var t = document.querySelector(href); if (t) t.scrollIntoView({ behavior: behavior }); }
    history.replaceState(null, '', href);
  });

  /* ---------- Loader ---------- */
  Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(function (r) { setTimeout(r, 2200); })])
    .then(function () { setTimeout(function () { root.classList.add('is-loaded'); }, reduced ? 0 : 650); });

  /* ---------- Reveals ---------- */
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('[data-reveal],[data-split]').forEach(function (el) { revealIO.observe(el); });

  /* ---------- Word highlight on scroll ---------- */
  var highlights = $$('[data-highlight]').map(function (el) { return { el: el, words: $$('.hw', el), n: -1 }; });
  var updHighlight = raf(function () {
    var vh = window.innerHeight;
    highlights.forEach(function (h) {
      var r = h.el.getBoundingClientRect();
      var n = Math.round((reduced ? 1 : clamp((0.86 * vh - r.top) / (r.height + 0.34 * vh))) * h.words.length);
      if (n !== h.n) { h.words.forEach(function (w, k) { w.classList.toggle('on', k < n); }); h.n = n; }
    });
  });
  updHighlight();
  window.addEventListener('scroll', updHighlight, { passive: true });
  window.addEventListener('resize', updHighlight);

  /* ---------- Magnetic buttons ---------- */
  if (matchMedia('(pointer: fine)').matches && !reduced) {
    $$('[data-magnetic]').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', 0.22 * (e.clientX - (r.left + r.width / 2)) + 'px');
        el.style.setProperty('--my', 0.3 * (e.clientY - (r.top + r.height / 2)) + 'px');
      });
      el.addEventListener('pointerleave', function () { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); });
    });
  }

  /* ---------- Tilt cards ---------- */
  $$('.pillar').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', (x - 0.5) * 12 + 'deg');
      card.style.setProperty('--rx', (0.5 - y) * 12 + 'deg');
      card.style.setProperty('--gx', 100 * x + '%');
      card.style.setProperty('--gy', 100 * y + '%');
    });
    card.addEventListener('pointerleave', function () { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  });

  /* ---------- Question (sticky, scrambled answer) ---------- */
  $$('.question').forEach(function (sec) {
    var qws = $$('.qw', sec), ans = sec.querySelector('.question__answer');
    var text = ans.getAttribute('data-answer') || ans.textContent;
    var letters = 'abcdefghijklmnopqrstuvwxyz';
    if (reduced) { qws.forEach(function (q) { q.style.setProperty('--t', '1'); }); sec.classList.add('is-answered', 'is-static'); return; }
    var answered = false, scr = 0;
    var upd = raf(function () {
      var vh = window.innerHeight, r = sec.getBoundingClientRect();
      var p = clamp(-r.top / Math.max(1, r.height - vh));
      sec.style.setProperty('--p', p.toFixed(4));
      var t = clamp((0.55 * vh - r.top) / (1.1 * vh));
      qws.forEach(function (q, k) { q.style.setProperty('--t', clamp((t - 0.13 * k) / 0.4).toFixed(3)); });
      if (p > 0.52 && !answered) {
        answered = true; sec.classList.add('is-answered'); cancelAnimationFrame(scr);
        var t0 = performance.now();
        var step = function (now) {
          var k = Math.min(1, (now - t0) / 1300), shown = Math.floor(k * text.length), out = '';
          for (var j = 0; j < text.length; j++) { var c = text[j]; out += (j < shown || c === ' ' || c === '.' || c === '’') ? c : letters[Math.floor(Math.random() * 26)]; }
          ans.textContent = out;
          if (k < 1) scr = requestAnimationFrame(step);
        };
        scr = requestAnimationFrame(step);
      } else if (p < 0.4 && answered) { answered = false; sec.classList.remove('is-answered'); }
    });
    upd();
    window.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
  });

  /* ---------- Horizontal use-case track ---------- */
  $$('.where').forEach(function (sec) {
    var track = sec.querySelector('.where__track'), bar = sec.querySelector('.where__progress i');
    var cards = $$('.usecase', track), dist = 0;
    var mq = matchMedia('(min-width: 900px)');
    var draw = raf(function () {
      if (!dist) return;
      var r = sec.getBoundingClientRect(), p = clamp(-r.top / dist);
      track.style.transform = 'translate3d(' + (-p * dist) + 'px,0,0)';
      bar.style.transform = 'scaleX(' + p + ')';
      var mid = 0.55 * window.innerWidth;
      cards.forEach(function (c) { var b = c.getBoundingClientRect(); c.classList.toggle('is-active', b.left < mid && b.right > 0.6 * mid); });
    });
    function layout() {
      if (!mq.matches || reduced) { dist = 0; sec.style.height = ''; track.style.transform = ''; return; }
      dist = Math.max(0, track.scrollWidth - window.innerWidth);
      sec.style.height = (window.innerHeight + dist) + 'px';
      draw();
    }
    layout();
    if (window.ResizeObserver) new ResizeObserver(layout).observe(track);
    window.addEventListener('resize', layout);
    window.addEventListener('scroll', draw, { passive: true });
  });

  /* ---------- Stories (auto-advancing tabs) ---------- */
  $$('.story').forEach(function (story) {
    var steps = $$('.story__step', story), panels = $$('.story__panel', story), cur = 0, visible = false, hover = false;
    if (reduced) story.classList.add('is-manual');
    function play() { story.style.setProperty('--play', !reduced && visible && !hover ? 'running' : 'paused'); }
    function set(n) {
      cur = n;
      steps.forEach(function (s, k) {
        s.classList.toggle('is-active', k === n); s.classList.toggle('is-done', k < n);
        s.setAttribute('aria-selected', k === n);
        var old = s.querySelector('b i'), fresh = document.createElement('i'); old.parentNode.replaceChild(fresh, old);
        if (k === n && !reduced) fresh.addEventListener('animationend', function () { set((cur + 1) % steps.length); });
      });
      panels.forEach(function (p, k) { p.classList.toggle('is-active', k === n); p.setAttribute('aria-hidden', k !== n); });
    }
    steps.forEach(function (s, k) { s.addEventListener('click', function () { set(k); }); });
    story.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; play(); } });
    story.addEventListener('pointerleave', function () { hover = false; play(); });
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; play(); }, { threshold: 0.4 }).observe(story);
    set(0); play();
  });

  /* ---------- Evidence trail ---------- */
  $$('.trail').forEach(function (trail) {
    var items = $$('.trail__item', trail);
    var upd = raf(function () {
      var line = 0.62 * window.innerHeight, r = trail.getBoundingClientRect();
      var f = items[0].getBoundingClientRect(), l = items[items.length - 1].getBoundingClientRect();
      var a = f.top + f.height / 2, b = l.top + l.height / 2;
      trail.style.setProperty('--fill', clamp((line - a) / (b - a)).toFixed(4));
      trail.style.setProperty('--line-top', (a - r.top) + 'px');
      trail.style.setProperty('--line-bottom', (r.bottom - b) + 'px');
      items.forEach(function (it) { var x = it.getBoundingClientRect(); it.classList.toggle('is-on', x.top + x.height / 2 < line); });
    });
    upd();
    window.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
  });

  /* ---------- WebGL estate scene (v1 scene module) ---------- */
  var keys = ['state', 'x', 'tilt', 'scale', 'opacity', 'scan'];
  var scenes = $$('[data-scene]').map(function (el) {
    var d = el.dataset;
    var desk = { state: parseFloat(d.scene || '0'), x: parseFloat(d.x || '0'), tilt: parseFloat(d.tilt || '0'), scale: parseFloat(d.scale || '1'), opacity: parseFloat(d.opacity || '1'), scan: parseFloat(d.scan || '0') };
    var mob = Object.assign({}, desk, {
      x: d.xMobile !== undefined ? parseFloat(d.xMobile) : 0.3 * desk.x,
      opacity: d.opacityMobile !== undefined ? parseFloat(d.opacityMobile) : 0.7 * desk.opacity
    });
    return { el: el, desktop: desk, mobile: mob };
  });
  var smooth = function (a, b, v) { var s = clamp((v - a) / (b - a)); return s * s * (3 - 2 * s); };
  var target = Object.assign({}, scenes[0].desktop);
  function getTarget() {
    var mobile = window.innerWidth < 900, vh = window.innerHeight, mid = 0.5 * vh, band = 0.42 * vh;
    var pick = function (s) { return mobile ? s.mobile : s.desktop; };
    Object.assign(target, pick(scenes[0]));
    var prevBottom = scenes[0].el.getBoundingClientRect().bottom;
    for (var k = 1; k < scenes.length; k++) {
      var r = scenes[k].el.getBoundingClientRect(), edge = (prevBottom + r.top) / 2;
      var w = smooth(edge - band, edge + band, mid);
      if (w <= 0) break;
      var s = pick(scenes[k]);
      keys.forEach(function (key) { target[key] += (s[key] - target[key]) * w; });
      prevBottom = r.bottom;
    }
    return target;
  }
  window.TURBOPACK = {
    push: function (entry) {
      var exportsObj = {};
      try {
        entry[2]({ s: function (list) { for (var i = 0; i < list.length; i += 3) exportsObj[list[i]] = list[i + 2]; } });
        new exportsObj.EstateScene(document.getElementById('gl'), getTarget);
      } catch (err) { root.classList.add('no-webgl'); }
    }
  };
  var sc = document.createElement('script');
  sc.src = 'assets/js/scene.js'; sc.async = true;
  sc.onerror = function () { root.classList.add('no-webgl'); };
  document.body.appendChild(sc);
})();
