// 產生建築構件的 SVG（屋簷、椽頭、斗拱、彩畫額枋、菱花隔心、匾額、欄杆、須彌座、雲紋、遠處的殿宇）。
// 全部是自己畫的幾何圖形，沒有使用任何照片。
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', 'assets', 'ornament');
mkdirSync(out, { recursive: true });

const C = {
  tile: '#C27C28', tileHi: '#F0BF66', tileLo: '#6E3A10', tileMid: '#A5641C',
  blue: '#1D3E74', blueMid: '#4470AE', blueHi: '#A9C4DF',
  green: '#1A5D4E', greenMid: '#3E8D78', greenHi: '#ABD3C2',
  red: '#8A2019', redHi: '#B8392A', redLo: '#4A0F0C',
  gold: '#CFA055', goldHi: '#F3D79A', goldLo: '#85592A', line: '#E9E4D2', dark: '#170706'
};
const r2 = n => Math.round(n * 100) / 100;
const svg = (w, h, body, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${extra}>${body}</svg>`;
const save = (name, s) => writeFileSync(join(out, name), s.replace(/\n\s*/g, ''));

/* ---------- 屋簷：筒瓦、瓦當、滴水 ---------- */
{
  const P = 48, H = 70;
  const petals = Array.from({ length: 8 }, (_, i) =>
    `<ellipse cx="0" cy="-4.6" rx="1.7" ry="3" transform="rotate(${i * 45})"/>`).join('');
  const pan = `
    <rect x="-17" y="0" width="34" height="38" fill="url(#pan)"/>
    ${[4, 13, 22, 31].map(y => `<path d="M-17,${y} Q0,${y + 9} 17,${y}" fill="none" stroke="${C.tileLo}" stroke-width="1.6"/><path d="M-15,${y + 2} Q0,${y + 10.5} 15,${y + 2}" fill="none" stroke="${C.tileHi}" stroke-opacity=".28" stroke-width="1"/>`).join('')}
    <path d="M-16,33 Q0,41 16,33 L16,40 C14,49 6,49 3,54 Q1,57 0,62 Q-1,57 -3,54 C-6,49 -14,49 -16,40 Z" fill="url(#drip)" stroke="${C.tileLo}" stroke-width="1.4"/>
    <path d="M-12.5,39.5 Q0,45.5 12.5,39.5 C10.5,46 4,46.5 0,54 C-4,46.5 -10.5,46 -12.5,39.5 Z" fill="none" stroke="${C.tileHi}" stroke-width="1"/>
    <path d="M-5,45 q2.5,-2.6 5,0 q2.5,2.6 5,0" fill="none" stroke="${C.tileHi}" stroke-width="1"/>`;
  const barrel = `
    <rect x="-9.5" y="0" width="19" height="42" fill="url(#bar)"/>
    ${[15, 33].map(y => `<path d="M-9.5,${y} Q0,${y + 5} 9.5,${y}" fill="none" stroke="${C.tileLo}" stroke-width="1.5"/>`).join('')}
    <circle cx="0" cy="42" r="12.2" fill="url(#disc)" stroke="${C.tileLo}" stroke-width="1.5"/>
    <circle cx="0" cy="42" r="9.2" fill="none" stroke="${C.tileHi}" stroke-width="1.1"/>
    <g transform="translate(0,42)" fill="${C.tileHi}">${petals}<circle r="1.9" fill="${C.goldHi}"/></g>`;
  save('eave.svg', svg(P, H, `
    <defs>
      <linearGradient id="bar"><stop offset="0" stop-color="${C.tileLo}"/><stop offset=".38" stop-color="${C.tileHi}"/><stop offset=".62" stop-color="${C.tile}"/><stop offset="1" stop-color="${C.tileLo}"/></linearGradient>
      <linearGradient id="pan" x2="0" y2="1"><stop offset="0" stop-color="#7C4416"/><stop offset="1" stop-color="#A2631F"/></linearGradient>
      <linearGradient id="drip" x2="0" y2="1"><stop offset="0" stop-color="${C.tile}"/><stop offset="1" stop-color="#8F5418"/></linearGradient>
      <radialGradient id="disc" cx=".4" cy=".35"><stop offset="0" stop-color="#D9953B"/><stop offset="1" stop-color="#8F5418"/></radialGradient>
      <linearGradient id="sh" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    </defs>
    <rect y="38" width="${P}" height="32" fill="url(#sh)"/>
    <g transform="translate(0,0)">${pan}</g><g transform="translate(${P},0)">${pan}</g>
    <g transform="translate(24,0)">${barrel}</g>`));
}

/* ---------- 椽頭：方形飛椽、圓形檐椽 ---------- */
{
  const P = 48, H = 46;
  const sq = x => `<g transform="translate(${x},4)">
    <rect x="-8" y="0" width="16" height="14" fill="${C.green}" stroke="${C.gold}" stroke-width="1.6"/>
    <path d="M0,2.6 L4.6,7 L0,11.4 L-4.6,7 Z" fill="none" stroke="${C.goldHi}" stroke-width="1.3"/><circle cy="7" r="1.5" fill="${C.goldHi}"/></g>`;
  const rd = x => `<g transform="translate(${x},33)">
    <circle r="9" fill="${C.blue}" stroke="${C.dark}" stroke-width="1"/><circle r="7.2" fill="${C.blueHi}"/><circle r="5.8" fill="${C.line}"/>
    <circle r="4.6" fill="${C.green}"/><circle r="2" fill="${C.goldHi}"/></g>`;
  save('rafters.svg', svg(P, H, `
    <rect width="${P}" height="${H}" fill="#2B0A08"/><rect width="${P}" height="4" fill="${C.red}"/><rect y="19" width="${P}" height="4.5" fill="${C.red}"/>
    ${sq(12)}${sq(36)}${rd(0)}${rd(24)}${rd(48)}`));
}

/* ---------- 斗拱（正立面，青綠互換） ---------- */
{
  const W = 104, H = 74;
  const block = (x, y, w, h, f, hi) => `<path transform="translate(${x},${y})" d="M${-w / 2},0 H${w / 2} V${h * .52} Q${w * .42},${h * .9} ${w * .32},${h} H${-w * .32} Q${-w * .42},${h * .9} ${-w / 2},${h * .52} Z" fill="${f}" stroke="${hi}" stroke-width="1.5" stroke-linejoin="round"/>`;
  const arm = (x, y, L, h, f, hi) => `<g transform="translate(${x},${y})"><path d="M${-L / 2},0 H${L / 2} V${h * .3} Q${L / 2 - 1},${h * .95} ${L / 2 - h * 1.3},${h} H${-(L / 2 - h * 1.3)} Q${-L / 2 + 1},${h * .95} ${-L / 2},${h * .3} Z" fill="${f}" stroke="${hi}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${-L / 2 + 6},${h * .42} H${L / 2 - 6}" stroke="${hi}" stroke-opacity=".7" stroke-width="1"/></g>`;
  const set = (cx, a, b, ah, bh) => `
    ${block(cx, 60, 27, 14, a, ah)}
    ${arm(cx, 47, 52, 13, b, bh)}
    ${[-20, 0, 20].map(d => block(cx + d, 37.5, 14, 9.5, a, ah)).join('')}
    ${arm(cx, 24.5, 84, 13, b, bh)}
    ${[-34, 0, 34].map(d => block(cx + d, 15, 14, 9.5, a, ah)).join('')}
    <path d="M${cx - 6},24 h12 v26 q-6,7 -12,0 Z" fill="${a}" stroke="${ah}" stroke-width="1.5"/>`;
  save('dougong.svg', svg(W * 2, H, `
    <rect width="${W * 2}" height="${H}" fill="#5B1411"/>
    ${[W, 0, W * 2].map(x => `<path d="M${x},${H - 6} C${x - 14},${H - 20} ${x - 6},${H - 30} ${x},${H - 46} C${x + 6},${H - 30} ${x + 14},${H - 20} ${x},${H - 6} Z" fill="none" stroke="${C.gold}" stroke-opacity=".5" stroke-width="1.6"/>`).join('')}
    <rect width="${W * 2}" height="13.5" fill="${C.blue}"/><path d="M0,3 H${W * 2} M0,10.5 H${W * 2}" stroke="${C.line}" stroke-width="1.3"/>
    ${set(W / 2, C.green, C.blue, C.greenHi, C.blueHi)}${set(W * 1.5, C.blue, C.green, C.blueHi, C.greenHi)}`));
}

/* ---------- 額枋彩畫：箍頭＋一整二破旋花 ---------- */
const whirl = (cx, cy, R) => {
  const ring = (n, rr, rad, f, m, hi, off = 0) => Array.from({ length: n }, (_, i) => {
    const t = (i + off) * 2 * Math.PI / n, x = cx + rr * Math.cos(t), y = cy + rr * Math.sin(t);
    const s = t + 0.55, x2 = cx + (rr + rad * .16) * Math.cos(t + .06), y2 = cy + (rr + rad * .16) * Math.sin(t + .06);
    return `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(rad)}" fill="${f}" stroke="${C.line}" stroke-width="1"/><circle cx="${r2(x2)}" cy="${r2(y2)}" r="${r2(rad * .6)}" fill="${m}"/><circle cx="${r2(x2)}" cy="${r2(y2)}" r="${r2(rad * .28)}" fill="${hi}"/>`;
  }).join('');
  return `<g>${ring(12, R * .8, R * .235, C.blue, C.blueMid, C.blueHi)}
    <circle cx="${cx}" cy="${cy}" r="${r2(R * .7)}" fill="${C.green}" stroke="${C.line}" stroke-width="1"/>
    ${ring(9, R * .5, R * .2, C.green, C.greenMid, C.greenHi, .4)}
    <circle cx="${cx}" cy="${cy}" r="${r2(R * .36)}" fill="${C.redHi}" stroke="${C.gold}" stroke-width="1.6"/>
    ${Array.from({ length: 6 }, (_, i) => `<ellipse cx="${cx}" cy="${r2(cy - R * .19)}" rx="${r2(R * .075)}" ry="${r2(R * .13)}" fill="${C.goldHi}" transform="rotate(${i * 60} ${cx} ${cy})"/>`).join('')}
    <circle cx="${cx}" cy="${cy}" r="${r2(R * .1)}" fill="${C.gold}"/></g>`;
};
{
  const H = 64, W = 268, m = H / 2;
  const chev = (x, d, col, w) => `<path d="M${x},-2 L${x + d},${m} L${x},${H + 2}" fill="none" stroke="${col}" stroke-width="${w}"/>`;
  const body = `
    <defs><clipPath id="c"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#c)">
    <rect width="${W}" height="${H}" fill="${C.green}"/>
    <rect width="46" height="${H}" fill="${C.blue}"/>
    <g fill="none" stroke-width="1.6"><path d="M7,0 V${H} M39,0 V${H}" stroke="${C.line}"/><path d="M10.5,0 V${H} M35.5,0 V${H}" stroke="${C.blueMid}" stroke-width="3"/></g>
    <path d="M23,${m - 15} l10,15 l-10,15 l-10,-15 Z" fill="${C.redHi}" stroke="${C.gold}" stroke-width="2"/><circle cx="23" cy="${m}" r="4" fill="${C.goldHi}"/>
    <rect x="46" width="7" height="${H}" fill="${C.gold}"/><rect x="53" width="3" height="${H}" fill="${C.dark}"/>
    ${whirl(104, m, 33)}${whirl(163, 0, 31)}${whirl(163, H, 31)}
    <path d="M${W + 4},-2 H222 L200,${m} L222,${H + 2} H${W + 4} Z" fill="${C.blue}"/>
    ${chev(218, -22, C.dark, 3)}${chev(222, -22, C.gold, 3.2)}${chev(228, -22, C.line, 1.8)}${chev(233, -22, C.blueMid, 4)}
    <path d="M0,1.5 H${W} M0,${H - 1.5} H${W}" stroke="${C.gold}" stroke-width="3"/><path d="M0,4.6 H${W} M0,${H - 4.6} H${W}" stroke="${C.dark}" stroke-width="1.2"/></g>`;
  save('beam-left.svg', svg(W, H, body));
  save('beam-right.svg', svg(W, H, `<g transform="translate(${W},0) scale(-1,1)">${body}</g>`));
  save('beam-mid.svg', svg(40, H, `<rect width="40" height="${H}" fill="${C.blue}"/><path d="M0,1.5 H40 M0,${H - 1.5} H40" stroke="${C.gold}" stroke-width="3"/><path d="M0,4.6 H40 M0,${H - 4.6} H40" stroke="${C.dark}" stroke-width="1.2"/>`));
}

