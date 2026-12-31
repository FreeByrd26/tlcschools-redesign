(function () {
  var all = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  // word cards: English, then Spanish + how to sign it, with a listen button when the device has a Spanish voice
  all('.wd').forEach(function (b) {
    var cell = document.createElement('div'); cell.className = 'wcell'; b.parentNode.insertBefore(cell, b); cell.appendChild(b);
    var f = b.querySelector('.wf'), k = b.querySelector('.wb'), hear = null;
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); f.hidden = on; k.hidden = !on;
      var v = window.speechSynthesis && speechSynthesis.getVoices().filter(function (x) { return /^es/i.test(x.lang); });
      if (on && v && v.length && !hear) {
        hear = document.createElement('button'); hear.type = 'button'; hear.className = 'hear'; hear.textContent = 'Hear it in Spanish';
        hear.addEventListener('click', function () { var u = new SpeechSynthesisUtterance(k.querySelector('.es').textContent); var m = v.filter(function (x) { return /US|MX/i.test(x.lang); })[0] || v[0]; u.voice = m; u.lang = m.lang; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); });
        cell.appendChild(hear);
      } else if (hear) hear.hidden = !on;
    });
  });
  if (window.speechSynthesis) speechSynthesis.getVoices();
  // Spotify loads only when asked for
  all('[data-spotify]').forEach(function (s) { s.querySelector('button').addEventListener('click', function () { var i = document.createElement('iframe'); i.src = s.dataset.spotify; i.title = 'Mister David on Spotify'; i.allow = 'autoplay; encrypted-media'; s.textContent = ''; s.appendChild(i); }); });
  // Watch Me Grow: moments of the day
  var $ = function (i) { return document.getElementById(i); };
  all('#moments [data-m]').forEach(function (b) { b.addEventListener('click', function () {
    all('#moments [data-m]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    $('muse').setAttribute('href', '#' + b.dataset.m); $('mname').textContent = b.dataset.t; $('mq').textContent = b.dataset.q; $('mp').textContent = b.dataset.p;
  }); });
  // Watch Me Grow: which rooms open up for your child's age
  all('#plan [data-r]').forEach(function (b) { b.addEventListener('click', function () {
    all('#plan [data-r]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    all('#plan [data-room]').forEach(function (r) { var on = r.dataset.room === b.dataset.r; r.classList.toggle('on', on); r.querySelector('.rs').textContent = on ? 'You can see this' : 'Private'; });
    $('rsay').querySelector('b').textContent = b.dataset.n; $('rsay').lastChild.textContent = ', you’d see the ' + b.dataset.n + ' room and their playground. Everything else stays private.';
  }); });
  // camera example
  var d = document.getElementById('demo'); if (!d) return;
  var T = { room: ['Your child’s classroom', 'Picture only. No sound.'], yard: ['The playground', 'The playground your child’s group uses.'], lock: ['Another classroom', 'You only see your own child’s age group.'] };
  all('#demo [data-v]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.dataset.v; all('#demo [data-v]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      document.getElementById('dname').textContent = T[v][0]; document.getElementById('dnote').textContent = T[v][1]; document.getElementById('dlock').hidden = v !== 'lock';
      if (v !== 'lock') document.getElementById('duse').setAttribute('href', '#' + v);
    });
  });
})();
