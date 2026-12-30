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
import again from '../content/again.mjs';

export { basics, sheet };
export const secs = [s62, s65, s66, s67, s71, s74, s83, s85, s86];

/* 考 7 題：MUST 這 4 題一定考，PICK 這 4 題考其中 3 題，其他 7 題有空再看。
   要改哪幾題會考，只改這兩行：首頁、紙山的層數、上一頁下一頁、考前一頁、模擬考都照這裡排。 */
const MUST = ['6.6-42', '6.7-10', '7.1-26', '7.4-44'];
const PICK = ['8.3-25', '8.3-35', '8.5-18', '8.6-45'];

/* 一題一頁：6.2-48 → 6-2-48.html */
for (const s of secs) for (const p of s.problems) { p.sec = s.sec; p.slug = p.id.replace('.', '-'); p.href = p.slug + '.html'; p.again = again[p.id]; p.kind = MUST.includes(p.id) ? 'must' : PICK.includes(p.id) ? 'pick' : 'rest'; }
const of = kind => secs.flatMap(s => s.problems).filter(p => p.kind === kind);
export const groups = [
  { kind: 'must', name: '必考', list: of('must') },
  { kind: 'pick', name: '四題考三題', list: of('pick') },
  { kind: 'rest', name: '其他', list: of('rest') }
];
/* 讀的順序，也是紙山從山腳往上的順序：會考的 8 題在前面。no＝第幾題（1～15）＝第幾層 */
export const probs = groups.flatMap(g => g.list);
probs.forEach((p, i) => { p.no = i + 1; });
export const due = probs.filter(p => p.kind !== 'rest');
export const secOf = p => secs.find(s => s.sec === p.sec);
export const SITE = { source: '題目出自 Tan, <i lang="en">Applied Calculus</i> 第 10 版，題幹為重新改寫，數字與問法相同。' };

/* 上一頁、下一頁：從頭講起 → 會考的 8 題 → 考前一頁 → 模擬考；其他 7 題自己排一串 */
const at = p => ({ slug: p.slug, p });
export const order = [
  [{ slug: 'basics', name: '從頭講起' }, ...due.map(at), { slug: 'sheet', name: '考前一頁' }, { slug: 'exam', name: '模擬考' }],
  of('rest').map(at)
];
/* turn('6-7-10') → { prev: {slug, href, name 或 p}, next: … }；每一串最前面往回、最後面往後都是首頁 */
export const turn = slug => {
  const line = order.find(l => l.some(o => o.slug === slug)), i = line.findIndex(o => o.slug === slug), home = { slug: 'index', name: '首頁', href: 'index.html' }, to = o => o ? { ...o, href: o.slug + '.html' } : home;
  return { prev: to(line[i - 1]), next: to(line[i + 1]) };
};
export const ctx = { secs, groups, probs, due, secOf, basics, sheet, turn, SITE };
