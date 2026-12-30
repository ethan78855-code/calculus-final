/* 圖的引擎。顏色用 window.FIG_THEME 換，字體用 window.FIG_FONT 換（每個外觀在 skin.mjs 設定） */
/* 互動圖引擎：SVG 座標圖（曲線、面積、直條、等高線）＋ canvas 立體曲面。
   每張圖在 figs.js 用 FIG.def(id, {...}) 定義，頁面上放 <figure data-fig="id">。 */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', defs = {}, uid = 0;
  var C = Object.assign({ ink: '#1D1815', soft: '#6B6154', grid: '#E3DCC9', axis: '#5A5046', zhu: '#B4281F', qing: '#2459A8', lu: '#1F8A6A', ochre: '#B87708', paper: '#FAF8F0' }, window.FIG_THEME || {});
  var mk = function (n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) if (a[k] != null) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  var h = function (t, c, p) { var e = document.createElement(t); if (c) e.className = c; if (p) p.appendChild(e); return e; };
  var num = function (v, d) { if (d == null) d = 2; var s = Math.abs(v).toFixed(d); if (+s >= 10000) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (v < 0 && +s.replace(/,/g, '') !== 0 ? '\u2212' : '') + s; };

  /* 小型算式排版：單一字母斜體，^{} 上標，_{} 下標 */
  function text(p, x, y, str, o) {
    o = o || {}; var size = o.size || 17;
    var t = mk('text', { x: x, y: y, 'text-anchor': o.anchor || 'middle', 'font-size': size, fill: o.color || C.ink, 'font-family': (window.FIG_FONT || '"EB Garamond","Noto Serif TC",serif'), 'font-weight': o.bold ? 600 : 500 }, p);
    var re = /([\^_])(?:\{([^}]*)\}|(.))|([A-Za-z]+)|([^\^_A-Za-z]+)/g, m, back = 0;
    var put = function (s, sz, dy, it) { s.split(/(\u221A)/).forEach(function (w, i) { if (!w) return; var q = mk('tspan', { 'font-size': sz, dy: dy && !i ? dy.toFixed(2) : null, 'font-style': it ? 'italic' : null, 'font-family': w === '\u221A' ? 'KaTeX_Main, serif' : null }, t); q.textContent = w; }); };
    var words = function (s, sz, dy) { (s.match(/[A-Za-z]+|[^A-Za-z]+/g) || []).forEach(function (w, i) { put(w, sz, i ? 0 : dy, /^[A-Za-z]$/.test(w)); }); };
    while ((m = re.exec(str))) {
      if (m[1]) { var d = m[1] === '^' ? -size * 0.36 : size * 0.2; words(m[2] != null ? m[2] : m[3], size * 0.72, back + d); back = -d; }
      else { put(m[4] || m[5], size, back, m[4] && m[4].length === 1); back = 0; }
    }
    /* 底色描邊要整串先畫，不然後一個字的描邊會蓋掉前一個字 */
    if (o.halo !== false) { var hl = t.cloneNode(true); hl.setAttribute('fill', 'none'); hl.setAttribute('stroke', o.halo || C.paper); hl.setAttribute('stroke-width', 4.5); hl.setAttribute('stroke-linejoin', 'round'); hl.setAttribute('aria-hidden', 'true'); p.insertBefore(hl, t); }
    return t;
  }

  function Plot(svg, r, o) {
    this.svg = svg; this.r = r; this.o = o;
    var p = this.p = Object.assign({ l: 36, r: 16, t: 18, b: 30 }, o.pad);
    this.x0 = o.x[0]; this.x1 = o.x[1]; this.y0 = o.y[0]; this.y1 = o.y[1];
    this.pw = r.w - p.l - p.r; this.ph = r.h - p.t - p.b;
    this.id = 'k' + (++uid);
    mk('rect', { x: r.x + p.l, y: r.y + p.t, width: Math.max(1, this.pw), height: Math.max(1, this.ph) }, mk('clipPath', { id: this.id }, svg));
    this.back = mk('g', {}, svg); this.g = mk('g', { 'clip-path': 'url(#' + this.id + ')' }, svg); this.top = mk('g', {}, svg);
    if (o.axes !== false) this.axes();
  }
  Plot.prototype = {
    X: function (v) { return this.r.x + this.p.l + (v - this.x0) / (this.x1 - this.x0) * this.pw; },
    Y: function (v) { return this.r.y + this.p.t + (this.y1 - v) / (this.y1 - this.y0) * this.ph; },
    ix: function (px) { return this.x0 + (px - this.r.x - this.p.l) / this.pw * (this.x1 - this.x0); },
    iy: function (py) { return this.y1 - (py - this.r.y - this.p.t) / this.ph * (this.y1 - this.y0); },
    axes: function () {
      var s = this, o = this.o, g = this.back, ax = Math.min(Math.max(0, this.y0), this.y1), ay = Math.min(Math.max(0, this.x0), this.x1);
      var L = this.X(this.x0), R = this.X(this.x1), T = this.Y(this.y1), B = this.Y(this.y0);
      (o.xt || []).forEach(function (t) { var v = t.length ? t[0] : t, l = t.length ? t[1] : num(t, t % 1 ? 1 : 0); if (o.grid !== false && v !== ay) mk('path', { d: 'M' + s.X(v) + ',' + T + 'V' + B, stroke: C.grid, 'stroke-width': 1 }, g); if (l !== '') text(s.top, s.X(v), s.Y(ax) + 18, l, { size: 15, color: C.soft }); });
      (o.yt || []).forEach(function (t) { var v = t.length ? t[0] : t, l = t.length ? t[1] : num(t, t % 1 ? 1 : 0); if (o.grid !== false && v !== ax) mk('path', { d: 'M' + L + ',' + s.Y(v) + 'H' + R, stroke: C.grid, 'stroke-width': 1 }, g); if (l !== '') text(s.top, s.X(ay) - 7, s.Y(v) + 5, l, { size: 15, color: C.soft, anchor: 'end' }); });
      mk('path', { d: 'M' + L + ',' + this.Y(ax) + 'H' + R + 'M' + this.X(ay) + ',' + B + 'V' + T, stroke: C.axis, 'stroke-width': 1.4, fill: 'none' }, g);
      if (o.xl) text(this.top, R + 1, this.Y(ax) - 8, o.xl, { size: 17, anchor: 'end', color: C.soft });
      if (o.yl) text(this.top, this.X(ay) + 8, T + 5, o.yl, { size: 17, anchor: 'start', color: C.soft });
    },
    path: function (pts) { var s = this, d = '', pen = false; pts.forEach(function (q) { if (!q || !isFinite(q[1]) || !isFinite(q[0])) { pen = false; return; } var y = Math.max(-4000, Math.min(4000, s.Y(q[1]))); d += (pen ? 'L' : 'M') + s.X(q[0]).toFixed(1) + ',' + y.toFixed(1); pen = true; }); return d; },
    sample: function (f, a, b, n) { n = n || 160; var r = []; for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n; r.push([x, f(x)]); } return r; },
    fn: function (f, o) { o = o || {}; var a = o.a == null ? this.x0 : o.a, b = o.b == null ? this.x1 : o.b; return mk('path', { d: this.path(this.sample(f, a, b, o.n)), fill: 'none', stroke: o.color || C.zhu, 'stroke-width': o.w || 2.4, 'stroke-dasharray': o.dash, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: o.op }, this.g); },
    line: function (pts, o) { o = o || {}; return mk('path', { d: this.path(pts), fill: o.fill || 'none', stroke: o.color || C.ink, 'stroke-width': o.w || 2, 'stroke-dasharray': o.dash, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: o.op }, o.top ? this.top : this.g); },
    area: function (f, g, a, b, o) { o = o || {}; if (b < a) { var t = a; a = b; b = t; } var up = this.sample(f, a, b, o.n || 90), dn = this.sample(g, a, b, o.n || 90).reverse(); return mk('path', { d: this.path(up.concat(dn)) + 'Z', fill: o.color || C.zhu, 'fill-opacity': o.op == null ? 0.2 : o.op, stroke: 'none' }, this.g); },
    poly: function (pts, o) { o = o || {}; return mk('path', { d: this.path(pts) + 'Z', fill: o.fill || C.zhu, 'fill-opacity': o.op == null ? 0.2 : o.op, stroke: o.color || 'none', 'stroke-width': o.w || 1.5, 'stroke-linejoin': 'round' }, this.g); },
    bar: function (x, w, y0, y1, o) { o = o || {}; var a = this.Y(Math.max(y0, y1)), b = this.Y(Math.min(y0, y1)); return mk('rect', { x: this.X(x - w / 2), y: a, width: Math.max(2, this.X(x + w / 2) - this.X(x - w / 2)), height: Math.max(0.5, b - a), fill: o.color || C.zhu, 'fill-opacity': o.op == null ? 0.75 : o.op, stroke: o.stroke || 'none' }, this.g); },
    dot: function (x, y, o) { o = o || {}; return mk('circle', { cx: this.X(x), cy: this.Y(y), r: o.r || 5.5, fill: o.color || C.ink, stroke: C.paper, 'stroke-width': 2 }, this.top); },
    text: function (x, y, s, o) { o = o || {}; return text(this.top, this.X(x) + (o.dx || 0), this.Y(y) + (o.dy || 0), s, o); },
    arrow: function (x1, y1, x2, y2, o) { o = o || {}; var a = [this.X(x1), this.Y(y1)], b = [this.X(x2), this.Y(y2)], t = Math.atan2(b[1] - a[1], b[0] - a[0]), k = o.head || 9; if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 3) return; mk('path', { d: 'M' + a + 'L' + b + 'M' + (b[0] - k * Math.cos(t - .45)) + ',' + (b[1] - k * Math.sin(t - .45)) + 'L' + b + 'L' + (b[0] - k * Math.cos(t + .45)) + ',' + (b[1] - k * Math.sin(t + .45)), fill: 'none', stroke: o.color || C.ink, 'stroke-width': o.w || 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, this.top); },
    /* 二次函數的等高線：f = f0 + a·dx² + b·dx·dy + c·dy²（開口向下） */
    ring: function (cx, cy, a, b, c, drop, o) { var pts = []; for (var i = 0; i <= 120; i++) { var t = i / 120 * 2 * Math.PI, u = Math.cos(t), v = Math.sin(t), r = Math.sqrt(drop / -(a * u * u + b * u * v + c * v * v)); pts.push([cx + r * u, cy + r * v]); } o = o || {}; return mk('path', { d: this.path(pts) + 'Z', fill: o.fill || 'none', stroke: o.color || C.soft, 'stroke-width': o.w || 1.2, opacity: o.op }, this.g); }
  };

  var mix = function (a, b, t) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * t; }); };
  var RAMP = [[222, 190, 122], [120, 172, 128], [46, 128, 112], [52, 104, 164], [28, 58, 112]];
  var ramp = function (t) { t = Math.max(0, Math.min(0.9999, t)) * (RAMP.length - 1); var i = Math.floor(t); return mix(RAMP[i], RAMP[i + 1], t - i); };

  /* 立體曲面：青綠山水的顏色，越高越青 */
  function surface(ctx, o) {
    var cv = ctx.canvas(o.rect), k = cv.k, g = cv.g, w = o.rect.w, hh = o.rect.h, n = o.n || 26;
    var az = o.az, el = o.el, S = Math.min(w / (o.wide || 2.95), hh / (1.62 + 0.9 * (o.tall || 1))), hz = 1.15 * (o.tall || 1);
    var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el), cx = w / 2, cy = hh * (o.cy || 0.52);
    var U = function (x) { return (x - o.x[0]) / (o.x[1] - o.x[0]) * 2 - 1; }, V = function (y) { return (y - o.y[0]) / (o.y[1] - o.y[0]) * 2 - 1; }, W = function (z) { return ((z - o.z[0]) / (o.z[1] - o.z[0]) - 0.5) * hz; };
    var P = function (x, y, z) { var u = U(x), v = V(y), q = W(z), X = u * ca - v * sa, Y = u * sa + v * ca; return [cx + X * S, cy - (q * ce + Y * se) * S, Y]; };
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, hh);
    /* 底盤 */
    var c4 = [[0, 0], [1, 0], [1, 1], [0, 1]].map(function (q) { return P(o.x[q[0]], o.y[q[1]], o.z[0]); });
    g.beginPath(); c4.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); g.fillStyle = '#EFE8D6'; g.fill(); g.strokeStyle = '#B8AD92'; g.lineWidth = 1; g.stroke();
    if (o.under) o.under(g, P);
    var qs = [], dx = (o.x[1] - o.x[0]) / n, dy = (o.y[1] - o.y[0]) / n;
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      var a = o.x[0] + i * dx, b = o.y[0] + j * dy, c = [[a, b], [a + dx, b], [a + dx, b + dy], [a, b + dy]];
      if (o.mask) { c = o.mask(c); if (!c || c.length < 3) continue; }
      var z = c.map(function (q) { return o.f(q[0], q[1]); }), p = c.map(function (q, m) { return P(q[0], q[1], z[m]); });
      var mz = z.reduce(function (s, v) { return s + v; }, 0) / z.length;
      var gx = (o.f(a + dx, b) - o.f(a, b)) / dx * (o.x[1] - o.x[0]) / (o.z[1] - o.z[0]) * hz / 2, gy = (o.f(a, b + dy) - o.f(a, b)) / dy * (o.y[1] - o.y[0]) / (o.z[1] - o.z[0]) * hz / 2;
      var L = Math.hypot(gx, gy, 1), nx = -gx / L, ny = -gy / L, nz = 1 / L, lx = -0.5 * ca - 0.35 * sa, ly = 0.5 * sa - 0.35 * ca;
      qs.push({ p: p, d: p.reduce(function (s, v) { return s + v[2]; }, 0) / p.length, t: (mz - o.z[0]) / (o.z[1] - o.z[0]), l: 0.72 + 0.42 * Math.max(0, nx * lx + ny * ly + nz * 0.79) });
    }
    qs.sort(function (a, b) { return b.d - a.d; });
    qs.forEach(function (q) { var col = ramp(q.t).map(function (v) { return Math.round(Math.min(255, v * q.l)); }); g.beginPath(); q.p.forEach(function (v, i) { g[i ? 'lineTo' : 'moveTo'](v[0], v[1]); }); g.closePath(); g.fillStyle = 'rgba(' + col + ',' + (o.op || 0.97) + ')'; g.fill(); g.strokeStyle = 'rgba(243,215,154,.34)'; g.lineWidth = 0.7; g.stroke(); });
    var pen = {
      P: P,
      /* 在靠近觀看者的兩條底邊畫出 x、y 的方向 */
      axes: function (colX, colY) {
        var z = o.z[0], x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], mid = P((x0 + x1) / 2, (y0 + y1) / 2, z);
        var ye = P(x0, y0, z)[2] + P(x1, y0, z)[2] < P(x0, y1, z)[2] + P(x1, y1, z)[2] ? y0 : y1, xe = P(x0, y0, z)[2] + P(x0, y1, z)[2] < P(x1, y0, z)[2] + P(x1, y1, z)[2] ? x0 : x1;
        var ar = function (a, b, s, col) {
          var p = P(a[0], a[1], z), q = P(b[0], b[1], z), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, t = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(mx - mid[0], my - mid[1]) || 1;
          g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.moveTo(q[0] - 11 * Math.cos(t - 0.42), q[1] - 11 * Math.sin(t - 0.42)); g.lineTo(q[0], q[1]); g.lineTo(q[0] - 11 * Math.cos(t + 0.42), q[1] - 11 * Math.sin(t + 0.42));
          g.strokeStyle = col || C.ink; g.lineWidth = 1.8; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
          g.font = 'italic 500 19px "EB Garamond","Noto Serif TC",serif'; g.textAlign = 'center'; g.fillStyle = col || C.ink; g.fillText(s, mx + (mx - mid[0]) / L * 19, my + (my - mid[1]) / L * 19 + 6);
        };
        ar([x0, ye], [x1, ye], 'x', colX); ar([xe, y0], [xe, y1], 'y', colY);
      },
      curve: function (fn, a, b, col, lw) { g.beginPath(); for (var i = 0; i <= 60; i++) { var q = fn(a + (b - a) * i / 60), s = P(q[0], q[1], q[2]); g[i ? 'lineTo' : 'moveTo'](s[0], s[1]); } g.strokeStyle = col; g.lineWidth = lw || 3; g.lineCap = 'round'; g.stroke(); },
      dot: function (x, y, z, col, r) { var s = P(x, y, z); g.beginPath(); g.arc(s[0], s[1], r || 6, 0, 7); g.fillStyle = col; g.fill(); g.lineWidth = 2; g.strokeStyle = '#FAF8F0'; g.stroke(); },
      face: function (pts, fill, stroke) { g.beginPath(); pts.forEach(function (q, i) { var s = P(q[0], q[1], q[2]); g[i ? 'lineTo' : 'moveTo'](s[0], s[1]); }); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1.4; g.stroke(); } },
      label: function (x, y, z, s, col, ox, oy) { var q = P(x, y, z); g.font = 'italic 500 18px "EB Garamond","Noto Serif TC",serif'; g.textAlign = 'center'; g.lineWidth = 4.5; g.lineJoin = 'round'; g.strokeStyle = '#FAF8F0'; g.strokeText(s, q[0] + (ox || 0), q[1] + (oy || 0)); g.fillStyle = col || C.ink; g.fillText(s, q[0] + (ox || 0), q[1] + (oy || 0)); }
    };
    if (o.over) o.over(pen, g);
  }

  function build(host) {
    var d = defs[host.dataset.fig]; if (!d || host.dataset.ok) return; host.dataset.ok = '1';
    var st = {}, outs = {}, ins = {}, playing = null, bare = host.classList.contains('bare');
    var nb = function (s) { return s.replace(/(\d) (?=[\u4e00-\u9fff])/g, '$1\u00a0').replace(/ ([=×−+]) /g, '\u00a0$1\u00a0'); };      // 「400 本」「x = 0」不拆成兩行
    var soft = function (s) { return window.softWords ? s.split(/(<[^>]*>|&\w+;)/).map(function (t, i) { return i % 2 ? t : window.softWords(t); }).join('') : s; };      // 只在詞和詞之間換行（words.js）
    if (window.softWords) host.classList.add('soft');
    if (d.title && !bare) h('figcaption', '', host).innerHTML = soft(nb(d.title));
    if (d.hint && !bare) h('p', 'hint', host).innerHTML = soft(nb(d.hint));
    var stage = h('div', 'stage', host), svg = mk('svg', { role: 'img', 'aria-label': d.alt || d.title || '' }, stage), cans = [], W = 0;
    if (d.drag2) stage.style.touchAction = 'none';
    var ctl = null, read = null;
    var ctx = {
      svg: svg, C: C, num: num, text: function (x, y, s, o) { return text(svg, x, y, s, o); }, mk: function (n, a) { return mk(n, a, svg); },
      plot: function (o) { var p = new Plot(svg, o.rect || { x: 0, y: 0, w: ctx.w, h: ctx.h }, o); ctx.plots.push(p); return p; },
      two: function (ra, gap) { gap = gap || 8; if (ctx.narrow) { var hh = (ctx.h - gap) / 2; return [{ x: 0, y: 0, w: ctx.w, h: hh }, { x: 0, y: hh + gap, w: ctx.w, h: hh }]; } var a = (ctx.w - gap) * (ra || 0.5); return [{ x: 0, y: 0, w: a, h: ctx.h }, { x: a + gap, y: 0, w: ctx.w - gap - a, h: ctx.h }]; },
      canvas: function (r) { var c = cans[ctx.ci]; if (!c) { c = { e: h('canvas', '', stage) }; cans.push(c); c.g = c.e.getContext('2d'); spin(c.e); } ctx.ci++; var k = Math.min(2.5, window.devicePixelRatio || 1), kw = Math.round(r.w * k), kh = Math.round(r.h * k); if (c.e.width !== kw || c.e.height !== kh) { c.e.width = kw; c.e.height = kh; } c.e.style.cssText = 'left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px'; c.k = k; return c; },
      surface: function (o) { surface(ctx, Object.assign({ az: st._az, el: st._el }, o)); }
    };
    var spin = function (e) {
      var p = null;
      e.addEventListener('pointerdown', function (v) { p = [v.clientX, v.clientY]; e.setPointerCapture(v.pointerId); e.style.cursor = 'grabbing'; });
      e.addEventListener('pointermove', function (v) { if (!p) return; st._az += (v.clientX - p[0]) * 0.009; st._el = Math.max(0.12, Math.min(1.35, st._el + (v.clientY - p[1]) * 0.007)); p = [v.clientX, v.clientY]; draw(); });
      var up = function () { p = null; e.style.cursor = 'grab'; }; e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up);
    };
    st._az = d.az == null ? -0.62 : d.az; st._el = d.el == null ? 0.5 : d.el;
    var draw = function () {
      var w = stage.clientWidth; if (!w) return;
      ctx.w = w; ctx.narrow = w < 600; ctx.h = Math.round(typeof d.h === 'function' ? d.h(w, ctx.narrow) : (d.h || (ctx.narrow ? w * 0.86 : Math.min(400, w * 0.5))));
      svg.setAttribute('viewBox', '0 0 ' + ctx.w + ' ' + ctx.h); svg.style.height = ctx.h + 'px'; while (svg.firstChild) svg.removeChild(svg.firstChild);
      ctx.plots = []; ctx.ci = 0; d.draw(ctx, st);
      if (read) read.innerHTML = soft(d.read(st, ctx));
    };
    var sync = function () { for (var k in ins) { if (ins[k].r) { ins[k].r.value = st[k]; outs[k].textContent = ins[k].c.fmt ? ins[k].c.fmt(st[k], st) : num(st[k], 2); } else ins[k].b.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === String(st[k]))); }); } };
    var stop = function () { if (playing) { cancelAnimationFrame(playing.f); playing.b.textContent = '播放'; playing = null; } };
    (d.ctl || []).forEach(function (c) {
      st[c.id] = c.value; if (bare) return; ctl = ctl || h('div', 'ctl', host);
      if (c.type === 'seg') { var s = h('div', 'segs', ctl); s.setAttribute('role', 'group'); s.setAttribute('aria-label', c.label || '選擇'); ins[c.id] = { b: c.options.map(function (o) { var b = h('button', '', s); b.type = 'button'; b.dataset.v = o[0]; b.textContent = o[1]; b.addEventListener('click', function () { st[c.id] = o[0]; if (c.set) c.set(st); sync(); draw(); }); return b; }) }; return; }
      var row = h('div', 'rng', ctl), lab = h('label', '', row), r = h('input', '', row), out = h('output', '', row), id = 'r' + (++uid);
      lab.innerHTML = c.label; lab.htmlFor = id; r.id = id; r.type = 'range'; r.min = c.min; r.max = c.max; r.step = c.step || 0.01; ins[c.id] = { r: r, c: c }; outs[c.id] = out;
      r.addEventListener('input', function () { stop(); st[c.id] = +r.value; if (c.set) c.set(st); sync(); draw(); });
      if (c.play) { var b = h('button', 'btn-line play', row); b.type = 'button'; b.textContent = '播放'; b.addEventListener('click', function () { if (playing) { stop(); return; } var t0 = null, T = c.play === true ? 4200 : c.play; playing = { b: b }; b.textContent = '停'; var run = function (t) { if (!playing) return; if (t0 == null) t0 = t; var u = Math.min(1, (t - t0) / T); st[c.id] = +(c.min + (c.max - c.min) * u).toFixed(4); if (c.step >= 1) st[c.id] = Math.round(st[c.id]); sync(); draw(); if (u < 1) playing.f = requestAnimationFrame(run); else stop(); }; playing.f = requestAnimationFrame(run); }); }
    });
    if (d.read && !bare) { read = h('div', 'read', host); read.setAttribute('aria-live', 'off'); }
    if (d.drag && !bare) {
      var on = false, go = function (e) { var b = svg.getBoundingClientRect(); stop(); if (d.drag(e.clientX - b.left, e.clientY - b.top, ctx, st) === false) return; (d.ctl || []).forEach(function (c) { if (c.type !== 'seg') { var q = c.step || 0.01; st[c.id] = +(Math.max(c.min, Math.min(c.max, Math.round(st[c.id] / q) * q))).toFixed(6); } }); sync(); draw(); };
      svg.style.cursor = 'pointer';
      /* 用手指往下滑是要捲動頁面，所以觸控要等到左右移動（或點一下）才算拖曳 */
      var from = null;
      svg.addEventListener('pointerdown', function (e) { on = true; from = e.pointerType === 'touch' && !d.drag2 ? [e.clientX, e.clientY] : null; svg.setPointerCapture(e.pointerId); if (!from) go(e); });
      svg.addEventListener('pointermove', function (e) { if (!on) return; if (from) { var mx = Math.abs(e.clientX - from[0]); if (mx < 6 || mx < Math.abs(e.clientY - from[1])) return; from = null; } go(e); });
      svg.addEventListener('pointerup', function (e) { if (on && from && Math.abs(e.clientY - from[1]) < 6) go(e); on = false; });
      svg.addEventListener('pointercancel', function () { on = false; });
    }
    sync(); draw();
    if (window.ResizeObserver) new ResizeObserver(function () { if (Math.abs(stage.clientWidth - W) > 1) { W = stage.clientWidth; draw(); } }).observe(stage); else addEventListener('resize', draw);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    host._fig = { st: st, draw: draw, sync: sync };
  }

  window.FIG = { def: function (id, d) { defs[id] = d; }, C: C, num: num, defs: defs, init: function () { Array.prototype.forEach.call(document.querySelectorAll('[data-fig]'), function (e) { try { build(e); } catch (err) { console.error('fig ' + e.dataset.fig, err); } }); } };
  document.addEventListener('DOMContentLoaded', function () { window.FIG.init(); });
})();
