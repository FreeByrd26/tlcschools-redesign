(function () {
  var box = document.getElementById('agepick'); if (!box) return; box.classList.add('js');
  var tabs = [].slice.call(box.querySelectorAll('[data-a]')), panels = [].slice.call(box.querySelectorAll('.ap'));
  function show(k) { tabs.forEach(function (t) { t.setAttribute('aria-pressed', t.dataset.a === k); }); panels.forEach(function (p) { p.classList.toggle('on', p.id === 'age-' + k); }); }
  tabs.forEach(function (t) { t.addEventListener('click', function () { show(t.dataset.a); }); });
  var want = location.hash.replace('#age-', ''); if (tabs.some(function (t) { return t.dataset.a === want; })) show(want);
  var sk = document.getElementById('skills-app');
  if (sk) { sk.classList.add('js'); var st = [].slice.call(sk.querySelectorAll('[data-s]')); st.forEach(function (t) { t.addEventListener('click', function () {
    st.forEach(function (x) { x.setAttribute('aria-pressed', x === t); }); sk.querySelectorAll('.sp').forEach(function (p) { p.classList.toggle('on', p.id === 'skill-' + t.dataset.s); }); }); }); }
  // "Taught with" links land on the company and light it up
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#co-"]'); if (!a) return; var c = document.querySelector(a.getAttribute('href')); if (!c) return;
    document.querySelectorAll('.co.lit').forEach(function (x) { x.classList.remove('lit'); }); c.classList.add('lit');
  });
})();