/* ---------- 隔心：三交六椀菱花 ---------- */
{
  const a = 30, W = r2(a * Math.sqrt(3)), H = a;
  const pts = [[0, 0], [0, H], [W, 0], [W, H], [W / 2, H / 2], [W / 2, -H / 2], [W / 2, H * 1.5]];
  const rose = ([x, y]) => `<g transform="translate(${r2(x)},${r2(y)})">${Array.from({ length: 6 }, (_, i) => `<path d="M0,0 C4.6,-3.4 4.2,-9.4 0,-12.6 C-4.2,-9.4 -4.6,-3.4 0,0 Z" transform="rotate(${i * 60})" fill="#7A2A17" stroke="#3A100A" stroke-width=".8"/>`).join('')}<circle r="2.9" fill="${C.gold}" stroke="#5B3A12" stroke-width=".7"/><circle cx="-.8" cy="-.8" r="1" fill="${C.goldHi}"/></g>`;
  save('lattice.svg', svg(W, H, `
    <g stroke="#4A160D" stroke-width="3.6"><path d="M0,0 V${H} M${W / 2},0 V${H} M${W},0 V${H}"/><path d="M0,0 L${W},${H} M0,${H} L${W},0" /></g>
    <g stroke="#8A3420" stroke-width="1.3"><path d="M0,0 V${H} M${W / 2},0 V${H} M${W},0 V${H}"/><path d="M0,0 L${W},${H} M0,${H} L${W},0" /></g>
    ${pts.map(rose).join('')}`));
}

