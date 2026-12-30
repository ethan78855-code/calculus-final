// 每一頁共同的外殼。
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const KATEX = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist';
const esc = s => String(s).replace(/<[^>]+>/g, '').replace(/\\[()]/g, '').replace(/"/g, '&quot;');
/* 檔名後面接版本碼：內容一改版本碼就換，來過的人不會拿到存在瀏覽器裡的舊檔 */
const ver = f => `${f}?v=${createHash('md5').update(readFileSync(new URL('../../assets/' + f, import.meta.url))).digest('hex').slice(0, 8)}`;
/* base：只有 404.html 要給，因為它會在任何深度的網址出現 */
export const page = (theme, { title, desc, body, cls = '', css = [], js = [], base = '' }) => `<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
${base ? `<base href="${base}">\n` : ''}<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="${theme.color}">
<link rel="icon" href="assets/img/icon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${theme.fonts.map(f => `<link rel="stylesheet" href="${f.replace(/&(?!amp;)/g, '&amp;')}">`).join('\n')}
<link rel="stylesheet" href="${KATEX}/katex.min.css">
${['base.css', 'style.css', ...css].map(f => `<link rel="stylesheet" href="assets/${ver(f)}">`).join('\n')}
<script>window.FIG_THEME=${JSON.stringify(theme.figTheme)};window.FIG_FONT=${JSON.stringify(theme.figFont)};</script>
<script defer src="${KATEX}/katex.min.js"></script>
<script defer src="${KATEX}/contrib/auto-render.min.js"></script>
${['math.js', 'words.js', 'fig.js', 'figs.js', 'kit.js', ...js].map(f => `<script defer src="assets/${ver(f)}"></script>`).join('\n')}
</head>
<body class="${cls}">
${body}
</body>
</html>
`;

/* 舊網址（一節一頁的時候）：#p48 去那一題，#quiz 去那一節最後一題的小考，其他去那一節的第一題 */
export const moved = s => {
  const ps = s.problems, first = ps[0].href, map = Object.fromEntries(ps.map(p => ['#p' + p.ex, p.href]));
  map['#quiz'] = ps[ps.length - 1].href + '#quiz';
  return `<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${s.sec} ${s.zh}｜微積分期末考 15 題</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${first}">
<script>location.replace((${JSON.stringify(map)})[location.hash]||${JSON.stringify(first)});</script>
<noscript><meta http-equiv="refresh" content="0; url=${first}"></noscript>
</head>
<body><p>這一節改成一題一頁了：${ps.map(p => `<a href="${p.href}">第 ${p.ex} 題</a>`).join('、')}</p></body>
</html>
`;
};
