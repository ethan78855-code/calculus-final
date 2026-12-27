const R = String.raw;
export default {
  slug: '6-6', sec: '6.6', ch: 6, short: '兩線之間', zh: '兩條曲線之間的面積', en: 'Area Between Two Curves', where: 'Section 6.6', plaque: '兩線之間',
  lead: R`整節只有一句話：每一條的高度是「上面減下面」，全部加起來就是面積。難的地方在看圖：誰在上面、從哪裡到哪裡、中途有沒有換人。`,
  lead0: '兩條曲線之間的面積怎麼算，詳解課本 6.6 第 8、42 題，附考卷寫法。',
  ideaTitle: '上面減下面，加起來',
  lesson: [
    { h: '一條細長條的高度', html: R`
<p>把區域切成很多直的細長條。每一條的頂端碰到上面那條線 \(f(x)\)，底端碰到下面那條線 \(g(x)\)，所以高度是 \(f(x)-g(x)\)，寬度是 \(dx\)。</p>
\[A=\int_a^b\bigl[f(x)-g(x)\bigr]\,dx\qquad(\text{上}-\text{下})\]
[[fig:strip0]]
<p>就算區域跑到 \(x\) 軸下面也一樣。只要是上面減下面，高度就是正的，不用另外處理正負。</p>` },
    { h: '四個步驟', html: R`
<ol><li><strong>畫圖。</strong>不用很準，看得出誰在上面就好。</li><li><strong>找交點。</strong>讓兩個函數相等，解出 \(x\)。交點就是上下限。</li><li><strong>判斷誰在上面。</strong>在兩個交點中間隨便挑一個 \(x\) 代進去，值比較大的就是上面。</li><li><strong>積分。</strong>如果上面或下面中途換成另一條線，就在換的地方切開，分開算再相加。</li></ol>
<div class="eg"><b>照步驟做一次：y = x + 2 和 y = x² 圍成的面積</b>
<p>交點：\(x^2=x+2\)，也就是 \((x-2)(x+1)=0\)，所以 \(x=-1\) 和 \(2\)。中間挑 \(x=0\)，直線是 2、拋物線是 0，直線在上面。</p>
\[\int_{-1}^2(x+2-x^2)\,dx=\Bigl[\tfrac{x^2}2+2x-\tfrac{x^3}3\Bigr]_{-1}^2=\tfrac{10}3-\bigl(-\tfrac76\bigr)=\tfrac92\]</div>` }
  ],
  problems: [{
    id: '6.6-8', ex: 8, page: 476, name: '三條線圍出的塗色區域', fig: 'reg8',
    key: '底在 x = 0 換人，所以分兩塊：左塊 12，右塊 10。',
    en: R`<p>Find the area of the shaded region.</p>[[bare:stmt8]]`,
    zh: R`求塗色區域的面積。圖上三條線是 \(y=x+6\)、\(y=-\tfrac12x\)、\(y=x^3\)。`,
    terms: [['shaded region', '塗色（陰影）的區域']],
    look: R`<p>這種題目一定會附圖，先從圖上讀出三件事：</p><ul><li>上面一直是同一條線 \(y=x+6\)。</li><li>下面在 \(x=0\) 換人：左邊是 \(y=-\tfrac12x\)，右邊是 \(y=x^3\)。</li><li>左右兩端是線的交點，要自己算。</li></ul><p>底換人了，就不能用一個積分算完，要從 \(x=0\) 切開。</p>`,
    steps: [
      ['找左邊的交點', R`<p>左端是 \(y=x+6\) 和 \(y=-\tfrac12x\) 相交：</p>\[x+6=-\tfrac12x\;\Rightarrow\;\tfrac32x=-6\;\Rightarrow\;x=-4\]`],
      ['找右邊的交點', R`<p>右端是 \(y=x+6\) 和 \(y=x^3\) 相交：\(x^3-x-6=0\)。代小整數試試看，\(x=2\) 時 \(8-2-6=0\)，成立。</p><p class="zhu">三次方程式看到整數係數，先試 1、2、3、−1、−2 通常就會中。圖上右邊只有一個交點，找到就可以停。</p>`],
      ['左塊的積分', R`<p>上面減下面。減負的會變成加：</p>\[\int_{-4}^0\Bigl[(x+6)-\bigl(-\tfrac12x\bigr)\Bigr]dx=\int_{-4}^0\Bigl(\tfrac32x+6\Bigr)dx\]\[=\Bigl[\tfrac34x^2+6x\Bigr]_{-4}^0=0-(12-24)=12\]`],
      ['右塊的積分', R`\[\int_0^2\bigl[(x+6)-x^3\bigr]dx=\Bigl[\tfrac{x^2}2+6x-\tfrac{x^4}4\Bigr]_0^2=2+12-4=10\]`],
      ['相加', R`\[A=12+10=22\]`]
    ],
    traps: [R`從 \(-4\) 到 \(2\) 只寫一個積分。下面的線不是同一條，一定要切開。`, R`\((x+6)-(-\tfrac12x)\) 寫成 \(x+6-\tfrac12x\)。減負的要變加。`, R`代 \(-4\) 的時候弄錯：\(\tfrac34\cdot16=12\)，\(6\cdot(-4)=-24\)，所以括號裡是 \(-12\)，前面再減，變成 \(+12\)。`],
    exam: [
      [R`Left intersection: \(\;x+6=-\tfrac12x\;\Rightarrow\;x=-4\).`, '上下限是自己算出來的，要寫過程。'],
      [R`Right intersection: \(\;x+6=x^3\;\Rightarrow\;x^3-x-6=0\;\Rightarrow\;x=2\).`, '試代 x = 2 成立。'],
      [R`\[A=\int_{-4}^0\Bigl[(x+6)-\bigl(-\tfrac12x\bigr)\Bigr]dx+\int_0^2\bigl[(x+6)-x^3\bigr]dx\]`, '這行是整題的重點：切成兩塊，各自上減下。'],
      [R`\[=\Bigl[\tfrac34x^2+6x\Bigr]_{-4}^0+\Bigl[\tfrac12x^2+6x-\tfrac14x^4\Bigr]_0^2\]`, ''],
      [R`\[=12+10=22\ \text{square units}\]`, '', 1]
    ],
    check: R`左塊其實是三角形。\(x=0\) 那條直邊從 0 到 6，長 6；另一個角在 \(x=-4\)，距離 4。面積 \(\tfrac12\times6\times4=12\)，對上了。`
  }, {
    id: '6.6-42', ex: 42, page: 476, name: '直線和曲線圍出的區域', fig: 'reg42',
    key: '交點 x = 0 和 3（不能把 x 約掉）。後半用 u = x + 1，上下限變 1 到 4。',
    en: R`<p>Sketch the graphs of the functions \(f\) and \(g\), and find the area of the region completely enclosed by them.</p>\[f(x)=2x\qquad\text{and}\qquad g(x)=x\sqrt{x+1}\]`,
    zh: R`畫出 \(f(x)=2x\) 和 \(g(x)=x\sqrt{x+1}\) 的圖形，求兩者完全圍住的區域面積。`,
    terms: [['sketch the graphs', '畫出圖形（草圖就好）'], ['completely enclosed', '完全圍住']],
    look: R`<p>兩條線在哪裡相交，哪裡就是邊界。所以順序是：找交點、判斷誰在上面、積分。後半段的 \(x\sqrt{x+1}\) 要再用一次代換。</p>`,
    steps: [
      ['先看範圍', R`<p>根號裡面不能是負的，所以 \(g\) 只在 \(x\ge-1\) 有圖形。</p>`],
      ['找交點', R`<p>讓兩個相等，全部搬到同一邊，提出 \(x\)：</p>\[2x=x\sqrt{x+1}\;\Rightarrow\;x\bigl(2-\sqrt{x+1}\bigr)=0\]<p>所以 \(x=0\)，或者 \(\sqrt{x+1}=2\)，也就是 \(x=3\)。</p><p class="zhu">不要一開始就把兩邊的 x 約掉。約掉的話會漏掉 x = 0 這個交點，下限就不見了。</p>`],
      ['誰在上面', R`<p>中間挑 \(x=1\)：\(f(1)=2\)，\(g(1)=\sqrt2\approx1.41\)。直線在上面。</p>`],
      ['列式，拆成兩個積分', R`\[A=\int_0^3\bigl(2x-x\sqrt{x+1}\bigr)dx=\int_0^32x\,dx-\int_0^3x\sqrt{x+1}\,dx\]<p>第一個很快：\(\bigl[x^2\bigr]_0^3=9\)。</p>`],
      ['第二個用代換', R`<p>設 \(u=x+1\)，\(du=dx\)，剩下的 \(x\) 換成 \(u-1\)。上下限：\(0\to1\)，\(3\to4\)。</p>\[\int_1^4(u-1)\sqrt u\,du=\int_1^4\bigl(u^{3/2}-u^{1/2}\bigr)du=\Bigl[\tfrac25u^{5/2}-\tfrac23u^{3/2}\Bigr]_1^4\]`],
      ['代數字', R`<p>\(4^{5/2}=2^5=32\)，\(4^{3/2}=2^3=8\)：</p>\[\Bigl(\tfrac{64}5-\tfrac{16}3\Bigr)-\Bigl(\tfrac25-\tfrac23\Bigr)=\tfrac{62}5-\tfrac{14}3=\tfrac{186-70}{15}=\tfrac{116}{15}\]`],
      ['相減', R`\[A=9-\tfrac{116}{15}=\tfrac{135-116}{15}=\tfrac{19}{15}\approx1.27\]`]
    ],
    traps: [R`兩邊同除以 \(x\)，漏掉 \(x=0\)。`, R`把 \(x\sqrt{x+1}\) 的 \(x\) 忘在外面。\(u=x+1\) 的時候，\(x\) 要換成 \(u-1\)。`, R`以為區域從 \(-1\) 開始。\(x=-1\) 時兩條線的高度是 \(-2\) 和 \(0\)，沒有碰在一起，那裡沒有封口。`, '題目有說 sketch，沒畫圖會少分。圖上標出兩個交點 (0, 0) 和 (3, 6)。'],
    exam: [
      [R`<em>(Sketch: the line \(y=2x\) lies above \(y=x\sqrt{x+1}\) between \((0,0)\) and \((3,6)\).)</em>`, '先畫草圖，標兩個交點，中間塗色。'],
      [R`\(2x=x\sqrt{x+1}\;\Rightarrow\;x\bigl(2-\sqrt{x+1}\bigr)=0\;\Rightarrow\;x=0\) or \(x=3\).`, '提出 x，不要約掉。'],
      [R`On \([0,3]\), \(f(x)\ge g(x)\) \(\;\bigl(\)e.g. \(f(1)=2>\sqrt2=g(1)\bigr)\).`, '代一個數說明誰在上面。'],
      [R`\[A=\int_0^3\bigl(2x-x\sqrt{x+1}\bigr)dx=\Bigl[x^2\Bigr]_0^3-\int_0^3x\sqrt{x+1}\,dx\]`, ''],
      [R`Let \(u=x+1\), \(\;x=u-1\), \(\;du=dx\); \(\;x=0\Rightarrow u=1\), \(\;x=3\Rightarrow u=4\).`, ''],
      [R`\[\int_1^4\bigl(u^{3/2}-u^{1/2}\bigr)du=\Bigl[\tfrac25u^{5/2}-\tfrac23u^{3/2}\Bigr]_1^4=\tfrac{116}{15}\]`, ''],
      [R`\[A=9-\tfrac{116}{15}=\tfrac{19}{15}\approx1.27\ \text{square units}\]`, '', 1]
    ],
    check: R`看高度估一下。區域寬 3，最高的地方大約在 \(x=1.4\)，高度約 0.63，平均起來一定比 0.63 小，所以面積應該比 \(3\times0.63\approx1.9\) 小。1.27 合理。`
  }],
  quiz: [
    ['區域有一部分在 x 軸下面，面積要怎麼算？', ['還是上面減下面，不用特別處理', '在 x 軸下面的部分要加負號', '兩條線都要取絕對值'], 0, '上面減下面算的是兩條線的距離，和 x 軸在哪裡沒有關係。'],
    ['什麼時候要把積分切成兩段？', ['經過 x = 0 的時候', '有三條線的時候', '上面或下面換成另一條線的時候'], 2, '關鍵是「頂」或「底」有沒有換人。第 8 題剛好在 x = 0 換，不是因為 0 這個數字特別。']
  ]
};
