// 紙山：十五張白紙板疊成一座山，一題一層，會寫了就塗上顏色。
// 首頁是整座山。內頁一題一頁：正文只有一欄，從最基本教到考卷怎麼寫；右邊桌面只貼單字和容易錯的地方，右緣是同一座山的側面（十五條紙）。
import * as P from './lib/parts.mjs';

/* 山的側面：每一條紙左端縮進多少（0～1），照首頁那座山從山腳到山頂的間距 */
const SLOPE = [0, .15, .25, .335, .415, .485, .55, .61, .67, .725, .775, .83, .885, .94, 1];

/* ---------- 標題換行：只在詞和詞之間換，不把「變化率」拆成兩行 ---------- */
const NAME = { '6.2-48': '分子分母<wbr>都有根號', '6.2-58': '從價格的變化率<wbr>找需求函數', '6.5-34': '曲線底下的<wbr>面積', '6.5-47': '第二年<wbr>累積的投資', '6.6-8': '三條線圍出的<wbr>塗色區域', '6.6-42': '直線和曲線<wbr>圍出的區域', '6.7-10': '輪胎市場的<wbr>兩種剩餘', '7.4-43': '左半邊<wbr>停不下來', '7.4-44': '兩半都停得下來，<wbr>才能抵消', '8.3-25': '兩種肉<wbr>各賣多少錢', '8.3-35': '最省材料的<wbr>隔板盒子', '8.5-18': '每天剛好<wbr>印 400 本', '8.6-45': '三角形上的<wbr>平均值' };
const seg = new Intl.Segmenter('zh-Hant', { granularity: 'word' });
const HAN = /\p{sc=Han}/u, NOHEAD = /^(起來|出來|下來|出去|過來|過去|時候|以後|之後|之前|不下|[的了著過，。、；：！？」』）》…％%\s])/, NOTAIL = /[「『（《\s]$/;
/* 斷詞程式分不好的地方，自己標 */
const CUT = [['互相抵消', '互相<wbr>抵消'], ['兩條線碰在一起', '兩條線<wbr>碰在一起'], ['從線索', '從<wbr>線索'], ['微分倒著做', '微分<wbr>倒著做'], ['一坨東西換成', '一坨東西<wbr>換成'], ['細長條加起來', '細長條<wbr>加起來'], ['一條一條加', '一條一條<wbr>加'], ['曲線有沒有', '曲線<wbr>有沒有'], ['跑到下面', '<wbr>跑到下面'], ['面積加起來', '面積<wbr>加起來'], ['停得下來', '<wbr>停得下來'], ['一條步道上', '一條<wbr>步道上'], ['從哪裡切到', '<wbr>從哪裡切到']];
/* 這些詞不拆開 */
const KEEP = ['不定積分', '分部積分', '二重積分', '均衡價格', '均衡數量', '消費者剩餘', '生產者剩餘', '平均高度', '完全平均', '最大收益', '左右兩端', '兩個變數', '一個字母', '一個數字', '一項一項', '一條一條', '一個數', '放進去一個數'].map(k => [new RegExp([...k].join('(?:<wbr>)?'), 'g'), k]);
/* 只剩一個字的詞不能單獨落在行首或行尾（「的」後面可以換） */
const words = t => { const w = [...seg.segment(t)].map(x => x.segment); return w.reduce((s, x, i) => { const a = w[i - 1] || '', two = q => q.length > 1 || !HAN.test(q); return s + (i && HAN.test(x) && HAN.test(a) && two(x) && (two(a) || a === '的') && !NOHEAD.test(x) && !NOTAIL.test(a) ? '<wbr>' : '') + x; }, ''); };
export const soft = t => CUT.reduce((s, [a, b]) => s.replaceAll(a, b), t).split(/(<[^>]+>|\\\(.*?\\\))/).map((x, i) => i % 2 ? x : KEEP.reduce((s, [r, k]) => s.replace(r, k), words(x))).join('');
export const nameOf = p => NAME[p.id] || soft(p.name);

