// 各種版面零件：章首、觀念、題目、考卷寫法、小考、首頁、考前一頁、抽七題。
const CN = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五'];
const LAMP = '<svg viewBox="0 0 24 32" aria-hidden="true"><circle class="glow" cx="12" cy="14" r="17" fill="#FFC861" fill-opacity=".45"/><path d="M12 0v4M7 4h10l2 3H5z" stroke="#5B3A12" fill="#8A5C2B"/><path class="body" d="M5 7h14c3.500 4.500 3.500 9.500 0 14H5c-3.500-4.500-3.500-9.500 0-14z" stroke="#5B3A12"/><path d="M12 7v14M8.200 7c-1.800 4.500-1.800 9.500 0 14M15.800 7c1.800 4.500 1.800 9.500 0 14" stroke="#5B3A12" stroke-opacity=".45" fill="none"/><path d="M5 21h14l-2 3H7z" fill="#8A5C2B" stroke="#5B3A12"/><path d="M12 24v8M9.500 24v6M14.500 24v6" stroke="#B4281F" stroke-width="1.300"/></svg>';
const lamp = (id, big) => `<button class="lamp${big ? ' lamp-big' : ''}" type="button" data-lamp="${id}" aria-pressed="false">${LAMP}<span>${big ? '這題我會寫了，點燈' : '點燈'}</span></button>`;
const plaque = t => `<div class="plaque" aria-hidden="true"><span${t.length > 4 ? ' style="font-size:.86em"' : ''}>${t}</span></div>`;
export const fig = (id, bare) => `<figure class="fig${bare ? ' bare' : ''}" data-fig="${id}"></figure>`;
const put = html => html.replace(/\[\[fig:([\w-]+)\]\]/g, (_, id) => fig(id)).replace(/\[\[bare:([\w-]+)\]\]/g, (_, id) => fig(id, true));

const juan = (p, btn = true) => `<div class="juan"><div class="juan-in"><header><b>考卷上這樣寫</b>${btn ? '<button type="button" data-clean>藏起紅字，只看要寫的</button>' : ''}</header><ol>${p.exam.map(([w, z, k]) => `<li${k ? ' class="ans"' : ''}><div class="wr" lang="en">${w}</div>${z ? `<div class="pi">${z}</div>` : ''}</li>`).join('')}</ol></div></div>`;
const stmt = (p, zh = true) => `<div class="stmt"><div class="en" lang="en">${put(p.en)}</div>${zh ? `<div class="zh">${p.zh}</div>` : ''}</div>`;

const problem = p => `<section class="prob" id="p${p.ex}">
<div class="prob-h lit"><h2><small><span class="nb">Section ${p.sec}, Exercise ${p.ex}</span><span class="nb">（課本 ${p.page} 頁）</span></small><span class="nb">第${CN[p.no]}題　</span><span class="nb">${p.name}</span></h2>${lamp(p.id)}</div>
${stmt(p)}
${p.terms ? `<dl class="terms">${p.terms.map(([a, b]) => `<dt lang="en">${a}</dt><dd>${b}</dd>`).join('')}</dl>` : ''}
<span class="tag">先看懂題目</span>${put(p.look)}
<span class="tag">一步一步來</span>
<ol class="steps">${p.steps.map(([t, h]) => `<li><h4>${t}</h4>${put(h)}</li>`).join('')}</ol>
${p.fig ? fig(p.fig) : ''}
<span class="tag red">容易錯的地方</span>
<ul class="traps">${p.traps.map(t => `<li>${t}</li>`).join('')}</ul>
${juan(p)}
<div class="check"><p><strong>怎麼確定自己對了：</strong>${p.check}</p></div>
${lamp(p.id, true)}
</section>`;

const quiz = qs => qs.map(([q, ops, ok, fb]) => `<div class="quiz" data-ok="${ok}"><p class="q">${q}</p><div class="ops">${ops.map((o, i) => `<button type="button" data-i="${i}">${o}</button>`).join('')}</div><p class="fb">${fb}</p></div>`).join('');

