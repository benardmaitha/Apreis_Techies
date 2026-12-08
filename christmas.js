/* Apreis Techies — seasonal layer.
   Shows automatically from 1 December to 6 January, then switches itself off.
   Preview any time:  index.html?xmas   (Christmas)   |   index.html?xmas=newyear   (New Year)
   Remove for good: delete the christmas.css <link> and this <script> from index.html. */
(function () {
  'use strict';

  var params = new URLSearchParams(window.location.search);
  var forced = params.has('xmas');
  var now = new Date();
  var month = now.getMonth(); // 11 = December, 0 = January
  var day = now.getDate();
  var inSeason = month === 11 || (month === 0 && day <= 6);
  if (!forced && !inSeason) return;

  var mode = params.get('xmas'); // null, '' , 'newyear' or 'christmas'
  var newYear = mode === 'newyear' || (mode !== 'christmas' && ((month === 11 && day >= 27) || month === 0));
  var year = month === 0 ? now.getFullYear() : now.getFullYear() + 1; // the year being welcomed in

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function store(kind, key, value) {
    try {
      var s = kind === 'session' ? window.sessionStorage : window.localStorage;
      if (value === undefined) return s.getItem(key);
      s.setItem(key, value);
    } catch (e) { return null; }
    return null;
  }

  /* ---------------- copy ---------------- */
  var msg = newYear
    ? {
        kicker: 'Heri ya Mwaka Mpya from Apreis Techies',
        title: 'Happy New Year, <em>let\u2019s build ' + year + '.</em>',
        text: 'Thank you for your support last year. If a website, a logo or a Google listing is on your list for ' + year + ', we\u2019d love to help you get it done.',
        cta: 'Plan your ' + year + ' project'
      }
    : {
        kicker: 'Krismasi njema from Apreis Techies',
        title: 'Merry Christmas, <em>and a bright ' + year + '.</em>',
        text: 'Thank you for trusting us with your ideas. If a website, a logo or a better way to reach customers is on your list for ' + year + ', we\u2019d love to help you start it well.',
        cta: 'Plan your ' + year + ' project'
      };
  var waText = encodeURIComponent('Hello Apreis Techies, I\u2019d like to plan a project for ' + year + '.');

  /* ---------------- tree artwork ---------------- */
  function bulbs(list) {
    return list.map(function (b) {
      return '<g class="xm-bulb" style="color:' + b[2] + ';animation-delay:' + b[3] + 's" transform="translate(' + b[0] + ' ' + b[1] + ')">' +
        '<circle r="8" fill="currentColor" opacity=".22"/><circle r="3.6" fill="currentColor"/></g>';
    }).join('');
  }
  var G = '#ffd166', O = '#f28b4b', W = '#ffffff', C = '#5fe3ff';
  var tree =
    '<svg class="xm-tree" viewBox="0 0 260 300" aria-hidden="true" focusable="false">' +
    '<defs>' +
      '<linearGradient id="xmLeaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#19c993"/><stop offset="1" stop-color="#067a5a"/></linearGradient>' +
      '<linearGradient id="xmGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#f2b632"/></linearGradient>' +
      '<radialGradient id="xmHalo"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>' +
    '</defs>' +
    '<ellipse cx="130" cy="279" rx="104" ry="12" fill="#fff" opacity=".92"/>' +
    '<rect x="116" y="244" width="28" height="36" rx="3" fill="#b8622f"/>' +
    '<g class="xm-tier t3"><polygon points="130,135 222,248 38,248" fill="url(#xmLeaf)"/><polygon points="130,135 222,248 130,248" fill="#000" opacity=".13"/>' +
      '<path d="M62 222 Q130 246 198 222" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 6" opacity=".9"/>' +
      bulbs([[92,214,G,.1],[168,206,C,.9],[130,182,O,.5],[60,236,W,1.3],[200,236,G,.3],[130,230,C,1.7]]) + '</g>' +
    '<g class="xm-tier t2"><polygon points="130,92 205,185 55,185" fill="url(#xmLeaf)"/><polygon points="130,92 205,185 130,185" fill="#000" opacity=".13"/>' +
      '<path d="M76 163 Q130 183 184 163" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 6" opacity=".9"/>' +
      bulbs([[102,150,O,.7],[160,142,G,1.1],[130,118,W,.2],[84,172,C,1.5],[178,172,O,.4]]) + '</g>' +
    '<g class="xm-tier t1"><polygon points="130,52 190,128 70,128" fill="url(#xmLeaf)"/><polygon points="130,52 190,128 130,128" fill="#000" opacity=".13"/>' +
      '<path d="M88 110 Q130 124 172 110" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 6" opacity=".9"/>' +
      bulbs([[118,98,G,.6],[144,106,C,1.2],[130,76,O,1.6],[104,118,W,.3],[158,120,G,.9]]) + '</g>' +
    '<g class="xm-gifts">' +
      '<rect x="52" y="256" width="30" height="24" rx="2" fill="#f28b4b"/><rect x="64" y="256" width="6" height="24" fill="#fff" opacity=".9"/><rect x="52" y="265" width="30" height="5" fill="#fff" opacity=".9"/>' +
      '<rect x="178" y="261" width="26" height="19" rx="2" fill="#31c5e8"/><rect x="188" y="261" width="6" height="19" fill="#fff" opacity=".9"/><rect x="178" y="268" width="26" height="4" fill="#fff" opacity=".9"/>' +
    '</g>' +
    '<g class="xm-star"><circle class="xm-glow" cx="130" cy="40" r="36" fill="url(#xmHalo)"/>' +
      '<polygon points="130.0,21.0 134.7,33.5 148.1,34.1 137.6,42.5 141.2,55.4 130.0,48.0 118.8,55.4 122.4,42.5 111.9,34.1 125.3,33.5" fill="url(#xmGold)" stroke="#f2b632" stroke-width="1" stroke-linejoin="round"/></g>' +
    '</svg>';

  var snowIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M12 2v20M4.2 7l15.6 10M4.2 17L19.8 7"/><path d="M9.5 3.8L12 6.3l2.5-2.5M9.5 20.2L12 17.7l2.5 2.5M2.6 9.9l3.4 1-.9 3.4M21.4 14.1l-3.4-1 .9-3.4M2.6 14.1l3.4-1-.9-3.4M21.4 9.9l-3.4 1 .9 3.4"/></svg>';

  /* ---------------- snow ---------------- */
  var snow = null;
  var snowBtn = null;
  function createSnow() {
    var canvas = document.createElement('canvas');
    canvas.className = 'xm-snow';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, flakes = [], raf = 0, last = 0, running = false;

    function make(anywhere) {
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -12,
        r: 1.3 + Math.random() * 2.9,
        v: 0.35 + Math.random() * 0.85,
        p: Math.random() * 6.283,
        a: 0.55 + Math.random() * 0.4
      };
    }
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(70, Math.max(30, w / 20)));
      while (flakes.length < n) flakes.push(make(true));
      flakes.length = n;
    }
    function frame(t) {
      if (!running) return;
      var dt = Math.min(48, t - last) / 16.7; last = t;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.p += 0.011 * dt;
        f.y += f.v * (0.55 + f.r / 4) * dt;
        f.x += (Math.sin(f.p) * 0.4 + 0.12) * dt;
        if (f.y > h + 10 || f.x > w + 10) { flakes[i] = f = make(false); }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.283);
        ctx.fillStyle = 'rgba(150,208,244,' + f.a + ')';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,' + (f.a * 0.9) + ')';
        ctx.stroke();
      }
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (running) return;
      running = true; last = performance.now();
      canvas.classList.add('on');
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false; cancelAnimationFrame(raf);
      canvas.classList.remove('on');
    }
    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else if (canvas.classList.contains('on')) { running = false; start(); }
    });
    return { start: start, stop: stop, isOn: function () { return canvas.classList.contains('on'); } };
  }

  function setupSnow() {
    if (reduce) return;
    snow = createSnow();
    snowBtn = document.createElement('button');
    snowBtn.type = 'button';
    snowBtn.className = 'xm-snowbtn';
    snowBtn.innerHTML = snowIcon;
    function sync(on) {
      snowBtn.setAttribute('aria-pressed', String(on));
      snowBtn.setAttribute('aria-label', on ? 'Turn snow off' : 'Turn snow on');
      snowBtn.title = on ? 'Turn snow off' : 'Turn snow on';
    }
    var wantOn = store('local', 'apreis-snow') !== 'off';
    sync(wantOn);
    if (wantOn) snow.start();
    snowBtn.addEventListener('click', function () {
      var on = !snow.isOn();
      if (on) snow.start(); else snow.stop();
      sync(on);
      store('local', 'apreis-snow', on ? 'on' : 'off');
    });
    document.body.appendChild(snowBtn);
  }

  /* ---------------- overlay ---------------- */
  var overlay = null, previousFocus = null;

  function build() {
    var el = document.createElement('div');
    el.className = 'xm';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'xm-title');
    el.innerHTML =
      '<div class="xm-backdrop" data-xm-close></div>' +
      '<div class="xm-card">' +
        '<button class="xm-close" type="button" aria-label="Close greeting" data-xm-close>\u00d7</button>' +
        '<div class="xm-scene">' + tree +
          '<div class="xm-scene-note"><span>Apreis Techies</span><span>' + year + '</span></div>' +
        '</div>' +
        '<div class="xm-copy">' +
          '<p class="xm-kicker">' + msg.kicker + '</p>' +
          '<h2 id="xm-title">' + msg.title + '</h2>' +
          '<p class="xm-text">' + msg.text + '</p>' +
          '<div class="xm-actions">' +
            '<a class="btn btn-primary" data-xm-cta href="https://wa.me/254783302722?text=' + waText + '" target="_blank" rel="noopener">' + msg.cta + ' <span>\u2197</span></a>' +
            '<button class="btn btn-outline" type="button" data-xm-close>Continue to website <span>\u2193</span></button>' +
          '</div>' +
        '</div>' +
      '</div>';
    return el;
  }

  function focusables() {
    return Array.prototype.slice.call(overlay.querySelectorAll('button, a[href]'))
      .filter(function (n) { return n.offsetParent !== null; });
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    var list = focusables();
    if (!list.length) return;
    var first = list[0], lastEl = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
  }

  function open() {
    overlay = build();
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== overlay) {
        if (t.hasAttribute && (t.hasAttribute('data-xm-close') || t.hasAttribute('data-xm-cta'))) { close(); return; }
        t = t.parentNode;
      }
    });
    document.addEventListener('keydown', onKey);
    previousFocus = document.activeElement;
    overlay.getBoundingClientRect(); // commit the hidden state so the entrance transitions play
    requestAnimationFrame(function () {
      overlay.classList.add('open');
      document.documentElement.classList.add('xm-lock');
      var cta = overlay.querySelector('[data-xm-cta]');
      if (cta) cta.focus({ preventScroll: true });
    });
    store('session', 'apreis-xmas-seen', '1');
  }

  function close() {
    if (!overlay) return;
    var el = overlay; overlay = null;
    el.classList.remove('open');
    document.documentElement.classList.remove('xm-lock');
    document.removeEventListener('keydown', onKey);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 800);
    if (previousFocus && previousFocus.focus && document.contains(previousFocus)) {
      try { previousFocus.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  /* ---------------- go ---------------- */
  setupSnow();
  var seen = store('session', 'apreis-xmas-seen') === '1';
  if (forced || !seen) {
    // let the page's own entrance finish first, then bring the greeting in
    setTimeout(open, reduce ? 300 : 1700);
  }
})();
