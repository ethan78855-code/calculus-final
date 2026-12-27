const R = String.raw;
export default {
  slug: '6-5', sec: '6.5', ch: 6, short: '定積分', zh: '定積分的代換', en: 'Evaluating Definite Integrals', where: 'Section 6.5', plaque: '定積分',
  lead: R`定積分有上下限，算出來是一個數字。這一節只多一件事：換成 u 以後，上下限也要跟著換。兩題分別問「面積」和「累積了多少錢」。`,
  lead0: '定積分怎麼換上下限，詳解課本 6.5 第 34、47 題，附考卷寫法。',
  ideaTitle: '換了變數，上下限也要換',
  lesson: [
    { h: '定積分算出來是一個數', html: R`
<p>找到反導數 \(F\)，把上限代進去，減掉下限代進去：</p>
\[\int_a^bf(x)\,dx=\Bigl[F(x)\Bigr]_a^b=F(b)-F(a)\]
<p>不用寫 \(+C\)，因為相減的時候 \(C\) 會抵掉。</p>` },
    { h: '上下限是「門牌號碼」', html: R`
<p>\(\int_1^2\) 的 1 和 2，意思是 <span class="dot">x 從 1 走到 2</span>。如果式子已經換成 \(u\) 了，上下限卻還寫 1 和 2，就變成「\(u\) 從 1 走到 2」，那是另外一塊面積。</p>
<p>有兩種寫法，選一種就好：</p>
<div class="tbl"><table><tr><th>方法一</th><th>方法二（建議用這個）</th></tr><tr><td>先當成不定積分，積完換回 \(x\)，再代原來的上下限。</td><td>換成 \(u\) 的同時，把上下限也換成 \(u\) 的值，積完直接代，不用換回 \(x\)。</td></tr></table></div>
[[fig:same47]]
<p class="zhu">上下限怎麼換？把原來的數字代進 u 的定義。例如 u = ½t² + 1，t = 1 代進去是 1.5，t = 2 代進去是 3。</p>` },
    { h: '「面積」和「總共累積多少」都是定積分', html: R`
<p>曲線在 \(x\) 軸上方的時候，底下的面積就是 \(\int_a^bf(x)\,dx\)。</p>
<p>如果 \(f(t)\) 是變化率，例如「每年增加幾百萬元」，那麼 \(\int_a^bf(t)\,dt\) 就是這段時間<span class="dot">總共增加了多少</span>。想成每一小段時間的「速度 × 時間」全部加起來。</p>
<p>時間的說法要看清楚：第一年是 \(t=0\) 到 \(1\)，<strong>第二年是 \(t=1\) 到 \(2\)</strong>。</p>` }
  ],
  problems: [{
    id: '6.5-34', ex: 34, page: 463, name: '曲線底下的面積', fig: 'tri34',
    key: '設 u = ln x，因為旁邊有 1/x。上下限改成 0 到 ln 2。',
    en: R`<p>Find the area of the region under the graph of \(f\) on the interval \([1,2]\).</p>\[f(x)=\frac{\ln x}{4x}\]`,
    zh: R`求 \(f(x)=\dfrac{\ln x}{4x}\) 的圖形底下，在 \(x=1\) 到 \(x=2\) 之間的面積。`,
    terms: [['region under the graph of f', 'f 的圖形底下的區域'], ['on the interval [1, 2]', 'x 從 1 到 2']],
    look: R`<p>問的是曲線底下的面積，所以就是 \(\int_1^2\frac{\ln x}{4x}\,dx\)。</p><p>先確認曲線有沒有跑到 \(x\) 軸下面。\(x\ge1\) 的時候 \(\ln x\ge0\)，分母也是正的，所以整段都在上面，可以直接積。</p>`,
    steps: [
      ['寫出面積的積分', R`\[A=\int_1^2\frac{\ln x}{4x}\,dx=\frac14\int_1^2\ln x\cdot\frac1x\,dx\]<p>把 \(\frac14\) 搬到外面，剩下的就是「\(\ln x\) 乘 \(\frac1x\)」。</p>`],
      ['選 u', R`<p>\(\ln x\) 的微分剛好是 \(\frac1x\)，就在旁邊，所以</p>\[u=\ln x,\qquad du=\frac1x\,dx\]`],
      ['換上下限', R`<p>把 1 和 2 代進 \(u=\ln x\)：</p>\[x=1\Rightarrow u=\ln1=0,\qquad x=2\Rightarrow u=\ln2\]`],
      ['積分，代上下限', R`\[A=\frac14\int_0^{\ln2}u\,du=\frac14\Bigl[\frac{u^2}{2}\Bigr]_0^{\ln2}=\frac{(\ln2)^2}{8}\]`],
      ['算出近似值', R`\[\frac{(0.6931)^2}{8}=\frac{0.4805}{8}\approx0.0601\]`]
    ],
    traps: [R`把 \((\ln2)^2\) 改寫成 \(2\ln2\) 或 \(\ln4\)。平方是在整個 \(\ln2\) 外面，不能搬。`, R`換成 \(u\) 之後上下限還寫 1 和 2。`, R`選 \(u=4x\)。這樣 \(\ln x\) 還是處理不掉。`],
    exam: [
      [R`Since \(\ln x\ge0\) for \(x\ge1\), \(\;f(x)\ge0\) on \([1,2]\).`, '說明整段在 x 軸上面，所以面積就是積分。'],
      [R`\[A=\int_1^2\frac{\ln x}{4x}\,dx\]`, ''],
      [R`Let \(u=\ln x\), \(\;du=\dfrac1x\,dx\). When \(x=1\), \(u=0\); when \(x=2\), \(u=\ln2\).`, '上下限一起換，寫清楚。'],
      [R`\[A=\frac14\int_0^{\ln2}u\,du=\frac14\Bigl[\frac{u^2}2\Bigr]_0^{\ln2}\]`, ''],
      [R`\[A=\frac{(\ln2)^2}{8}\approx0.0601\ \text{square unit}\]`, '沒有計算機就停在 (ln 2)²/8。', 1]
    ],
    check: R`看大小合不合理。曲線在這段最高只到大約 0.09，寬是 1，面積一定比 0.09 小。0.06 說得通。`
  }, {
    id: '6.5-47', ex: 47, page: '463–464', name: '第二年累積的投資', fig: null,
    key: '第二年是 t = 1 到 2。設 u = ½t² + 1，上下限變成 3/2 到 3。答案單位是百萬美元。',
    en: R`<p><strong>Net investment flow.</strong> The net investment flow (rate of capital formation) of a giant conglomerate is projected to be</p>\[t\sqrt{\tfrac12t^2+1}\]<p>million dollars per year in year \(t\). Find the accruement on the company’s capital stock in the second year.</p><p><i>Hint:</i> The amount is given by \(\displaystyle\int_1^2t\sqrt{\tfrac12t^2+1}\,dt\).</p>`,
    zh: R`某集團的淨投資流量（資本形成的速度）預估是第 \(t\) 年每年 \(t\sqrt{\tfrac12t^2+1}\) 百萬美元。求第二年資本存量增加了多少。`,
    terms: [['net investment flow', '淨投資流量，是「每年增加多少」的速度'], ['rate of capital formation', '資本形成率，同一件事的另一個說法'], ['accruement', '累積增加的量'], ['capital stock', '資本存量'], ['in the second year', '第二年，t = 1 到 t = 2']],
    look: R`<p>題目給的是<span class="dot">速度</span>（每年增加幾百萬），問的是第二年這段時間<span class="dot">總共</span>增加多少，所以把速度從 \(t=1\) 積分到 \(t=2\)。提示已經把積分寫好了，剩下就是算。</p><p>這題的圖就是上面觀念裡那張「面積沒有變」。</p>`,
    steps: [
      ['選 u', R`<p>選根號裡的那一坨。它的微分是 \(t\)，剛好就在根號外面：</p>\[u=\tfrac12t^2+1,\qquad du=t\,dt\]`],
      ['換上下限', R`\[t=1\Rightarrow u=\tfrac12+1=\tfrac32,\qquad t=2\Rightarrow u=\tfrac12\cdot4+1=3\]`],
      ['整題換成 u 再積分', R`\[\int_{3/2}^{3}u^{1/2}\,du=\Bigl[\tfrac23u^{3/2}\Bigr]_{3/2}^{3}\]<p>\(\tfrac12\) 次方加 1 變成 \(\tfrac32\)，除以 \(\tfrac32\) 就是乘以 \(\tfrac23\)。</p>`],
      ['代上下限', R`\[=\tfrac23\Bigl[3^{3/2}-\bigl(\tfrac32\bigr)^{3/2}\Bigr]=\tfrac23\,(5.196-1.837)\approx2.24\]<p>不用計算機的話，\(3^{3/2}=3\sqrt3\)，\((\tfrac32)^{3/2}=\tfrac{3\sqrt6}{4}\)，整理後是 \(2\sqrt3-\tfrac{\sqrt6}{2}\)。</p>`],
      ['寫上單位', R`<p>速度的單位是「百萬美元／年」，乘上時間之後是「百萬美元」，所以第二年大約增加 224 萬美元。</p>`]
    ],
    traps: ['把第二年寫成 t = 0 到 2。那是前兩年加起來。', R`換成 \(u\) 之後忘了換上下限。`, R`先把根號拆成 \(\sqrt{\tfrac12}\,t+1\)。加法在根號裡不能拆。`, '答案只寫 2.24，沒有寫 million dollars。'],
    exam: [
      [R`The accruement in the second year is \(\;\displaystyle\int_1^2t\sqrt{\tfrac12t^2+1}\,dt\).`, '題目有提示也要自己寫一次。'],
      [R`Let \(u=\tfrac12t^2+1\), \(\;du=t\,dt\). When \(t=1\), \(u=\tfrac32\); when \(t=2\), \(u=3\).`, '上下限一起換。'],
      [R`\[\int_{3/2}^{3}u^{1/2}\,du=\Bigl[\tfrac23u^{3/2}\Bigr]_{3/2}^{3}\]`, ''],
      [R`\[=\tfrac23\Bigl[3^{3/2}-\bigl(\tfrac32\bigr)^{3/2}\Bigr]\approx2.24\]`, ''],
      [R`The capital stock increases by approximately <strong>$2.24 million</strong> in the second year.`, '一定要有單位和一句話。', 1]
    ],
    check: R`用頭尾的高度估一下。\(t=1\) 時速度是 \(\sqrt{1.5}\approx1.22\)，\(t=2\) 時是 \(2\sqrt3\approx3.46\)，過了一年，答案應該在 1.22 和 3.46 中間。2.24 合理。`
  }],
  quiz: [
    [R`\(\displaystyle\int_0^2x(x^2+1)^3\,dx\)，設 \(u=x^2+1\)，上下限要改成什麼？`, ['0 到 2', '0 到 4', '1 到 5'], 2, R`把 0 和 2 代進 \(x^2+1\)，得到 1 和 5。`],
    ['題目問第三年增加了多少，時間要從哪裡積到哪裡？', ['0 到 3', '2 到 3', '3 到 4'], 1, '第一年是 0 到 1，第二年是 1 到 2，第三年是 2 到 3。']
  ]
};
