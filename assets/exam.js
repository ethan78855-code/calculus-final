/* 模擬考：data-kind="must" 的每次都考，"pick" 的四題考三題（上一次沒考到的那題，這次一定會考）。掛勾（外觀各自畫）：
   [data-draw] 按鈕；[data-draw-msg] 一行說明；.qz[data-id] 每一題，這次有考加 .pick、看答案加 .show；.qn 填「第一題」
   [data-tally] 對完七題的結果。出完題會在 document 發出 'draw' 事件，detail = [{id}]，想做動畫就聽這個。 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var btn = $('[data-draw]'); if (!btn) return;
  var qs = $$('.qz'), msg = $('[data-draw-msg]'), tally = $('[data-tally]'), CN = ['一', '二', '三', '四', '五', '六', '七'], res = {}, out = null;
  var name = function (q) { return q.dataset.sec + ' 第 ' + q.dataset.ex + ' 題'; };
  var sum = function () {
    var k = Object.keys(res); if (!tally) return;
    if (k.length < 7) { tally.classList.remove('on'); tally.innerHTML = ''; return; }
    var bad = qs.filter(function (q) { return res[q.dataset.id] === false; });
    tally.innerHTML = '<p><strong>七題都對完了，寫對 ' + (7 - bad.length) + ' 題。</strong></p>' + (bad.length ? '<p>還要再練的：' + bad.map(function (q) { return '<a href="' + $('.qz-more a', q).getAttribute('href') + '">' + name(q) + '</a>'; }).join('、') + '。</p>' : '<p>再考一次，這次沒考到的那一題一定會出現。</p>');
    tally.classList.add('on');
  };
  btn.addEventListener('click', function () {
    var any = qs.filter(function (q) { return q.dataset.kind === 'pick' && q !== out; });
    out = any[Math.floor(Math.random() * any.length)];
    var pick = qs.filter(function (q) { return q !== out; });
    res = {}; sum();
    qs.forEach(function (q) { q.classList.remove('pick', 'show'); $$('[data-ok]', q).forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); });
    pick.forEach(function (q, n) { q.classList.add('pick'); var h = $('.qn', q); if (h) h.textContent = '第' + CN[n] + '題'; });
    document.documentElement.classList.add('drawn'); $('span', btn).textContent = '再考一次';
    if (msg) msg.textContent = '七題都在下面。每寫完一題，就按「' + $('[data-show]', pick[0]).textContent.trim() + '」。';
    dispatchEvent(new Event('resize'));
    document.dispatchEvent(new CustomEvent('draw', { detail: pick.map(function (q) { return { id: q.dataset.id }; }) }));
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
