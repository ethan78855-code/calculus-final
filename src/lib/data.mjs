// 全站的內容：從頭講起、九節十五題、考前一頁
import basics from '../content/basics.mjs';
import s62 from '../content/s62.mjs';
import s65 from '../content/s65.mjs';
import s66 from '../content/s66.mjs';
import s67 from '../content/s67.mjs';
import s71 from '../content/s71.mjs';
import s74 from '../content/s74.mjs';
import s83 from '../content/s83.mjs';
import s85 from '../content/s85.mjs';
import s86 from '../content/s86.mjs';
import sheet from '../content/sheet.mjs';

export { basics, sheet };
export const secs = [s62, s65, s66, s67, s71, s74, s83, s85, s86];
/* 一題一頁：6.2-48 → 6-2-48.html。no＝第幾題（1～15），也是紙山的第幾層 */
let n = 0;
for (const s of secs) for (const p of s.problems) { p.no = ++n; p.sec = s.sec; p.slug = p.id.replace('.', '-'); p.href = p.slug + '.html'; }
export const probs = secs.flatMap(s => s.problems);
export const secOf = p => secs.find(s => s.sec === p.sec);
export const CH = { 6: '第六章　積分', 7: '第七章　積分續篇', 8: '第八章　多變數' };
export const SITE = { source: '題目出自 Tan, <i lang="en">Applied Calculus</i> 第 10 版，題幹為重新改寫，數字與問法相同。' };

/* 讀的順序：從頭講起 → 十五題 → 考前一頁 → 抽七題 */
export const order = [
  { slug: 'basics', name: '從頭講起' },
  ...probs.map(p => ({ slug: p.slug, p })),
  { slug: 'sheet', name: '考前一頁' },
  { slug: 'exam', name: '抽七題' }
];
/* 上一頁／下一頁：turn('6-2-58') → { prev: {slug, href, name 或 p}, next: … }；最前面往回、最後面往後都是首頁 */
export const turn = slug => {
  const i = order.findIndex(o => o.slug === slug), home = { slug: 'index', name: '首頁', href: 'index.html' }, at = o => o ? { ...o, href: o.slug + '.html' } : home;
  return { prev: at(order[i - 1]), next: at(order[i + 1]) };
};
export const ctx = { secs, probs, secOf, basics, sheet, order, turn, CH, SITE };
