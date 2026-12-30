/* 共用行為，樣子全部在 style.css。
   塗顏色：<button data-lamp="6.6-8">…</button> 按了切換 aria-pressed；<b data-lit></b> 填入會寫的題數，data-lit="6.6-42 6.7-10" 就只數這幾題；
        任何元素加 data-lamp-of="6.6-8"，會寫了就有 class="lit"。變化時在 document 發出 'lamps' 事件（detail = {id:1,…}）。
   遮紅字：<button data-notes="#exam48">…</button> 目標切換 class="hide-notes"，按鈕 aria-pressed。
   小考：<div data-quiz="0">（正確選項的序號）裡面放 <button data-i="0">…，答完：按鈕加 class ok 或 no，容器加 class done。
   目錄高亮：<nav data-spy> 裡的 <a href="#id">，讀到那一段時 class="on" aria-current="true"。
   一次一步：<ol data-walk> 只露出第一步，下面一顆「懂了，看第 2 步」；選過「全部打開」就記住（calculus-final-steps＝all）。
   想一想、提示、換數字練習的答案：<details class="think">、<details class="sol"> 瀏覽器自己會開合，這裡只管列印的時候全部打開。 */
(function () {
  'use strict';
  var KEY = 'calculus-final-lit', WALK = 'calculus-final-steps', slice = Array.prototype.slice, $$ = function (s, r) { return slice.call((r || document).querySelectorAll(s)); }, $ = function (s, r) { return r.querySelector(s); };
  var read = function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return mem; } }, mem = {};
  var save = function (o) { mem = o; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* 存不了就只留在這一頁 */ } };
  var paint = function () {
    var o = read(), n = Object.keys(o).length;
    $$('[data-lamp]').forEach(function (b) { b.setAttribute('aria-pressed', !!o[b.dataset.lamp]); });
    $$('[data-lamp-of]').forEach(function (b) { b.classList.toggle('lit', !!o[b.dataset.lampOf]); });
    $$('[data-lit]').forEach(function (b) { var ids = b.dataset.lit; b.textContent = ids ? ids.split(' ').filter(function (k) { return o[k]; }).length : n; });
    document.dispatchEvent(new CustomEvent('lamps', { detail: o }));
  };
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-lamp],[data-notes],[data-quiz] [data-i]'); if (!t) return;
    if (t.dataset.lamp) { var o = read(); if (o[t.dataset.lamp]) delete o[t.dataset.lamp]; else o[t.dataset.lamp] = 1; save(o); paint(); }
    else if (t.dataset.notes) { var x = document.querySelector(t.dataset.notes); if (x) t.setAttribute('aria-pressed', x.classList.toggle('hide-notes')); }
    else { var q = t.closest('[data-quiz]'); $$('[data-i]', q).forEach(function (b) { b.classList.remove('ok', 'no'); }); t.classList.add(t.dataset.i === q.dataset.quiz ? 'ok' : 'no'); q.classList.add('done'); }
  });

  /* ---------- 一次一步 ---------- */
  var whole = false;      // 存不了的時候，至少這一頁記得
  var opened = function () { try { return localStorage.getItem(WALK) === 'all'; } catch (e) { return whole; } };
  var keep = function (v) { whole = v; try { if (v) localStorage.setItem(WALK, 'all'); else localStorage.removeItem(WALK); } catch (e) { /* 同上 */ } };
  var walk = function (ol) {
    var li = slice.call(ol.children), N = li.length, at = 1, one = document.querySelector('[data-walk-one]'), box = document.createElement('div'), next, all;
    if (N < 2) return;
    /* 按鈕是一疊紙：最上面那張寫著下一步，底下的白紙是再後面的幾步，看一步少一張 */
    var pile = ''; for (var k = Math.min(N - 2, 6); k > 0; k--) pile += '<i style="--k:' + k + '"></i>';
    box.className = 'walk'; box.innerHTML = '<button type="button" class="walk-next">' + pile + '<span class="face"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5v14M6 12.8l6 6 6-6"/></svg><b></b></span></button><button type="button" class="btn quiet">全部打開</button>';
    next = box.firstChild; all = box.lastChild; ol.parentNode.insertBefore(box, ol.nextSibling);
    var show = function (n) {      // 露出前 n 步
      var rest = Math.max(0, Math.min(N - n - 1, 6));
      at = n; li.forEach(function (x, i) { if (i < n) x.removeAttribute('hidden'); else x.setAttribute('hidden', 'until-found'); });
      box.hidden = n >= N; box.style.setProperty('--rest', rest); $$('i', next).forEach(function (e) { e.hidden = +e.style.getPropertyValue('--k') > rest; });
      $('b', next).textContent = '懂了，看第 ' + (n + 1) + ' 步'; if (one) one.hidden = !opened(); if (side) note();
    };
    /* 右邊那張色紙：容易錯的地方下面，列出已經看過的步驟，按了跳回去。還沒看的不寫出來 */
    var side = document.querySelector('#steps .trap'), log = document.createElement('nav'); log.className = 'log'; log.setAttribute('aria-label', '看過的步驟'); log.dataset.spy = '';
    var note = function () { log.innerHTML = '<b>看過的步驟</b>'; li.slice(0, at).forEach(function (x, i) { var a = document.createElement('a'); a.href = '#' + x.id; a.innerHTML = '<span class="i">' + (i + 1) + '</span><span>' + $('h3 span:last-child', x).innerHTML + '</span>'; log.appendChild(a); }); spy(); };
    if (side) side.appendChild(log);
    /* 新的一步就從剛剛那顆按鈕的位置開始，畫面不動 */
    var land = function (x, y) {
      x.tabIndex = -1; x.focus({ preventScroll: true });
      var d = x.getBoundingClientRect().top - y; if (Math.abs(d) > 2) scrollBy({ top: d, behavior: 'instant' });
    };
    next.addEventListener('click', function () { var y = box.getBoundingClientRect().top, x = li[at]; show(at + 1); land(x, y); x.classList.add('fresh'); });
    all.addEventListener('click', function () { var y = box.getBoundingClientRect().top, x = li[at]; keep(true); show(N); land(x, y); });
    if (one) one.addEventListener('click', function () { keep(false); show(1); next.focus({ preventScroll: true }); });
    /* 用瀏覽器搜尋找到藏著的那一步：它和前面的都打開 */
    li.forEach(function (x, i) { x.addEventListener('beforematch', function () { if (i >= at) show(i + 1); }); });
    var h = /^#s(\d+)$/.exec(location.hash);
    show(opened() ? N : h ? Math.min(N, +h[1] || 1) : 1);
  };

  /* ---------- 讀到哪一段 ---------- */
  var spy = function () {
    $$('[data-spy]').forEach(function (nav) {
      var as = $$('a[href^="#"]', nav), k = 0;
      as.forEach(function (a, i) { var s = document.getElementById(a.getAttribute('href').slice(1)); if (s && s.getBoundingClientRect().top <= innerHeight * 0.34) k = i; });
      as.forEach(function (a, i) { a.classList.toggle('on', i === k); if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      if (nav.scrollHeight > nav.clientHeight + 2 && as[k] && nav.dataset.k !== as[k].hash) nav.scrollTop = as[k].offsetTop - nav.clientHeight / 2;      // 清單比視窗長的時候，換到下一步才捲，不會跟使用者自己捲的打架
      nav.dataset.k = as[k] ? as[k].hash : '';
    });
  };
  addEventListener('scroll', spy, { passive: true });
  var go = function () { $$('[data-walk]').forEach(walk); paint(); spy(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();

  /* 列印：想一想的答案都打開，印完再摺回去 */
  var shut = [], figs = function (w) { $$('.fig .stage').forEach(function (s) { s.style.width = w; var f = s.parentNode._fig; if (f) f.draw(); }); };      // 圖一律用 620 寬重畫再印，不管視窗多寬
  addEventListener('beforeprint', function () { $$('details.think:not([open]), details.sol:not([open])').forEach(function (d) { shut.push(d); d.open = true; }); figs('620px'); });
  addEventListener('afterprint', function () { shut.forEach(function (d) { d.open = false; }); shut = []; figs(''); });

  /* 網址帶 #quiz 進來：等式子、字型、圖都排好，再對準一次（使用者自己捲動過就不動） */
  if (location.hash.length > 1) {
    var gone = false, mark = function () { gone = true; };
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (n) { addEventListener(n, mark, { passive: true, once: true }); });
    var aim = function () { if (gone) return; var el = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' }); };
    addEventListener('load', function () { aim(); setTimeout(aim, 400); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(aim, 60); }); });
  }
  window.LAMPS = { get: read, set: function (o) { save(o); paint(); } };
})();
