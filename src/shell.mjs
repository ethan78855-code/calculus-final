// 每一頁共用的外殼：屋簷、額枋（導覽列）、直排目錄、台基（頁尾）。
export const plaqueChars = [...new Set([...'微積大典從頭講起代換積分定積分兩線之間經濟應用分部積分瑕積分極大極小拉氏乘數二重積分考前一頁抽七題'])].join('');
const FONTS = 'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=LXGW+WenKai+TC:wght@400;700&family=Noto+Serif+TC:wght@400;500;600;700&family=Zen+Antique&display=swap';
const BRUSH = 'https://fonts.googleapis.com/css2?family=Yuji+Boku&display=swap&text=' + encodeURIComponent(plaqueChars);
const KATEX = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist';

export const page = ({ slug, title, desc, body, ctx, abs }) => {
  const b = abs ? '/calculus-final/' : '';
  const cur = s => s === slug ? ' aria-current="page"' : '';
  const nav = `<a class="zh" href="${b}basics.html"${cur('basics')}>從頭講起</a><span class="gap"></span>` +
    ctx.secs.map((s, i) => (i && ctx.secs[i - 1].ch !== s.ch ? '<span class="gap"></span>' : '') + `<a href="${b}${s.slug}.html"${cur(s.slug)} title="${s.zh}">${s.sec}</a>`).join('') +
    `<span class="gap"></span><a class="zh" href="${b}sheet.html"${cur('sheet')}>考前一頁</a><a class="zh" href="${b}exam.html"${cur('exam')}>抽七題</a>`;
  const toc = [['index', '', '首頁'], ['basics', '', '從頭講起'], ...ctx.secs.map(s => [s.slug, s.sec, s.short]), ['sheet', '', '考前一頁'], ['exam', '', '抽七題']]
    .map(([s, no, t]) => `<a href="${b}${s}.html"${cur(s)}>${no ? `<b>${no}</b>` : ''}${t}</a>`).join('');
  return `<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#651712">
<link rel="icon" href="${b}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${BRUSH}">
<link rel="stylesheet" href="${KATEX}/katex.min.css">
<link rel="stylesheet" href="${b}assets/site.css">
<script defer src="${KATEX}/katex.min.js"></script>
<script defer src="${KATEX}/contrib/auto-render.min.js"></script>
<script defer src="${b}assets/fig.js"></script>
<script defer src="${b}assets/figs.js"></script>
<script defer src="${b}assets/site.js"></script>
</head>
<body class="pillars p-${slug}">
<a class="skip" href="#main">跳到內容</a>
<div class="eave" aria-hidden="true"></div>${slug === 'index' ? '\n<div class="under" aria-hidden="true"><div class="raf"></div><div class="dou"></div></div>' : ''}
<header class="beam"><div class="beam-in">
<a class="home-link" href="${b}index.html">微積大典</a>
<nav aria-label="章節">${nav}</nav>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="toc">目錄</button>
</div></header>
<div class="toc-panel" id="toc"><div class="toc-sheet" role="dialog" aria-label="目錄"><div class="toc-top"><span>微積大典</span><button type="button">關上</button></div><div class="toc-cols">${toc}</div></div></div>
${body}
<footer class="terrace"><div class="rail" aria-hidden="true"></div><div class="xumi" aria-hidden="true"></div>
<div class="soil">題目出自 Tan, <span class="en"><i>Applied Calculus</i></span> 第 10 版，題幹為重新改寫，數字與問法相同。<br>數學式與字型需要連網才會正常顯示。</div></footer>
</body>
</html>
`;
};
