// 產生整個網站：node src/build.mjs
// 內容在 src/content，版型在 src/theme.mjs，樣式、程式、圖在 assets/（改了樣式或程式也要重跑，檔名後面的版本碼才會換）。
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page, moved } from './lib/page.mjs';
import { ctx } from './lib/data.mjs';
import theme from './theme.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), T = '微積分期末考 15 題';
const out = (slug, o) => writeFileSync(join(root, slug + '.html'), page(theme, { cls: 'p-' + slug, ...o }));

out('index', { title: `${T}，從頭講到會寫`, desc: '微積分期末考指定的 15 題，一題一頁：從最基本的觀念講起，一步一步白話解題，附考卷寫法。', body: theme.home(ctx), css: ['home.css'], js: ['layers.js', 'home.js'] });
out('basics', { title: `從頭講起｜${T}`, desc: ctx.basics.lead0, body: theme.basics(ctx.basics, ctx), js: ['layers-m.js', 'ridge.js'] });
for (const p of ctx.probs) out(p.slug, { title: `${p.sec} 第 ${p.ex} 題　${p.name}｜${T}`, desc: p.lead, cls: `p-prob p-${p.slug}`, body: theme.problem(p, ctx.secOf(p), ctx), js: ['layers-m.js', 'ridge.js'] });
out('sheet', { title: `考前一頁｜${T}`, desc: '要背的公式，和會考的 8 題考卷上的標準寫法。', body: theme.sheet(ctx.sheet, ctx), js: ['ridge.js'] });
out('exam', { title: `模擬考｜${T}`, desc: '照考試的出法出 7 題，自己寫一遍再對答案。', body: theme.exam(ctx), js: ['exam.js', 'ridge.js'] });
out('404', { title: `找不到這一頁｜${T}`, desc: '找不到這一頁', cls: 'p-lost', body: theme.lost(ctx), css: ['home.css'], base: '/calculus-final/' });
for (const s of ctx.secs) writeFileSync(join(root, s.slug + '.html'), moved(s));

console.log(`${5 + ctx.probs.length} 頁，${ctx.secs.length} 個舊網址轉址頁`);
