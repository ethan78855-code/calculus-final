/* 每一張互動圖的定義。數字全部由函數即時算出來，沒有寫死的結果。 */
(function () {
  'use strict';
  var F = window.FIG, C = F.C, num = F.num, ln = Math.log, sq = Math.sqrt, exp = Math.exp;
  var n = function (v, d) { return '<span class="n">' + num(v, d) + '</span>'; };
  var key = function (c) { return '<span class="k" style="background:' + c + '"></span>'; };
  var f1 = function (v) { return num(v, 1); }, f2 = function (v) { return num(v, 2); }, f0 = function (v) { return num(v, 0); };
  var zero = function () { return 0; };

  /* ===== 從頭講起 ===== */
  F.def('slope', {
    title: '斜率：這一刻變化有多快', hint: '拖動 x，看紅色切線怎麼從下坡變平、再變成上坡。', alt: '拋物線 y = x² 與它的切線',
    ctl: [{ id: 'x', label: '<i class="en">x</i>', min: -1.5, max: 2.5, step: 0.05, value: 1.5 }],
    drag: function (px, py, c, s) { s.x = c.plots[0].ix(px); },
    draw: function (c, s) {
      var p = c.plot({ x: [-2.2, 3.1], y: [-1.6, 7.4], xt: [-2, -1, 1, 2, 3], yt: [2, 4, 6], xl: 'x', yl: 'y' }), a = s.x;
      p.fn(function (x) { return x * x; }, { color: C.qing });
      p.fn(function (x) { return a * a + 2 * a * (x - a); }, { color: C.zhu, w: 2.2 });
      p.dot(a, a * a, { color: C.zhu }); p.text(2.45, 6.05, 'y = x^2', { color: C.qing, anchor: 'end', dx: -12 });
    },
    read: function (s) { var m = 2 * s.x; return 'x = ' + n(s.x) + ' 的時候，切線斜率 = 2x = ' + n(m) + '。' + (Math.abs(m) < 0.06 ? '斜率是 0，這裡是平的。' : m > 0 ? '正的，往右走是上坡。' : '負的，往右走是下坡。'); }
  });
  F.def('riemann', {
    title: '面積是一條一條長條加起來的', hint: '把長條切得越細，總和就越接近真正的面積。', alt: 'y = x² 在 0 到 2 之間用長條近似面積',
    ctl: [{ id: 'k', label: '切成幾條', min: 2, max: 60, step: 1, value: 6, play: 5000, fmt: f0 }],
    draw: function (c, s) {
      var p = c.plot({ x: [-0.15, 2.35], y: [-0.25, 4.6], xt: [1, 2], yt: [2, 4], xl: 'x', yl: 'y' }), w = 2 / s.k;
      for (var i = 0; i < s.k; i++) { var x = (i + 1) * w; p.bar(x - w / 2, w, 0, x * x, { color: C.ochre, op: 0.32, stroke: s.k > 34 ? 'none' : C.ochre }); }
      p.fn(function (x) { return x * x; }, { a: 0, color: C.zhu }); p.text(1.35, 1.35 * 1.35, 'y = x^2', { color: C.zhu, anchor: 'end', dx: -14, dy: -8 });
    },
    read: function (s) { var k = s.k, v = 8 * k * (k + 1) * (2 * k + 1) / (6 * k * k * k); return '切成 ' + n(k, 0) + ' 條，每條寬 dx = ' + n(2 / k, 3) + '，加起來 = ' + n(v, 3) + '。真正的面積是 8/3 = ' + n(8 / 3, 3) + '，還差 ' + n(v - 8 / 3, 3) + '。'; }
  });
  F.def('ftc', {
    title: '塗了多少面積，那條線就走到多高', hint: '拖動 x。一張圖的塗色面積，永遠等於另一張圖上那個點的高度。', alt: '第一張圖是 y = t² 底下的面積，第二張圖是 x³/3',
    ctl: [{ id: 'x', label: '<i class="en">x</i>', min: 0, max: 2.2, step: 0.02, value: 1.6, play: true }],
    drag: function (px, py, c, s) { s.x = c.plots[(c.narrow ? py > c.h / 2 : px > c.w / 2) ? 1 : 0].ix(px); },
    h: function (w, nr) { return nr ? w * 1.35 : Math.min(330, w * 0.42); },
    draw: function (c, s) {
      var r = c.two(), a = c.plot({ rect: r[0], x: [-0.1, 2.5], y: [-0.3, 5.4], xt: [1, 2], yt: [2, 4], xl: 't', yl: 'y' }), b = c.plot({ rect: r[1], x: [-0.1, 2.5], y: [-0.3, 5.4], xt: [1, 2], yt: [2, 4], xl: 'x' });
      var g = function (x) { return x * x; }, G = function (x) { return x * x * x / 3; };
      a.area(g, zero, 0, s.x, { color: C.zhu, op: 0.28 }); a.fn(g, { a: 0, color: C.zhu }); a.text(1.75, 3.06, 'y = t^2', { color: C.zhu, anchor: 'end', dx: -12, dy: -6 });
      b.fn(G, { a: 0, color: C.qing }); b.line([[s.x, 0], [s.x, G(s.x)]], { color: C.qing, w: 3, op: 0.55 }); b.dot(s.x, G(s.x), { color: C.qing }); b.text(1.95, 2.47, 'F(x) = x^3/3', { color: C.qing, anchor: 'end', dx: -14, dy: -12 });
    },
    read: function (s) { return key(C.zhu) + '塗色面積 = ' + n(s.x * s.x * s.x / 3, 3) + '，' + key(C.qing) + '點的高度 F(x) = x³/3 = ' + n(s.x * s.x * s.x / 3, 3) + '。所以要算一段的面積，只要把 F 的兩個高度相減。'; }
  });

  /* ===== 6.2 ===== */
  F.def('ruler', {
    title: 'x 走一小步，u 走多遠？', hint: '上面是 x 的尺，下面是 u = x² + 1 的尺，兩把尺刻度大小一樣。拖動 x，看同一小步在 u 的尺上被拉多長。', alt: '兩把尺的對應關係',
    ctl: [{ id: 'x', label: '<i class="en">x</i>', min: 0, max: 2.8, step: 0.05, value: 1 }],
    h: function (w, nr) { return nr ? 236 : 260; },
    draw: function (c, s) {
      var L = 22, U = (c.w - 44) / 10, X = function (x) { return L + x * U; }, V = function (u) { return L + u * U; }, y1 = 62, y2 = c.h - 58, g = function (x) { return x * x + 1; };
      for (var t = 0; t <= 3.001; t += 0.25) c.mk('path', { d: 'M' + X(t) + ',' + y1 + 'L' + V(g(t)) + ',' + y2, stroke: C.grid, 'stroke-width': t % 1 ? 1 : 2 });
      var a = s.x, d = 0.2;
      c.mk('path', { d: 'M' + X(a) + ',' + y1 + 'H' + X(a + d) + 'L' + V(g(a + d)) + ',' + y2 + 'H' + V(g(a)) + 'Z', fill: C.zhu, 'fill-opacity': 0.2 });
      c.mk('path', { d: 'M' + X(0) + ',' + y1 + 'H' + X(3), stroke: C.qing, 'stroke-width': 3 }); c.mk('path', { d: 'M' + V(1) + ',' + y2 + 'H' + V(10), stroke: C.lu, 'stroke-width': 3 });
      [0, 1, 2, 3].forEach(function (t) { c.mk('path', { d: 'M' + X(t) + ',' + (y1 - 7) + 'V' + (y1 + 7), stroke: C.qing, 'stroke-width': 2 }); c.text(X(t), y1 - 14, String(t), { size: 16, color: C.qing }); c.mk('path', { d: 'M' + V(g(t)) + ',' + (y2 - 7) + 'V' + (y2 + 7), stroke: C.lu, 'stroke-width': 2 }); c.text(V(g(t)), y2 + 25, String(g(t)), { size: 16, color: C.lu }); });
      c.mk('path', { d: 'M' + X(a) + ',' + y1 + 'H' + X(a + d), stroke: C.zhu, 'stroke-width': 7 }); c.mk('path', { d: 'M' + V(g(a)) + ',' + y2 + 'H' + V(g(a + d)), stroke: C.zhu, 'stroke-width': 7 });
      c.text(X(3) + 14, y1 + 6, 'x 的尺', { anchor: 'start', color: C.qing }); c.text(V(1) - 6, y2 + 46, 'u = x^2 + 1 的尺', { anchor: 'start', color: C.lu });
    },
    read: function (s) { return '在 x = ' + n(s.x) + ' 附近，x 每走一小步 dx，u 大約走 2x = ' + n(2 * s.x) + ' 倍那麼遠。這就是 <b>du = 2x dx</b>：換尺的時候，步伐大小也要跟著換算。'; }
  });
  var F48 = function (x) { return -x - 4 * sq(x) - 4 * ln(1 - sq(x)); }, f48 = function (x) { return (1 + sq(x)) / (1 - sq(x)); };
  F.def('check48', {
    title: '答案對不對，看斜率就知道', hint: '第一張圖是我們算出來的答案 F，第二張圖是題目原來的函數 f。拖動 x，比較第一張圖切線的斜率，和第二張圖那一點的高度。', alt: '答案 F 的切線斜率等於 f 的高度',
    ctl: [{ id: 'x', label: '<i class="en">x</i>', min: 0.04, max: 0.6, step: 0.01, value: 0.36 }],
    drag: function (px, py, c, s) { s.x = c.plots[(c.narrow ? py > c.h / 2 : px > c.w / 2) ? 1 : 0].ix(px); },
    h: function (w, nr) { return nr ? w * 1.4 : Math.min(330, w * 0.42); },
    draw: function (c, s) {
      var r = c.two(), a = c.plot({ rect: r[0], x: [-0.03, 0.72], y: [-0.25, 3.3], xt: [0.2, 0.4, 0.6], yt: [1, 2, 3], xl: 'x' }), b = c.plot({ rect: r[1], x: [-0.03, 0.72], y: [-0.9, 12], xt: [0.2, 0.4, 0.6], yt: [4, 8, 12], xl: 'x' }), t = s.x, m = f48(t);
      a.fn(F48, { a: 0, b: 0.71, color: C.qing }); a.line([[t - 0.17, F48(t) - 0.17 * m], [t + 0.17, F48(t) + 0.17 * m]], { color: C.zhu, w: 2.4 }); a.dot(t, F48(t), { color: C.zhu }); a.text(0.02, 3, 'F（我們的答案）', { color: C.qing, anchor: 'start', dx: 4 });
      b.fn(f48, { a: 0, b: 0.71, color: C.ochre }); b.line([[t, 0], [t, m]], { color: C.zhu, w: 3, op: 0.6 }); b.dot(t, m, { color: C.zhu }); b.text(0.02, 11, 'f（題目）', { color: C.ochre, anchor: 'start', dx: 4 });
    },
    read: function (s) { var d = 1e-5, m = (F48(s.x + d) - F48(s.x - d)) / (2 * d); return 'x = ' + n(s.x) + '：第一張圖的切線斜率 = ' + n(m, 3) + '，第二張圖的高度 = ' + n(f48(s.x), 3) + '。每個地方都一樣，表示 F 微分回去就是 f，答案是對的。'; }
  });
  F.def('boots', {
    title: '+C 就是把整條曲線上下搬', hint: '積分只決定曲線的形狀，高度還不知道。拖動 C，讓曲線通過題目給的那個點 (3, 50)。', alt: '需求曲線 p = 250/√(16+x²) + C',
    ctl: [{ id: 'c', label: '<i class="en">C</i>', min: -20, max: 20, step: 1, value: 13, fmt: f0 }],
    draw: function (c, s) {
      var p = c.plot({ x: [-0.4, 9.4], y: [-6, 88], xt: [3, 6, 9], yt: [25, 50, 75], xl: 'x（百雙）', yl: 'p（元）' }), g = function (x) { return 250 / sq(16 + x * x); };
      [-10, 10, 20].forEach(function (k) { p.fn(function (x) { return g(x) + k; }, { a: 0, color: C.soft, w: 1, op: 0.45, dash: '4 5' }); });
      p.fn(function (x) { return g(x) + s.c; }, { a: 0, color: s.c === 0 ? C.lu : C.qing, w: 3 });
      p.line([[3, 50], [3, g(3) + s.c]], { color: C.zhu, w: 2, dash: '3 4' }); p.dot(3, 50, { color: C.zhu, r: 7 }); p.text(3, 50, c.narrow ? '(3, 50)' : '題目給的點 (3, 50)', { color: C.zhu, anchor: 'start', dx: 13, dy: s.c > 0 ? 22 : -12 });
    },
    read: function (s) { var v = 50 + s.c; return s.c === 0 ? '<b>C = 0，剛好通過 (3, 50)。</b>所以需求函數是 p = 250/√(16 + x²)，後面不用再加東西。' : 'C = ' + n(s.c, 0) + ' 的時候，x = 3 對應的價格是 ' + n(v, 0) + ' 元，不是 50 元，還沒對上。'; }
  });

  /* ===== 6.5 ===== */
  F.def('same47', {
    title: '變數換了，面積沒有變', hint: '第一張圖用 t 量，第二張圖改用 u = ½t² + 1 量。拖動 t 的終點，兩塊面積會一起長大，而且永遠一樣大。', alt: '換變數前後兩塊面積相等',
    ctl: [{ id: 'b', label: '<i class="en">t</i> 的終點', min: 1, max: 2, step: 0.01, value: 2, play: 3600 }],
    drag: function (px, py, c, s) { var k = c.narrow ? py > c.h / 2 : px > c.w / 2, v = c.plots[k ? 1 : 0].ix(px); s.b = k ? sq(Math.max(0, 2 * (v - 1))) : v; },
    h: function (w, nr) { return nr ? w * 1.5 : Math.min(340, w * 0.42); },
    draw: function (c, s) {
      var r = c.two(), u = s.b * s.b / 2 + 1, o = { y: [-0.25, 3.9], yt: [1, 2, 3] };
      var a = c.plot(Object.assign({ rect: r[0], x: [-0.15, 4], xt: [1, 2, 3], xl: 't' }, o)), b = c.plot(Object.assign({ rect: r[1], x: [-0.15, 4], xt: [1, [1.5, '1.5'], 2, 3], xl: 'u' }, o));
      var g = function (t) { return t * sq(t * t / 2 + 1); };
      a.area(g, zero, 1, s.b, { color: C.zhu, op: 0.3 }); a.fn(g, { a: 0, color: C.zhu }); a.text(2.05, 3.35, 't√(½t^2 + 1)', { color: C.zhu, anchor: 'start', dx: 4 });
      b.area(sq, zero, 1.5, u, { color: C.lu, op: 0.3 }); b.fn(sq, { a: 0, color: C.lu, n: 300 }); b.text(3.3, 1.82, '√u', { color: C.lu, dy: -14 });
    },
    read: function (s) { var u = s.b * s.b / 2 + 1, v = 2 / 3 * (Math.pow(u, 1.5) - Math.pow(1.5, 1.5)); return key(C.zhu) + 't 從 1 到 ' + n(s.b) + '，面積 ' + n(v, 3) + '　' + key(C.lu) + 'u 從 1.5 到 ' + n(u) + '，面積 ' + n(v, 3) + '。<br>第二張圖的上下限要改成 u 的值，面積才會一樣。'; }
  });
  F.def('tri34', {
    title: '換成 u 之後，彎的面積變成三角形', hint: '第一張圖是題目要的面積。設 u = ln x 之後，第二張圖只是一條斜直線底下的三角形。', alt: 'ln x/(4x) 底下的面積等於 u/4 底下的三角形面積',
    ctl: [{ id: 'b', label: '<i class="en">x</i> 的終點', min: 1, max: 2, step: 0.01, value: 2, play: 3600 }],
    drag: function (px, py, c, s) { var k = c.narrow ? py > c.h / 2 : px > c.w / 2, v = c.plots[k ? 1 : 0].ix(px); s.b = k ? exp(v) : v; },
    h: function (w, nr) { return nr ? w * 1.4 : Math.min(320, w * 0.4); },
    draw: function (c, s) {
      var r = c.two(), y = [-0.018, 0.225], a = c.plot({ rect: r[0], x: [0.88, 2.28], y: y, xt: [1, 1.5, 2], yt: [[0.1, '0.1'], [0.2, '0.2']], xl: 'x', pad: { l: 40 } }), b = c.plot({ rect: r[1], x: [-0.12, 1.28], y: y, xt: [[0.6931, 'ln 2']], yt: [[0.1, '0.1'], [0.2, '0.2']], xl: 'u', pad: { l: 40 } });
      var g = function (x) { return ln(x) / (4 * x); }, u = ln(s.b);
      a.area(g, zero, 1, s.b, { color: C.zhu, op: 0.32 }); a.fn(g, { a: 0.95, color: C.zhu }); a.text(1.62, 0.087, 'y = ln x/(4x)', { color: C.zhu, dy: -20 });
      b.poly([[0, 0], [u, 0], [u, u / 4]], { fill: C.lu, op: 0.32 }); b.fn(function (x) { return x / 4; }, { a: 0, b: 0.9, color: C.lu }); b.text(0.45, 0.1125, 'y = u/4', { color: C.lu, anchor: 'end', dx: -9, dy: -6 });
      b.text(u / 2, 0, '底 ' + num(u, 3), { size: 15, dy: 34, color: C.lu, halo: false }); if (u > 0.3) b.text(u, u / 8, '高 ' + num(u / 4, 3), { size: 15, anchor: 'start', dx: 8, color: C.lu });
    },
    read: function (s) { var u = ln(s.b), v = u * u / 8; return '三角形 = ½ × ' + n(u, 3) + ' × ' + n(u / 4, 3) + ' = ' + n(v, 4) + '，第一張圖彎彎的那塊也是 ' + n(v, 4) + '。' + (s.b > 1.995 ? '這就是答案 (ln 2)²/8。' : ''); }
  });

  /* ===== 6.6 ===== */
  var strip = function (p, x, lo, hi, col, w) { p.bar(x, w, lo, hi, { color: col, op: 0.85 }); p.dot(x, hi, { color: C.ink, r: 4.5 }); p.dot(x, lo, { color: C.ink, r: 4.5 }); };
  F.def('strip0', {
    title: '每一條的高度都是「上面減下面」', hint: '拖動直條掃過整塊區域。把所有直條加起來，就是面積。', alt: 'y = x + 2 與 y = x² 圍成的區域',
    ctl: [{ id: 'x', label: '<i class="en">x</i>', min: -1, max: 2, step: 0.02, value: 0.5, play: true }],
    drag: function (px, py, c, s) { s.x = c.plots[0].ix(px); },
    draw: function (c, s) {
      var p = c.plot({ x: [-2.1, 2.9], y: [-0.7, 5], xt: [-2, -1, 1, 2], yt: [2, 4], xl: 'x', yl: 'y' }), f = function (x) { return x + 2; }, g = function (x) { return x * x; };
      p.area(f, g, -1, 2, { color: C.ochre, op: 0.24 }); strip(p, s.x, g(s.x), f(s.x), C.ochre, 0.09); p.fn(f, { color: C.zhu }); p.fn(g, { color: C.qing });
      p.text(1.9, 3.9, 'y = x + 2', { color: C.zhu, anchor: 'end', dx: -12, dy: -6 }); p.text(1.35, 0.9, 'y = x^2', { color: C.qing, anchor: 'start', dx: 4 });
    },
    read: function (s) { var a = s.x + 2, b = s.x * s.x; return '在 x = ' + n(s.x) + '：上面 ' + n(a) + ' − 下面 ' + n(b) + ' = 這一條的高 ' + n(a - b) + '。'; }
  });
  var L8 = { top: function (x) { return x + 6; }, l: function (x) { return -x / 2; }, r: function (x) { return x * x * x; } };
  var base8 = function (p, bw) {
    var k = bw ? C.ink : C.zhu;
    p.area(L8.top, L8.l, -4, 0, { color: bw ? (C.region || '#8C8474') : C.qing, op: bw ? 0.38 : 0.2 }); p.area(L8.top, L8.r, 0, 2, { color: bw ? (C.region || '#8C8474') : C.lu, op: bw ? 0.38 : 0.24 });
    p.fn(L8.top, { color: k }); p.fn(L8.l, { color: bw ? C.ink : C.qing }); p.fn(L8.r, { color: bw ? C.ink : C.lu });
  };
  F.def('stmt8', {
    alt: 'y = x + 6、y = −½x、y = x³ 圍成的塗色區域', h: function (w) { return w * 0.82; },
    draw: function (c) { var p = c.plot({ x: [-6.4, 4.6], y: [-3, 11], xt: [], yt: [], xl: 'x', yl: 'y', pad: { l: 6, r: 8, b: 8 } }); base8(p, true); p.text(-0.35, 7.5, 'y = x + 6', { anchor: 'end' }); p.text(1.1, -2.55, 'y = −½x', { anchor: 'start' }); p.text(1.5, 3.2, 'y = x^3', { anchor: 'start', dx: 12 }); }
  });
  F.def('reg8', {
    title: '上面一直是同一條線，下面中途換人', hint: '把直條從左掃到右，注意它的底部：過了 x = 0，底從藍線換成綠線，所以要分兩塊算。', alt: '三條線圍成的區域與掃描直條',
    ctl: [{ id: 'x', label: '<i class="en">x</i>', min: -4, max: 2, step: 0.05, value: -2, play: 5200 }],
    drag: function (px, py, c, s) { s.x = c.plots[0].ix(px); },
    h: function (w, nr) { return nr ? w * 0.98 : Math.min(430, w * 0.56); },
    draw: function (c, s) {
      var p = c.plot({ x: [-5.6, 3.8], y: [-2, 10], xt: [-4, -2, 2], yt: [2, 4, 6, 8], xl: 'x', yl: 'y' }), lo = s.x < 0 ? L8.l(s.x) : L8.r(s.x);
      base8(p); strip(p, s.x, lo, L8.top(s.x), s.x < 0 ? C.qing : C.lu, 0.16);
      p.text(-0.25, 7.2, 'y = x + 6', { color: C.zhu, anchor: 'end' }); p.text(-5.5, 3.75, 'y = −½x', { color: C.qing, anchor: 'start' }); p.text(1.35, 2.4, 'y = x^3', { color: C.lu, anchor: 'start', dx: 14 });
      p.text(-1.1, 3, '12', { size: 22, bold: true, color: C.qing }); p.text(0.72, 3.6, '10', { size: 22, bold: true, color: C.lu });
    },
    read: function (s) { var L = s.x < 0, lo = L ? L8.l(s.x) : L8.r(s.x), hi = s.x + 6; return 'x = ' + n(s.x) + '：上面 x + 6 = ' + n(hi) + '，下面是' + (L ? key(C.qing) + '−½x' : key(C.lu) + 'x³') + ' = ' + n(lo) + '，這一條的高 = ' + n(hi - lo) + '。<br>左塊面積 12，右塊面積 10，合計 22。'; }
  });
  F.def('reg42', {
    title: '一條直線和一條曲線圍出來的區域', hint: '拖動直條從 0 掃到 3。直線一直在上面，兩端高度變成 0，剛好封起來。', alt: 'f(x) = 2x 與 g(x) = x√(x+1) 圍成的區域',
    ctl: [{ id: 'x', label: '<i class="en">x</i>', min: 0, max: 3, step: 0.05, value: 1.5, play: true }],
    drag: function (px, py, c, s) { s.x = c.plots[0].ix(px); },
    h: function (w, nr) { return nr ? w * 0.95 : Math.min(410, w * 0.52); },
    draw: function (c, s) {
      var p = c.plot({ x: [-1.6, 4], y: [-2.6, 8.2], xt: [[-1, ''], 1, 2, 3], yt: [-2, 2, 4, 6], xl: 'x', yl: 'y' }), f = function (x) { return 2 * x; }, g = function (x) { return x * sq(Math.max(0, x + 1)); };
      p.area(f, g, 0, 3, { color: C.ochre, op: 0.3 }); strip(p, s.x, g(s.x), f(s.x), C.ochre, 0.1); p.fn(f, { color: C.zhu }); p.fn(g, { a: -1, color: C.qing });
      p.text(2.2, 4.4, 'f(x) = 2x', { color: C.zhu, anchor: 'end', dx: -12 }); p.text(c.narrow ? 4 : 2.15, c.narrow ? 1.15 : 3.75, 'g(x) = x√(x + 1)', { color: C.qing, anchor: c.narrow ? 'end' : 'start', dx: c.narrow ? 0 : 14, dy: c.narrow ? 0 : 12 }); p.text(3, 6, '(3, 6)', { anchor: 'end', dx: -8, dy: -8 });
    },
    read: function (s) { var a = 2 * s.x, b = s.x * sq(s.x + 1); return 'x = ' + n(s.x) + '：2x = ' + n(a) + '，x√(x+1) = ' + n(b) + '，高 = ' + n(a - b) + '。總面積 19/15 ≈ ' + n(19 / 15, 3) + '。'; }
  });

  /* ===== 6.7 ===== */
  F.def('surplus', {
    title: '每一個輪胎，買的人賺多少、賣的人賺多少', hint: '拖動 x，看第 x 千個輪胎：需求線是買的人最多願意付的，供給線是賣的人最低肯收的，實際成交都是 80 元。', alt: '需求與供給曲線、消費者剩餘與生產者剩餘',
    ctl: [{ id: 'm', type: 'seg', label: '看哪一塊', value: 'cs', options: [['cs', '消費者剩餘'], ['ps', '生產者剩餘'], ['both', '兩塊一起']] }, { id: 'x', label: '第 <i class="en">x</i> 千個', min: 0, max: 8, step: 0.1, value: 4, fmt: f1 }],
    drag: function (px, py, c, s) { s.x = c.plots[0].ix(px); },
    h: function (w, nr) { return nr ? w * 0.95 : Math.min(420, w * 0.52); },
    draw: function (c, s) {
      var D = function (x) { return 144 - x * x; }, S = function (x) { return 48 + x * x / 2; }, P = function () { return 80; }, p = c.plot({ x: [-0.7, 11.6], y: [-10, 162], xt: [4, 8], yt: [48, 80, 144], xl: 'x（千個）', yl: 'p（元）', grid: false, pad: { l: 40 } });
      if (s.m !== 'ps') { p.area(D, P, 0, 8, { color: C.qing, op: 0.26 }); p.bar(s.x, 0.16, 80, D(s.x), { color: C.qing }); p.text(0.35, 100, '消費者剩餘', { color: C.qing, bold: true, anchor: 'start' }); }
      if (s.m !== 'cs') { p.area(P, S, 0, 8, { color: C.ochre, op: 0.3 }); p.bar(s.x, 0.16, S(s.x), 80, { color: C.ochre }); p.text(0.35, 63, '生產者剩餘', { color: C.ochre, bold: true, anchor: 'start' }); }
      p.fn(D, { a: 0, color: C.zhu }); p.fn(S, { a: 0, color: C.lu }); p.line([[0, 80], [8, 80]], { color: C.ink, w: 1.8 }); p.line([[8, 0], [8, 80]], { color: C.soft, w: 1.3, dash: '4 4' });
      p.dot(8, 80, { color: C.ink }); p.text(8, 80, '(8, 80)', { anchor: 'start', dx: 11, dy: 5 }); p.text(5.7, 112, c.narrow ? '需求' : '需求 144 − x^2', { color: C.zhu, anchor: 'start', dx: 8, dy: -4 }); p.text(11.4, 113, c.narrow ? '供給' : '供給 48 + ½x^2', { color: C.lu, anchor: 'end', dy: -14 });
    },
    read: function (s) { var a = 144 - s.x * s.x, b = 48 + s.x * s.x / 2, t = []; if (s.m !== 'ps') t.push(key(C.qing) + '第 ' + n(s.x, 1) + ' 千個：有人最多願意付 ' + n(a) + ' 元，實際付 80 元，省下 ' + n(a - 80) + ' 元。'); if (s.m !== 'cs') t.push(key(C.ochre) + '第 ' + n(s.x, 1) + ' 千個：廠商最低 ' + n(b) + ' 元就肯賣，實際收 80 元，多賺 ' + n(80 - b) + ' 元。'); return t.join('<br>'); }
  });
  F.def('gini', {
    title: '所得分配離「人人平均」有多遠', hint: '拖動 x，看所得最低的那一群家庭，總共分到多少。塗色面積越大，分配越不平均。', alt: '羅倫茲曲線與完全平均線',
    ctl: [{ id: 'x', label: '最低的家庭比例', min: 0, max: 1, step: 0.01, value: 0.5, fmt: function (v) { return Math.round(v * 100) + '%'; } }],
    drag: function (px, py, c, s) { s.x = c.plots[0].ix(px); },
    h: function (w, nr) { return nr ? w * 0.98 : Math.min(430, w * 0.58); },
    draw: function (c, s) {
      var f = function (x) { return 0.3 * Math.pow(Math.max(0, x), 1.5) + 0.7 * Math.pow(Math.max(0, x), 2.5); }, id = function (x) { return x; }, pc = [[0.25, '25%'], [0.5, '50%'], [0.75, '75%'], [1, '100%']];
      var p = c.plot({ x: [0, 1.06], y: [0, 1.06], xt: pc, yt: pc, xl: '', pad: { l: 52, b: 34, r: 12 } });
      p.area(id, f, 0, 1, { color: C.ochre, op: 0.3 }); p.fn(id, { b: 1, color: C.qing }); p.fn(f, { a: 0, b: 1, color: C.zhu });
      p.line([[s.x, 0], [s.x, f(s.x)], [0, f(s.x)]], { color: C.zhu, w: 1.4, dash: '4 4' }); p.dot(s.x, s.x, { color: C.qing }); p.dot(s.x, f(s.x), { color: C.zhu });
      p.text(0.62, 0.66, '完全平均 y = x', { color: C.qing, anchor: 'end', dx: -8, dy: -6 }); p.text(0.8, 0.53, 'y = f(x)', { color: C.zhu, anchor: 'start', dx: 14, dy: 12 });
    },
    read: function (s) { var v = 0.3 * Math.pow(s.x, 1.5) + 0.7 * Math.pow(s.x, 2.5); return '所得最低的 ' + n(s.x * 100, 0) + '% 家庭，只分到全部所得的 ' + n(v * 100, 1) + '%。塗色面積 0.18，乘以 2 就是 Gini Index = ' + n(0.36) + '。'; }
  });

  /* ===== 7.1 ===== */
  F.def('parts', {
    title: '分部積分的公式，其實是一個長方形切成兩塊', hint: '曲線把長方形切成兩塊。長方形面積是 u × v，扣掉一塊，剩下的就是另一塊。這裡用的例子是 u = t，v = e 的 t 次方。', alt: '長方形 uv 被曲線分成 ∫u dv 與 ∫v du',
    ctl: [{ id: 'a', label: '<i class="en">t</i> 走到', min: 0.4, max: 1.6, step: 0.02, value: 1.3, play: 3600 }],
    draw: function (c, s) {
      var a = s.a, V = exp(a), p = c.plot({ x: [-0.25, 5.7], y: [-0.18, 1.95], xt: [], yt: [], xl: 'v', yl: 'u' }), cur = [], i;
      for (i = 0; i <= 80; i++) cur.push([exp(a * i / 80), a * i / 80]);
      p.poly(cur.concat([[V, 0]]), { fill: C.qing, op: 0.28 }); p.poly([[0, 0]].concat(cur, [[0, a]]), { fill: C.ochre, op: 0.3 });
      p.line([[0, a], [V, a], [V, 0]], { color: C.ink, w: 1.8 }); p.line(cur, { color: C.zhu, w: 3 });
      p.text(V, 0, 'v', { dy: 19 }); p.text(0, a, 'u', { anchor: 'end', dx: -8, dy: 5 }); p.dot(V, a, { color: C.zhu });
      if (a > 0.7) { p.text(1 + (V - 1) * 0.7, a * 0.3, '∫ u d\u200Bv', { color: C.qing, size: 20 }); p.text(V * 0.24, a * 0.62, '∫ v d\u200Bu', { color: C.ochre, size: 20 }); }
    },
    read: function (s) { var a = s.a, V = exp(a), A = a * V, B = V - 1; return '長方形 uv = ' + n(A) + '，' + key(C.ochre) + '∫v du = ' + n(B) + '，相減得到 ' + key(C.qing) + '∫u dv = ' + n(A - B) + '。這就是 ∫u dv = uv − ∫v du。'; }
  });
  F.def('root26', {
    title: '用面積檢查答案', hint: '拖動 b。長條加起來的面積，和用答案算出來的 F(b) − F(0) 應該一樣。', alt: 'e 的負根號 x 次方底下的面積',
    ctl: [{ id: 'b', label: '<i class="en">b</i>', min: 0.2, max: 9, step: 0.1, value: 4, fmt: f1 }],
    drag: function (px, py, c, s) { s.b = c.plots[0].ix(px); },
    h: function (w, nr) { return nr ? w * 0.72 : Math.min(330, w * 0.42); },
    draw: function (c, s) { var g = function (x) { return exp(-sq(Math.max(0, x))); }, p = c.plot({ x: [-0.3, 9.8], y: [-0.09, 1.12], xt: [3, 6, 9].filter(function (t) { return Math.abs(t - s.b) > 0.5; }), yt: [0.5, 1], xl: 'x' }); p.area(g, zero, 0, s.b, { color: C.lu, op: 0.3, n: 200 }); p.fn(g, { a: 0, color: C.zhu, n: 400 }); p.text(1.5, 0.36, 'y = e^{−√x}', { color: C.zhu, anchor: 'start', dx: 8, dy: -14 }); p.text(s.b, 0, 'b', { dy: 19 }); },
    read: function (s) { var N = 4000, r = sq(s.b), w = r / N, t = 0; for (var i = 0; i < N; i++) { var u = (i + 0.5) * w; t += 2 * u * exp(-u) * w; } return '一條一條加：' + n(t, 4) + '　用答案算 F(b) − F(0) = ' + n(2 - 2 * (r + 1) * exp(-r), 4) + '。兩個一樣，答案就對了。'; }
  });

  /* ===== 7.4 ===== */
  F.def('improper', {
    title: '一直往右走，面積會停下來嗎？', hint: '拖動 b 往右走（刻度每格放大 10 倍）。一條會停在固定的數，另一條永遠停不下來。', alt: '1/x² 與 1/x 從 1 到 b 的面積比較',
    ctl: [{ id: 'k', label: '走到 <i class="en">b</i>', min: 0.05, max: 3, step: 0.01, value: 1, play: 5000, fmt: function (v) { var b = Math.pow(10, v); return num(b, b < 10 ? 1 : 0); } }],
    h: function (w, nr) { return nr ? w * 1.45 : Math.min(340, w * 0.42); },
    draw: function (c, s) {
      var r = c.two(), b = Math.pow(10, s.k), a = c.plot({ rect: r[0], x: [-0.3, 10.8], y: [-0.1, 1.2], xt: [1, 5, 10], yt: [0.5, 1], xl: 'x', yl: 'y' }), q = function (x) { return 1 / (x * x); }, w = function (x) { return 1 / x; }, m = Math.min(b, 10.8);
      a.area(w, zero, 1, m, { color: C.zhu, op: 0.22 }); a.area(q, zero, 1, m, { color: C.lu, op: 0.45 }); a.fn(w, { a: 0.82, color: C.zhu, n: 260 }); a.fn(q, { a: 0.9, color: C.lu, n: 260 }); a.text(4, 0.27, 'y = 1/x', { color: C.zhu, anchor: 'start', dy: -10 }); a.text(2, 0.62, 'y = 1/x^2', { color: C.lu, anchor: 'start', dx: 2, dy: -14 });
      var g = c.plot({ rect: r[1], x: [0, 3.15], y: [-0.5, 7.6], xt: [[0, '1'], [1, '10'], [2, '100'], [3, '1000']], yt: [1, 3, 5, 7], xl: 'b', yl: '面積' });
      g.fn(function (k) { return k * Math.LN10; }, { b: s.k, color: C.zhu }); g.fn(function (k) { return 1 - Math.pow(10, -k); }, { b: s.k, color: C.lu }); g.line([[0, 1], [3.15, 1]], { color: C.lu, w: 1, dash: '4 5' }); g.dot(s.k, s.k * Math.LN10, { color: C.zhu }); g.dot(s.k, 1 - Math.pow(10, -s.k), { color: C.lu });
    },
    read: function (s) { var b = Math.pow(10, s.k); return '走到 b = ' + n(b, b < 10 ? 1 : 0) + '：' + key(C.lu) + '1/x² 的面積 ' + n(1 - 1 / b, 4) + '，越來越靠近 1（收斂）。' + key(C.zhu) + '1/x 的面積 ' + n(ln(b), 2) + '，b 每放大 10 倍就再多 2.30（發散）。'; }
  });
  F.def('wall43', {
    title: '左邊是一道走不完的牆', hint: '往左拖動 a。曲線高度很快就變成 1，之後每多走 1，面積就差不多多 1。', alt: 'e^{-x}/(1+e^{-x}) 的圖形與左右兩塊面積',
    ctl: [{ id: 'a', label: '左邊走到 <i class="en">a</i>', min: -12, max: -0.5, step: 0.1, value: -4, fmt: f1 }],
    drag: function (px, py, c, s) { s.a = c.plots[0].ix(px); },
    h: function (w, nr) { return nr ? w * 0.7 : Math.min(320, w * 0.4); },
    draw: function (c, s) { var g = function (x) { return 1 / (1 + exp(x)); }, p = c.plot({ x: [-12.6, 6.6], y: [-0.12, 1.34], xt: [-12, -8, -4, 4], yt: [[1, '1']], xl: 'x', pad: { l: 12, b: 32 } }); p.area(g, zero, s.a, 0, { color: C.zhu, op: 0.28 }); p.area(g, zero, 0, 6.6, { color: C.lu, op: 0.34 }); p.fn(g, { color: C.ink }); p.line([[s.a, 0], [s.a, g(s.a)]], { color: C.zhu, w: 2.4 }); p.text((s.a) / 2, 0.42, num(ln(1 + exp(-s.a)) - Math.LN2, 2), { color: C.zhu, bold: true, size: 20 }); p.text(1.1, 0.13, 'ln 2', { color: C.lu, bold: true }); p.text(s.a, 1, 'a', { dy: -11, color: C.zhu, size: 19 }); },
    read: function (s) { return key(C.zhu) + '從 a = ' + n(s.a, 1) + ' 到 0 的面積 = ' + n(ln(1 + exp(-s.a)) - Math.LN2, 3) + '，a 越往左就越大，沒有上限。' + key(C.lu) + '右半邊從 0 一直到無窮遠也只有 ln 2 = ' + n(Math.LN2, 3) + '。'; }
  });
  F.def('odd44', {
    title: '左右兩邊都停得下來，才能相加', hint: '拖動 b，兩邊同時往外走。左邊的面積是負的，右邊是正的，各自都會停在固定的數。', alt: '對稱於原點的曲線與左右兩塊面積',
    ctl: [{ id: 'b', label: '兩邊走到 ±<i class="en">b</i>', min: 0, max: 3, step: 0.02, value: 1.4, play: true }],
    drag: function (px, py, c, s) { s.b = Math.abs(c.plots[0].ix(px)); },
    h: function (w, nr) { return nr ? w * 0.78 : Math.min(340, w * 0.42); },
    draw: function (c, s) { var g = function (x) { return x * exp(-x * x) / (1 + exp(-x * x)); }, p = c.plot({ x: [-3.3, 3.3], y: [-0.36, 0.36], xt: [-3, [-2, ''], [-1, ''], 1, 2, 3], yt: [[0.2, '0.2'], [-0.2, '']], xl: 'x', yl: 'y', pad: { l: 12 } }); p.area(g, zero, 0, s.b, { color: C.lu, op: 0.34 }); p.area(g, zero, -s.b, 0, { color: C.zhu, op: 0.3 }); p.fn(g, { color: C.ink }); if (s.b > 0.7) { p.text(0.82, 0.1, '+', { color: C.lu, bold: true, size: 26 }); p.text(-0.82, -0.17, '−', { color: C.zhu, bold: true, size: 26 }); } },
    read: function (s) { var v = 0.5 * (Math.LN2 - ln(1 + exp(-s.b * s.b))); return key(C.lu) + '右邊 ' + n(v, 4) + '　' + key(C.zhu) + '左邊 ' + n(-v, 4) + '。b 一直加大，兩邊分別停在 ±½ ln 2 = ±' + n(Math.LN2 / 2, 4) + '，都有固定的數，所以可以相加，和是 0。'; }
  });

  /* ===== 8.3 ===== */
  F.def('partial', {
    title: '只動一個方向，看那個方向的坡度', hint: '選一個方向，拖動位置。紅線是另一個變數固定住時走的那條路。用手指或滑鼠拖曳可以轉動整座山。', alt: '曲面上固定一個變數的路徑與斜率',
    ctl: [{ id: 'm', type: 'seg', label: '方向', value: 'x', options: [['x', '只動 x（y 不動）'], ['y', '只動 y（x 不動）']] }, { id: 't', label: '走到哪裡', min: -1.6, max: 1.6, step: 0.05, value: -0.9 }],
    h: function (w, nr) { return nr ? w * 0.84 : Math.min(430, w * 0.52); }, az: -0.55, el: 0.52,
    draw: function (c, s) {
      var f = function (x, y) { return 4 - x * x - y * y / 2; }, q = 0.8;
      c.surface({ rect: { x: 0, y: 0, w: c.w, h: c.h }, f: f, x: [-1.8, 1.8], y: [-1.8, 1.8], z: [-1, 4.2], n: 24, tall: 0.9, over: function (p) {
        var X = s.m === 'x', at = function (t) { return X ? [t, q, f(t, q)] : [q, t, f(q, t)]; }, a = at(s.t), m = X ? -2 * s.t : -s.t, d = 0.62;
        p.curve(at, -1.8, 1.8, C.zhu, 3.4); p.curve(function (t) { return X ? [s.t + t, q, a[2] + m * t] : [q, s.t + t, a[2] + m * t]; }, -d, d, C.ink, 2.6); p.dot(a[0], a[1], a[2], C.zhu, 7);
        p.axes(X ? C.zhu : C.ink, X ? C.ink : C.zhu);
      } });
    },
    read: function (s) { var X = s.m === 'x', m = X ? -2 * s.t : -s.t; return '曲面 f = 4 − x² − ½y²。' + (X ? 'y 固定在 0.80，對 x 微分：<b>f<sub>x</sub> = −2x</b> = ' : 'x 固定在 0.80，對 y 微分：<b>f<sub>y</sub> = −y</b> = ') + n(m) + '。' + (Math.abs(m) < 0.04 ? '這個方向是平的。' : m > 0 ? '往前走是上坡。' : '往前走是下坡。'); }
  });
  F.def('terrain', {
    title: '平的地方有三種：山頂、谷底、馬鞍', hint: '三種地形中間那個點都是平的（兩個方向的坡度都是 0）。切換看看兩條線怎麼彎。拖曳可以轉動。', alt: '山頂、谷底、馬鞍三種臨界點',
    ctl: [{ id: 'm', type: 'seg', label: '地形', value: 'max', options: [['max', '山頂'], ['min', '谷底'], ['sad', '馬鞍']] }],
    h: function (w, nr) { return nr ? w * 0.86 : Math.min(430, w * 0.52); }, az: -0.6, el: 0.46,
    draw: function (c, s) {
      var f = { max: function (x, y) { return 1 - x * x - y * y; }, min: function (x, y) { return x * x + y * y - 1; }, sad: function (x, y) { return 0.95 * (x * x - y * y); } }[s.m];
      c.surface({ rect: { x: 0, y: 0, w: c.w, h: c.h }, f: f, x: [-1, 1], y: [-1, 1], z: [-1.05, 1.05], n: 24, tall: 0.95, over: function (p) { p.curve(function (t) { return [t, 0, f(t, 0)]; }, -1, 1, C.zhu, 3.6); p.curve(function (t) { return [0, t, f(0, t)]; }, -1, 1, C.ink, 3.6); p.dot(0, 0, f(0, 0), '#F3D79A', 7); p.axes(C.zhu, C.ink); } });
    },
    read: function (s) { return { max: key(C.zhu) + key(C.ink) + '兩條線都往下彎：f<sub>xx</sub> &lt; 0、f<sub>yy</sub> &lt; 0，而且 D &gt; 0。中間是<b>極大</b>。', min: key(C.zhu) + key(C.ink) + '兩條線都往上彎：f<sub>xx</sub> &gt; 0、f<sub>yy</sub> &gt; 0，而且 D &gt; 0。中間是<b>極小</b>。', sad: key(C.zhu) + 'x 方向往上彎、' + key(C.ink) + 'y 方向往下彎，兩個方向意見不合：D &lt; 0。是<b>馬鞍點</b>，不是極大也不是極小。' }[s.m]; }
  });
  F.def('revenue', {
    title: '在「價格地圖」上找收益最高的地方', hint: '橫軸是沙朗絞肉的價格 p，縱軸是牛絞肉的價格 q。拖動圓點往箭頭的方向走，箭頭消失的地方就是山頂。', alt: '收益函數的等高線圖', drag2: true,
    ctl: [{ id: 'p', label: '<i class="en">p</i>（元）', min: 0, max: 12, step: 0.1, value: 3 }, { id: 'q', label: '<i class="en">q</i>（元）', min: 0, max: 10, step: 0.1, value: 7 }],
    drag: function (px, py, c, s) { var g = c.plots[0]; s.p = g.ix(px); s.q = g.iy(py); },
    h: function (w, nr) { return nr ? w * 0.92 : Math.min(460, w * 0.6); },
    draw: function (c, s) {
      var g = c.plot({ x: [0, 12], y: [0, 10], xt: [2, 4, 6, 8, 10], yt: [2, 4, 6, 8], xl: 'p', yl: 'q', grid: false });
      [[30400, '#F0E3C4'], [20400, '#E8D2A2'], [12400, '#DDBD80'], [7400, '#CFA55F'], [3400, '#BE8B3F'], [1000, '#A87127']].forEach(function (l) { g.ring(6, 4, -400, -400, -400, l[0], { fill: l[1], color: '#8A5C2B', w: 1 }); });
      [[3400, '27,000'], [7400, '23,000'], [12400, '18,000']].forEach(function (l) { g.text(6, 4 + sq(l[0] / 400), l[1], { size: 14, halo: false, dy: 15, color: l[0] < 5000 ? '#FFF6E2' : C.ink }); });
      g.dot(6, 4, { color: '#F3D79A', r: 6 }); g.text(6, 4, '(6, 4)', { color: '#FFF6E2', halo: false, dy: 24 });
      var a = 6400 - 800 * s.p - 400 * s.q, b = 5600 - 400 * s.p - 800 * s.q, L = Math.hypot(a, b), k = (14 + Math.min(32, L / 60)) / (Math.hypot(a * (g.X(1) - g.X(0)), b * (g.Y(0) - g.Y(1))) || 1); if (L > 60) g.arrow(s.p, s.q, s.p + a * k, s.q + b * k, { color: C.qing, w: 3.2, head: 11 }); g.dot(s.p, s.q, { color: C.zhu, r: 8 });
    },
    read: function (s) { var x = 6400 - 400 * s.p - 200 * s.q, y = 5600 - 200 * s.p - 400 * s.q, R = s.p * x + s.q * y, a = 6400 - 800 * s.p - 400 * s.q, b = 5600 - 400 * s.p - 800 * s.q; if (x < 0 || y < 0) return '這組價格太高，算出來的需求量變成負的，實際上不會這樣定價。'; return '沙朗絞肉賣 ' + n(x, 0) + ' 磅、牛絞肉賣 ' + n(y, 0) + ' 磅，收益 R = $' + n(R, 0) + '。<br>兩個方向的坡度 R<sub>p</sub> = ' + n(a, 0) + '，R<sub>q</sub> = ' + n(b, 0) + (Math.abs(a) < 1 && Math.abs(b) < 1 ? '，都是 0，<b>這裡就是山頂</b>。' : '。'); }
  });
  var box = function (c, x, y, z, u, ox, oy, lab, plain) {
    var kx = 0.62 * Math.cos(0.62), ky = 0.62 * Math.sin(0.62), P = function (a, b, h) { return [ox + (a + b * kx) * u, oy - (h + b * ky) * u]; }, face = function (pts, col, op, w) { c.mk('path', { d: 'M' + pts.map(function (q) { return P(q[0], q[1], q[2]).map(function (v) { return v.toFixed(1); }).join(','); }).join('L') + 'Z', fill: col, 'fill-opacity': op, stroke: C.ink, 'stroke-width': w || 1.6, 'stroke-linejoin': 'round' }); };
    var q = plain ? ['#CFC6AE', '#E4DFCE', '#B8AD92'] : [C.ochre, C.qing, C.zhu];
    face([[0, 0, 0], [x, 0, 0], [x, y, 0], [0, y, 0]], q[0], 0.55); face([[0, y, 0], [x, y, 0], [x, y, z], [0, y, z]], q[1], 0.32); face([[0, 0, 0], [0, y, 0], [0, y, z], [0, 0, z]], q[2], 0.38); face([[x / 2, 0, 0], [x / 2, y, 0], [x / 2, y, z], [x / 2, 0, z]], q[2], 0.55); face([[x, 0, 0], [x, y, 0], [x, y, z], [x, 0, z]], q[2], 0.38); face([[0, 0, 0], [x, 0, 0], [x, 0, z], [0, 0, z]], q[1], 0.2);
    var a = P(x / 2, 0, 0), b = P(x, y / 2, 0), d = P(0, 0, z / 2); c.text(a[0], a[1] + 23, lab[0], { size: 18 }); c.text(b[0] + 14, b[1] + 13, lab[1], { size: 18, anchor: 'start' }); c.text(d[0] - 10, d[1] + 5, lab[2], { size: 18, anchor: 'end' });
  };
  F.def('stmtbox', { alt: '開口盒子，中間有一片隔板，長 x 寬 y 高 z', h: function (w) { return w * 0.6; }, draw: function (c) { var u = Math.min(c.w / 10.5, c.h / 6.2); box(c, 6, 4, 2.6, u, (c.w - 8 * u) / 2, c.h - 34, ['x', 'y', 'z'], true); } });
  F.def('box35', {
    title: '體積固定 48，怎麼做最省材料？', hint: '改變底部的長 x 和寬 y，高度 z 會自動變成 48/(xy)，體積一直是 48。找找看用料最少的樣子。', alt: '可調整尺寸的開口盒子',
    ctl: [{ id: 'x', label: '長 <i class="en">x</i>', min: 2, max: 12, step: 0.25, value: 10 }, { id: 'y', label: '寬 <i class="en">y</i>', min: 2, max: 10, step: 0.25, value: 7 }],
    h: function (w, nr) { return nr ? w * 0.8 : Math.min(400, w * 0.46); },
    draw: function (c, s) { var z = 48 / (s.x * s.y), W = s.x + s.y * 0.505, H = z + s.y * 0.36, u = Math.min((c.w - (c.narrow ? 112 : 190)) / Math.max(W, 9), (c.h - 60) / Math.max(H, 5.2)); box(c, s.x, s.y, z, u, Math.max(78, (c.w - W * u) / 2), c.h - 36 - Math.max(0, (c.h - 60 - H * u) / 2), ['x = ' + num(s.x), 'y = ' + num(s.y), 'z = ' + num(z)]); },
    read: function (s) { var z = 48 / (s.x * s.y), a = s.x * s.y, b = 2 * s.x * z, d = 3 * s.y * z, S = a + b + d; return key(C.ochre) + '底 xy = ' + n(a) + '　' + key(C.qing) + '前後兩片 2xz = ' + n(b) + '　' + key(C.zhu) + '左右加隔板三片 3yz = ' + n(d) + '<br>總用料 S = ' + n(S) + ' 平方英寸。' + (S < 72.005 ? '<b>這就是最省的樣子。</b>' : '最少可以做到 72，還多用了 ' + n(S - 72) + '。'); }
  });

  /* ===== 8.5 ===== */
  F.def('trail0', {
    title: '只能沿著步道走，最高點在哪裡？', hint: '彎線是等高線（xy 的值一樣），紅線是規定要走的步道 x + y = 10。拖動 x 沿著步道走。', alt: 'xy 的等高線與直線 x + y = 10',
    ctl: [{ id: 'x', label: '<i class="en">x</i>', min: 0.5, max: 9.5, step: 0.1, value: 2.5, fmt: f1 }],
    drag: function (px, py, c, s) { s.x = c.plots[0].ix(px); },
    h: function (w, nr) { return nr ? w * 0.95 : Math.min(420, w * 0.55); },
    draw: function (c, s) {
      var p = c.plot({ x: [0, 11.4], y: [0, 11.4], xt: [5, 10], yt: [5, 10], xl: 'x', yl: 'y', grid: false }), y = 10 - s.x, v = s.x * y;
      [9, 16, 25, 36, 49].forEach(function (k) { p.fn(function (x) { return k / x; }, { a: k / 11.4, color: k === 25 ? C.lu : C.soft, w: k === 25 ? 2.6 : 1.2, n: 240 }); p.text(sq(k) * 1.42, sq(k) / 1.42, String(k), { size: 14, color: k === 25 ? C.lu : C.soft }); });
      p.line([[0, 10], [10, 0]], { color: C.zhu, w: 3 }); p.text(0.55, 1.1, 'x + y = 10', { color: C.zhu, anchor: 'start' }); p.dot(s.x, y, { color: C.zhu, r: 8 }); p.text(s.x, y, 'x\u200By = ' + num(v), { dx: 12, dy: -12, anchor: 'start', bold: true });
    },
    read: function (s) { var v = s.x * (10 - s.x); return '走到 (' + n(s.x, 1) + ', ' + n(10 - s.x, 1) + ')，xy = ' + n(v) + '。' + (v > 24.995 ? '<b>最高點。這裡步道剛好貼著（切到）等高線 25，不會再穿過去。</b>' : '步道還在穿過等高線，表示往其中一邊走還能更高。'); }
  });
  F.def('weston', {
    title: '每天只能印 400 本，怎麼分配賺最多？', hint: '第一張圖的紅線是 x + y = 400，彎線是利潤的等高線。拖動 x，第二張圖是沿著紅線走的利潤。', alt: '利潤等高線與總量 400 本的限制線',
    ctl: [{ id: 'x', label: '精裝版 <i class="en">x</i>', min: 0, max: 400, step: 5, value: 120, fmt: f0 }],
    drag: function (px, py, c, s) { s.x = c.plots[(c.narrow ? py > c.h / 2 : px > c.w / 2) ? 1 : 0].ix(px); },
    h: function (w, nr) { return nr ? w * 1.62 : Math.min(400, w * 0.48); },
    draw: function (c, s) {
      var r = c.two(), P = function (x, y) { return -0.005 * x * x - 0.003 * y * y - 0.002 * x * y + 14 * x + 12 * y - 200; }, cx = 30 / 0.028, cy = 7000 - 5 * cx, top = P(cx, cy), a = c.plot({ rect: r[0], x: [0, 440], y: [0, 440], xt: [100, 200, 300, 400], yt: [100, 200, 300, 400], xl: 'x', yl: 'y', grid: false, pad: { l: 42 } });
      [1000, 2000, 3000, 4000, 4660, 5300, 6000].forEach(function (k) { a.ring(cx, cy, -0.005, -0.002, -0.003, top - k, { color: k === 4660 ? C.lu : C.soft, w: k === 4660 ? 2.8 : 1.2 }); });
      a.line([[0, 400], [400, 0]], { color: C.zhu, w: 3 }); a.dot(s.x, 400 - s.x, { color: C.zhu, r: 7.5 }); a.text(95, 305, 'x + y = 400', { color: C.zhu, anchor: 'start', dx: 14, dy: -6 }); a.text(330, 88, '4660', { size: 15, color: C.lu, anchor: 'start', dx: 6, dy: -4 });
      var g = c.plot({ rect: r[1], x: [0, 430], y: [4080, 4710], xt: [100, 200, 300, 400], yt: [4200, 4400, 4600], xl: 'x', yl: '利潤 P', pad: { l: 50 } }), h = function (x) { return P(x, 400 - x); }; g.fn(h, { b: 400, color: C.qing, w: 2.8 }); g.line([[300, 4080], [300, 4660]], { color: C.lu, w: 1.4, dash: '4 4' }); g.dot(s.x, h(s.x), { color: C.zhu, r: 7 });
    },
    read: function (s) { var x = s.x, y = 400 - x, P = -0.005 * x * x - 0.003 * y * y - 0.002 * x * y + 14 * x + 12 * y - 200; return '精裝 ' + n(x, 0) + ' 本、一般 ' + n(y, 0) + ' 本，每天利潤 $' + n(P, 0) + '。' + (x === 300 ? '<b>最多就是這裡，紅線剛好貼著等高線 4660。</b>' : '跟最好的 $4660 比，少賺 $' + n(4660 - P, 0) + '。'); }
  });

  /* ===== 8.6 ===== */
  F.def('tri45', {
    title: '切的方向選對，才積得出來', hint: '先選切的方向，再拖動位置。第二張圖是那一刀切下來的那一片，裡面那一層積分就是在算它的面積。', alt: '三角形區域的兩種切法，和切下來的那一片',
    ctl: [{ id: 'm', type: 'seg', label: '切的方向', value: 'dy', options: [['dy', '先 dy（直著切）'], ['dx', '先 dx（橫著切）']] }, { id: 't', label: '切在', min: 0.02, max: 0.98, step: 0.02, value: 0.6 }],
    drag: function (px, py, c, s) { if (c.narrow ? py > c.h / 2 : px > c.w / 2) return false; s.t = s.m === 'dy' ? c.plots[0].ix(px) : c.plots[0].iy(py); },
    h: function (w, nr) { return nr ? w * 1.5 : Math.min(360, w * 0.45); },
    draw: function (c, s) {
      var r = c.two(), V = s.m === 'dy', t = s.t, a = c.plot({ rect: r[0], x: [-0.08, 1.22], y: [-0.1, 1.2], xt: [[1, '1']], yt: [[1, '1']], xl: 'x', yl: 'y', grid: false });
      a.poly([[0, 0], [1, 0], [1, 1]], { fill: C.ochre, op: 0.25, color: C.ink }); a.text(0.42, 0.55, 'y = x', { anchor: 'end', dx: -4 }); a.text(1, 0.32, 'x = 1', { anchor: 'start', dx: 8 });
      var q = V ? [[t, 0], [t, t]] : [[t, t], [1, t]]; a.line(q, { color: C.zhu, w: 6 }); a.dot(q[0][0], q[0][1], { r: 4.5 }); a.dot(q[1][0], q[1][1], { r: 4.5 });
      var g = c.plot({ rect: r[1], x: [-0.08, 1.22], y: [-0.1, 1.2], xt: V ? [[t, 'x']] : [[t, 'y'], [1, '1']], yt: [[1, '1']], xl: V ? 'y' : 'x', yl: '高度', grid: false }), e = function (x) { return exp(-x * x); };
      if (V) { g.poly([[0, 0], [t, 0], [t, e(t)], [0, e(t)]], { fill: C.zhu, op: 0.3, color: C.zhu }); g.text(t / 2, e(t), '高 e^{−x^2}'.replace('^2', '²'), { dy: -10, color: C.zhu, anchor: t < 0.4 ? 'start' : 'middle' }); }
      else { g.area(e, zero, t, 1, { color: C.zhu, op: 0.3 }); g.fn(e, { a: 0, b: 1.15, color: C.zhu }); }
    },
    read: function (s) { var t = s.t, e = exp(-t * t); return s.m === 'dy' ? '沿著 y 走，高度 e<sup>−x²</sup> 一直是 ' + n(e, 3) + '，切下來的那一片是<b>長方形</b>：寬 x = ' + n(t) + '，面積 = x·e<sup>−x²</sup> = ' + n(t * e, 3) + '。這個寫得出來。' : '沿著 x 走，高度一路在變，上面的邊是<b>彎的</b>，要算 ∫e<sup>−x²</sup> dx。沒有一個寫得出來的函數，微分之後會變成它，所以這個方向走不通。'; }
  });
  F.def('avg', {
    title: '平均值：把山剷平之後的高度', hint: '拖動「剷平」。體積不變，推成一塊平的，那個高度就是平均值。拖曳可以轉動。', alt: 'e^{-x²} 在三角形上的曲面與平均高度',
    ctl: [{ id: 't', label: '剷平', min: 0, max: 1, step: 0.01, value: 0, play: 3000, fmt: function (v) { return Math.round(v * 100) + '%'; } }],
    h: function (w, nr) { return nr ? w * 0.86 : Math.min(420, w * 0.52); }, az: 0.42, el: 0.5,
    draw: function (c, s) {
      var A = 1 - exp(-1), f = function (x) { return exp(-x * x) * (1 - s.t) + A * s.t; };
      var clip = function (q) { var r = [], i, a, b, da, db; for (i = 0; i < 4; i++) { a = q[i]; b = q[(i + 1) % 4]; da = a[0] - a[1]; db = b[0] - b[1]; if (da >= -1e-9) r.push(a); if ((da > 1e-9 && db < -1e-9) || (da < -1e-9 && db > 1e-9)) { var k = da / (da - db); r.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } } return r; };
      c.surface({ rect: { x: 0, y: 0, w: c.w, h: c.h }, f: function (x) { return f(x); }, x: [0, 1], y: [0, 1], z: [0, 1.12], n: 20, tall: 0.95, cy: 0.5, wide: 3.55, mask: clip, over: function (p, g) {
        var wall = function (a, b) { var pts = [], i; for (i = 0; i <= 30; i++) { var x = a[0] + (b[0] - a[0]) * i / 30, y = a[1] + (b[1] - a[1]) * i / 30; pts.push([x, y, f(x)]); } p.face(pts.concat([[b[0], b[1], 0], [a[0], a[1], 0]]), 'rgba(184,119,8,.34)', '#8A5C2B'); };
        p.curve(function (t) { return [0, t, 0]; }, 0, 1.08, C.ink, 1.8); wall([0, 0], [1, 0]); wall([1, 0], [1, 1]); p.curve(function (t) { return [t, 0, 0]; }, 0, 1.08, C.ink, 1.8); p.label(1.08, 0, 0, 'x', C.ink, 13, 8); p.label(0, 1.08, 0, 'y', C.ink, -10, 0);
      } });
    },
    read: function () { return '體積 ½(1 − e⁻¹) = ' + n((1 - exp(-1)) / 2, 3) + '，底面積 ½，相除得到平均高度 1 − 1/e = ' + n(1 - exp(-1), 3) + '。'; }
  });
})();
