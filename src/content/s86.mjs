const R = String.raw;
export default {
  slug: '8-6', sec: '8.6', ch: 8, short: '二重積分', zh: '二重積分', en: 'Double Integrals', where: 'Section 8.6', plaque: '二重積分',
  lead: R`單變數的積分是把長條加成面積，二重積分是把切片加成體積。考試那題問平均值：把體積除以底面積就好，但是切的方向選錯會完全算不出來。`,
  lead0: '二重積分、積分順序與平均值從頭講起，詳解課本 8.6 第 45 題，附考卷寫法。',
  ideaTitle: '切成一片一片，加起來就是體積',
  lesson: [
    { h: '二重積分算的是體積', html: R`
<p>\(\displaystyle\iint_Rf(x,y)\,dA\)：\(R\) 是地板上的一塊區域，\(f(x,y)\) 是屋頂的高度，\(dA\) 是地板上一小塊的面積。高度乘上一小塊面積，全部加起來，就是屋頂底下的體積。</p>` },
    { h: '算法：先算一刀的斷面，再把斷面加起來', html: R`
<p>像切吐司。先算<strong>一片的斷面積</strong>（裡面那層積分），再把<strong>每一片加起來</strong>（外面那層積分）。算裡面的時候，另一個變數當成常數。</p>
<div class="eg"><b>例子：\(\displaystyle\int_0^1\int_0^2(x+2y)\,dy\,dx\)</b>
<p>裡面寫 \(dy\)，所以先對 \(y\) 積分，\(x\) 當成常數：</p>
\[\int_0^2(x+2y)\,dy=\Bigl[xy+y^2\Bigr]_{y=0}^{y=2}=2x+4\]
<p>再對 \(x\) 積分：</p>
\[\int_0^1(2x+4)\,dx=\Bigl[x^2+4x\Bigr]_0^1=5\]</div>` },
    { h: '地板不是長方形的時候', html: R`
<p>如果 \(R\) 是三角形，每一刀的長度就不一樣，所以<strong>裡面那層的上下限會有變數</strong>，外面那層的上下限一定是數字。</p>
<p>找上下限的方法：先決定刀的方向，畫一條代表的刀，看它<span class="dot">從哪條邊進去、從哪條邊出來</span>，這兩條邊就是裡面的上下限；再看刀從哪裡掃到哪裡，就是外面的上下限。</p>
<p>先 \(dy\) 是直著切，先 \(dx\) 是橫著切。兩種算出來的體積一樣，但是難度可能差很多。</p>` },
    { h: '平均值：把山剷平', html: R`
<p>把整塊體積剷平，變成一塊高度一樣的，那個高度就是平均值。體積等於底面積乘高度，所以</p>
\[\text{average value}=\frac{1}{\text{area of }R}\iint_Rf(x,y)\,dA\]
[[fig:avg]]
<p>上面的例子裡，\(R\) 是 \(1\times2\) 的長方形，體積 5，平均值就是 \(\frac52\)。</p>` }
  ],
  problems: [{
    id: '8.6-45', ex: 45, page: 632, name: '三角形上的平均值', fig: 'tri45',
    key: '一定要先 dy 再 dx。體積 ½(1 − e⁻¹)，再除以三角形面積 ½。',
    en: R`<p>Find the average value of the function \(f(x,y)\) over the plane region \(R\).</p>\[f(x,y)=e^{-x^2}\]<p>\(R\) is the triangle with vertices \((0,0)\), \((1,0)\), and \((1,1)\).</p>`,
    zh: R`求 \(f(x,y)=e^{-x^2}\) 在三角形區域 R 上的平均值，三個頂點是 (0, 0)、(1, 0)、(1, 1)。`,
    terms: [['average value … over R', '在區域 R 上的平均值'], ['plane region', '平面區域'], ['vertices', '頂點']],
    look: R`<p>先畫三角形：底邊在 \(x\) 軸上從 0 到 1，右邊是直線 \(x=1\)，斜邊從 \((0,0)\) 到 \((1,1)\)，也就是 \(y=x\)。</p><p>再決定刀的方向。函數是 \(e^{-x^2}\)，對 \(x\) 積分寫不出答案（它沒有用一般函數寫得出來的反導數），所以<strong>一定要先對 \(y\) 積分</strong>。對 \(y\) 來說 \(e^{-x^2}\) 只是常數，很好積。</p>`,
    steps: [
      ['決定上下限', R`<p>直著切一刀：從 \(x\) 軸（\(y=0\)）進去，從斜邊（\(y=x\)）出來。刀從 \(x=0\) 掃到 \(x=1\)：</p>\[\iint_Re^{-x^2}\,dA=\int_0^1\int_0^xe^{-x^2}\,dy\,dx\]`],
      ['先算裡面', R`<p>\(e^{-x^2}\) 裡沒有 \(y\)，當成常數：</p>\[\int_0^xe^{-x^2}\,dy=\Bigl[y\,e^{-x^2}\Bigr]_{y=0}^{y=x}=xe^{-x^2}\]<p class="zhu">這一步多出來的 x，剛好就是下一步代換需要的東西。</p>`],
      ['再算外面', R`<p>設 \(u=-x^2\)，\(du=-2x\,dx\)，所以 \(x\,dx=-\tfrac12du\)：</p>\[\int_0^1xe^{-x^2}\,dx=\Bigl[-\tfrac12e^{-x^2}\Bigr]_0^1=-\tfrac12e^{-1}+\tfrac12=\tfrac12\bigl(1-e^{-1}\bigr)\]`],
      ['除以三角形的面積', R`<p>底 1、高 1，面積 \(\tfrac12\)。除以 \(\tfrac12\) 就是乘以 2：</p>\[\frac{\tfrac12(1-e^{-1})}{\tfrac12}=1-\frac1e\approx0.632\]`]
    ],
    traps: [R`先對 \(x\) 積分。會卡在 \(\int e^{-x^2}\,dx\)，寫不下去。`, '算完體積就停了，忘了除以面積。', R`裡面的上限寫成 1。\(y\) 只走到斜邊 \(y=x\)，不是走到 1。`, R`\(e^0=1\) 不是 0，所以代 0 的那一項是 \(-\tfrac12\)，不能省略。`],
    exam: [
      [R`<em>(Sketch \(R\): bounded by \(y=0\), \(y=x\), and \(x=1\).)</em> \(\;\)Area of \(R=\tfrac12(1)(1)=\tfrac12\).`, '畫三角形，標出 y = x 和 x = 1。'],
      [R`\[\iint_Re^{-x^2}\,dA=\int_0^1\int_0^xe^{-x^2}\,dy\,dx\]`, '先 dy。上下限從圖上看。'],
      [R`\[=\int_0^1\Bigl[y\,e^{-x^2}\Bigr]_{y=0}^{y=x}dx=\int_0^1xe^{-x^2}\,dx\]`, ''],
      [R`\[=\Bigl[-\tfrac12e^{-x^2}\Bigr]_0^1=\tfrac12\bigl(1-e^{-1}\bigr)\]`, ''],
      [R`\[\text{Average value}=\frac{1}{1/2}\cdot\tfrac12\bigl(1-e^{-1}\bigr)=1-\frac1e\approx0.632\]`, '最後除以面積。', 1]
    ],
    check: R`平均值一定在最低和最高之間。在三角形裡 \(x\) 從 0 到 1，\(e^{-x^2}\) 最高是 1，最低是 \(e^{-1}\approx0.368\)。0.632 在中間，合理。`
  }],
  quiz: [
    [R`\(\displaystyle\int_0^1\int_0^{x}f\,dy\,dx\)，先對誰積分？`, [R`\(y\)`, R`\(x\)`, '哪個先都可以'], 0, R`從裡面往外算。裡面寫的是 \(dy\)，所以先對 \(y\)。`],
    ['體積是 6，底面積是 3，平均值是？', ['18', '½', '2'], 2, '平均高度等於體積除以底面積，6 ÷ 3 = 2。']
  ]
};
