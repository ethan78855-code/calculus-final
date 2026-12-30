// 內容零件：只有語意和 data-* 掛勾，沒有樣子。樣子在 assets/style.css，行為在 assets/kit.js。
import '../../assets/words.js';
export const fig = (id, bare) => `<figure class="fig${bare ? ' bare' : ''}" data-fig="${id}"${bare ? ' data-bare' : ''}></figure>`;
/* 「400 本」「第 5 課」中間的空白換成不能斷行的空白，段落最後「到 1。」「磅。」不要自己掉一行，再標出可以換行的地方（標籤和式子裡面不動） */
export const tidy = html => String(html || '').split(/(<[^>]+>|\\\(.*?\\\)|\\\[[^]*?\\\])/).map((t, i) => i % 2 ? t : softWords(t.replace(/第 (?=\d)/g, '第\u00a0').replace(/(\d) (?=\p{sc=Han})/gu, '$1\u00a0').replace(/(?<=[\d)½]) ([=×÷−+≈]) (?=[\d(½−])/g, '\u00a0$1\u00a0').replace(/ (?=(?:\d{1,2}|\p{sc=Han}{1,2})[。：？！]\s*$)/u, '\u00a0'))).join('');
/* 內容裡的 [[fig:xx]]、[[bare:xx]] 換成圖 */
export const put = html => tidy(html).replace(/\[\[(fig|bare):([\w-]+)\]\]/g, (_, k, id) => fig(id, k === 'bare'));

export const stmt = p => `<div class="stmt" lang="en">${put(p.en)}</div>`;
export const zh = p => `<div class="zh">${tidy(p.zh)}</div>`;
export const terms = p => p.terms ? `<dl class="terms">${p.terms.map(([a, b]) => `<div><dt lang="en">${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : '';
export const look = p => `<div class="look">${put(p.look)}</div>`;

/* 想一想：問題露在外面，答案摺在裡面。沒有 JavaScript 也能掀開 */
export const think = ([q, a]) => `<details class="think"><summary><span class="think-h">先自己想一下</span><span class="think-q">${put(q)}</span><span class="think-f"><span class="a">想好了，掀開看答案</span><span class="b">摺回去</span></span></summary><div class="think-a">${put(a)}</div></details>`;
/* 提示：平常摺著，卡住了才掀開；一步一條 */
export const tips = list => `<details class="think tips"><summary><span class="think-h">卡住了再看</span><span class="think-q">${tidy(`一共 ${list.length} 個提示，照順序說每一步要做什麼。`)}</span><span class="think-f"><span class="a">掀開看提示</span><span class="b">摺回去</span></span></summary><div class="think-a"><ol>${list.map(t => `<li>${tidy(t)}</li>`).join('')}</ol></div></details>`;
/* 從最基本開始：一串小課。wrap(標題, 內容 html, 第幾課（0 起）, 這一課的資料) 可以換掉每一課的寫法 */
export const base = (list, wrap = (t, h) => `<li class="les"><h3>${t}</h3><div class="les-b">${h}</div></li>`) => list.map((l, i) => wrap(l.h, put(l.html) + (l.think ? think(l.think) : ''), i, l)).join('');

/* wrap(標題, 內容 html, 第幾步（0 起）, 這一步的資料) 可以換掉每一步的寫法 */
export const steps = (p, wrap = (t, h) => `<li class="step"><h3>${t}</h3><div class="step-b">${h}</div></li>`) => p.steps.map(([t, h], i) => wrap(t, put(h), i, p.steps[i])).join('');
export const traps = p => `<ul class="traps">${p.traps.map(t => `<li>${tidy(t)}</li>`).join('')}</ul>`;

/* 考卷寫法：每行 .line（最後答案多一個 .final）＝ .write 要寫的 ＋ .note 中文說明 */
export const exam = (p, id = `exam${p.ex}`) => `<div class="exam" id="${id}" lang="en">${p.exam.map(([w, z, k]) => `<div class="line${k ? ' final' : ''}"><div class="write">${w}</div>${z ? `<small class="note" lang="zh-Hant">${tidy(z)}</small>` : ''}</div>`).join('')}</div>`;
export const notesBtn = (p, text = '遮住紅字', id = `exam${p.ex}`) => `<button type="button" class="notes-btn" data-notes="#${id}" aria-pressed="false">${text}</button>`;
export const check = p => `<div class="check">${put(/^\s*</.test(p.check) ? p.check : `<p>${p.check}</p>`)}</div>`;
export const lamp = (p, text) => `<button type="button" class="lamp" data-lamp="${p.id}" aria-pressed="false">${text}</button>`;
/* 小考：選項按下去，對＝.ok、錯＝.no，整題＝.done（.why 是解說，沒答之前藏起來） */
export const quiz = qs => qs.map(([q, ops, ok, why]) => `<div class="quiz" data-quiz="${ok}"><p class="q">${put(q)}</p><div class="ops">${ops.map((o, i) => `<button type="button" data-i="${i}">${put(o)}</button>`).join('')}</div><p class="why">${put(why)}</p></div>`).join('');
/* 模擬考的一題：外層要有 data-id／data-kind（must 必考、pick 四題考三題）／data-sec／data-ex；.pick＝這次有考，.show＝看了答案 */
export const examItem = (p, o = {}) => `<section class="qz" data-id="${p.id}" data-kind="${p.kind}" data-sec="${p.sec}" data-ex="${p.ex}"><h2 class="qz-h"><span class="qn"></span><small lang="en">Section ${p.sec}, Exercise ${p.ex}</small></h2>
${stmt(p)}<button type="button" class="qz-show" data-show>${o.show || '寫好了，對答案'}</button>
<div class="answer">${exam(p, `ans${p.slug}`)}<p class="qz-more"><a href="${p.href}">看這題的完整講解</a></p>
<div class="qz-mark" data-mark><span>${o.ask || '跟答案比，你寫的怎麼樣？'}</span><button type="button" data-ok="1" aria-pressed="false">${o.ok || '寫對了'}</button><button type="button" data-ok="0" aria-pressed="false">${o.no || '還不行'}</button></div></div></section>`;
