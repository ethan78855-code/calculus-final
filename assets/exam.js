/* 抽七題。掛勾（外觀各自畫）：
   [data-draw] 按鈕；[data-draw-msg] 一行說明；.qz[data-id] 每一題，抽到加 .pick、看答案加 .show；.qn 填「第一題」
   [data-tally] 對完七題的結果。抽完會在 document 發出 'draw' 事件，detail = [{id,sec,ex,no}]（no＝第幾題，1～15），想做動畫就聽這個。 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var btn = $('[data-draw]'); if (!btn) return;
  var qs = $$('.qz'), msg = $('[data-draw-msg]'), tally = $('[data-tally]'), CN = ['一', '二', '三', '四', '五', '六', '七'], res = {};
  var name = function (q) { return q.dataset.sec + ' 第 ' + q.dataset.ex + ' 題'; };
  var sum = function () {
    var k = Object.keys(res); if (!tally) return;
    if (k.length < 7) { tally.classList.remove('on'); tally.innerHTML = ''; return; }
    var bad = qs.filter(function (q) { return res[q.dataset.id] === false; });
    tally.innerHTML = '<p><strong>七題都對完了，寫對 ' + (7 - bad.length) + ' 題。</strong></p>' + (bad.length ? '<p>還要再練的：' + bad.map(function (q) { return '<a href="' + $('.qz-more a', q).getAttribute('href') + '">' + name(q) + '</a>'; }).join('、') + '。</p>' : '<p>可以再抽一次，換七題試試。</p>');
    tally.classList.add('on');
  };
  btn.addEventListener('click', function () {
    var ix = qs.map(function (_, i) { return i; }), i, j, t;
    for (i = ix.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = ix[i]; ix[i] = ix[j]; ix[j] = t; }
    var pick = ix.slice(0, 7).sort(function (a, b) { return a - b; });
    res = {}; sum();
    qs.forEach(function (q) { q.classList.remove('pick', 'show'); $$('[data-ok]', q).forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); });
    pick.forEach(function (k, n) { qs[k].classList.add('pick'); var h = $('.qn', qs[k]); if (h) h.textContent = '第' + CN[n] + '題'; });
    document.documentElement.classList.add('drawn'); btn.textContent = '重抽七題';
    if (msg) msg.textContent = '抽到這七題。寫完一題，再按一次「' + $('[data-show]', qs[pick[0]]).textContent.trim() + '」。';
    dispatchEvent(new Event('resize'));
    document.dispatchEvent(new CustomEvent('draw', { detail: pick.map(function (k) { return { id: qs[k].dataset.id, sec: qs[k].dataset.sec, ex: qs[k].dataset.ex, no: k + 1 }; }) }));
  });
  qs.forEach(function (q) {
    $('[data-show]', q).addEventListener('click', function () { q.classList.add('show'); dispatchEvent(new Event('resize')); });
    $$('[data-ok]', q).forEach(function (b) {
      b.addEventListener('click', function () {
        var ok = b.dataset.ok === '1', o = window.LAMPS.get(); res[q.dataset.id] = ok;
        if (ok) o[q.dataset.id] = 1; else delete o[q.dataset.id];
        window.LAMPS.set(o); $$('[data-ok]', q).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); sum();
      });
    });
  });
})();
