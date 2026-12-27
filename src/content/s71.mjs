const R = String.raw;
export default {
  slug: '7-1', sec: '7.1', ch: 7, short: '分部積分', zh: '分部積分法', en: 'Integration by Parts', where: 'Section 7.1', plaque: '分部積分',
  lead: R`兩個不相干的函數乘在一起，代換積分拿它沒辦法，就用分部積分。考試範圍只有一題，但它要先代換、再分部，兩招都會用到。`,
  lead0: '分部積分法從頭講起，詳解課本 7.1 第 26 題，附考卷寫法。',
  ideaTitle: '把一個難的積分，換成一個簡單的',
  lesson: [
    { h: '它是乘法的微分公式倒過來', html: R`
<p>兩個函數相乘，微分是「前微後不微，加上前不微後微」：</p>
\[(uv)'=u'v+uv'\]
<p>兩邊都積分，左邊就變回 \(uv\)：</p>
\[uv=\int v\,du+\int u\,dv\]
<p>把其中一塊搬到另一邊，就是分部積分的公式：</p>
\[\int u\,dv=uv-\int v\,du\]
[[fig:parts]]
<p>它不會直接給你答案，而是<span class="dot">把左邊的積分換成右邊的積分</span>。只要右邊那個比較好算，就賺到了。</p>` },
    { h: '誰當 u，誰當 dv', html: R`
<p>題目裡相乘的兩個東西，一個拿來微分（當 \(u\)），一個拿來積分（當 \(dv\)）。挑法只有兩句話：</p>
<ul><li><strong>微分之後會變簡單的，當 u。</strong>像 \(x\) 微分變成 1，\(\ln x\) 微分變成 \(\frac1x\)。</li><li><strong>一看就會積分的，當 dv。</strong>像 \(e^x\,dx\)。</li></ul>
<div class="eg"><b>照著做一次：\(\displaystyle\int xe^x\,dx\)</b>
<p>\(x\) 微分變簡單，所以 \(u=x\)；\(e^x\) 很好積，所以 \(dv=e^x\,dx\)。</p>
\[\begin{aligned}u&=x&\qquad dv&=e^x\,dx\\ du&=dx&\qquad v&=e^x\end{aligned}\]
\[\int xe^x\,dx=xe^x-\int e^x\,dx=xe^x-e^x+C\]
<p class="zhu">如果反過來選 u = eˣ、dv = x dx，右邊會變成 ∫½x²eˣ dx，比原來還難。算到一半發現變難了，就換過來選。</p></div>` },
    { h: 'e 的負次方，積分多一個負號', html: R`
<p>這題會用到 \(\int e^{-u}\,du\)。\(-e^{-u}\) 微分的時候，次方 \(-u\) 的微分是 \(-1\)，負負得正，剛好回到 \(e^{-u}\)。所以</p>
\[\int e^{-u}\,du=-e^{-u}+C\]` },
    { h: '代換還是分部？', html: R`
<div class="tbl"><table><tr><th>題目長這樣</th><th>用哪一招</th></tr>
<tr><td>\(\int xe^{x^2}dx\)：次方是 \(x^2\)，旁邊剛好有它的微分（差一個常數）</td><td>代換，設 \(u=x^2\)</td></tr>
<tr><td>\(\int xe^{x}dx\)：\(x\) 和 \(e^x\) 沒有關係，只是乘在一起</td><td>分部</td></tr>
<tr><td>\(\int e^{-\sqrt x}dx\)：次方有根號，旁邊什麼都沒有</td><td>先代換把根號換掉，再分部</td></tr></table></div>` }
  ],
  problems: [{
    id: '7.1-26', ex: 26, page: 507, name: '先代換，再分部', fig: 'root26',
    key: '設 u = √x，dx = 2u du，變成 2∫ue⁻ᵘ du，再分部積分一次。',
    en: R`<p>Find the indefinite integral.</p>\[\int e^{-\sqrt x}\,dx\]<p><i>Hint:</i> First, make the substitution \(u=\sqrt x\); then integrate by parts.</p>`,
    zh: R`求這個不定積分。提示：先設 \(u=\sqrt x\) 做代換，再用分部積分。`,
    terms: [['substitution', '代換'], ['integrate by parts', '用分部積分']],
    look: R`<p>只有一個 \(e^{-\sqrt x}\)，看不到兩個東西相乘，好像不能分部。但是把 \(\sqrt x\) 換成 \(u\) 的時候，\(dx\) 會變成 \(2u\,du\)，多出一個 \(u\)，就變成「\(u\) 乘 \(e^{-u}\)」，可以分部了。</p>`,
    steps: [
      ['代換，dx 也要換', R`\[u=\sqrt x\;\Rightarrow\;x=u^2\;\Rightarrow\;dx=2u\,du\]<p class="zhu">先把 x 解出來再微分，不會有分數，比直接微分 √x 好算。</p>`],
      ['整題換成 u', R`\[\int e^{-\sqrt x}\,dx=\int e^{-u}\cdot2u\,du=2\int ue^{-u}\,du\]`],
      ['決定誰微分、誰積分', R`<p>\(u\) 微分之後變成 1，最簡單，所以拿它當公式裡的 \(u\)。剩下的 \(e^{-u}\,du\) 當 \(dv\)：</p>\[u=u,\quad dv=e^{-u}\,du\qquad\Rightarrow\qquad du=du,\quad v=-e^{-u}\]`],
      ['代公式', R`\[2\int ue^{-u}\,du=2\Bigl[u\cdot(-e^{-u})-\int(-e^{-u})\,du\Bigr]=2\Bigl[-ue^{-u}+\int e^{-u}\,du\Bigr]\]`],
      ['把剩下的積分算完', R`\[=2\bigl[-ue^{-u}-e^{-u}\bigr]+C=-2(u+1)e^{-u}+C\]<p>兩項都有 \(-e^{-u}\)，提出來就變成 \((u+1)\)。</p>`],
      ['換回 x', R`\[-2(\sqrt x+1)e^{-\sqrt x}+C\]`]
    ],
    traps: [R`把 \(dx\) 直接換成 \(du\)，漏掉 \(2u\)。這樣連分部都不用做，答案一定錯。`, R`\(v\) 寫成 \(e^{-u}\)，少了負號。`, R`減掉負的沒有變成加：\(-\int(-e^{-u})du=+\int e^{-u}du\)。`, R`前面的 2 只乘到第一項。用中括號把整串包起來就不會漏。`],
    exam: [
      [R`Let \(u=\sqrt x\). Then \(x=u^2\) and \(dx=2u\,du\).`, '第一招：代換。'],
      [R`\[\int e^{-\sqrt x}\,dx=2\int ue^{-u}\,du\]`, ''],
      [R`Integrate by parts with \(u=u,\;dv=e^{-u}\,du\); \(du=du,\;v=-e^{-u}\).`, '第二招：分部。四樣都寫出來。'],
      [R`\[2\int ue^{-u}\,du=2\Bigl[-ue^{-u}+\int e^{-u}\,du\Bigr]\]`, '負負得正，所以中間是加。'],
      [R`\[=2\bigl[-ue^{-u}-e^{-u}\bigr]+C=-2(u+1)e^{-u}+C\]`, ''],
      [R`\[\int e^{-\sqrt x}\,dx=-2(\sqrt x+1)e^{-\sqrt x}+C\]`, '換回 x，加 C。', 1]
    ],
    check: R`微分回去。用乘法的微分公式，\(-2(\sqrt x+1)e^{-\sqrt x}\) 會出現 \(-\dfrac{1}{\sqrt x}e^{-\sqrt x}\) 和 \(+\dfrac{\sqrt x+1}{\sqrt x}e^{-\sqrt x}\)，相加剩下 \(\dfrac{\sqrt x}{\sqrt x}e^{-\sqrt x}=e^{-\sqrt x}\)，回到題目。`
  }],
  quiz: [
    [R`\(\displaystyle\int x\ln x\,dx\) 要用分部積分，誰當 \(u\)？`, [R`\(\ln x\)`, R`\(x\)`, '都可以'], 0, R`\(\ln x\) 微分之後變成 \(\frac1x\)，變簡單了；而且 \(x\,dx\) 很好積。`],
    [R`\(\displaystyle\int e^{-u}\,du\) 等於？`, [R`\(e^{-u}+C\)`, R`\(-ue^{-u}+C\)`, R`\(-e^{-u}+C\)`], 2, R`把 \(-e^{-u}\) 微分，負負得正，剛好是 \(e^{-u}\)。`]
  ]
};
