/* KaTeX 排版＋換行規則（從原網站搬來，已經在 360～1360px 驗過）。放在 katex 和 auto-render 後面，用 defer。 */
(function () {
  'use strict';
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var run = function () {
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
    /* 次方和小分數裡的負號：一般螢幕上只有半個像素高，淡到看不見（3⁻² 會被看成 3²）。標出來，base.css 只把它加粗 */
    $$('.katex-html .mtight').forEach(function (e) { if (e.textContent === '\u2212') e.classList.add('neg'); });
    /* 一行裡用逗號隔開的幾個式子（R_pp = -800, R_qq = -800）：從逗號後面分成兩塊，換行就換在這裡 */
    $$('.katex-html > .base').forEach(function (a) {
      var c = a.children, i, b, strut = a.querySelector('.strut');
      for (i = c.length - 2; i > 0; i--) {
        if (!c[i].classList.contains('mpunct') || !/^[,;]$/.test(c[i].textContent) || !c[i + 1].classList.contains('mspace')) continue;
        var j = i + 1; while (j < c.length && c[j].classList.contains('mspace')) j++;
        if (j >= c.length) continue;
        b = document.createElement('span'); b.className = 'base'; b.dataset.list = '1'; if (strut) b.appendChild(strut.cloneNode(true));
        while (c.length > j) b.appendChild(c[j]);
        a.parentNode.insertBefore(b, a.nextSibling);
      }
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
      var part = [], unit = [], open = 0, bases = Array.prototype.filter.call(h.children, function (b) { return b.classList.contains('base'); });
      if (bases.length === h.children.length && !h.closest('.katex-display') && len(bases) <= (small ? 16 : 26)) { tie(h, bases); return; }      // 句子裡的短式子（a → −∞）整個不拆
      var shut = function () { if (unit.length) part.push(unit); unit = []; open = 0; };
      var flush = function () {
        shut();
        var all = [].concat.apply([], part.map(function (u) { return len(u) <= (small ? 36 : 44) ? [tie(h, u)] : u; }));
        if (all.length && len(all) <= (small ? 20 : 34)) tie(h, all);
        part = [];
      };
      Array.prototype.slice.call(h.children).forEach(function (b) {
        if (!b.classList.contains('base')) { flush(); return; }
        if (b.dataset.list && open <= 0 || /^[\s\u200b]*[⇒→⟹⟶]/.test(b.textContent)) flush();
        unit.push(b); open += $$('.mopen', b).length - $$('.mclose', b).length;
        if (open <= 0) shut();
      });
      flush();
    });
    /* 對齊的算式（aligned）不能換行：放不下就把字縮小一點，縮到八成還放不下才左右捲 */
    var fit = function (d) { d.style.fontSize = ''; var w = d.clientWidth, r = w / d.scrollWidth; if (w && r < .995) d.style.fontSize = Math.max(.8, r * .99).toFixed(3) + 'em'; };
    var long = $$('.katex-display').filter(function (d) { return d.querySelector('.mtable'); });
    if (window.ResizeObserver) { var ro = new ResizeObserver(function (es) { es.forEach(function (e) { var d = e.target, w = d.parentNode.clientWidth; if (d._w !== w) { d._w = w; fit(d); } }); }); long.forEach(function (d) { ro.observe(d); }); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { long.forEach(fit); });
  }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