const DRAW = `${P.ic('eye')}<span class="a">抽掉描圖紙</span><span class="b">蓋回描圖紙</span>`;
const HILL = `<picture>
      <source media="(max-width: 979px), (max-width: 1379px) and (orientation: portrait)" srcset="assets/img/hillp-w-s.webp 1170w, assets/img/hillp-w.webp 1638w" sizes="100vw" width="390" height="300">
      <img src="assets/img/hill-w.webp" srcset="assets/img/hill-w-s.webp 1200w, assets/img/hill-w.webp 2160w" sizes="max(66.7vw, 106.7vh, 960px)" width="960" height="960" alt="十五張白紙板疊成的小山，有兩個山頂。一張是一題，會寫的那幾層塗了水粉顏料。">
    </picture>`;
/* 最上面一排按鈕，往下捲也一直在：首頁、三個工具頁、上一頁下一頁 */
const TOOLS = [['basics', '從頭講起', 'steps'], ['sheet', '考前一頁', 'sheet'], ['exam', '模擬考', 'pen']];
const bar = (slug, ctx) => {
  const t = ctx.turn(slug), a = (o, w, c) => `<a class="btn step-to ${c}" href="${o.href}" title="${w}：${o.p ? `${o.p.sec} 第 ${o.p.ex} 題` : o.name}">${c === 'prev' ? P.ic(c) : ''}<span>${w}</span>${c === 'next' ? P.ic(c) : ''}</a>`;
  return `<header class="bar"><nav aria-label="全站"><a class="btn blue home" href="index.html">${P.ic('home')}<span>首頁</span></a>${TOOLS.map(([s, n, i]) => `<a class="btn" href="${s}.html"${s === slug ? ' aria-current="page"' : ''}>${P.ic(i)}<span>${n}</span></a>`).join('')}</nav><div class="hop">${a(t.prev, '上一頁', 'prev')}${a(t.next, '下一頁', 'next')}</div></header>`;
};
const foot = ctx => `<footer class="foot"><p>${ctx.SITE.source}</p></footer>`;
const turn = (slug, ctx) => {
  const t = ctx.turn(slug), a = (o, w, c) => `<a class="${c}" href="${o.href}"><i class="disc">${P.ic(c)}</i><span class="to"><small>${w}${o.p ? ` <b>${o.p.sec} 第 ${o.p.ex} 題</b>` : ''}</small><span>${o.p ? nameOf(o.p) : o.name}</span></span></a>`;
  return `<nav class="turn" aria-label="上一頁與下一頁">${a(t.prev, '上一頁', 'prev')}${a(t.next, '下一頁', 'next')}</nav>`;
};
/* 疊在考卷右邊的描圖紙 */
const film = h => h.replace(/<\/div>$/, '<i class="film"></i></div>');
const links = list => list.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('');
/* 一段講解裡有兩種東西：字（.say），和拿來看的東西（.see：圖、表格、例子）。順序完全不動，手機就照這個順序往下排；
   寬螢幕上字靠左、看的東西靠右，各排各的，所以兩邊都從同一行開始。相鄰的同一種包在一起。
   例子只有放在最後、又沒有圖的時候才到右邊；第二張圖或表格、接在例子後面的圖也留在字這一邊，兩邊才差不多長，也不會跟提到它的那句話離太遠 */
const PIC = /class="(?:tbl|fig)[ "]/, FIG = /^<figure class="fig[ "]/, TBL = /^<div class="tbl[ "]/, EG = /^<div class="eg[ "]/;
const runs = h => {
  const out = [], re = /\\\(.*?\\\)|\\\[[^]*?\\\]|<(\/?)([a-z][a-z0-9]*)\b[^>]*>/g; let d = 0, from = 0, at = -1, m;
  const pic = PIC.test(h), some = () => out.some(b => b.see), aside = (t, i) => FIG.test(t) && !some() && !/class="eg[ "]/.test(h.slice(0, i)) || TBL.test(t) && !some() || EG.test(t) && !pic && /<\/div>\s*$/.test(h);
  const push = (see, t) => { const last = out[out.length - 1]; if (!t.trim()) return; if (last && last.see === see) last.html += t; else out.push({ see, html: t }); };
  while ((m = re.exec(h))) {
    if (!m[2] || /^(?:br|wbr|img|hr|input|source)$/.test(m[2])) continue;
    if (!m[1]) { if (!d && aside(m[0], m.index)) { push(false, h.slice(from, m.index)); at = m.index; } d++; }
    else if (!--d && at >= 0) { push(true, h.slice(at, re.lastIndex)); from = re.lastIndex; at = -1; }
  }
  if (d) throw new Error('標籤沒有成對：' + h.slice(0, 60));
  push(false, h.slice(from)); return out;
};
/* 「…是這個樣子：」後面的圖排到右邊去了，句尾補一個「看右邊」（.to，只有寬螢幕看得到） */
const cols = r => r.map((b, i) => `<div class="${b.see ? 'see' : 'say'}${!b.see && r[i + 1] && /：\s*<\/p>\s*$/.test(b.html) ? ' to-r' : ''}">${b.html.trim()}</div>`).join('\n');
const jump = list => `<nav class="jump" aria-label="這一頁">${links(list)}</nav>`;