/* ---------- 匾額外框（中間留給文字） ---------- */
{
  const f = `fill="url(#r)" stroke="${C.gold}" stroke-width="3" stroke-linejoin="round"`;
  const inner = `fill="none" stroke="${C.goldHi}" stroke-width="1.2" stroke-opacity=".85"`;
  save('plaque.svg', svg(200, 300, `
    <defs><linearGradient id="r" x2="0" y2="1"><stop offset="0" stop-color="#A42C20"/><stop offset="1" stop-color="#6E1812"/></linearGradient>
    <linearGradient id="b" x2="0" y2="1"><stop offset="0" stop-color="#1B3A70"/><stop offset="1" stop-color="#244C8C"/></linearGradient></defs>
    <path ${f} d="M44,54 L22,33 C20,48 30,54 24,68 C15,82 27,92 22,106 C16,120 28,130 23,146 C16,160 28,170 22,184 C16,198 27,208 23,222 C18,238 28,246 22,268 L44,248 Z"/>
    <path ${f} d="M156,54 L178,33 C180,48 170,54 176,68 C185,82 173,92 178,106 C184,120 172,130 177,146 C184,160 172,170 178,184 C184,198 173,208 177,222 C182,238 172,246 178,268 L156,248 Z"/>
    <path ${f} d="M44,54 L24,34 C10,36 2,28 5,15 C16,22 24,12 34,16 C44,6 56,20 68,11 C80,3 90,15 100,6 C110,15 120,3 132,11 C144,20 156,6 166,16 C176,12 184,22 195,15 C198,28 190,36 176,34 L156,54 Z"/>
    <path ${f} d="M44,248 L22,270 C32,282 44,274 56,282 C70,291 86,279 100,289 C114,279 130,291 144,282 C156,274 168,282 178,270 L156,248 Z"/>
    <path ${inner} d="M30,30 C44,20 54,32 68,23 C80,16 90,26 100,19 C110,26 120,16 132,23 C146,32 156,20 170,30"/>
    <path ${inner} d="M32,268 C44,264 54,272 66,272 C80,278 90,270 100,276 C110,270 120,278 134,272 C146,272 156,264 168,268"/>
    <rect x="42" y="52" width="116" height="198" fill="url(#b)" stroke="${C.gold}" stroke-width="4"/>
    <rect x="48.5" y="58.5" width="103" height="185" fill="none" stroke="${C.gold}" stroke-width="1.2"/>`));
}

