/* 紙山首頁：把「全白」和「全上色」兩張算圖，照每一層的輪廓拼起來。
   第 n 層＝第 n 題，前 8 層會考，第 8 層的上緣繞一條紅棉線。塗不塗只看 kit.js 的 lamps 事件。 */
(function () {
  'use strict';
  var $ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var qs = $('.q'), box = document.getElementById('hill'), img = box && box.querySelector('img'), N = 15, DUE = document.querySelectorAll('.grp:not(.rest) .q').length, calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 哪幾層塗過 ---------- */
  var ids = qs.map(function (a) { return a.dataset.lampOf; }), want = qs.map(function () { return 0; }), now = want.slice(), first = true;
  function take(o) {
    ids.forEach(function (id, i) { want[i] = o[id] ? 1 : 0; });
    if (first) { first = false; now = want.slice(); }      // 一打開就照紀錄畫好，不重播
    paint();
  }
  document.addEventListener('lamps', function (e) { take(e.detail); });

  /* ---------- 紙山 ---------- */
  var H = window.HILL, D = null, white, color, W, C, base, cord, over, slip, R, E, job = 0, hot = 0, last = '';
  var narrow = matchMedia('(max-width: 979px), (max-width: 1379px) and (orientation: portrait)');
  function el(tag, cls) { var c = document.createElement(tag); if (cls) c.className = cls; box.appendChild(c); return c; }
  function get(src) { var i = new Image(); i.src = src; return (i.decode ? i.decode() : new Promise(function (ok, no) { i.onload = ok; i.onerror = no; })).then(function () { return i; }); }
  function setup() {
    var src = img.currentSrc; if (!H || !src || src === last || !window.Path2D) return; last = src;
    Promise.all([get(src), get(src.replace('-w', '-c'))]).then(function (a) {
      white = a[0]; color = a[1]; D = narrow.matches ? H.p : H.d;
      R = D.r.map(function (s) { return new Path2D(s); }); E = D.e.map(function (s) { return new Path2D(s); }); R.push(new Path2D());
      if (!base) { base = el('canvas'); cord = el('canvas'); over = el('canvas'); slip = el('a', 'slip'); [base, cord, over].forEach(function (c) { c.setAttribute('aria-hidden', 'true'); }); slip.tabIndex = -1; hear(); }
      size();
    }).catch(function () { last = ''; /* 圖載不到就留著白紙山 */ });
  }
  function size() {
    if (!D) return; var w = Math.min(box.clientWidth * Math.min(devicePixelRatio || 1, 3), white.naturalWidth), h = w * D.h / D.w;
    [base, cord, over].forEach(function (c) { c.width = Math.round(w); c.height = Math.round(h); }); W = fit(white); C = fit(color); draw(); rope(); mark(hot, true); paint();
  }
  /* 紅棉線：影子、線、捻線的紋路，光從右上來。和圖裡那條黑棉線一樣粗 */
  function rope() {
    var g = cord.getContext('2d'), k = cord.width / D.w, e = E[DUE], t = narrow.matches ? D.w / 390 * 1.35 : D.w / 960 * 3.1; if (!DUE || !e) return;      // t：線有多粗
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cord.width, cord.height); g.setTransform(k, 0, 0, k, 0, 0); g.lineJoin = g.lineCap = 'round';
    g.save(); g.shadowColor = 'rgba(52,60,70,.62)'; g.shadowBlur = t * 1.1 * k; g.shadowOffsetX = -t * .75 * k; g.shadowOffsetY = t * .85 * k; g.strokeStyle = '#8E3322'; g.lineWidth = t; g.stroke(e); g.restore();
    g.strokeStyle = '#B9492F'; g.lineWidth = t * .62; g.stroke(e);
    g.lineCap = 'butt'; g.setLineDash([t * .55, t * .7]); g.strokeStyle = 'rgba(255,205,186,.5)'; g.lineWidth = t * .34; g.stroke(e); g.setLineDash([]);
  }
  /* 先把兩張圖縮成畫面的大小（只縮一次，畫質用好的），之後每一格動畫只是搬像素 */
  function fit(im) { var c = document.createElement('canvas'), g = c.getContext('2d'); c.width = base.width; c.height = base.height; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, c.width, c.height); return c; }
  /* 從第 1 層往上疊：某一層的狀態和下面不同，就在它的範圍裡換另一張圖 */
  function draw() {
    var g = base.getContext('2d'), k = base.width / D.w, cur = 0;
    var put = function (n, im, edge) { g.save(); g.setTransform(k, 0, 0, k, 0, 0); g.clip(R[n]); if (edge) g.clip(edge); g.drawImage(im, 0, 0, D.w, D.h); g.restore(); };
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(W, 0, 0);
    for (var n = 0; n < N; n++) {
      var p = now[n];
      if (p <= 0) { if (cur !== 0) put(n, W); cur = 0; }
      else if (p >= 1) { if (cur !== 1) put(n, C); cur = 1; }
      else { if (cur !== 0) put(n, W); put(n, C, brush(n, p)); cur = -1; }
    }
  }
  /* 刷子：從那一層的左邊刷到右邊，前緣不齊 */
  function brush(n, p) {
    var a = D.x[n][0] - 30, b = D.x[n][1] + 60, x = a + (b - a) * p, s = new Path2D(), i; s.moveTo(a - 40, -40);
    for (i = 0; i <= 26; i++) s.lineTo(x + Math.sin(i * 2.7 + n) * 9 + Math.sin(i * 5.3) * 6 - i * 2.2, (i - 1) / 24 * D.h);
    s.lineTo(a - 40, D.h + 40); s.closePath(); return s;
  }
  function paint() {
    if (!D) return; cancelAnimationFrame(job); var todo = [];
    want.forEach(function (v, i) { if (now[i] !== v) todo.push(i); }); if (!todo.length) { draw(); return; }
    if (calm.matches || document.hidden) { now = want.slice(); draw(); return; }
    var t0 = performance.now(), from = now.slice(), gap = todo.length > 6 ? 70 : 150, long = 420;
    (function step(t) {
      var busy = false;
      todo.forEach(function (i, k) { var u = Math.min(1, Math.max(0, (t - t0 - k * gap) / long)); if (u < 1) busy = true; u = u * u * (3 - 2 * u); now[i] = want[i] ? Math.max(from[i], u) : (u > 0 ? 0 : from[i]); });
      draw(); if (busy) job = requestAnimationFrame(step); else now = want.slice();
    })(t0);
  }

  /* ---------- 指到哪一層，那一層的紙邊畫一圈線 ---------- */
  function mark(n, force, at) {                                                      // n：1～15，0＝沒有
    if (!D) return;
    if (n !== hot || force) {
      if (hot) qs[hot - 1].classList.remove('on');
      hot = n; var g = over.getContext('2d'), k = over.width / D.w, u = D.w / box.clientWidth; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, over.width, over.height); slip.classList.toggle('on', !!n);
      if (n) {
        var done = want[n - 1];
        g.setTransform(k, 0, 0, k, 0, 0); g.save(); g.clip(new Path2D(D.r[n - 1] + (D.r[n] || '')), 'evenodd');
        if (done) { g.fillStyle = 'rgba(255,255,255,.20)'; g.fillRect(0, 0, D.w, D.h); } else { g.globalAlpha = .34; g.drawImage(C, 0, 0, D.w, D.h); }      // 塗過的提亮；還沒塗的先淡淡看到它的顏色
        g.restore();
        /* 珊瑚色的紙上看不清楚珊瑚線：塗過的第 12～15 層改用墨色 */
        g.lineJoin = 'round'; g.strokeStyle = '#F4F3EF'; g.lineWidth = 7.4 * u; g.stroke(E[n - 1]); g.strokeStyle = n > 11 && done ? '#1D2B2A' : '#A8442F'; g.lineWidth = 3 * u; g.stroke(E[n - 1]);
        var q = qs[n - 1]; q.classList.add('on'); slip.href = q.getAttribute('href'); slip.innerHTML = '<b></b><span></span>'; slip.firstChild.textContent = q.querySelector('.id').textContent; slip.lastChild.textContent = q.querySelector('.name').textContent;
      }
    }
    if (n) place(at || D.a[n - 1].map(function (v) { return v * box.clientWidth / D.w; }));
  }
  function place(p) {
    var w = slip.offsetWidth, h = slip.offsetHeight, left = box.getBoundingClientRect().left, x = Math.min(Math.max(p[0] - w / 2, 14 - left), document.documentElement.clientWidth - left - w - 14), y = p[1] - h - 20; if (y < 8) y = p[1] + 26;
    slip.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
  }
  function hear() {
    var ctx = document.createElement('canvas').getContext('2d');
    var hit = function (e) { var b = box.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, k = D.w / b.width, n = 0; while (n < N && ctx.isPointInPath(R[n], x * k, y * k)) n++; return { n: n, at: [x, y] }; };
    box.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; var h = hit(e); box.style.cursor = h.n ? 'pointer' : ''; mark(h.n, false, h.at); });
    box.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') mark(0); });
    box.addEventListener('click', function (e) { if (e.target === slip || slip.contains(e.target)) return; var h = hit(e); if (e.pointerType === 'touch') { mark(h.n === hot ? 0 : h.n, false, h.at); return; } if (h.n) qs[h.n - 1].click(); });
    document.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch' && hot && !box.contains(e.target)) mark(0); });
    qs.forEach(function (q, i) {
      q.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') mark(i + 1); }); q.addEventListener('pointerleave', function () { mark(0); });
      q.addEventListener('focus', function () { if (q.matches(':focus-visible')) mark(i + 1); }); q.addEventListener('blur', function () { mark(0); });
    });
    /* 直接看題目：指出下一題還沒讀的 */
    var go = document.querySelector('.go a[href="#key"]'); go.addEventListener('click', function (e) { if (narrow.matches) return; e.preventDefault(); var i = want.indexOf(0); qs[i < 0 ? 0 : i].focus({ focusVisible: true }); });
  }
  if (window.LAMPS) take(LAMPS.get());      // kit.js 第一次通知的時候這支程式還沒載入，自己先讀一次
  if (img) {
    setup();
    img.addEventListener('load', setup);
    if (window.ResizeObserver) new ResizeObserver(function () { size(); }).observe(box); else addEventListener('resize', size);
  }
})();