const turn = (slug, order) => {
  const i = order.findIndex(o => o.slug === slug), a = order[i - 1], b = order[i + 1];
  const nm = o => o.sec ? `${o.sec} ${o.zh}` : (o.zhName || o.short);
  return `<nav class="turn" aria-label="上一頁與下一頁">${a ? `<a href="${a.slug}.html"><small>上一頁</small><span>${nm(a)}</span></a>` : '<a href="index.html"><small>回到</small><span>首頁</span></a>'}${b ? `<a href="${b.slug}.html"><small>下一頁</small><span>${nm(b)}</span></a>` : '<a href="index.html"><small>回到</small><span>首頁</span></a>'}</nav>`;
};
const book = (heart, inner) => `<main class="book" id="main"><nav class="heart${heart.length < 2 ? ' solo' : ''}" aria-label="本頁段落"><span class="cap" aria-hidden="true"></span>${heart.map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}<span class="cap end" aria-hidden="true"></span></nav><article class="leaf"><div class="frame"><div class="frame-in">${inner}</div></div></article></main>`;

export const chapter = (s, ctx, order) => {
  const probs = s.problems || [];
  const heart = probs.length ? [['idea', '觀念'], ...probs.map(p => [`p${p.ex}`, `${p.ex} 題`]), ['quiz', '小考']] : s.lesson.map((l, i) => [`c${i + 1}`, l.nav]);
  const lesson = probs.length
    ? `<section class="sec" id="idea"><h2>${s.ideaTitle}</h2>${s.lesson.map(l => `${l.h ? `<h3>${l.h}</h3>` : ''}${put(l.html)}`).join('')}</section>`
    : s.lesson.map((l, i) => `<section class="sec" id="c${i + 1}"><h2>${l.h}</h2>${put(l.html)}</section>`).join('');
  return `<div class="head"><div><p class="where" lang="en">${s.where}</p><h1>${s.zh}</h1><p class="en" lang="en">${s.en}</p><p class="lead">${s.lead}</p></div>${plaque(s.plaque)}${probs.length ? `<ul class="head-links">${probs.map(p => `<li><a href="#p${p.ex}"><b>#${p.ex}</b>${p.name}</a></li>`).join('')}</ul>` : ''}</div>
${book(heart, lesson + probs.map(problem).join('') + (s.quiz ? `<section class="prob" id="quiz"><div class="prob-h"><h2>觀念小考</h2></div><p>點一個答案，馬上知道對不對。</p>${quiz(s.quiz)}</section>` : '') + turn(s.slug, order))}`;
};

export const home = ctx => {
  const bay = (ch, t) => {
    const list = ctx.secs.filter(s => s.ch === ch);
    return `<div class="bay"><div class="bay-t">${t}</div><div class="doors" style="--n:${list.length}">${list.map(s => `<a class="door" href="${s.slug}.html" data-ids="${s.problems.map(p => p.id).join(' ')}"><span class="lat" aria-hidden="true"></span><span class="no">${s.sec}</span><span class="nm"><b>${s.short}</b><small>${s.problems.length} 題</small></span></a>`).join('')}</div></div>`;
  };
  return `<main id="main">
<section class="dusk">
<div class="dusk-in"><div><h1>期末考十五題，<br>從頭講到會寫</h1><p class="say">老師公布了 15 題，考 7 題。這裡從最基本的觀念講起，每題都用白話拆開，最後告訴你考卷上該寫哪幾行。</p></div>${plaque('微積大典')}
<div class="acts"><a class="btn" href="basics.html">從頭講起</a><a class="btn dark" href="#doors">直接看題目</a></div></div>
<div class="rail" aria-hidden="true"></div></section>
<section class="hall" id="doors"><h2>九扇門，十五題</h2><p>每扇門是課本的一節，照考試範圍排好。讀完一題、自己也寫得出來，就在題目旁邊點燈，那扇門就會亮起來。</p><p class="lit-count" aria-live="polite">已點亮 <b data-lit>0</b> / 15 盞</p>
<div class="bays">${bay(6, '第六章　積分')}${bay(7, '第七章　積分續篇')}${bay(8, '第八章　多變數')}</div></section>
<section class="side-hall">
<a class="slip" href="basics.html"><div><span class="v">從頭講起</span><p><b>先把工具備好</b>次方、根號、e 和 ln、導數、積分到底在算什麼。看題目卡住時，也可以回來查。</p></div></a>
<a class="slip" href="sheet.html"><div><span class="v">考前一頁</span><p><b>公式和十五題的標準寫法</b>進考場前最後看的一頁，可以直接列印。</p></div></a>
<a class="slip" href="exam.html"><div><span class="v">抽七題</span><p><b>照考試的樣子試一次</b>從 15 題隨機抽 7 題，只給英文題目，寫完再對答案。</p></div></a>
</section></main>`;
};