/* ---------- 漢白玉欄杆 ---------- */
{
  const W = 132, H = 92, s = '#F1EEE3', m = '#D3CFC1', d = '#9C9786', k = '#6B6758';
  save('balustrade.svg', svg(W, H, `
    <defs><linearGradient id="p"><stop offset="0" stop-color="${d}"/><stop offset=".35" stop-color="${s}"/><stop offset="1" stop-color="${d}"/></linearGradient>
    <linearGradient id="q" x2="0" y2="1"><stop offset="0" stop-color="${s}"/><stop offset="1" stop-color="${m}"/></linearGradient></defs>
    <g id="h">
      <rect x="0" y="26" width="${W}" height="9" rx="4" fill="url(#q)" stroke="${k}" stroke-width="1"/>
      ${[33, 66, 99].map(x => `<path d="M${x - 9},35 h18 q-1,6 -6,7 q4,3 5,9 h-16 q1,-6 5,-9 q-5,-1 -6,-7 Z" fill="${m}" stroke="${k}" stroke-width="1"/>`).join('')}
      <rect x="0" y="51" width="${W}" height="33" fill="url(#q)" stroke="${k}" stroke-width="1"/>
      <path d="M22,57 H110 q-5,5 0,10 q5,5 0,10 H22 q5,-5 0,-10 q-5,-5 0,-10 Z" fill="${m}" stroke="${d}" stroke-width="1.4"/>
      <path d="M44,67 q8,-9 16,0 q6,6 12,0 q8,-9 16,0" fill="none" stroke="${d}" stroke-width="1.6"/>
    </g>
    <g><rect x="-10" y="24" width="20" height="60" fill="url(#p)" stroke="${k}" stroke-width="1"/><rect x="${W - 10}" y="24" width="20" height="60" fill="url(#p)" stroke="${k}" stroke-width="1"/>
      ${[0, W].map(x => `<g transform="translate(${x},0)"><path d="M-9,24 q-3,-3 0,-6 q-4,-9 9,-17 q13,8 9,17 q3,3 0,6 Z" fill="url(#p)" stroke="${k}" stroke-width="1"/><path d="M-8.6,18 H8.6 M-6,12 q3,-4 6,0 q3,4 6,0" fill="none" stroke="${k}" stroke-width="1" stroke-opacity=".7"/></g>`).join('')}</g>
    <rect y="84" width="${W}" height="8" fill="${m}" stroke="${k}" stroke-width="1"/>`));
  // 須彌座：仰覆蓮瓣
  const P = 34, pet = (y, dir) => [0, P].map(x => `<path d="M${x},${y} m${-P / 2},0 q2,${dir * 15} ${P / 2},${dir * 17} q${P / 2 - 2},${-dir * 2} ${P / 2},${-dir * 17} Z" fill="url(#q)" stroke="${k}" stroke-width="1"/><path d="M${x},${y} m-9,0 q1,${dir * 9} 9,${dir * 11} q8,${-dir * 2} 9,${-dir * 11}" fill="none" stroke="${d}" stroke-width="1.2"/>`).join('');
  save('xumi.svg', svg(P, 92, `
    <defs><linearGradient id="q" x2="0" y2="1"><stop offset="0" stop-color="${s}"/><stop offset="1" stop-color="${m}"/></linearGradient></defs>
    <rect width="${P}" height="92" fill="${m}"/><rect width="${P}" height="13" fill="${s}" stroke="${k}" stroke-width="1"/>
    ${pet(14, 1)}<rect y="33" width="${P}" height="20" fill="${d}"/><path d="M4,43 q6,-8 13,0 q6,8 13,0" fill="none" stroke="${s}" stroke-width="1.6" stroke-opacity=".75"/>
    ${pet(72, -1)}<rect y="73" width="${P}" height="9" fill="${s}" stroke="${k}" stroke-width="1"/><rect y="82" width="${P}" height="10" fill="${d}"/>`));
}

