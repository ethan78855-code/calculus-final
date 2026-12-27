// 把 src/content 裡的內容套上版型，產生網站的每一頁。用法：node src/build.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page, plaqueChars } from './shell.mjs';
import * as T from './parts.mjs';
import basics from './content/basics.mjs';
import s62 from './content/s62.mjs';
import s65 from './content/s65.mjs';
import s66 from './content/s66.mjs';
import s67 from './content/s67.mjs';
import s71 from './content/s71.mjs';
import s74 from './content/s74.mjs';
import s83 from './content/s83.mjs';
import s85 from './content/s85.mjs';
import s86 from './content/s86.mjs';
import sheet from './content/sheet.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const secs = [s62, s65, s66, s67, s71, s74, s83, s85, s86];
let n = 0;
for (const s of secs) for (const p of s.problems) { p.no = ++n; p.slug = s.slug; p.sec = s.sec; }
const probs = secs.flatMap(s => s.problems);
const ctx = { secs, probs, basics };
const order = [basics, ...secs, { slug: 'sheet', short: '考前一頁' }, { slug: 'exam', short: '抽七題' }];

const write = (name, html) => { writeFileSync(join(root, name), html); };
write('index.html', page({ slug: 'index', title: '微積大典｜微積分期末考 15 題，從頭講到會寫', desc: '微積分期末考指定的 15 題：從最基本的觀念講起，一步一步白話解題，附考卷上該怎麼寫。', body: T.home(ctx), ctx }));
write('basics.html', page({ slug: 'basics', title: '從頭講起｜微積大典', desc: basics.lead0, body: T.chapter(basics, ctx, order), ctx }));
for (const s of secs) write(s.slug + '.html', page({ slug: s.slug, title: `${s.sec} ${s.zh}｜微積大典`, desc: s.lead0, body: T.chapter(s, ctx, order), ctx }));
write('sheet.html', page({ slug: 'sheet', title: '考前一頁｜微積大典', desc: '公式、判斷流程，和 15 題考卷上的標準寫法。', body: T.sheet(sheet, ctx, order), ctx }));
write('exam.html', page({ slug: 'exam', title: '抽七題｜微積大典', desc: '從 15 題隨機抽 7 題，自己寫一遍再對答案。', body: T.exam(ctx, order), ctx }));
write('404.html', page({ slug: '404', title: '找不到這一頁｜微積大典', desc: '找不到這一頁', body: T.lost(), ctx, abs: true }));
console.log(`built ${secs.length + 5} pages, ${probs.length} problems; plaque chars: ${plaqueChars}`);
