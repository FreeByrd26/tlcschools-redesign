(function () {
  var h = document.querySelector('.site-h');
  var solidAlways = h && h.classList.contains('light');
  function onScroll() { if (!h || solidAlways) return; h.classList.toggle('solid', window.scrollY > 40); }
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  var drawer = document.querySelector('.drawer');
  document.querySelectorAll('[data-open-menu]').forEach(function (b) { b.addEventListener('click', function () { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); }); });
  document.querySelectorAll('[data-close-menu], .drawer a').forEach(function (b) { b.addEventListener('click', function () { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }); });

  var els = [].slice.call(document.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(function (e) { io.observe(e); });
  } else { els.forEach(function (e) { e.classList.add('in'); }); }
  setTimeout(function () { els.forEach(function (e) { e.classList.add('in'); }); }, 4000);

  // hero film: pick a size for the screen, respect reduced motion and data saver
  var v = document.querySelector('.hero video, .ghero video');
  if (v) {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var save = navigator.connection && navigator.connection.saveData;
    if (!reduce && !save) {
      v.src = v.getAttribute(innerWidth < 900 ? 'data-src-sm' : 'data-src');
      v.muted = true; v.playsInline = true;
      var p = v.play(); if (p && p.catch) p.catch(function () {});
      v.addEventListener('playing', function () { v.style.opacity = ''; });
    }
  }

  // forms: tag the page so leads say where they came from
  document.querySelectorAll('form.tlc-form').forEach(function (f) {
    var s = f.querySelector('[data-name="Page"]'); if (s) s.value = location.pathname;
  });
})();
