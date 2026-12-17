/* Tour pop-up + phone bottom menu. Any link to /tour/ (or #tour) opens the pop-up; without JavaScript it stays a normal link. */
(function () {
  var here = location.pathname;
  document.querySelectorAll('[data-dock]').forEach(function (a) { var p = new URL(a.href).pathname; if (p === here || (a.textContent.trim() === 'Programs' && here.indexOf(p) === 0)) a.setAttribute('aria-current', 'page'); });

  // iPhone and iPad: the main directions button opens Apple Maps; everywhere else it opens Google Maps.
  if (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) document.querySelectorAll('[data-directions],.ad-link').forEach(function (l) { l.href = 'https://maps.apple.com/?daddr=5200+Hedgcoxe+Rd,+Plano,+TX+75024'; });

  var d = document.getElementById('tour-popup');
  if (!d || !d.showModal) return;
  var form = d.querySelector('form'), body = d.querySelector('.tp-body'), done = d.querySelector('.tp-done'), err = d.querySelector('.tp-err'), btn = form.querySelector('[type=submit]'), asked = '';
  var ROOMS = { infants: '6 weeks – 12 months', toddlers: '12 – 24 months', twos: '2 years', threes: '3 years', 'pre-k': '4 – 5 years' };

  function open(a) {
    asked = a.textContent.replace(/\s+/g, ' ').trim();
    body.hidden = false; done.hidden = true; err.hidden = true;
    var room = asked.match(/^Tour the (.+) room/i), age = room && ROOMS[room[1].toLowerCase()];
    if (age) d.querySelector('#tp-age').value = age;
    d.querySelector('#tp-title').textContent = age ? 'Tour the ' + room[1] + ' room' : /rate/i.test(asked) ? 'Ask about the Legacy Park rate' : 'Book your tour';
    document.documentElement.classList.add('tp-open');
    d.showModal(); d.scrollTop = 0;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var h = a.getAttribute('href');
    if (!/(^|\/)tour\/$/.test(h) && h !== '#tour') return;
    e.preventDefault(); open(a);
  });
  d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-tp-close]')) d.close(); });
  d.addEventListener('close', function () { document.documentElement.classList.remove('tp-open'); });

  // Runs before the shared form script so the thank-you shows right here instead of loading another page.
  window.addEventListener('submit', function (e) {
    if (e.target !== form) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (btn.disabled) return;
    var f = {};
    form.querySelectorAll('input,select').forEach(function (i) {
      if (i.type === 'checkbox' && !i.checked) return;
      var k = i.getAttribute('data-name'); if (!k) return;
      f[k] = f[k] ? f[k] + ', ' + i.value : i.value.trim();
    });
    if (asked) f['Button tapped'] = asked;
    btn.disabled = true; err.hidden = true;
    fetch(window.FB_FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ site: location.host, page: location.pathname, form_name: 'Tour request', fields: f, submitted_at: new Date().toISOString() }) })
      .then(function (r) { if (!r.ok) throw r.status; form.reset(); body.hidden = true; done.hidden = false; d.scrollTop = 0; done.focus(); })
      .catch(function () { err.hidden = false; })
      .then(function () { btn.disabled = false; });
  }, true);
})();
