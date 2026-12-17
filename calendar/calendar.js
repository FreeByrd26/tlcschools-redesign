(function () {
  var D = JSON.parse(document.getElementById('cdata').textContent), W = D.weekly, $ = function (i) { return document.getElementById(i); };
  var MON = 'January February March April May June July August September October November December'.split(' '), DOW = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');
  var pad = function (n) { return (n < 10 ? '0' : '') + n; }, iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var date = function (s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2] || 1, 12); }, add = function (d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; };
  var el = function (t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  // "today" is the school's day, wherever the parent is
  var P = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (p) { P[p.type] = p.value; });
  var today = P.year + '-' + P.month + '-' + P.day, lo = D.range[0] > today.slice(0, 7) ? D.range[0] : today.slice(0, 7), hi = D.range[1];
  if (lo > hi) lo = D.range[0];
  var on = {}, age = ''; W.forEach(function (w) { on[w.id] = true; });
  var sel = date(today >= lo ? today : lo + '-01'); while (sel.getDay() === 0 || sel.getDay() === 6) sel = add(sel, 1);
  sel = iso(sel); if (sel.slice(0, 7) > hi) sel = hi + '-01';
  var month = sel.slice(0, 7);

  function fits(w) { return on[w.id] && (age === '' || (+age >= w.min && +age <= w.max)); }
  function events(s, all) { var d = date(s).getDay(); return W.filter(function (w) { return w.day === d && s >= w.from && s <= w.to && (all || fits(w)); }).map(function (w) { return { w: w, off: w.skip.indexOf(s) > -1, ask: (w.check || []).indexOf(s) > -1 }; }); }
  function label(s) { var d = date(s); return DOW[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }

  function chips() {
    var b = $('cchips'); b.textContent = '';
    W.forEach(function (w) {
      if (w.once) return; // one-time events always show
      var c = el('button'); c.type = 'button'; c.style.setProperty('--c', w.color); c.setAttribute('aria-pressed', on[w.id]); c.appendChild(el('i', 'sh ' + w.shape)); c.appendChild(document.createTextNode(w.name));
      c.onclick = function () { on[w.id] = !on[w.id]; draw(); $('cchips').children[W.indexOf(w)].focus(); }; b.appendChild(c);
    });
  }
  function grid() {
    var g = $('cgrid'), y = +month.slice(0, 4), m = +month.slice(5) - 1; g.textContent = '';
    $('cmonth').textContent = MON[m] + ' ' + y; $('cprev').disabled = month <= lo; $('cfwd').disabled = month >= hi;
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].forEach(function (d) { g.appendChild(el('div', 'cdow', d)); });
    var first = new Date(y, m, 1, 12); while (first.getDay() === 0 || first.getDay() === 6) first = add(first, 1);
    for (var i = 1; i < first.getDay(); i++) g.appendChild(el('span', 'cd blank'));
    for (var d = first; d.getMonth() === m; d = add(d, 1)) {
      if (d.getDay() === 0 || d.getDay() === 6) continue;
      (function (s, n) {
        var ev = events(s), c = el('button', 'cd' + (s === today ? ' today' : '')), box = el('span', 'evs'); c.type = 'button'; c.dataset.d = s; c.setAttribute('aria-pressed', s === sel);
        if (s === today) c.setAttribute('aria-current', 'date');
        c.setAttribute('aria-label', label(s) + (ev.length ? ': ' + ev.map(function (e) { return e.w.name + (e.off ? ', no class' : e.ask ? ', holiday week, check first' : ', ' + e.w.time); }).join('; ') : ': no visiting classes'));
        c.appendChild(el('span', 'n', n));
        ev.forEach(function (e) { var x = el('span', 'ev ' + e.w.shape + (e.off ? ' off' : e.ask ? ' ask' : ''), e.off ? 'No ' + e.w.name : e.w.name); x.style.setProperty('--c', e.w.color); if (!e.off) x.appendChild(el('small', '', e.ask ? 'Check first' : e.w.time)); box.appendChild(x); });
        c.appendChild(box); c.onclick = function () { pick(s, true); }; g.appendChild(c);
      })(iso(d), d.getDate());
    }
  }
  function link(href, text, cls) { var a = el('a', cls, text); a.href = href; if (/^http/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } return a; }
  function day() {
    var p = $('cday'), ev = events(sel), live = ev.filter(function (e) { return !e.off; }); p.textContent = ''; p.appendChild(el('h3', '', label(sel)));
    ev.forEach(function (e) {
      if (e.off) { p.appendChild(el('p', '', 'No ' + e.w.name + ' this week.')); return; }
      var c = el('div', 'cev'); c.style.setProperty('--c', e.w.color); c.appendChild(el('h4', '', e.w.name)); c.appendChild(el('p', 't', e.w.time)); if (e.ask) c.appendChild(el('p', '', 'This is a holiday week. Check with Coach James before you plan on it.')); if (e.w.once) { if (e.w.about) c.appendChild(el('p', '', e.w.about)); if (e.w.site) c.appendChild(link(e.w.site, 'More about this', 'alt')); p.appendChild(c); return; } c.appendChild(el('p', 'a', e.w.class + ' · ' + e.w.ages)); c.appendChild(el('p', '', e.w.about));
      var w = link(D.interest ? D.interest + '?class=' + e.w.id + '#interest' : '#interest', 'I’m interested'); w.dataset.interest = e.w.name; c.appendChild(w);
      c.appendChild(link(e.w.site, 'Visit ' + e.w.name, 'alt')); if (e.w.ics) { var a = link(e.w.ics, 'Add to my calendar', 'alt'); a.setAttribute('download', ''); c.appendChild(a); } p.appendChild(c);
    });
    if (!live.length) {
      var mm = +sel.slice(5, 7); if (!ev.length) p.appendChild(el('p', '', mm === 6 || mm === 7 ? 'Camp TLC runs in June and July. Ask us for this summer’s dates.' : 'No visiting classes on this day' + (age !== '' || W.some(function (w) { return !on[w.id]; }) ? ' with your filters.' : '.')));
      var n = next(sel); if (n) { var b = el('button', 'cw-btn alt', 'Next: ' + n.w.name + ', ' + MON[date(n.s).getMonth()].slice(0, 3) + ' ' + date(n.s).getDate()); b.type = 'button'; b.style.cssText = '--c:' + n.w.color + ';border:0;cursor:pointer'; b.onclick = function () { pick(n.s); }; p.appendChild(b); }
    }
  }
  function next(from) { for (var i = 0, d = date(from); i < 120; i++, d = add(d, 1)) { var s = iso(d), e = events(s).filter(function (x) { return !x.off && !x.ask; })[0]; if (e) return { s: s, w: e.w }; } return null; }
  function nextUp() {
    var box = $('cnext'), n = next(today); box.textContent = ''; if (!n) return;
    var b = el('button'); b.type = 'button'; b.style.setProperty('--c', n.w.color); b.appendChild(el('span', '', n.s === today ? 'Today' : 'Next up')); b.appendChild(el('b', '', n.w.name)); b.appendChild(el('span', '', (n.s === today ? '' : label(n.s) + ', ') + n.w.time));
    b.onclick = function () { pick(n.s, true); }; box.appendChild(b);
  }
  function pick(s, scroll) {
    sel = s; month = s.slice(0, 7); draw(); var b = document.querySelector('.cd[data-d="' + s + '"]'); if (b) b.focus({ preventScroll: true });
    if (scroll && innerWidth <= 1100) { var r = $('cday').getBoundingClientRect(); if (r.top > innerHeight - 160) $('cday').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); }
  }
  function go(n) { var d = new Date(+month.slice(0, 4), +month.slice(5) - 1 + n, 1, 12), m = iso(d).slice(0, 7); if (m < lo || m > hi) return; month = m; while (d.getDay() === 0 || d.getDay() === 6) d = add(d, 1); sel = m === today.slice(0, 7) && date(today).getDay() % 6 ? today : iso(d); draw(); }
  function draw() { chips(); grid(); day(); nextUp(); }
  $('cprev').onclick = function () { go(-1); }; $('cfwd').onclick = function () { go(1); };
  $('ctoday').onclick = function () { var d = date(today); while (d.getDay() === 0 || d.getDay() === 6) d = add(d, 1); pick(iso(d)); };
  $('cage').onchange = function () { age = this.value; draw(); };
  // interest form: the button you tapped ticks its class; at least one class is required
  var F = document.querySelector('.cform'); if (!F || D.interest) { draw(); return; }
  var B = [].slice.call(F.querySelectorAll('[name=classes]')), first = B[0];
  function need() { first.setCustomValidity(B.some(function (b) { return b.checked; }) ? '' : 'Pick at least one class.'); }
  B.forEach(function (b) { b.addEventListener('change', need); });
  var ask = /[?&]class=(\w+)/.exec(location.search); if (ask) W.forEach(function (w) { if (w.id === ask[1]) B.forEach(function (b) { if (b.value === w.name) b.checked = true; }); });
  need();
  // TLC gets the family's details first; the class's own sign-up follows once the form is in
  var picked = [];
  F.addEventListener('submit', function () { picked = B.filter(function (b) { return b.checked; }).map(function (b) { return b.value; }); }, true);
  new MutationObserver(function (m, ob) {
    if (!F.querySelector('.fb-form-thanks')) return; ob.disconnect();
    F.textContent = ''; var d = el('div', 'fb-form-thanks next'); d.tabIndex = -1; d.appendChild(el('h3', '', 'Got it. TLC has your details.')); d.appendChild(el('p', '', 'One more step: sign up with the class to save your spot. We emailed you this too.'));
    W.forEach(function (w) { if (picked.indexOf(w.name) > -1) { var a = link(w.link, w.link_label, 'cw-btn'); a.style.setProperty('--c', w.color); d.appendChild(a); } });
    F.appendChild(d); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' });
  }).observe(F, { childList: true, subtree: true });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-interest]'); if (!a) return; e.preventDefault();
    if (document.querySelector('.cform .fb-form-thanks')) { location.hash = 'interest'; return; }
    B.forEach(function (b) { if (b.value === a.dataset.interest) b.checked = true; }); need();
    F.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { document.getElementById('i-name').focus({ preventScroll: true }); }, 500);
  });
  draw();
})();