/* 右緣的半座山。電腦上一直看得到；手機收成螢幕邊的一排紙籤，按一下展開成整張目錄。 */
const ridge = (ctx, slug, inside = [], pile = false) => {
  const cur = ctx.probs.find(p => p.slug === slug), run = ctx.probs.reduce((a, p, i) => [...a, i && ctx.probs[i - 1].sec === p.sec ? a[i - 1] : i], []);      // 相鄰、同一節的算一組
  const rows = ctx.probs.map((p, i) => {
    const first = run[i] === i, here = p === cur, mine = cur && run[i] === run[cur.no - 1], lab = mine ? here : first;      // 電腦上這一節的節號寫在這一題那一條旁邊
    return `<li class="row${first ? ' first' : ''}${lab ? ' lab' : ''}${here ? ' here' : ''}${mine ? ' mine' : ''}" data-row="${p.id}" style="--n:${p.no};--x:${SLOPE[i]}"><a href="${p.href}"${here ? ' aria-current="page"' : ''} data-lamp-of="${p.id}"><span class="sec">${p.sec}</span><i class="w"></i><i class="c"></i><span class="tag"><b>第 ${p.ex} 題</b><span>${nameOf(p)}</span></span></a></li>`;
  }).join('');
  const more = TOOLS.map(([s, n]) => `<a href="${s}.html"${s === slug ? ' aria-current="page"' : ''}>${n}</a>`).join('');
  return `<nav class="ridge${pile ? ' pile' : ''}" aria-label="十五題">
${pile ? '' : '<button type="button" class="ridge-open" aria-expanded="false" aria-controls="ridge-box"><span class="sr">打開十五題的目錄</span></button>'}
<div class="ridge-box" id="ridge-box">
<div class="ridge-top"><a class="btn blue home" href="index.html">${P.ic('home')}<span>首頁</span></a><span class="more">${more}</span>${pile ? '' : '<button type="button" class="ridge-shut">關上</button>'}</div>
<ol class="rows">${rows}<li class="cord" style="--x:${SLOPE[ctx.due.length]}" aria-hidden="true"><b>紅線以下會考</b></li></ol>
${inside.length ? `<div class="here-nav" data-spy aria-label="這一頁">${links(inside)}</div>` : ''}
</div></nav>`;
};

/* 右上角的小山：會寫的那幾層有顏色，這一題的那一層用紅線描出來 */
const where = p => `<a class="where" href="index.html" aria-label="回首頁"><span class="pic"><img src="assets/img/hillm-w.webp" width="720" height="720" alt=""></span>${p ? `<span class="say">這一題是第 ${p.no} 層</span>` : ''}</a>`;

/* 文字裡說「第 4 課」，按了就回到那一課 */
const link = (h, id, n) => h.replace(/第[ \u00a0](\d+)[ \u00a0]課/g, (t, k) => +k <= n ? `<a class="nb" href="#${id}${k}">${t}</a>` : t);
/* 一串小課：一課一張白紙板，左邊講，右邊那張色紙放要看的東西和「先自己想一下」 */
const lessons = (list, id, tag) => `<ol class="lessons">${P.base(list, (t, _, i, l) => {
  const r = runs(P.put(l.html)), see = r.some(b => b.see), one = !l.think && (!see || r[0].see);      // 沒有想一想、一開頭就是大表格的那一課：整張紙只有一欄
  return `<li class="les slab" id="${id}${i + 1}"><${tag} class="les-t"><span class="i">第 ${i + 1} 課</span><span>${soft(t)}</span></${tag}><div class="les-b${l.think ? '' : ' solo'}${one ? ' whole' : ''}">${link(`<div class="les-p">${cols(r)}</div>${l.think ? P.think(l.think) : ''}`, id, list.length)}</div></li>`;
})}</ol>`;

