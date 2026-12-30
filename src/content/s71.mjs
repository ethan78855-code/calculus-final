const R = String.raw;
export default {
  slug: '7-1', sec: '7.1', ch: 7, short: '分部積分', zh: '分部積分法', en: 'Integration by Parts', where: 'Section 7.1',
  lead0: '分部積分法從最基本講起，一步一步解課本 7.1 第 26 題，附考卷寫法。',
  problems: [{
    id: '7.1-26', ex: 26, page: 507, name: '先代換，再分部',
    lead: R`學會分部積分。這一題要先換字母，再分部，兩招接在一起用。`,
    key: R`設 \(u=\sqrt x\)，\(dx=2u\,du\)，變成 \(2\int ue^{-u}\,du\)，再分部積分一次。`,
    en: R`<p>Find the indefinite integral.</p>\[\int e^{-\sqrt x}\,dx\]<p><i>Hint:</i> First, make the substitution \(u=\sqrt x\); then integrate by parts.</p>`,
    zh: R`求這個不定積分。提示：先設 \(u=\sqrt x\) 做代換，再用分部積分。`,
    terms: [['indefinite integral', R`不定積分（答案要加 \(C\)）`], ['substitution', '代換，把一坨東西換成一個字母'], ['integrate by parts', '用分部積分']],
    look: R`<p>\(\int\) 這個拉長的 S 是<strong>積分符號</strong>，後面的 \(dx\) 是說：這裡會變的字母是 \(x\)。</p>
<p>題目問的是：<span class="dot">哪一個函數，微分之後會變成</span> \(e^{-\sqrt x}\)？</p>
<p>\(e\) 是一個固定的數，大約 2.718。它的次方是 \(-\sqrt x\)，裡面有根號，所以沒有現成的公式。</p>
<p>提示已經把路線告訴你了，分兩段：</p>
<ol><li>先設 \(u=\sqrt x\)，把根號換掉。</li><li>再用分部積分。</li></ol>
<p>這兩招下面都從頭教。</p>`,
    base: [
      { h: 'e 的次方，微分還是自己', html: R`
<p>\(e^u\) 有一個很特別的地方：微分之後還是 \(e^u\)。所以積分也是它自己：</p>
\[\int e^u\,du=e^u+C\]
<p>次方如果是 \(-u\)，微分的時候要再乘上裡面的微分。\(-u\) 的微分是 \(-1\)，所以 \(e^{-u}\) 微分之後是 \(-e^{-u}\)，多了一個負號。</p>
<p>積分是倒著做，所以要先放一個負號，把它抵掉：</p>
\[\int e^{-u}\,du=-e^{-u}+C\]
<p>檢查一下：\(-e^{-u}\) 微分，負負得正，變成 \(e^{-u}\)，對。</p>
<p>後面的 \(+C\) 是「可能還差一個常數」。常數微分之後是 0，光看微分的結果，看不出原來有沒有加。</p>`,
        think: [R`\(e^{-u}\) 的次方是負的，那它的值是正的還是負的？`, R`正的。\(e^{-u}=\dfrac{1}{e^u}\)，只是變小，不會變成負數。`] },
      { h: '兩個東西相乘，怎麼微分', html: R`
<p>兩個函數 \(u\) 和 \(v\) 相乘的時候，不能各自微分再相乘。規則是<strong>輪流微分，再加起來</strong>（一撇 \('\) 是微分的意思）：</p>
\[(u\,v)'=u'\,v+u\,v'\]
<p>例如 \(x\cdot e^x\)：</p>
<ul><li>先微分前面的 \(x\)，變成 1，後面照抄：\(1\cdot e^x\)。</li><li>再微分後面的 \(e^x\)，還是 \(e^x\)，前面照抄：\(x\cdot e^x\)。</li></ul>
<p>加起來是 \(e^x+xe^x\)。</p>`,
        think: [R`\(x\cdot e^{-x}\) 微分之後是多少？`, R`\(1\cdot e^{-x}+x\cdot(-e^{-x})=e^{-x}-xe^{-x}\)。`] },
      { h: '分部積分，就是上面那條倒過來', html: R`
<p>把剛剛那條規則，兩邊都積分：</p>
\[\int(uv)'\,dx=\int u'\,v\,dx+\int u\,v'\,dx\]
<p>左邊先微分再積分，等於沒有動，回到 \(uv\)。</p>
<p>右邊的 \(u'\,dx\) 有一個比較短的寫法，叫 \(du\)；\(v'\,dx\) 也一樣，叫 \(dv\)。換上去就是：</p>
\[uv=\int v\,du+\int u\,dv\]
<p>把 \(\int v\,du\) 搬到左邊，就是<strong>分部積分</strong>的公式：</p>
\[\int u\,dv=uv-\int v\,du\]
<p>用圖來看：整個長方形是 \(uv\)，被切成兩塊。扣掉其中一塊，剩下的就是另一塊。</p>
[[fig:parts]]
<p>所以這個公式做的事情是：把左邊那個<strong>難的積分</strong>，換成右邊<strong>另一個積分</strong>。</p>`,
        think: ['公式的右邊還是有一個積分，這樣有比較好嗎？', '要看怎麼選。選得好，右邊那個會很好算；選得不好，反而更難。下一課就教怎麼選。'] },
      { h: '誰當 u，誰當 dv', html: R`
<p>題目裡相乘的兩個東西，一個要拿來微分，叫 \(u\)；一個要拿來積分，叫 \(dv\)。這樣選：</p>
<ul><li><strong>微分之後會變簡單的，當 \(u\)。</strong>像 \(x\)，微分變成 1。</li><li><strong>會積分的，當 \(dv\)。</strong>像 \(e^x\,dx\)。</li></ul>
<div class="eg"><b>陪你做一次：\(\displaystyle\int xe^x\,dx\)</b>
<p>選 \(u=x\)，\(dv=e^x\,dx\)。然後 \(u\) 拿去微分，\(dv\) 拿去積分：</p>
\[\begin{aligned}u&=x&\qquad dv&=e^x\,dx\\ du&=dx&\qquad v&=e^x\end{aligned}\]
<p>\(x\) 微分是 1，所以 \(du\) 就是 \(1\cdot dx\)，也就是 \(dx\)。\(v\) 後面先不寫 \(C\)，算到最後再加一次就好。</p>
<p>四樣東西都有了，代進 \(uv-\int v\,du\)：</p>
\[\int xe^x\,dx=xe^x-\int e^x\,dx=xe^x-e^x+C\]</div>
<p>如果反過來，選 \(u=e^x\)、\(dv=x\,dx\)，那 \(v\) 就是 \(\frac12x^2\)（它的微分是 \(x\)）。右邊會變成 \(\int\frac12x^2e^x\,dx\)，比原來還難。算到一半發現變難了，就換過來選。</p>`,
        think: [R`\(\displaystyle\int xe^{-x}\,dx\)，誰當 \(u\)？誰當 \(dv\)？`, R`\(u=x\)，因為微分變成 1。\(dv=e^{-x}\,dx\)，積分之後 \(v=-e^{-x}\)。`] },
      { h: '把根號換掉，會多出一個 u', html: R`
<p>\(\int e^{-\sqrt x}\,dx\) 裡面只有一個東西，沒有兩個相乘，看起來用不到分部積分。先把根號換掉看看：</p>
\[u=\sqrt x\quad\Rightarrow\quad x=u^2\]
<p>（兩邊平方，根號就不見了。）</p>
<p>\(dx\) 也要跟著換。\(dx\) 是 \(x\) 走的一小步，\(du\) 是 \(u\) 走的一小步，差幾倍就看微分是多少。</p>
<p>微分的規則是「次方搬到前面，次方再減 1」，\(u^2\) 微分是 \(2u\)，所以：</p>
\[dx=2u\,du\]
<p>\(dx\) 換完，多出一個 \(2u\)，它會和 \(e^{-u}\) 乘在一起。這下有兩個東西相乘了，就可以用分部積分。</p>`,
        think: [R`為什麼不能直接把 \(dx\) 寫成 \(du\)？`, R`\(x\) 走一小步，和 \(u\) 走一小步，大小不一樣，差了 \(2u\) 倍。少了這個 \(2u\)，後面全部會錯。`] }
    ],
    steps: [
      ['換掉根號', R`\[u=\sqrt x\quad\Rightarrow\quad x=u^2\]<p>兩邊微分：</p>\[dx=2u\,du\]`],
      ['整題換成 u', R`<p>\(e^{-\sqrt x}\) 換成 \(e^{-u}\)，\(dx\) 換成 \(2u\,du\)：</p>\[\int e^{-\sqrt x}\,dx=\int e^{-u}\cdot2u\,du\]<p>常數 2 搬到積分外面：</p>\[=2\int ue^{-u}\,du\]<p>現在是 \(u\) 乘 \(e^{-u}\)，可以分部了。</p>`],
      ['決定誰微分、誰積分', R`<p>\(u\) 微分會變成 1，拿它來微分。\(e^{-u}\,du\) 會積分，拿它當 \(dv\)：</p>\[\begin{aligned}u&=u&\qquad dv&=e^{-u}\,du\\ du&=du&\qquad v&=-e^{-u}\end{aligned}\]<p>公式裡的 \(u\)，和剛剛換的 \(u=\sqrt x\)，剛好是同一個字母。這裡拿來微分的就是它自己，所以會寫出 \(u=u\)，沒有寫錯。</p><p class="zhu">\(v\) 前面有負號，第 1 課講過。</p>`],
      ['代公式', R`<p>先不管前面的 2，只算 \(\int ue^{-u}\,du\)。公式是 \(uv-\int v\,du\)：</p>\[\int ue^{-u}\,du=u\cdot(-e^{-u})-\int(-e^{-u})\,du\]<p>減掉負的，變成加：</p>\[=-ue^{-u}+\int e^{-u}\,du\]`],
      ['把剩下的積分算完', R`<p>\(\int e^{-u}\,du\) 是 \(-e^{-u}\)：</p>\[\int ue^{-u}\,du=-ue^{-u}-e^{-u}+C\]`],
      ['把前面的 2 乘回來', R`\[2\bigl(-ue^{-u}-e^{-u}\bigr)+C=-2ue^{-u}-2e^{-u}+C\]<p>兩項都有 \(-2e^{-u}\)，把它提出來：</p>\[=-2(u+1)e^{-u}+C\]<p class="zhu">\(C\) 不用乘 2。2 乘一個不知道的常數，還是一個不知道的常數，照樣寫 \(C\)。</p>`],
      ['換回 x', R`<p>題目問的是 \(x\)，所以把 \(u\) 換回 \(\sqrt x\)：</p>\[-2(\sqrt x+1)e^{-\sqrt x}+C\]<p>這就是答案。</p>`]
    ],
    traps: [R`把 \(dx\) 直接換成 \(du\)，漏掉 \(2u\)。這樣連分部都不用做，答案一定錯。`, R`\(v\) 寫成 \(e^{-u}\)，少了負號。`, R`減掉負的沒有變成加：\(-\int(-e^{-u})du=+\int e^{-u}du\)。`, R`前面的 2 只乘到第一項。用括號把整串包起來就不會漏。`],
    exam: [
      [R`Let \(u=\sqrt x\). Then \(x=u^2\) and \(dx=2u\,du\).`, '第一招：代換。'],
      [R`\[\int e^{-\sqrt x}\,dx=2\int ue^{-u}\,du\]`, ''],
      [R`Integrate by parts: differentiate \(u\) and integrate \(dv=e^{-u}\,du\), so \(v=-e^{-u}\).`, '第二招：分部。寫清楚誰微分、誰積分。'],
      [R`\[2\int ue^{-u}\,du=2\Bigl[-ue^{-u}+\int e^{-u}\,du\Bigr]\]`, '負負得正，所以中間是加。'],
      [R`\[=2\bigl[-ue^{-u}-e^{-u}\bigr]+C=-2(u+1)e^{-u}+C\]`, ''],
      [R`\[\int e^{-\sqrt x}\,dx=-2(\sqrt x+1)e^{-\sqrt x}+C\]`, R`換回 \(x\)，加 \(C\)。`, 1]
    ],
    check: R`<p>把答案微分，應該要變回 \(e^{-\sqrt x}\)。它是兩個東西相乘，所以輪流微分。\(\sqrt x\) 的微分是 \(\dfrac{1}{2\sqrt x}\)：</p>
<ul><li>先微分前面的 \(-2(\sqrt x+1)\)，得到 \(-2\cdot\dfrac{1}{2\sqrt x}=-\dfrac{1}{\sqrt x}\)。後面照抄，是 \(-\dfrac{1}{\sqrt x}\,e^{-\sqrt x}\)。</li><li>再微分後面的 \(e^{-\sqrt x}\)。它還是自己，再乘上次方 \(-\sqrt x\) 的微分 \(-\dfrac{1}{2\sqrt x}\)。前面的 \(-2(\sqrt x+1)\) 照抄，負負得正，是 \(+\dfrac{\sqrt x+1}{\sqrt x}\,e^{-\sqrt x}\)。</li></ul>
<p>加起來，分子是 \(\sqrt x+1-1=\sqrt x\)，上下約掉，剩下 \(e^{-\sqrt x}\)，和題目一樣。</p>
<p>也可以用圖檢查。積分還可以用來算曲線底下的面積：把答案叫做 \(F\)，代 \(b\) 減掉代 0，就是從 0 到 \(b\) 的面積。</p>
<p>圖裡再用很多長條直接加一次，兩個數字應該一樣：</p>
[[fig:root26]]`,
    quiz: [
      [R`\(\displaystyle\int3x\,e^x\,dx\) 要用分部積分，誰當 \(u\)？`, [R`\(3x\)`, R`\(e^x\)`, '都可以'], 0, R`\(3x\) 微分之後變成 3，變簡單了；而且 \(e^x\,dx\) 很好積分。`],
      [R`\(\displaystyle\int e^{-u}\,du\) 等於？`, [R`\(e^{-u}+C\)`, R`\(-ue^{-u}+C\)`, R`\(-e^{-u}+C\)`], 2, R`把 \(-e^{-u}\) 微分，負負得正，剛好是 \(e^{-u}\)。`]
    ]
  }]
};
