const R = String.raw;
export default {
  slug: '7-4', sec: '7.4', ch: 7, short: '瑕積分', zh: '瑕積分', en: 'Improper Integrals', where: 'Section 7.4', plaque: '瑕積分',
  lead: R`積分的範圍一路到無窮遠。兩題長得很像，一題發散、一題收斂，差別就在左半邊。考卷上最重要的是把「先走到 b，再讓 b 變無窮大」這個過程寫出來。`,
  lead0: '瑕積分的收斂與發散從頭講起，詳解課本 7.4 第 43、44 題，附考卷寫法。',
  ideaTitle: '先走到 b，再讓 b 一直走下去',
  lesson: [
    { h: '∞ 不能直接代進去', html: R`
<p>\(\displaystyle\int_1^\infty\frac{1}{x^2}\,dx\) 是曲線底下、從 1 一直往右沒有盡頭的面積。\(\infty\) 不是一個數，不能代進反導數。做法分兩步：</p>
<ol><li>先找一個普通的數 \(b\) 當終點，照平常算出 \(\int_1^b\)。</li><li>再讓 \(b\) 一直變大，看結果會不會停在某個數。</li></ol>
\[\int_1^\infty\frac1{x^2}\,dx=\lim_{b\to\infty}\int_1^b\frac1{x^2}\,dx=\lim_{b\to\infty}\Bigl[-\frac1x\Bigr]_1^b=\lim_{b\to\infty}\Bigl(1-\frac1b\Bigr)=1\]
<p>會停在一個數，叫<strong>收斂</strong>（convergent），那個數就是答案。停不下來，叫<strong>發散</strong>（divergent），沒有答案。</p>
[[fig:improper]]
<p>兩條曲線看起來都越來越貼近 \(x\) 軸，但是 \(\frac1x\) 下降得不夠快，面積會一直累積上去。所以<span class="dot">不能用眼睛看，一定要算極限</span>。</p>` },
    { h: '兩邊都到無窮遠，要從中間切開', html: R`
<p>\(\int_{-\infty}^{\infty}\) 有兩個方向都走不完，所以從中間切成兩半（切在 0 最方便），<strong>各自取極限</strong>：</p>
\[\int_{-\infty}^\infty f(x)\,dx=\lim_{a\to-\infty}\int_a^0f(x)\,dx+\lim_{b\to\infty}\int_0^bf(x)\,dx\]
<p><strong>兩半都收斂</strong>，整題才收斂，答案是兩個相加。<strong>只要有一半發散，整題就發散</strong>，另一半是多少都沒有用。</p>
<div class="eg"><b>左右對稱，也不能直接說等於 0</b>
<p>\(\int_{-\infty}^\infty x\,dx\) 的左邊是負的、右邊是正的，形狀一模一樣。但是右半邊 \(\lim_{b\to\infty}\frac{b^2}2=\infty\)，已經發散了，所以整題發散，不是 0。</p>
<p>要先確認兩半都停得下來，才可以拿來抵消。第 44 題考的就是這件事。</p></div>` },
    { h: '這兩題會用到的極限', html: R`
<div class="tbl"><table><tr><th>式子</th><th>結果</th><th>白話</th></tr>
<tr><td>\(\displaystyle\lim_{b\to\infty}e^{-b}\)</td><td>\(0\)</td><td>\(e\) 的很大的負次方，幾乎是 0</td></tr>
<tr><td>\(\displaystyle\lim_{b\to\infty}\ln(1+e^{-b})\)</td><td>\(\ln1=0\)</td><td>裡面剩下 1</td></tr>
<tr><td>\(\displaystyle\lim_{a\to-\infty}e^{-a}\)</td><td>\(\infty\)</td><td>\(a=-100\) 的時候，\(-a=100\)，是 \(e^{100}\)</td></tr>
<tr><td>\(\displaystyle\lim_{a\to-\infty}e^{-a^2}\)</td><td>\(0\)</td><td>\(a\) 平方之後一定是正的，前面再加負號，所以又變成很大的負次方</td></tr></table></div>
<p class="zhu">後面兩行最容易弄混。次方是 −a 還是 −a²，就是第 43 題發散、第 44 題收斂的原因。</p>` }
  ],
  problems: [{
    id: '7.4-43', ex: 43, page: 540, name: '左半邊停不下來', fig: 'wall43',
    key: '從 0 切成兩半。左半邊 ln(1 + e⁻ᵃ) 會跑到 ∞，所以整題發散。',
    en: R`<p>Evaluate the improper integral whenever it is convergent.</p>\[\int_{-\infty}^{\infty}\frac{e^{-x}}{1+e^{-x}}\,dx\]`,
    zh: '這個瑕積分如果收斂，求出它的值。',
    terms: [['improper integral', '瑕積分'], ['whenever it is convergent', '如果它收斂的話（也可能發散，要自己判斷）']],
    look: R`<p>兩邊都到無窮遠，所以從 0 切成兩半。積分的部分用代換：分母是 \(1+e^{-x}\)，它的微分 \(-e^{-x}\) 剛好在分子（差一個負號）。</p>`,
    steps: [
      ['先不管上下限，把反導數找出來', R`<p>設 \(u=1+e^{-x}\)，\(du=-e^{-x}\,dx\)，所以 \(e^{-x}\,dx=-du\)：</p>\[\int\frac{e^{-x}}{1+e^{-x}}\,dx=-\int\frac{du}{u}=-\ln|u|+C=-\ln(1+e^{-x})+C\]<p>\(1+e^{-x}\) 一定是正的，絕對值可以拿掉。</p>`],
      ['從 0 切開', R`\[\int_{-\infty}^\infty=\lim_{a\to-\infty}\int_a^0+\lim_{b\to\infty}\int_0^b\]`],
      ['算左半邊', R`\[\lim_{a\to-\infty}\Bigl[-\ln(1+e^{-x})\Bigr]_a^0=\lim_{a\to-\infty}\Bigl[-\ln2+\ln(1+e^{-a})\Bigr]\]<p>代 0 的時候 \(e^0=1\)，所以是 \(\ln(1+1)=\ln2\)。\(a\) 往負的方向走，\(e^{-a}\) 越來越大，\(\ln\) 也跟著一直變大，沒有停下來：</p>\[=\infty\]`],
      ['下結論', R`<p>左半邊已經發散，整題就是<strong>發散</strong>，右半邊不用算也可以。</p><p>（右半邊其實是 \(\ln2\)，有停下來，但是救不了整題。）</p>`]
    ],
    traps: [R`直接代 \(\pm\infty\)，沒有寫 \(\lim\)。這一節考的就是取極限的過程。`, R`看到 \(e\) 的負次方就說趨近 0。\(a\to-\infty\) 的時候，\(-a\) 是正的，\(e^{-a}\) 會變得很大。`, R`只算右半邊得到 \(\ln2\)，就當成答案。`, '左右用同一個字母 b 一起走。兩邊要各自取極限，用 a 和 b 分開寫。'],
    exam: [
      [R`Let \(u=1+e^{-x}\), \(\;du=-e^{-x}\,dx\). \(\;\displaystyle\int\frac{e^{-x}}{1+e^{-x}}\,dx=-\ln(1+e^{-x})+C\).`, '先把反導數找好。'],
      [R`\[\int_{-\infty}^{\infty}\frac{e^{-x}}{1+e^{-x}}\,dx=\lim_{a\to-\infty}\int_a^0\frac{e^{-x}}{1+e^{-x}}\,dx+\lim_{b\to\infty}\int_0^b\frac{e^{-x}}{1+e^{-x}}\,dx\]`, '一定要寫 lim，而且分兩半。'],
      [R`\[\lim_{a\to-\infty}\int_a^0\frac{e^{-x}}{1+e^{-x}}\,dx=\lim_{a\to-\infty}\Bigl[-\ln2+\ln(1+e^{-a})\Bigr]=\infty\]`, 'a → −∞ 時 e⁻ᵃ → ∞。'],
      [R`Since one of the two integrals diverges, the improper integral is <strong>divergent</strong>.`, '一半發散，整題就發散。', 1]
    ],
    check: R`看被積分的函數本身：\(x\) 往左走，\(e^{-x}\) 變得很大，分子分母幾乎一樣，整個值趨近 1。高度一直接近 1、長度無限長，面積當然停不下來。`
  }, {
    id: '7.4-44', ex: 44, page: 540, name: '兩半都停得下來，才能抵消', fig: 'odd44',
    key: '兩半分別是 −½ ln 2 和 ½ ln 2，都收斂，所以答案是 0。兩半都要寫。',
    en: R`<p>Evaluate the improper integral whenever it is convergent.</p>\[\int_{-\infty}^{\infty}\frac{xe^{-x^2}}{1+e^{-x^2}}\,dx\]`,
    zh: '這個瑕積分如果收斂，求出它的值。',
    terms: [['improper integral', '瑕積分'], ['convergent', '收斂']],
    look: R`<p>和上一題很像，但是次方變成 \(-x^2\)，分子多一個 \(x\)。分母微分會得到 \(-2xe^{-x^2}\)，剛好需要那個 \(x\)，所以一樣用代換。</p><p>\(x^2\) 不管左邊右邊都是正的，所以兩邊的 \(e^{-x^2}\) 都會趨近 0，這次左右都有機會停下來。</p>`,
    steps: [
      ['找反導數', R`<p>設 \(u=1+e^{-x^2}\)。次方 \(-x^2\) 的微分是 \(-2x\)，所以</p>\[du=-2xe^{-x^2}\,dx\;\Rightarrow\;xe^{-x^2}\,dx=-\tfrac12\,du\]\[\int\frac{xe^{-x^2}}{1+e^{-x^2}}\,dx=-\tfrac12\int\frac{du}u=-\tfrac12\ln(1+e^{-x^2})+C\]`],
      ['算右半邊', R`\[\lim_{b\to\infty}\Bigl[-\tfrac12\ln(1+e^{-x^2})\Bigr]_0^b=\lim_{b\to\infty}\Bigl[-\tfrac12\ln(1+e^{-b^2})+\tfrac12\ln2\Bigr]\]<p>\(e^{-b^2}\to0\)，第一項變成 \(-\tfrac12\ln1=0\)，剩下 \(\tfrac12\ln2\)。收斂。</p>`],
      ['算左半邊', R`\[\lim_{a\to-\infty}\Bigl[-\tfrac12\ln(1+e^{-x^2})\Bigr]_a^0=\lim_{a\to-\infty}\Bigl[-\tfrac12\ln2+\tfrac12\ln(1+e^{-a^2})\Bigr]\]<p>\(a^2\) 是很大的正數，\(e^{-a^2}\to0\)，第二項變成 0，剩下 \(-\tfrac12\ln2\)。也收斂。</p>`],
      ['相加', R`<p>兩半都收斂，才可以加：</p>\[-\tfrac12\ln2+\tfrac12\ln2=0\]`]
    ],
    traps: [R`直接寫「奇函數，所以是 0」。沒有先說明兩半都收斂，理由就不完整。`, R`把 \(e^{-a^2}\) 當成會變很大。先平方再加負號，所以是趨近 0。`, R`漏掉 \(\tfrac12\)。\(du\) 裡面有 \(-2x\)，題目只有 \(x\)。`],
    exam: [
      [R`Let \(u=1+e^{-x^2}\), \(\;du=-2xe^{-x^2}\,dx\). \(\;\displaystyle\int\frac{xe^{-x^2}}{1+e^{-x^2}}\,dx=-\tfrac12\ln(1+e^{-x^2})+C\).`, ''],
      [R`\[\lim_{b\to\infty}\int_0^b\frac{xe^{-x^2}}{1+e^{-x^2}}\,dx=\lim_{b\to\infty}\Bigl[-\tfrac12\ln(1+e^{-b^2})+\tfrac12\ln2\Bigr]=\tfrac12\ln2\]`, '右半邊收斂。'],
      [R`\[\lim_{a\to-\infty}\int_a^0\frac{xe^{-x^2}}{1+e^{-x^2}}\,dx=\lim_{a\to-\infty}\Bigl[-\tfrac12\ln2+\tfrac12\ln(1+e^{-a^2})\Bigr]=-\tfrac12\ln2\]`, '左半邊也收斂。'],
      [R`Both integrals converge, so`, '這句話要寫，它是可以相加的理由。'],
      [R`\[\int_{-\infty}^\infty\frac{xe^{-x^2}}{1+e^{-x^2}}\,dx=-\tfrac12\ln2+\tfrac12\ln2=0\]`, '', 1]
    ],
    check: R`把 \(x\) 換成 \(-x\)，整個函數剛好變號，圖形左右對稱、一正一負，所以兩半一定差一個負號。算出來一個是 \(\tfrac12\ln2\)、另一個是 \(-\tfrac12\ln2\)，符合。`
  }],
  quiz: [
    [R`左半邊收斂到 3，右半邊發散，整個積分是？`, ['0', '3', '發散'], 2, '只要有一半發散，整題就發散。'],
    [R`\(a\to-\infty\) 的時候，哪一個會跑到 \(\infty\)？`, [R`\(e^{a}\)`, R`\(e^{-a}\)`, R`\(e^{-a^2}\)`], 1, R`代 \(a=-10\) 看看：\(e^{a}=e^{-10}\) 很小，\(e^{-a}=e^{10}\) 很大，\(e^{-a^2}=e^{-100}\) 很小。`]
  ]
};