/* ---------- 宮牆上的雲紋（極淡） ---------- */
{
  const W = 168, H = 132;
  const cloud = `<path d="M-34,8 q-12,0 -12,-10 q0,-10 11,-9 q-1,-13 12,-13 q8,0 11,7 q3,-10 14,-10 q13,0 12,14 q12,-3 15,7 q2,11 -10,12 M-24,-1 q0,-9 9,-8 q8,1 7,9 q-1,6 -7,5 M4,-3 q1,-10 11,-9 q9,1 8,10 q-1,7 -8,6 M-40,14 H34 q10,0 12,8 M-20,20 H18" fill="none" stroke="#D9A45A" stroke-width="2" stroke-linecap="round"/>`;
  save('cloud.svg', svg(W, H, `<g opacity=".11"><g transform="translate(48,38)">${cloud}</g><g transform="translate(${W - 34},${H - 26})">${cloud}</g><g transform="translate(-34,${H - 26})">${cloud}</g></g>`));
}

/* ---------- 遠處的殿宇：從廊下往外看的黃昏 ---------- */
{
  const W = 1600, H = 640;
  let uid = 0;
  // 一層屋頂：翹角、弧形屋面、正脊與鴟吻
  const roof = (cx, y, w, h, ridge, up = 9) => {
    const L = cx - w / 2, R = cx + w / 2, rl = cx - ridge / 2, rr = cx + ridge / 2, t = y - h, k = h * .16;
    return `M${r2(L)},${r2(y - up)} Q${r2(L + w * .07)},${r2(y + 1)} ${r2(L + w * .17)},${y} H${r2(R - w * .17)} Q${r2(R - w * .07)},${r2(y + 1)} ${r2(R)},${r2(y - up)} C${r2(R - w * .09)},${r2(y - up - h * .18)} ${r2(rr + (R - rr) * .28)},${r2(t + h * .42)} ${r2(rr)},${r2(t)} q${r2(k * .5)},${r2(-k * .9)} ${r2(-k * .2)},${r2(-k * 1.5)} q${r2(-k * .5)},${r2(-k * .3)} ${r2(-k * .8)},${r2(k * .2)} q${r2(k * .45)},${r2(k * .55)} ${r2(-k * .3)},${r2(k * .8)} H${r2(rl + k * 1.3)} q${r2(-k * .75)},${r2(-k * .25)} ${r2(-k * .3)},${r2(-k * .8)} q${r2(-k * .3)},${r2(-k * .5)} ${r2(-k * .8)},${r2(-k * .2)} q${r2(-k * .7)},${r2(k * .6)} ${r2(-k * .2)},${r2(k * 1.5)} C${r2(rl - (rl - L) * .28)},${r2(t + h * .42)} ${r2(L + w * .09)},${r2(y - up - h * .18)} ${r2(L)},${r2(y - up)} Z`;
  };
  const hall = (cx, base, w, tiers, o) => {
    let y = base, wd = w, k = 0; const parts = [];
    for (const [rh, wallH] of tiers) {
      const last = k === tiers.length - 1, wallW = wd * .8, top = y - wallH, id = 'r' + (++uid), ridge = wd * (last ? .46 : .8), up = 7 + w * .008;
      const d = roof(cx, top, wd, rh, ridge, up);
      let g = `<rect x="${r2(cx - wallW / 2)}" y="${r2(top - 3)}" width="${r2(wallW)}" height="${r2(wallH + 3)}" fill="${o.body}"/>`;
      if (o.light && k === 0) {
        const n = 9, bay = wallW / n, ops = [.4, .72, .6, .95, 1, .92, .62, .75, .42];
        g += Array.from({ length: n }, (_, i) => {
          const x = cx - wallW / 2 + bay * i, wx = x + bay * .17, ww = bay * .66, wy = top + wallH * .3, wh = wallH * .7;
          return `<rect x="${r2(wx)}" y="${r2(wy)}" width="${r2(ww)}" height="${r2(wh)}" fill="${o.light}" opacity="${ops[i]}"/>` +
            [1, 2, 3].map(j => `<path d="M${r2(wx + ww * j / 4)},${r2(wy)} V${r2(wy + wh)}" stroke="${o.body}" stroke-width="1.6"/>`).join('') +
            `<path d="M${r2(wx)},${r2(wy + wh * .66)} h${r2(ww)} M${r2(wx)},${r2(wy + wh * .3)} h${r2(ww)}" stroke="${o.body}" stroke-width="1.6"/>`;
        }).join('') + `<rect x="${r2(cx - wallW / 2)}" y="${r2(top)}" width="${r2(wallW)}" height="${r2(wallH * .2)}" fill="#1D3E62" opacity=".8"/><path d="M${r2(cx - wallW / 2)},${r2(top + wallH * .2)} h${r2(wallW)}" stroke="#CFA055" stroke-width="1.4" opacity=".8"/>`;
      }
      if (o.light && k > 0) g += `<rect x="${r2(cx - wallW / 2)}" y="${r2(top)}" width="${r2(wallW)}" height="${r2(wallH)}" fill="#1A4A48" opacity=".7"/>`;
      g += `<path d="${d}" fill="${o.fill}"/>`;
      if (o.rows) {
        const n = Math.round(wd / 13);
        g += `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})" stroke="${o.rows}" stroke-width="1.5" stroke-opacity=".34" fill="none">` +
          Array.from({ length: n + 1 }, (_, i) => { const t = i / n * 2 - 1, xb = cx + t * wd / 2, xt = cx + t * ridge / 2; return `<path d="M${r2(xt)},${r2(top - rh)} Q${r2(xt + (xb - xt) * .3)},${r2(top - rh * .42)} ${r2(xb)},${r2(top + 2)}"/>`; }).join('') + '</g>';
      }
      if (o.rim) g += `<path d="${d}" fill="none" stroke="${o.rim}" stroke-width="1.7" stroke-opacity=".85"/><path d="M${r2(cx - wd * .33)},${top} H${r2(cx + wd * .33)}" stroke="${o.rim}" stroke-width="3" stroke-dasharray="1.6 4" opacity=".8"/>`;
      parts.unshift(g); y = top - rh * .78; wd *= .8; k++;
    }
    return parts.join('');
  };
  const terrace = (cx, y, w) => [0, 1, 2].map(i => {
    const ww = w + i * 74, yy = y + i * 13;
    return `<rect x="${cx - ww / 2}" y="${yy}" width="${ww}" height="14" fill="${['#C9B99C', '#B09A7C', '#8E745B'][i]}"/><path d="M${cx - ww / 2},${yy + 1} h${ww}" stroke="#F4E3BE" stroke-width="1.6"/><path d="M${cx - ww / 2},${yy + 7} h${ww}" stroke="#4A2C1E" stroke-width="8" stroke-dasharray="1.4 11" opacity=".45"/>`;
  }).join('') + `<path d="M${cx - 34},${y} H${cx + 34} L${cx + 58},${y + 40} H${cx - 58} Z" fill="#D9C7A6"/>${[8, 16, 24, 32].map(d => `<path d="M${cx - 34 - d * .6},${y + d} H${cx + 34 + d * .6}" stroke="#8E745B" stroke-width="1.3"/>`).join('')}`;
  const body = `
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="#22090F"/><stop offset=".3" stop-color="#4E1218"/><stop offset=".56" stop-color="#96301F"/><stop offset=".76" stop-color="#D07637"/><stop offset=".92" stop-color="#EDB76C"/></linearGradient>
      <radialGradient id="sun"><stop offset="0" stop-color="#FFE9BC"/><stop offset=".6" stop-color="#FACF88"/><stop offset="1" stop-color="#F2AE60"/></radialGradient>
      <radialGradient id="halo"><stop offset="0" stop-color="#FFD48A" stop-opacity=".6"/><stop offset="1" stop-color="#FFB45E" stop-opacity="0"/></radialGradient>
      <linearGradient id="mist" x2="0" y2="1"><stop offset="0" stop-color="#F0B66C" stop-opacity="0"/><stop offset=".55" stop-color="#F0B66C" stop-opacity=".5"/><stop offset="1" stop-color="#F0B66C" stop-opacity="0"/></linearGradient>
      <linearGradient id="near" x2="0" y2="1"><stop offset="0" stop-color="#8A4418"/><stop offset="1" stop-color="#3C160C"/></linearGradient>
      <linearGradient id="ground" x2="0" y2="1"><stop offset="0" stop-color="#5A2A1A"/><stop offset="1" stop-color="#1B0807"/></linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#sky)"/>
    <circle cx="1056" cy="392" r="270" fill="url(#halo)"/><circle cx="1056" cy="392" r="60" fill="url(#sun)"/>
    <path d="M0,470 C120,436 220,452 330,424 C470,388 560,440 700,420 C860,398 980,440 1120,414 C1260,392 1420,430 1600,402 V640 H0 Z" fill="#B4552C" opacity=".55"/>
    <g>${hall(190, 530, 320, [[48, 44]], { fill: '#A24D2A', body: '#A9552F' })}${hall(1420, 532, 340, [[52, 44]], { fill: '#9C4524', body: '#A5502C' })}${hall(610, 520, 220, [[36, 44]], { fill: '#AC5430', body: '#B25C35' })}</g>
    <rect y="400" width="${W}" height="190" fill="url(#mist)"/>
    <g>${hall(372, 574, 330, [[56, 44]], { fill: '#7A2E19', body: '#5E1E14', rim: '#EBA658', rows: '#EBA658' })}${hall(1238, 574, 340, [[58, 44]], { fill: '#742A18', body: '#5E1E14', rim: '#EBA658', rows: '#EBA658' })}</g>
    <rect y="470" width="${W}" height="150" fill="url(#mist)" opacity=".75"/>
    <rect y="570" width="${W}" height="70" fill="url(#ground)"/>
    ${hall(800, 578, 640, [[78, 66], [106, 26]], { fill: 'url(#near)', body: '#4A1510', rim: '#F6BE6C', rows: '#F6BE6C', light: '#FFD27A' })}
    ${terrace(800, 578, 600)}
    ${[[1160, 286, 1], [1204, 268, .8], [1236, 292, .7], [1118, 262, .6]].map(([x, y, s]) => `<path transform="translate(${x},${y}) scale(${s})" d="M-16,0 Q-7,-9 0,0 Q7,-9 16,0 Q7,-5 0,3 Q-7,-5 -16,0 Z" fill="#2A0D0A"/>`).join('')}`;
  save('dusk.svg', svg(W, H, body, ' preserveAspectRatio="xMidYMax slice"'));
}
console.log('ornaments ok');
