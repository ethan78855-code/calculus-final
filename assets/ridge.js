/* 內頁：右緣的半座山、描圖紙上的細線、模擬考的紙條。 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var nav = $('.ridge'); if (!nav) return;
  var rows = $$('.row', nav), root = document.documentElement, small = matchMedia('(max-width: 1179px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  var row = function (id) { return rows.filter(function (r) { return r.dataset.row === id; })[0]; };

  /* ---------- 手機、平板：紙籤展開成目錄 ---------- */
  var open = $('.ridge-open', nav), shut = $('.ridge-shut', nav);
  function set(on, back) {
    if (!open) return;
    nav.classList.toggle('open', on); root.classList.toggle('ridge-is-open', on); open.setAttribute('aria-expanded', on);
    if (on) shut.focus({ preventScroll: true }); else if (back) open.focus({ preventScroll: true });
  }
  if (open) {
    open.addEventListener('click', function () { set(true); });
    shut.addEventListener('click', function () { set(false, true); });
    nav.addEventListener('click', function (e) { if (small.matches && e.target.closest('a[href^="#"]')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) set(false, true); });
    small.addEventListener('change', function () { set(false); });
  }

  /* ---------- 會寫了：那一條紙抽出來、刷上顏色、放回去 ---------- */
  var had = window.LAMPS ? LAMPS.get() : {};      // kit.js 第一次通知的時候這支程式還沒載入，自己先讀一次
  document.addEventListener('lamps', function (e) {
    var o = e.detail, fresh = Object.keys(o).filter(function (k) { return !had[k]; }), r;
    had = Object.assign({}, o);
    if (fresh.length === 1 && !calm.matches && (r = row(fresh[0]))) { r.classList.add('fresh'); setTimeout(function () { r.classList.remove('fresh'); }, 950); }
  });

  /* ---------- 小山（右上角、讀完的地方）：照紀錄上色，這一題的那一層描一圈紅線 ---------- */
  var M = window.HILLM;
  if (M && window.Path2D) $$('.where .pic').forEach(function (box) {
    var pic = $('img', box), cv = document.createElement('canvas'), dye = null, on = had, wet = -1, t0 = 0, R = M.r.map(function (p) { return new Path2D(p); }), E = M.e.map(function (p) { return new Path2D(p); }), g = cv.getContext('2d');
    var hill = function () {
      var w = Math.round(Math.min(pic.naturalWidth, box.clientWidth * (devicePixelRatio || 1))), k = w / M.w, cur = 0, q = wet < 0 ? 1 : Math.min(1, (performance.now() - t0) / 900); if (!w) return;
      if (cv.height !== w) cv.width = cv.height = w; g.imageSmoothingQuality = 'high'; g.setTransform(k, 0, 0, k, 0, 0); g.drawImage(pic, 0, 0, M.w, M.h);
      if (dye && dye.complete && dye.naturalWidth) rows.forEach(function (r, i) {
        var v = on[r.dataset.row] ? 1 : 0; if (v === cur && i !== wet) return; cur = v;
        /* 剛塗的那一層：從左邊刷到右邊 */
        if (i === wet && v && q < 1) { cur = -1; g.save(); g.clip(R[i]); g.drawImage(pic, 0, 0, M.w, M.h); g.beginPath(); g.rect(0, 0, M.w * (1 - Math.pow(1 - q, 2)), M.h); g.clip(); g.drawImage(dye, 0, 0, M.w, M.h); g.restore(); return; }
        g.save(); g.clip(R[i]); g.drawImage(v ? dye : pic, 0, 0, M.w, M.h); g.restore();
      });
      if (wet >= 0) { if (q < 1) requestAnimationFrame(hill); else wet = -1; }
      g.lineJoin = 'round'; rows.forEach(function (r, i) { if (!r.classList.contains('here')) return; g.strokeStyle = '#F4F3EF'; g.lineWidth = 4.6; g.stroke(E[i]); g.strokeStyle = i > 10 && on[r.dataset.row] ? '#1D2B2A' : '#A8442F'; g.lineWidth = 1.9; g.stroke(E[i]); });
      if (!cv.parentNode) box.appendChild(cv);
    };
    var color = function () { if (!dye && Object.keys(on).length) { dye = new Image(); dye.onload = function () { if (wet >= 0) t0 = performance.now(); hill(); }; dye.src = 'assets/img/hillm-c.webp'; } if (pic.complete) hill(); };
    document.addEventListener('lamps', function (e) {
      var more = rows.map(function (r, i) { return e.detail[r.dataset.row] && !on[r.dataset.row] ? i : -1; }).filter(function (i) { return i >= 0; });
      on = e.detail; if (more.length === 1 && !calm.matches) { wet = more[0]; t0 = performance.now(); } color();
    });
    color(); pic.addEventListener('load', hill); addEventListener('resize', hill);
  });

  /* ---------- 圖裡會跟著動的字（8.3 的盒子、8.5 的 xy）跑出右邊就推回來 ---------- */
  function tuck(f) {
    $$('svg', f).forEach(function (s) {
      var b = s.getBoundingClientRect(), out = getComputedStyle(s).overflowX === 'visible' ? 8 : -1; if (!b.width) return;
      $$('text', s).forEach(function (t) { var d = t.getBoundingClientRect().right - b.right - out; if (d > 0 && !t.style.transform) t.style.transform = 'translateX(' + (-d).toFixed(1) + 'px)'; });
    });
  }
  if (window.MutationObserver) $$('.fig').forEach(function (f) { new MutationObserver(function () { tuck(f); }).observe(f, { childList: true, subtree: true }); tuck(f); });

  /* ---------- 描圖紙上的每一句，用細線連到它說明的那一行 ---------- */
  function lines() {
    if (small.matches) return;
    $$('.ans .line').forEach(function (l) {
      var w = $('.write', l), n = $('.note', l), g = document.createRange(), R = 0, walk, c;
      if (!w || !n || n.closest('.hide-notes')) return;
      /* 細線畫在說明的第一行，所以只看那個高度上寫到哪裡 */
      var b = n.getBoundingClientRect(), y = b.top + 7 + parseFloat(getComputedStyle(n).fontSize) * .85, see = function (q) { if (q.width && q.top < y + 16 && q.bottom > y - 16) R = Math.max(R, q.right); };
      $$('.katex-html .base', w).forEach(function (e) { see(e.getBoundingClientRect()); });
      walk = document.createTreeWalker(w, NodeFilter.SHOW_TEXT);
      while ((c = walk.nextNode())) { if (!c.data.trim() || c.parentElement.closest('.katex')) continue; g.selectNode(c); Array.prototype.forEach.call(g.getClientRects(), see); }
      var len = b.left + 16 - Math.max(R, w.getBoundingClientRect().left) - 12;
      n.style.setProperty('--w', (len < 16 ? 0 : Math.min(420, len)) + 'px');
    });
  }
  var later = function () { requestAnimationFrame(lines); }, ready = document.fonts && document.fonts.ready;
  addEventListener('load', later); addEventListener('resize', later); if (ready) ready.then(later); later();

  /* ---------- 字比圖短的紙板：量左下角空多高，交給 style.css 畫等高線 ---------- */
  var wide = matchMedia('(min-width: 1500px)'), slabs = $$('.les, .mind');
  function air() {
    if (!wide.matches) return;
    slabs.map(function (l) { var t = $$('.say', l).pop(); return t ? l.getBoundingClientRect().bottom - t.getBoundingClientRect().bottom : 0; })
      .forEach(function (h, i) { slabs[i].classList.toggle('airy', h > 190); slabs[i].style.setProperty('--hole', Math.round(h) + 'px'); });
  }
  if (window.ResizeObserver) { var eye = new ResizeObserver(function () { requestAnimationFrame(air); }); slabs.forEach(function (l) { eye.observe(l); }); }
  addEventListener('load', air); if (ready) ready.then(air); air();

  /* ---------- 模擬考：七條紙從山裡滑出來 ---------- */
  if (!nav.classList.contains('pile')) return;
  var head = $('.p-exam .top');
  function seat() { if (small.matches) nav.style.setProperty('--pile-top', Math.round(head.getBoundingClientRect().bottom + scrollY - 298) + 'px'); }
  addEventListener('resize', seat); addEventListener('load', seat); if (ready) ready.then(seat); seat();
  document.addEventListener('draw', function (e) {
    var ids = e.detail.map(function (d) { return d.id; }), again = rows.some(function (r) { return r.classList.contains('pick'); });
    rows.forEach(function (r) { r.classList.remove('pick'); r.style.setProperty('--d', '0s'); });
    setTimeout(function () { ids.forEach(function (id, k) { var r = row(id); r.style.setProperty('--d', k * .09 + 's'); r.classList.add('pick'); }); seat(); }, again && !calm.matches ? 420 : 20);
  });
  /* 滑出來的那一條：按下去到這一頁的那一題，不離開考試 */
  nav.addEventListener('click', function (e) {
    var r = e.target.closest('.row.pick'), q = r && $('.qz[data-id="' + r.dataset.row + '"]'); if (!q) return;
    e.preventDefault(); q.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
  });
})();