/* 換數字練習：同一種題目換了數字，自己寫完再打開考卷寫法。只有會考的 8 題有 */
const again = p => `<section id="again" class="ans"><h2>換數字練習</h2>
<p class="ans-say">${P.tidy(`照第 ${p.ex} 題換了數字，課本上沒有這一題。拿一張紙，先不要往上翻，寫完再對答案。`)}</p>
<div class="duo"><div class="t"><div class="ask">${P.stmt(p.again)}</div>${P.zh(p.again)}</div><div class="s">${P.tips(p.again.hints)}</div></div>
<details class="sol"><summary class="qz-show"><span class="a">${P.ic('check')}寫好了，對答案</span><span class="b">${P.ic('up')}收起來，再寫一次</span></summary>
${film(P.exam({ exam: p.again.exam }, 'again' + p.ex))}
<div class="t after">${P.put(p.again.after)}</div></details></section>
`;

export default {
  color: '#F4F3EF',
  fonts: [
    'https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500&family=Chiron+Hei+HK:wght@400;500&family=Chocolate+Classical+Sans&display=swap',
    'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500&text=0123456789&display=swap',      // 只有數字：1 有底座，才不會看成 l
    'https://fonts.googleapis.com/css2?family=Noto+Sans+TC&text=%E7%9C%9F%E7%82%BA%E5%80%BC%E6%9F%A5&display=swap'      // 只有「真為值查」：標題字型把這幾個字寫成古體
  ],
  figTheme: { ink: '#1D2B2A', soft: '#5B6166', grid: '#E1E0DA', axis: '#4F5558', zhu: '#B5452E', qing: '#3F6A8A', lu: '#3E6E62', ochre: '#8F7012', paper: '#F4F3EF', region: '#C9D5DD' },
  figFont: '"IBM Plex Sans","Albert Sans","Chiron Hei HK","Noto Sans TC",sans-serif',

  home: ctx => `<main class="stage">
  <h1>期末考十五題，<br>從頭講到會寫</h1>
  <p class="say whole">${P.tidy('考 7 題：4 題必考，另外 4 題考 3 題，都排在最前面。每題從最基本的觀念講起，最後告訴你考卷上該寫哪幾行。')}</p>
  <nav class="go" aria-label="開始"><a class="strip painted" href="basics.html">${P.ic('steps')}從頭講起</a><a class="strip" href="#key">${P.ic('down')}直接看題目</a></nav>

  <div class="hill" id="hill">
    ${HILL}
  </div>

  <p class="rule whole" id="rule">${P.tidy('一題一層，紅線以下的 8 層會考。自己寫得出來了，就塗上那一層。')}</p>
  <p class="count">會考的 8 層，已塗 <b class="num" data-lit="${ctx.due.map(p => p.id).join(' ')}">0</b> 層</p>
  <section class="key whole" id="key" aria-labelledby="rule">
${ctx.groups.map(g => `<div class="grp ${g.kind}"><h2>${g.name}${g.kind === 'pick' ? '' : ` <small>${g.list.length} 題</small>`}</h2><div class="qs">${g.list.map(p => `
<a class="q" href="${p.href}" data-lamp-of="${p.id}" style="--n:${p.no}"><span class="chip"><i></i></span><span class="id">${p.sec} <i>第</i> ${p.ex} <i>題</i></span><span class="name">${nameOf(p)}</span></a>`).join('')}
</div></div>`).join('\n')}
  </section>

  <nav class="tools whole" aria-label="工具">
    <a href="sheet.html"><i class="disc">${P.ic('sheet')}</i><span class="to"><span>考前一頁</span><small>公式和 8 題寫法，可以印</small></span></a>
    <a href="exam.html"><i class="disc">${P.ic('pen')}</i><span class="to"><span>模擬考</span><small>照考試出 7 題，寫完再對</small></span></a>
  </nav>
  <p class="src-line">${ctx.SITE.source}</p>
</main>`,

  /* 從頭講起：十五題都會用到的工具，一課一課 */
  basics: (c, ctx) => {
    const inside = c.lesson.map((l, i) => ['c' + (i + 1), l.nav]).filter(x => x[1]);
    return `${bar('basics', ctx)}
<main class="page">
<div class="duo first"><div class="t"><div class="top"><h1>${soft(c.zh)}</h1><p class="lead">${P.tidy(c.lead)}</p>${jump(inside)}</div></div><div class="s">${where()}</div></div>
<div class="kids">${lessons(c.lesson, 'c', 'h2')}</div>
${turn('basics', ctx)}${foot(ctx)}</main>
${ridge(ctx, 'basics', inside)}`;
  },

  /* 一題一頁 */
  problem: (p, s, ctx) => {
    const n = p.base.length, m = p.steps.length, chip = `<i class="chip" style="--n:${p.no}"></i>`;
    const inside = [['ask', '題目'], ['base', '從最基本開始'], ['steps', '一步一步做'], ['write', '考卷上這樣寫'], ['quiz', '換你試試看'], ...(p.again ? [['again', '換數字練習']] : [])];
    return `${bar(p.slug, ctx)}
<main class="page ch${s.ch}">
<div class="duo first">
<div class="t">
<div class="top"><p class="kick"><span class="no">${s.sec}</span>${s.zh}${p.kind === 'rest' ? '' : `<b class="due">${ctx.groups.find(g => g.kind === p.kind).name}</b>`}</p>
<h1><span class="nb">第 ${p.ex} 題</span> <span class="nm">${nameOf(p)}</span></h1><p class="lead">${P.tidy(p.lead)}</p>
${jump(inside)}</div>
<section id="ask"><h2 class="sr">題目</h2><div class="ask">${P.stmt(p)}<p class="src">課本第 ${p.page} 頁</p></div>${P.zh(p).replace(/\(\d+, \d+\)/g, m => `<span class="nb">${m}</span>`)}</section>
</div>
<div class="s">${where(p)}</div></div>
<div class="duo mind slab">
<aside class="s vocab" aria-label="題目裡的英文">${P.terms(p)}</aside>
<section id="look" class="t"><h2>先看懂題目</h2><div class="look">${cols(runs(P.put(p.look)))}</div></section></div>
<section id="base"><h2>從最基本開始</h2><p class="hint-line">${P.tidy(`分成 ${n} 課，一課只講一件事。看懂了再往下，卡住就先停在那一課。`)}</p>
${lessons(p.base, 'l', 'h3')}</section>
<section id="steps"><div class="duo slab">
<div class="t"><div class="h-row"><h2>一步一步做</h2><button type="button" class="btn small" data-walk-one hidden>${P.ic('steps')}改成一次一步</button></div>
<p class="hint-line">${P.tidy(`一共 ${m} 步。看下一步之前，先自己想想要做什麼。`)}</p>
<ol class="steps" data-walk>${P.steps(p, (t, h, i) => `<li class="step" id="s${i + 1}"><h3><span class="i">${i + 1}</span><span>${soft(t)}</span></h3><div class="step-b">${link(h, 'l', n)}</div></li>`)}</ol></div>
<aside class="s trap"><div class="leaf"><h3>容易錯的地方</h3>${P.traps(p)}</div></aside>
</div></section>
<section id="write" class="ans"><div class="ans-h"><h2>考卷上這樣寫</h2>${P.notesBtn(p, DRAW)}</div>
<p class="ans-say">${P.tidy('白紙上是要寫的，紅字是說明，寫在描圖紙上。抽掉它，自己寫一次。')}</p>
${film(P.exam(p))}</section>
<section id="check"><div class="sure"><h2>怎麼確定自己對了</h2>${P.check(p)}</div></section>
<section id="quiz" class="test"><h2>換你試試看</h2><div class="quizzes">${P.quiz(p.quiz)}</div></section>
${p.again ? again(p) : ''}<div class="t end">${P.lamp(p, `${chip}<span class="a">這題我會寫了，替這一層上色</span><span class="b">第 ${p.no} 層塗好了</span>`)}<a class="where end-hill" href="index.html" aria-label="回首頁"><span class="pic"><img src="assets/img/hillm-w.webp" width="720" height="720" alt="" loading="lazy"></span><span class="say">${p.kind === 'rest' ? '已塗 <b class="num" data-lit>0</b>／15 層' : `會考的 8 層，塗好 <b class="num" data-lit="${ctx.due.map(q => q.id).join(' ')}">0</b> 層`}</span></a></div>
${turn(p.slug, ctx)}${foot(ctx)}</main>
${ridge(ctx, p.slug, inside)}`;
  },

  /* 印出來只有公式、交卷前的檢查、會考的 8 題；.rest 的不印。檢查跟公式放在一起，剛好印成第一張 */
  sheet: (c, ctx) => {
    const inside = [['f', '要背的公式'], ['last', '交卷前看一遍'], ['write', '會考的 8 題'], ['rest', '其他 7 題']];
    const one = p => `<div class="one ans"><h3 data-lamp-of="${p.id}"><i class="chip" style="--n:${p.no}"></i><a href="${p.href}"><span class="no">${p.sec}</span> 第 ${p.ex} 題</a> <span class="nm">${nameOf(p)}</span></h3><p class="keyline">${P.tidy(p.key)}</p>${film(P.exam(p, 'x' + p.slug))}</div>`;
    const [must, pick, rest] = ctx.groups;
    return `${bar('sheet', ctx)}
<main class="page wide">
<div class="top"><h1>考前一頁</h1><p class="lead">${P.tidy('公式、交卷前的檢查、會考的 8 題怎麼寫，都在這一頁。直接列印，只會印這三樣。')}</p>${jump(inside)}</div>
<section id="f"><h2>要背的公式</h2><div class="cards">${c.cards.map(([t, h, k]) => `<div class="card${k ? ' rest' : ''}"><h3>${t}</h3>${P.put(h)}</div>`).join('')}</div></section>
<section id="last"><h2>交卷前看一遍</h2>${P.put(c.last)}</section>
<section id="write"><div class="ans-h"><h2>會考的 8 題，考卷上這樣寫</h2>${P.notesBtn({}, DRAW, 'write-all')}</div><div id="write-all">${[must, pick].map(g => `<div class="set"><h3 class="set-h"><b class="due">${g.name}</b></h3>${g.list.map(one).join('')}</div>`).join('')}</div></section>
<section id="rest" class="rest"><div class="ans-h"><h2>其他 7 題</h2>${P.notesBtn({}, DRAW, 'rest-all')}</div><div id="rest-all">${rest.list.map(one).join('')}</div></section>
<section id="way" class="rest"><h2>題目換了，先判斷是哪一種</h2>${P.put(c.way)}</section>
${turn('sheet', ctx)}${foot(ctx)}</main>
${ridge(ctx, 'sheet', inside)}`;
  },

  exam: ctx => `${bar('exam', ctx)}
<main class="page draw">
<div class="top"><h1>模擬考，寫七題</h1><p class="lead">${P.tidy('出法跟考試一樣：4 題必考，另外 4 題抽 3 題。題目只有英文。拿一張紙，把書和講解都關上，寫完一題再對一題。')}</p>
<p class="pull"><button type="button" class="btn blue" data-draw>${P.ic('pen')}<span>開始考</span></button> <span data-draw-msg aria-live="polite">${P.tidy('按下去，七張紙會從山裡滑出來。')}</span></p></div>
${ctx.due.map(p => P.examItem(p)).join('\n')}
<div class="tally" data-tally aria-live="polite"></div>
${turn('exam', ctx)}${foot(ctx)}</main>
${ridge(ctx, 'exam', [], true)}`,

  lost: () => `<main class="stage gone"><h1>這一層還沒剪出來</h1><p class="say">找不到這一頁，網址可能打錯了。十五題都在山上，從首頁找最快。</p><nav class="go" aria-label="回去"><a class="strip painted" href="index.html">${P.ic('home')}回首頁</a></nav>
<div class="hill" id="hill">${HILL}</div></main>`
};
