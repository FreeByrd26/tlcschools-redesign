(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* header */
  var hdr = $('#hdr');
  function onScrollHdr() { hdr.classList.toggle('solid', scrollY > 60); }

  /* greetings */
  var HELLOS = [
    ['Hello', 'en', 'English', '#FCE93A'], ['Hola', 'es', 'Spanish', '#95DB62'], ['नमस्ते', 'hi', 'Hindi', '#FFFFFF'],
    ['నమస్కారం', 'te', 'Telugu', '#FCE93A'], ['你好', 'zh', 'Mandarin', '#FF8A80'], ['안녕하세요', 'ko', 'Korean', '#95DB62'],
    ['வணக்கம்', 'ta', 'Tamil', '#FFFFFF'], ['Xin chào', 'vi', 'Vietnamese', '#FCE93A'], ['مرحبا', 'ar', 'Arabic', '#9FD0FF']
  ];
  var w = $('#helloWord'), l = $('#helloLang'), i = 0;
  function setHello(n) {
    var h = HELLOS[n];
    w.textContent = h[0]; w.setAttribute('lang', h[1]); w.style.color = h[3];
    if (h[1] === 'ar') w.setAttribute('dir', 'rtl'); else w.removeAttribute('dir');
    l.textContent = h[2];
  }
  if (!reduce) {
    setInterval(function () {
      w.classList.add('out');
      setTimeout(function () {
        i = (i + 1) % HELLOS.length; setHello(i);
        w.classList.remove('out'); w.classList.add('in');
        requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.remove('in'); }); });
      }, 420);
    }, 2300);
  }
  var cta = $('#ctaHello'), ci = 0;
  var CTA = [['hello.', 'en'], ['hola.', 'es'], ['नमस्ते.', 'hi'], ['你好.', 'zh'], ['안녕하세요.', 'ko'], ['Xin chào.', 'vi'], ['నమస్కారం.', 'te'], ['வணக்கம்.', 'ta'], ['مرحبا.', 'ar']];
  if (!reduce && cta) setInterval(function () {
    cta.classList.add('out');
    setTimeout(function () { ci = (ci + 1) % CTA.length; cta.textContent = CTA[ci][0]; cta.setAttribute('lang', CTA[ci][1]); cta.classList.remove('out'); }, 400);
  }, 2200);

  /* video: skip on reduced motion / save-data */
  var film = $('.film');
  if (film && (reduce || (navigator.connection && navigator.connection.saveData))) { film.removeAttribute('autoplay'); film.pause(); }

  /* scroll-lit statement */
  var lit = $('#lit'), words = [];
  if (lit) {
    var hi = ['ninety-four', 'thirty', 'front', 'door', 'welcome'];
    lit.innerHTML = lit.textContent.split(' ').map(function (t) {
      var bare = t.toLowerCase().replace(/[^a-z-]/g, '');
      return '<span class="w' + (hi.indexOf(bare) > -1 ? ' hi' : '') + '">' + t + '</span>';
    }).join(' ');
    words = $$('.w', lit);
  }
  function onScrollLit() {
    if (!lit) return;
    var r = lit.getBoundingClientRect(), vh = innerHeight;
    var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    var n = Math.round(p * words.length);
    words.forEach(function (el, k) { el.classList.toggle('on', k < n); });
  }

  /* block tower */
  var blocks = $$('.tower .b').sort(function (a, b) { return a.classList[1] < b.classList[1] ? -1 : 1; });
  function onScrollTower() {
    var max = document.documentElement.scrollHeight - innerHeight;
    var p = max > 0 ? scrollY / max : 0;
    blocks.forEach(function (b, k) { b.classList.toggle('on', p >= k / blocks.length - 0.001 + 0.02); });
  }

  /* parallax */
  var shapes = $$('.hs'), mos = $$('.m');
  var mx = 0, my = 0;
  if (!reduce) window.addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; requestAnimationFrame(paint); }, { passive: true });
  function paint() {
    if (reduce) return;
    shapes.forEach(function (s) { var d = +s.getAttribute('data-depth') || 10; s.style.transform = 'translate(' + (mx * d) + 'px,' + (my * d + scrollY * d / 120) + 'px)'; });
    mos.forEach(function (m, k) {
      var r = m.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      var c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      m.style.transform = 'translateY(' + (c * (k % 2 ? -36 : 28)) + 'px) rotate(' + (c * (k % 2 ? 3 : -3)) + 'deg)';
    });
  }

  /* reveal */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .15 }) : null;
  $$('.stop, .rv, .map').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
  setTimeout(function () { $$('.stop, .rv, .map').forEach(function (el) { el.classList.add('in'); }); }, 6000);

  /* neighborhoods map */
  var Z = [
    ['75034', 'Frisco West', -100], ['75035', 'Frisco East', -60], ['75025', 'North Plano', -20], ['75023', 'Central Plano', 20],
    ['75093', 'West Plano', 60], ['75252', 'North Dallas', 100], ['75287', 'Far North Dallas', 140], ['75010', 'Castle Hills', 180], ['75056', 'The Colony', 220]
  ];
  var COLORS = ['#EE3B3B', '#FCE93A', '#10B82A', '#2A86E5', '#95DB62'];
  var map = $('.map');
  if (map) {
    var NS = 'http://www.w3.org/2000/svg', routes = $('.routes', map), pins = $('.pins', map);
    Z.forEach(function (z, k) {
      var a = z[2] * Math.PI / 180, R = 190, x = 260 + R * Math.cos(a), y = 260 + R * Math.sin(a);
      var cx = 260 + R * .55 * Math.cos(a + .55), cy = 260 + R * .55 * Math.sin(a + .55);
      var c = COLORS[k % COLORS.length];
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M260 260 Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1));
      p.setAttribute('stroke', c); p.setAttribute('class', 'route'); p.style.transitionDelay = (k * .12) + 's';
      routes.appendChild(p);
      var len = p.getTotalLength(); p.style.setProperty('--len', len);
      var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'pin'); g.style.transitionDelay = (0.9 + k * .12) + 's';
      var dot = document.createElementNS(NS, 'circle'); dot.setAttribute('cx', x); dot.setAttribute('cy', y); dot.setAttribute('r', 13); dot.setAttribute('fill', c); dot.setAttribute('stroke', '#fff'); dot.setAttribute('stroke-width', 4);
      var right = Math.cos(a) >= -0.15, tx = x + (right ? 20 : -20);
      var t1 = document.createElementNS(NS, 'text'); t1.setAttribute('x', tx); t1.setAttribute('y', y - 2); t1.setAttribute('text-anchor', right ? 'start' : 'end'); t1.textContent = z[1];
      var t2 = document.createElementNS(NS, 'text'); t2.setAttribute('x', tx); t2.setAttribute('y', y + 15); t2.setAttribute('text-anchor', right ? 'start' : 'end'); t2.setAttribute('class', 'z'); t2.textContent = z[0];
      g.appendChild(dot); g.appendChild(t1); g.appendChild(t2); pins.appendChild(g);
    });
  }

  function onScroll() { onScrollHdr(); onScrollLit(); onScrollTower(); paint(); }
  window.addEventListener('scroll', function () { requestAnimationFrame(onScroll); }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
