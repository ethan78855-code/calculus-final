const R = String.raw;
export default {
  slug: '6-2', sec: '6.2', ch: 6, short: '代換積分', zh: '代換積分法', en: 'Integration by Substitution', where: 'Section 6.2', plaque: '代換積分',
  lead: R`題目看起來很亂的時候，把其中一坨叫做 u，整題換成 u 來寫，通常就會變成一個基本公式。考試範圍有兩題：一題把根號換掉，一題從變化率找回原來的函數。`,
  lead0: '代換積分法從頭講起，詳解課本 6.2 第 48、58 題，附考卷寫法。',
  ideaTitle: '換一個字母，把題目變簡單',
  lesson: [
    { h: '它就是連鎖律倒過來', html: R`
<p>先看一個微分：</p>
\[\frac{d}{dx}(x^2+1)^5=5(x^2+1)^4\cdot 2x\]
<p>微分的時候，最後會多乘一個「裡面的微分」\(2x\)。所以反過來，如果看到</p>
\[\int (x^2+1)^4\cdot 2x\,dx\]
<p>有一坨 \(x^2+1\)，旁邊又剛好乘著它的微分 \(2x\)，就知道這是連鎖律做出來的，可以倒回去。</p>
<p>做法是把那一坨叫做 \(u\)。整題只剩下 \(\int u^4\,du\)，用次方公式就積得出來。</p>` },
    { h: '為什麼不能直接把 dx 改成 du', html: R`
<p>\(dx\) 是 \(x\) 走的一小步，\(du\) 是 \(u\) 走的一小步，兩個步伐不一樣大。</p>
[[fig:ruler]]
<p>所以換成 \(u\) 之前，一定要先寫出 \(du\) 和 \(dx\) 的關係。寫法是把 \(u\) 對 \(x\) 微分，再乘上 \(dx\)。</p>` },
    { h: '五個步驟，每題都一樣', html: R`
<ol><li><strong>選 u。</strong>通常選括號裡、根號裡、分母，或 \(e\) 的次方那一坨。</li><li><strong>算 du。</strong>\(du=(\)u 的微分\()\,dx\)。</li><li><strong>全部換成 u。</strong>式子裡一個 \(x\) 都不能留。</li><li><strong>對 u 積分。</strong></li><li><strong>換回 x，</strong>加上 \(C\)。</li></ol>
<div class="eg"><b>照步驟做一次：\(\displaystyle\int x\sqrt{x^2+1}\,dx\)</b>
<p>選根號裡的 \(u=x^2+1\)，所以 \(du=2x\,dx\)。題目裡只有 \(x\,dx\)，那就是 \(\tfrac12du\)。</p>
\[\int\sqrt{u}\cdot\tfrac12\,du=\tfrac12\cdot\tfrac23u^{3/2}+C=\tfrac13(x^2+1)^{3/2}+C\]
<p class="zhu">少一個常數 2 沒關係，前面補 ½ 就好。如果少的是 \(x\)，就不能這樣補，因為 \(x\) 不能搬到積分外面。</p></div>` },
    { h: '換完還剩下 x 怎麼辦', html: R`
<p>回到 \(u\) 的定義，把 \(x\) 解出來。例如 \(u=1-\sqrt x\)，搬一下得到 \(\sqrt x=1-u\)，兩邊平方就有 \(x=(1-u)^2\)。這樣剩下的 \(x\) 也能換成 \(u\)。第 48 題就是這一種。</p>` }
  ],
  problems: [{
    id: '6.2-48', ex: 48, page: 431, name: '分子分母都有根號', fig: 'check48',
    key: '√x = 1 − u，所以 x = (1 − u)²，dx = −2(1 − u) du。dx 一定要一起換。',
    en: R`<p>Find the indefinite integral.</p>\[\int\frac{1+\sqrt x}{1-\sqrt x}\,dx\]<p><i>Hint:</i> Let \(u=1-\sqrt x\).</p>`,
    zh: R`求這個不定積分。提示：設 \(u=1-\sqrt x\)。`,
    terms: [['indefinite integral', '不定積分（答案要加 C）'], ['Hint', '提示，照著做就對了']],
    look: R`<p>分子和分母都有 \(\sqrt x\)，沒有公式可以直接套，也不能上下約掉。題目已經告訴你第一步：把分母叫做 \(u\)。分母變成一個字母之後，就可以一項一項拆開來積。</p>`,
    steps: [
      ['把根號和 x 都用 u 表示', R`<p>從 \(u=1-\sqrt x\) 搬一下：</p>\[\sqrt x=1-u\quad\Longrightarrow\quad x=(1-u)^2\]<p>分子也順便換掉：\(1+\sqrt x=1+(1-u)=2-u\)。</p>`],
      ['算 dx', R`<p>\(x=(1-u)^2\)，兩邊微分。外面的平方微分是 \(2(1-u)\)，裡面 \(1-u\) 的微分是 \(-1\)，乘起來：</p>\[dx=2(1-u)\cdot(-1)\,du=-2(1-u)\,du\]<p class="zhu">這一步最容易漏掉負號。裡面是 1 <b>減</b> u，所以會多一個 −1。</p>`],
      ['整題換成 u', R`\[\int\frac{2-u}{u}\cdot\bigl[-2(1-u)\bigr]\,du=-2\int\frac{(2-u)(1-u)}{u}\,du\]<p>常數 \(-2\) 先搬到積分外面，後面比較好算。</p>`],
      ['分子乘開，再一項一項除以 u', R`\[(2-u)(1-u)=2-3u+u^2\]\[\frac{2-3u+u^2}{u}=\frac2u-3+u\]<p>現在每一項都有公式了。</p>`],
      ['一項一項積分', R`\[-2\int\Bigl(\frac2u-3+u\Bigr)du=-2\Bigl(2\ln|u|-3u+\frac{u^2}{2}\Bigr)+C\]\[=-4\ln|u|+6u-u^2+C\]`],
      ['換回 x', R`\[-4\ln|1-\sqrt x|+6(1-\sqrt x)-(1-\sqrt x)^2+C\]<p>寫到這裡就是正確答案。要再整理的話，把後面兩項乘開：</p>\[6-6\sqrt x-(1-2\sqrt x+x)=5-4\sqrt x-x\]<p>那個 5 是常數，直接併進 \(C\)，所以也可以寫成 \(-x-4\sqrt x-4\ln|1-\sqrt x|+C\)。</p>`]
    ],
    traps: [R`直接把 \(dx\) 寫成 \(du\)。少了 \(-2(1-u)\) 這一塊，後面全部都會錯。`, R`\(\ln\) 忘了絕對值。\(1-\sqrt x\) 在 \(x>1\) 的時候是負的，要寫 \(\ln|1-\sqrt x|\)。`, R`把上下的 \(\sqrt x\) 或 1 約掉。中間是加減，不能約。`, '最後停在 u，沒有換回 x。'],
    exam: [
      [R`Let \(u=1-\sqrt x\). Then \(\sqrt x=1-u\), \(\;x=(1-u)^2\), \(\;dx=-2(1-u)\,du\).`, '先交代你換了什麼，dx 要一起寫。'],
      [R`\[\int\frac{1+\sqrt x}{1-\sqrt x}\,dx=\int\frac{2-u}{u}\cdot\bigl[-2(1-u)\bigr]\,du\]`, '分子 1 + √x = 2 − u。'],
      [R`\[=-2\int\frac{2-3u+u^2}{u}\,du=-2\int\Bigl(\frac2u-3+u\Bigr)du\]`, '乘開，再每一項除以 u。'],
      [R`\[=-4\ln|u|+6u-u^2+C\]`, '−2 要乘進每一項。'],
      [R`\[=-4\ln|1-\sqrt x|+6(1-\sqrt x)-(1-\sqrt x)^2+C\]`, '換回 x，這行就是答案。', 1],
      [R`\[\bigl(=-x-4\sqrt x-4\ln|1-\sqrt x|+C\bigr)\]`, '有時間再整理，常數 5 併進 C。']
    ],
    check: R`微分回去。\(-x-4\sqrt x-4\ln|1-\sqrt x|\) 微分是 \(-1-\dfrac{2}{\sqrt x}+\dfrac{2}{\sqrt x(1-\sqrt x)}\)，通分之後剛好是 \(\dfrac{1+\sqrt x}{1-\sqrt x}\)。沒時間通分的話，代一個數字：\(x=4\) 時題目是 \(\frac{3}{-1}=-3\)，微分也是 \(-1-1-1=-3\)。`
  }, {
    id: '6.2-58', ex: 58, page: 431, name: '從價格的變化率找需求函數', fig: 'boots',
    key: '需求函數 = 把 p′(x) 積分回去。設 u = 16 + x²，最後用 p(3) = 50 算 C。',
    en: R`<p><strong>Demand: women’s boots.</strong> The unit price \(p\) (in dollars) of a brand of women’s boots changes at the rate</p>\[p'(x)=\frac{-250x}{(16+x^2)^{3/2}}\]<p>where \(x\) is the quantity demanded daily, in units of a hundred. Find the demand function for these boots if the quantity demanded daily is 300 pairs (\(x=3\)) when the unit price is $50 per pair.</p>`,
    zh: '女靴的單價 p（元）的變化率是 p′(x)，x 是每天的需求量，單位是一百雙。已知每天需求 300 雙（x = 3）的時候單價是 50 元，求需求函數。',
    terms: [['rate of change', '變化率，就是微分 p′(x)'], ['quantity demanded daily', '每天的需求量'], ['in units of a hundred', '以一百為單位，所以 300 雙是 x = 3'], ['demand function', '需求函數 p(x)：需求量是 x 的時候，價格是多少']],
    look: R`<p>題目給的是價格的<span class="dot">變化率</span> \(p'(x)\)，問的是價格<span class="dot">本身</span> \(p(x)\)。微分過的東西要變回來，就是積分。</p><p>積分會多一個不知道的 \(C\)，題目後半句「300 雙的時候 50 元」就是拿來算 \(C\) 的。</p>`,
    steps: [
      ['寫出要算的積分', R`\[p(x)=\int\frac{-250x}{(16+x^2)^{3/2}}\,dx\]`],
      ['選 u', R`<p>選括號裡的 \(u=16+x^2\)，因為它的微分 \(2x\) 剛好就在分子（只差常數）。</p>\[du=2x\,dx\quad\Longrightarrow\quad x\,dx=\tfrac12\,du\]`],
      ['換成 u，分母改寫成負的次方', R`\[p=-250\int\frac{1}{u^{3/2}}\cdot\tfrac12\,du=-125\int u^{-3/2}\,du\]`],
      ['用次方公式', R`<p>次方加 1：\(-\tfrac32+1=-\tfrac12\)，再除以 \(-\tfrac12\)，也就是乘以 \(-2\)：</p>\[-125\cdot(-2)\,u^{-1/2}+C=250\,u^{-1/2}+C\]`],
      ['換回 x', R`\[p(x)=\frac{250}{\sqrt{16+x^2}}+C\]`],
      ['用已知條件算 C', R`<p>\(x=3\) 的時候 \(p=50\)：</p>\[50=\frac{250}{\sqrt{16+9}}+C=\frac{250}{5}+C=50+C\quad\Longrightarrow\quad C=0\]<p class="zhu">C 剛好是 0 是巧合，還是要把這個計算寫出來，因為這是題目給條件的目的。</p>`]
    ],
    traps: ['把 300 代進去。x 的單位是一百雙，300 雙要代 x = 3。', R`忘了 \(C\)，或寫了 \(C\) 卻沒有算出來。`, R`負號弄丟。前面 \(-125\)，除以 \(-\tfrac12\) 又一個負號，負負得正。`, R`\((16+x^2)^{3/2}\) 拆成 \(16^{3/2}+x^3\)。加法不能這樣拆。`],
    exam: [
      [R`\[p(x)=\int\frac{-250x}{(16+x^2)^{3/2}}\,dx\]`, '需求函數就是 p′(x) 的積分。'],
      [R`Let \(u=16+x^2\). Then \(du=2x\,dx\), so \(x\,dx=\tfrac12\,du\).`, ''],
      [R`\[p=-125\int u^{-3/2}\,du=-125\cdot\frac{u^{-1/2}}{-1/2}+C=250\,u^{-1/2}+C\]`, '負負得正。'],
      [R`\[p(x)=\frac{250}{\sqrt{16+x^2}}+C\]`, '換回 x。'],
      [R`Since \(p(3)=50\): \(\;50=\dfrac{250}{\sqrt{25}}+C=50+C\), so \(C=0\).`, '這行不能省。'],
      [R`The demand function is \(\;p(x)=\dfrac{250}{\sqrt{16+x^2}}\).`, '用一句話收尾。', 1]
    ],
    check: R`代 \(x=3\)，\(250/\sqrt{25}=50\)，對上題目給的條件。再看方向：需求量 \(x\) 越大，分母越大，價格越低，符合一般的需求曲線。`
  }],
  quiz: [
    [R`\(\displaystyle\int x\,e^{x^2}\,dx\)，\(u\) 選哪一個最好？`, [R`\(u=x^2\)`, R`\(u=x\)`, R`\(u=e^x\)`], 0, R`\(x^2\) 的微分是 \(2x\)，旁邊剛好有一個 \(x\)。換完變成 \(\frac12\int e^u\,du\)，馬上就能積。`],
    [R`設 \(u=1-\sqrt x\)，那麼 \(dx\) 等於什麼？`, [R`\(du\)`, R`\(2(1-u)\,du\)`, R`\(-2(1-u)\,du\)`], 2, R`先解出 \(x=(1-u)^2\)，再微分。裡面 \(1-u\) 的微分是 \(-1\)，所以有負號。`]
  ]
};
