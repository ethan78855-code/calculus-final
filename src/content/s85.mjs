const R = String.raw;
export default {
  slug: '8-5', sec: '8.5', ch: 8, short: '拉氏乘數', zh: '拉格朗日乘數法', en: 'Constrained Maxima and Minima and the Method of Lagrange Multipliers', where: 'Section 8.5', plaque: '拉氏乘數',
  lead: R`上一節可以在整座山上隨便走，這一節規定只能走在某一條步道上。題目出現「總共剛好幾本」這種限制，就用拉格朗日乘數法。`,
  lead0: '有限制條件的極值與拉格朗日乘數法，詳解課本 8.5 第 18 題，附考卷寫法。',
  ideaTitle: '只能走在步道上，最高點在哪裡',
  lesson: [
    { h: '多了一個限制，答案就不一樣', html: R`
<p>山頂在哪裡是上一節的問題。現在規定只能走在一條步道上，那條步道不一定會經過山頂，所以要找的是<span class="dot">步道上最高的地方</span>。</p>
[[fig:trail0]]
<p>圖裡的彎線是等高線，同一條線上高度都一樣。沿著步道走，如果步道正在<strong>穿過</strong>等高線，表示往其中一個方向走還會更高；到了最高點，步道會剛好<strong>貼著</strong>等高線，不再穿過去。</p>` },
    { h: '四個步驟', html: R`
<p>「步道貼著等高線」寫成算式，就是拉格朗日乘數法。\(\lambda\)（唸 lambda）是幫忙解方程式用的字母，通常不用求出它的值。</p>
<ol><li><strong>把限制寫成 \(g(x,y)=0\)。</strong>\(x+y=10\) 就寫成 \(x+y-10=0\)。</li><li><strong>組成新函數</strong> \(F(x,y,\lambda)=f(x,y)+\lambda\,g(x,y)\)。</li><li><strong>三個偏微分都等於 0：</strong>\(F_x=0\)、\(F_y=0\)、\(F_\lambda=0\)。</li><li><strong>解聯立。</strong>先用前兩條消掉 \(\lambda\)，得到 \(x\) 和 \(y\) 的關係，再代進第三條。</li></ol>
<p>第三條 \(F_\lambda=0\) 微分出來一定就是原來的限制，不用擔心。</p>
<div class="eg"><b>照步驟做一次：x + y = 10，求 xy 最大</b>
\[F=xy+\lambda(x+y-10)\]
\[F_x=y+\lambda=0,\qquad F_y=x+\lambda=0,\qquad F_\lambda=x+y-10=0\]
<p>前兩條都說 \(-\lambda\) 等於它，所以 \(y=x\)。代進第三條，\(2x=10\)，得到 \(x=y=5\)，最大值是 25，和圖上看到的一樣。</p></div>
<p class="zhu"><b>怎麼看出要用這一招？</b>題目有「最大／最小」，又有「總共剛好多少」（exactly、restricted to、subject to），就是它。</p>` }
  ],
  problems: [{
    id: '8.5-18', ex: 18, page: '618–619', name: '每天剛好印 400 本', fig: 'weston',
    key: 'F = P + λ(x + y − 400)。前兩條相減消掉 λ，得到 y = 2x − 500，再代 x + y = 400。',
    en: R`<p><strong>Maximizing profit.</strong> The total daily profit (in dollars) of Weston Publishing in publishing and selling its dictionaries is</p>\[P(x,y)=-0.005x^2-0.003y^2-0.002xy+14x+12y-200\]<p>where \(x\) is the number of deluxe copies and \(y\) is the number of standard copies sold daily. Publication should be restricted to a total of exactly 400 copies per day. How many deluxe copies and how many standard copies should be published each day to maximize the daily profit?</p>`,
    zh: '出版社賣字典，每天的總利潤是 P(x, y) 元，x 是精裝版的本數，y 是一般版的本數。規定每天總共剛好出版 400 本，精裝版和一般版各要出幾本，每天的利潤最大？',
    terms: [['total daily profit', '每天的總利潤'], ['deluxe copies', '精裝版'], ['standard copies', '一般版'], ['restricted to a total of exactly 400', '限制總共剛好 400 本（這句就是限制條件）']],
    look: R`<p>要最大的是利潤 \(P\)，限制是 \(x+y=400\)。「最大」加上「剛好 400」，用拉格朗日乘數法。</p><p>數字很醜，但是每一條都只是一次方程式，消掉 \(\lambda\) 之後就很簡單。</p>`,
    steps: [
      ['把限制寫成等於 0，組成 F', R`\[g(x,y)=x+y-400=0\]\[F=-0.005x^2-0.003y^2-0.002xy+14x+12y-200+\lambda(x+y-400)\]`],
      ['三個偏微分都等於 0', R`\[F_x=-0.01x-0.002y+14+\lambda=0\]\[F_y=-0.006y-0.002x+12+\lambda=0\]\[F_\lambda=x+y-400=0\]`],
      ['前兩條相減，消掉 λ', R`<p>\(F_x-F_y\)，兩個 \(\lambda\) 抵掉：</p>\[-0.008x+0.004y+2=0\]<p>兩邊都除以 0.004：</p>\[-2x+y+500=0\;\Rightarrow\;y=2x-500\]`],
      ['代進限制式', R`\[x+(2x-500)=400\;\Rightarrow\;3x=900\;\Rightarrow\;x=300\]\[y=400-300=100\]`],
      ['回答題目', R`<p>每天出 300 本精裝版、100 本一般版。題目沒有問利潤，不過可以順手算來檢查：\(P(300,100)=4660\) 元。</p>`]
    ],
    traps: [R`\(-0.002xy\) 對 \(x\) 微分是 \(-0.002y\)，對 \(y\) 微分是 \(-0.002x\)，兩個不要寫反。`, R`相減的時候符號弄錯：\(-0.01x-(-0.002x)=-0.008x\)，\(-0.002y-(-0.006y)=+0.004y\)，\(14-12=2\)。`, '忘了限制，直接讓 P 的偏微分等於 0。那樣算出來會是一千多本，超過 400。', '最後沒有寫哪個是精裝、哪個是一般。'],
    exam: [
      [R`Maximize \(P(x,y)\) subject to \(\;g(x,y)=x+y-400=0\).`, '先寫清楚要最大的是誰、限制是什麼。'],
      [R`\[F(x,y,\lambda)=-0.005x^2-0.003y^2-0.002xy+14x+12y-200+\lambda(x+y-400)\]`, ''],
      [R`\[F_x=-0.01x-0.002y+14+\lambda=0\]\[F_y=-0.006y-0.002x+12+\lambda=0\]\[F_\lambda=x+y-400=0\]`, '三條都要寫。'],
      [R`Subtracting: \(\;-0.008x+0.004y+2=0\;\Rightarrow\;y=2x-500\).`, '第一條減第二條，λ 就不見了。'],
      [R`\(x+(2x-500)=400\;\Rightarrow\;x=300,\;\;y=100\).`, '代進限制式。'],
      [R`Weston should publish <strong>300 deluxe</strong> copies and <strong>100 standard</strong> copies each day.`, '寫清楚哪個是哪個。', 1]
    ],
    check: R`換附近的組合比比看，總數一樣要是 400 本。\(P(300,100)=4660\)，\(P(310,90)=4659.4\)，\(P(290,110)=4659.4\)，兩邊都比較少，所以 300 和 100 是最好的。`
  }],
  quiz: [
    ['哪一個題目要用拉格朗日乘數法？', ['利潤 P(x, y)，兩種產品隨便生產幾個，求最大利潤', '利潤 P(x, y)，兩種產品總共剛好生產 200 個，求最大利潤', '利潤 P(x)，只有一種產品，求最大利潤'], 1, '有「總共剛好 200 個」這個限制。第一個沒有限制，用 8.3 的方法；第三個只有一個變數，用一般的微分。'],
    [R`限制是 \(2x+y=60\)，\(g(x,y)\) 要寫成？`, [R`\(2x+y\)`, R`\(2x+y=60\)`, R`\(2x+y-60\)`], 2, R`要先搬成「等於 0」的樣子，\(g=2x+y-60\)。這樣 \(F_\lambda=0\) 才會剛好是原來的限制。`]
  ]
};