export const sheet = (c, ctx, order) => {
  const heart = [['f', '公式'], ['way', '選方法'], ...ctx.secs.map(s => [`s${s.slug}`, s.sec])];
  const inner = `<section class="sec" id="f"><h2>要背的公式</h2><div class="fgrid">${c.cards.map(([t, h]) => `<div class="fcard"><b>${t}</b>${h}</div>`).join('')}</div></section>
<section class="sec" id="way"><h2>看到題目，先判斷是哪一種</h2>${c.way}</section>
<section class="sec"><h2>十五題，考卷上這樣寫</h2><p>紅字是每題最關鍵的一步。下面的英文和算式就是可以直接寫在考卷上的內容。</p>${ctx.secs.map(s => `<div id="s${s.slug}">${s.problems.map(p => `<div class="one"><h3><a href="${s.slug}.html#p${p.ex}">${s.sec} #${p.ex}　${p.name}</a></h3><p class="key">${p.key}</p>${juan(p, false)}</div>`).join('')}</div>`).join('')}</section>`;
  return `<div class="head"><div><p class="where">Final Exam</p><h1>考前一頁</h1><p class="lead">公式、怎麼選方法，和 15 題考卷上的寫法都在這一頁。要列印的話，直接用瀏覽器的列印功能就好。</p></div>${plaque('考前一頁')}</div>${book(heart, inner + turn('sheet', order))}`;
};

export const exam = (ctx, order) => {
  const inner = `<div class="tube"><div class="lots idle" aria-hidden="true">${ctx.probs.map((_, i) => `<div class="lot" style="height:${96 + (i * 17) % 33}px"></div>`).join('')}</div><button class="btn" type="button" id="drawBtn">抽七題</button><p class="lit-count" style="color:var(--ink-2)" id="drawMsg">按一下，從 15 題裡抽出 7 題。</p></div>
<div class="draw">${ctx.probs.map(p => `<section class="prob" data-sec="${p.sec}" data-ex="${p.ex}" data-id="${p.id}"><div class="prob-h"><h2><small>Section ${p.sec}, Exercise ${p.ex}</small><span class="qn"></span></h2></div>${stmt(p, false)}<div class="self"><button class="btn-line" type="button" data-show>寫完了，對答案</button><a class="btn-line" style="text-decoration:none" href="${p.slug}.html#p${p.ex}">看完整講解</a></div>${juan(p)}<div class="check"><p><strong>怎麼確定自己對了：</strong>${p.check}</p></div><div class="self" data-mark hidden><span>這題寫得出來嗎？</span><button class="btn-line" type="button" data-ok="1">寫得出來，點燈</button><button class="btn-line" type="button" data-ok="0">還不行</button></div></section>`).join('')}</div>
<div class="tally" id="tally" aria-live="polite"></div>`;
  return `<div class="head"><div><p class="where" lang="en">Mock exam</p><h1>抽七題，試一次</h1><p class="lead">題目只有英文，跟考卷一樣。拿一張紙，把書和這個網站的講解都關上，寫完一題再對一題。</p></div>${plaque('抽七題')}</div>${book([['main', '抽題']], inner + turn('exam', order))}`;
};

export const lost = () => `<main id="main" class="head" style="min-height:52vh"><div><h1><span class="nb">這扇門後面</span><span class="nb">沒有東西</span></h1><p class="lead">網址可能打錯了。回到首頁，從九扇門重新選一扇。</p><p><a class="btn" href="/calculus-final/index.html">回首頁</a></p></div>${plaque('微積大典')}</main>`;
