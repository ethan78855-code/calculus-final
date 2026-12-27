/* 頁面行為：數學式、目錄、段落標示、點燈進度、考卷寫法、小考、抽七題。 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var KEY = 'calculus-final-lit';
  var read = function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  var save = function (o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* 無痕模式存不了就算了 */ } };

  /* 數學式 */
  if (window.renderMathInElement) {
    var small = matchMedia('(max-width: 759px)').matches;
    /* 手機上，並排的兩個式子改成上下兩行 */
    var stack = function (t) {
      if (!small || t.indexOf('\\begin') >= 0) return t;
      return t.replace(/\\qquad\s*\\Rightarrow\s*\\qquad/g, '\\\\ \\Rightarrow\\;').replace(/(\\qquad\s*)+/g, '\\\\ ');
    };
    window.renderMathInElement(document.body, {
      delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
      throwOnError: false, ignoredClasses: ['fig'], preProcess: stack,
      strict: function (code) { return code === 'newLineInDisplayMode' ? 'ignore' : 'warn'; }
    });
    /* 式子太長要換行的時候，讓等號和加減號跟著下一行走，跟手寫的習慣一樣 */
    $$('.katex-html > .base').forEach(function (a) {
      var next = a.nextElementSibling, t = a.lastElementChild, mv = [];
      if (!next || !next.classList.contains('base')) return;
      while (t && t.classList.contains('mspace')) { mv.unshift(t); t = t.previousElementSibling; }
      if (!t || !(t.classList.contains('mrel') || t.classList.contains('mbin'))) return;
      mv.unshift(t); t = t.previousElementSibling;
      if (t && t.classList.contains('mspace')) mv.unshift(t);
      var at = next.firstElementChild.nextSibling;
      mv.forEach(function (x) { next.insertBefore(x, at); });
      if (a.children.length < 2) a.style.display = 'none';
    });
    /* 式子後面的逗號句號、前面的上引號，要跟式子黏在一起，不要單獨掉到下一行 */
    var glue = function (box, s, first) {
      var q = document.createElement('span'); q.className = /^[\x20-\x7e]/.test(s) ? 'pn l' : 'pn'; q.textContent = s;
      box.insertBefore(q, first ? box.firstChild : null);
    };
    $$('.katex').forEach(function (k) {
      var bs = $$('.katex-html > .base', k), w = k, t, m;
      if (!bs.length || k.parentNode.classList.contains('katex-display')) return;
      while (w.parentNode.tagName === 'SPAN' && !w.parentNode.className && w.parentNode.childNodes.length === 1) w = w.parentNode;
      t = w.nextSibling;
      if (t && t.nodeType === 3 && (m = /^(?:[，。、；：！？」』）》]+|[.,;:!?)]+)/.exec(t.data))) { glue(bs[bs.length - 1], m[0]); t.data = t.data.slice(m[0].length); }
      t = w.previousSibling;
      if (t && t.nodeType === 3 && (m = /[「『（《(]+$/.exec(t.data))) { glue(bs[0], m[0], true); t.data = t.data.slice(0, t.data.length - m[0].length); }
    });
    /* 換行的優先順序：先在 ⇒ 前面換，再在等號和加減號前面換；括號裡面不換，短的式子（像 x = 6）整個搬到下一行 */
    var len = function (bs) { return bs.reduce(function (n, b) { return n + b.textContent.replace(/[\s\u200b]/g, '').length; }, 0); };
    var tie = function (h, bs) {
      if (bs.length < 2) return bs[0];
      var g = document.createElement('span'); g.className = 'grp'; h.insertBefore(g, bs[0]);
      bs.forEach(function (b) { g.appendChild(b); });
      return g;
    };
    $$('.katex-html').forEach(function (h) {
      var part = [], unit = [], open = 0;
      var shut = function () { if (unit.length) part.push(unit); unit = []; open = 0; };
      var flush = function () {
        shut();
        var all = [].concat.apply([], part.map(function (u) { return len(u) <= (small ? 36 : 44) ? [tie(h, u)] : u; }));
        if (all.length && len(all) <= (small ? 20 : 34)) tie(h, all);
        part = [];
      };
      Array.prototype.slice.call(h.children).forEach(function (b) {
        if (!b.classList.contains('base')) { flush(); return; }
        if (/^[\s\u200b]*[⇒→⟹⟶]/.test(b.textContent)) flush();
        unit.push(b); open += $$('.mopen', b).length - $$('.mclose', b).length;
        if (open <= 0) shut();
      });
      flush();
    });
  } else {
    var warn = document.createElement('p');
    warn.textContent = '數學式沒有載入成功。這個網站要連網才能顯示算式，請檢查網路後重新整理。';
    warn.style.cssText = 'background:#FFF1CF;color:#1D1815;margin:0;padding:12px 18px;text-align:center';
    document.body.insertBefore(warn, document.body.firstChild);
  }

  /* 目錄 */
  var panel = $('#toc'), btn = $('.menu-btn');
  if (panel && btn) {
    var set = function (open) {
      panel.classList.toggle('open', open); btn.setAttribute('aria-expanded', open);
      document.documentElement.style.overflow = open ? 'hidden' : '';
      (open ? $('.toc-top button', panel) : btn).focus();
    };
    btn.addEventListener('click', function () { set(true); });
    $('.toc-top button', panel).addEventListener('click', function () { set(false); });
    panel.addEventListener('click', function (e) { if (e.target === panel) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) set(false); });
  }

  /* 版心：標示目前讀到哪一段 */
  var heart = $$('.heart a'), secs = heart.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  if (heart.length > 1) {
    var last = -1, mark = function () {
      var line = window.innerHeight * 0.32, k = 0;
      secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= line) k = i; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) k = heart.length - 1;
      if (k === last) return;
      last = k;
      heart.forEach(function (a, i) { a.classList.toggle('on', i === k); if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      var bar = heart[k].parentNode;
      if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: heart[k].offsetLeft - bar.clientWidth / 2 + heart[k].offsetWidth / 2, behavior: 'smooth' });
    };
    addEventListener('scroll', mark, { passive: true }); addEventListener('resize', mark); mark();
  }

  /* 點燈 */
  var lamps = $$('[data-lamp]');
  var paint = function () {
    var o = read();
    lamps.forEach(function (b) {
      var on = !!o[b.dataset.lamp], big = b.classList.contains('lamp-big');
      b.setAttribute('aria-pressed', on);
      $('span', b).textContent = on ? (big ? '燈點亮了，再按一次熄燈' : '已點燈') : (big ? '這題我會寫了，點燈' : '點燈');
    });
    var n = 0;
    $$('.door').forEach(function (d) {
      var ids = d.dataset.ids.split(' '), k = ids.filter(function (i) { return o[i]; }).length;
      n += k; d.style.setProperty('--lit', k / ids.length);
      $('.nm small', d).textContent = k ? k + ' / ' + ids.length + ' 亮' : ids.length + ' 題';
    });
    var c = $('[data-lit]'); if (c) c.textContent = n;
  };
  lamps.forEach(function (b) {
    b.addEventListener('click', function () { var o = read(); if (o[b.dataset.lamp]) delete o[b.dataset.lamp]; else o[b.dataset.lamp] = 1; save(o); paint(); });
  });
  paint(); addEventListener('pageshow', paint);

  /* 考卷寫法：藏起註解 */
  $$('[data-clean]').forEach(function (b) {
    b.addEventListener('click', function () { var on = b.closest('.juan').classList.toggle('clean'); b.textContent = on ? '顯示紅字說明' : '藏起紅字，只看要寫的'; });
  });

  /* 小考 */
  $$('.quiz').forEach(function (q) {
    q.addEventListener('click', function (e) {
      var b = e.target.closest('.ops button'); if (!b) return;
      $$('.ops button', q).forEach(function (x) { x.classList.remove('ok', 'no'); });
      var right = b.dataset.i === q.dataset.ok;
      b.classList.add(right ? 'ok' : 'no'); q.classList.add('done');
      var fb = $('.fb', q); if (!fb.dataset.h) fb.dataset.h = fb.innerHTML;
      fb.innerHTML = '<strong>' + (right ? '對。' : '不對，再選一次。') + '</strong>' + fb.dataset.h;
    });
  });

  /* 抽七題 */
  var draw = $('#drawBtn');
  if (draw) {
    var probs = $$('.draw .prob'), lots = $('.lots'), msg = $('#drawMsg'), tally = $('#tally');
    var CN = ['一', '二', '三', '四', '五', '六', '七'], res = {};
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var sum = function () {
      var k = Object.keys(res); if (k.length < 7) { tally.classList.remove('on'); return; }
      var bad = k.filter(function (i) { return !res[i]; });
      tally.classList.add('on');
      tally.innerHTML = '<p style="margin:0"><strong>七題都對完了：寫得出來 ' + (7 - bad.length) + ' 題。</strong>' + (bad.length ? '還不行的是 ' + bad.map(function (i) { var p = probs.filter(function (x) { return x.dataset.id === i; })[0]; return p.dataset.sec + ' #' + p.dataset.ex; }).join('、') + '，先回去看那幾題的講解，再抽一次。' : '再抽一次，看看換七題是不是也行。') + '</p>';
    };
    draw.addEventListener('click', function () {
      var idx = probs.map(function (_, i) { return i; });
      for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
      var pick = idx.slice(0, 7).sort(function (a, b) { return a - b; });
      res = {}; tally.classList.remove('on');
      probs.forEach(function (p) { p.classList.remove('pick', 'show'); $('[data-mark]', p).hidden = true; $('[data-show]', p).hidden = false; });
      lots.classList.remove('idle');
      lots.innerHTML = pick.map(function (k) { return '<div class="lot"><span>' + probs[k].dataset.sec + ' #' + probs[k].dataset.ex + '</span></div>'; }).join('');
      $$('.lot', lots).forEach(function (l, n) { setTimeout(function () { l.classList.add('up'); }, still ? 0 : 60 + n * 110); });
      pick.forEach(function (k, n) { probs[k].classList.add('pick'); $('.qn', probs[k]).textContent = '第' + CN[n] + '題'; });
      draw.textContent = '重抽七題'; msg.textContent = '抽到這七題。往下做，寫完一題按一次「對答案」。';
      dispatchEvent(new Event('resize'));
    });
    probs.forEach(function (p) {
      $('[data-show]', p).addEventListener('click', function () { p.classList.add('show'); this.hidden = true; $('[data-mark]', p).hidden = false; });
      $$('[data-mark] button', p).forEach(function (b) {
        b.addEventListener('click', function () {
          var ok = b.dataset.ok === '1', o = read(); res[p.dataset.id] = ok;
          if (ok) o[p.dataset.id] = 1; else delete o[p.dataset.id];
          save(o); $$('[data-mark] button', p).forEach(function (x) { x.style.background = x === b ? 'var(--zhu)' : ''; x.style.color = x === b ? '#fff' : ''; }); sum();
        });
      });
    });
  }
})();
