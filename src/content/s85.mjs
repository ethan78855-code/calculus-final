const R = String.raw;
export default {
  slug: '8-5', sec: '8.5', ch: 8, short: '拉氏乘數', zh: '拉格朗日乘數法', en: 'Constrained Maxima and Minima and the Method of Lagrange Multipliers', where: 'Section 8.5',
  lead0: '有限制條件的極值與拉格朗日乘數法從最基本講起，一步一步解課本 8.5 第 18 題，附考卷寫法。',
  problems: [{
    id: '8.5-18', ex: 18, page: '618–619', name: '每天剛好印 400 本',
    lead: R`學會題目規定「總共剛好多少」的時候，怎麼找出最大值。`,
    key: R`\(F=P+\lambda(x+y-400)\)。前兩條相減消掉 \(\lambda\)，得到 \(y=2x-500\)，再代 \(x+y=400\)。`,
    en: R`<p><strong>Maximizing profit.</strong> The total daily profit (in dollars) of Weston Publishing in publishing and selling its dictionaries is</p>\[P(x,y)=-0.005x^2-0.003y^2-0.002xy+14x+12y-200\]<p>where \(x\) is the number of deluxe copies and \(y\) is the number of standard copies sold daily. Publication should be restricted to a total of exactly 400 copies per day. How many deluxe copies and how many standard copies should be published each day to maximize the daily profit?</p>`,
    zh: R`出版社賣字典，每天的總利潤是 \(P(x,y)\) 元，\(x\) 是精裝版的本數，\(y\) 是一般版的本數。規定每天總共剛好出版 400 本，精裝版和一般版各要出幾本，每天的利潤最大？`,
    terms: [['total daily profit', '每天的總利潤'], ['deluxe copies', '精裝版'], ['standard copies', '一般版'], ['restricted to a total of exactly 400', '限制總共剛好 400 本（這句就是限制條件）'], ['maximize', '使…最大']],
    look: R`<p>一家出版社每天印兩種字典：精裝版 \(x\) 本，一般版 \(y\) 本。</p>
<p>\(P(x,y)\) 那一長串是每天的<strong>利潤</strong>。把 \(x\) 和 \(y\) 放進去，就會算出賺多少錢。</p>
<p>重點在這句規定：每天總共<strong>剛好 400 本</strong>。寫成式子就是：</p>
\[x+y=400\]
<p>所以題目在問：這 400 本，精裝版和一般版要怎麼分，賺最多錢？</p>`,
    base: [
      { h: '先代數字，看懂利潤的式子', html: R`
<p>假設兩種各印 200 本，把 \(x=200\)、\(y=200\) 代進去，一項一項算：</p>
<ul><li>\(-0.005\times200^2=-200\)</li><li>\(-0.003\times200^2=-120\)</li><li>\(-0.002\times200\times200=-80\)</li><li>\(14\times200=2800\)</li><li>\(12\times200=2400\)</li><li>最後還有 \(-200\)</li></ul>
<p>加起來是 4600，表示一天賺 4600 元。</p>
<p>如果改成精裝 250 本、一般 150 本，算出來是 4645 元，比較多。分法有很多種，一種一種試太慢，所以要用微積分直接找出最好的那一種。</p>`,
        think: [R`\(x=300\) 的時候，\(y\) 一定是多少？`, '100，因為總共要剛好 400 本。'] },
      { h: '微分：找最高點的工具', html: R`
<p>微分就是斜率，在問「多一點點，會變多還是變少」。這一題只用得到這三條：</p>
<div class="tbl"><table><tr><th>原來</th><th>微分之後</th></tr>
<tr><td>\(x^2\)</td><td>\(2x\)</td></tr>
<tr><td>\(14x\)</td><td>\(14\)</td></tr>
<tr><td>\(-200\)（常數）</td><td>\(0\)</td></tr></table></div>
<p>前面有小數，就照樣乘：\(-0.005x^2\) 變成 \(-0.005\times2x=-0.01x\)。</p>
<p>站在最高點，左右都是平的，斜率是 0。所以要找最大，就<strong>先找微分等於 0 的地方</strong>，最後再和旁邊的數字比一比，確認真的是最高。</p>`,
        think: [R`\(-0.003y^2\) 對 \(y\) 微分是多少？`, R`\(-0.003\times2y=-0.006y\)。`] },
      { h: '兩個變數，一次只動一個', html: R`
<p>對 \(x\) 微分的時候，只動 \(x\)，把 \(y\) <strong>當成普通的數字</strong>。對 \(y\) 微分的時候反過來。這叫<strong>偏微分</strong>。</p>
<p>最容易弄錯的是兩個字母乘在一起的，像 \(-0.002xy\)：</p>
<ul><li>對 \(x\)：把 \(-0.002y\) 當成 \(x\) 前面的數字，所以變成 \(-0.002y\)。</li><li>對 \(y\)：把 \(-0.002x\) 當成 \(y\) 前面的數字，所以變成 \(-0.002x\)。</li></ul>
<p>如果那一項裡面根本沒有要微分的字母，就當成常數，變成 0。</p>`,
        think: [R`\(12y\) 對 \(x\) 微分是多少？`, R`0。因為裡面沒有 \(x\)。`] },
      { h: '多了規定，就只能走在一條步道上', html: R`
<p>把利潤想成一座山的高度，\(x\) 是往東走，\(y\) 是往北走。沒有規定的時候，直接找山頂就好。</p>
<p>現在規定 \(x+y\) 一定要剛好等於某個數，就只能走在一條<strong>步道</strong>上。步道不一定會經過山頂，所以要找的是<strong>步道上最高的地方</strong>。</p>
<p>先看一個小例子，不是字典那一題：規定 \(x+y=10\)，高度是 \(x\) 乘 \(y\)。</p>
[[fig:trail0]]
<p>圖裡的彎線是等高線，同一條線上一樣高。步道如果正在<strong>穿過</strong>等高線，表示往其中一邊再走一點，還會更高。走到最高的地方，步道會剛好<strong>貼著</strong>等高線，不再穿過去。</p>
<p>下一課的方法，就是用算的，把「剛好貼著」的那個點找出來。</p>`,
        think: [R`圖裡規定 \(x+y=10\)。\(xy\) 最大的時候，\(x\) 和 \(y\) 各是多少？`, R`拖拖看，\(x=5\)、\(y=5\) 的時候 \(xy=25\)，最大。`] },
      { h: '拉格朗日乘數法，四個步驟', html: R`
<ol><li>把規定（也叫限制條件）搬成<strong>等於 0</strong> 的樣子。</li><li>組一個新的函數 \(F\)：<strong>要最大的東西，加上 \(\lambda\) 乘「等號左邊那一串」</strong>。\(\lambda\) 唸 lambda，是幫忙用的字母，最後不用算出它是多少。</li><li>\(F\) 對 \(x\)、對 \(y\)、對 \(\lambda\) 各微分一次，三個都等於 0。</li><li>把 \(x\) 和 \(y\) 解出來。</li></ol>
<div class="eg"><b>陪你做一次：\(x+y=10\)，\(xy\) 最大是多少？</b>
<p>1. 規定寫成 \(x+y-10=0\)。</p>
<p>2. 組成 \(F\)：</p>
\[F=xy+\lambda(x+y-10)\]
<p>3. 微分三次。先把後面那塊乘開，\(\lambda(x+y-10)\) 是 \(\lambda x+\lambda y-10\lambda\)。</p>
<p>對 \(x\) 的時候，\(xy\) 變成 \(y\)，\(\lambda x\) 變成 \(\lambda\)，其他沒有 \(x\) 的變成 0。對 \(y\) 也一樣。對 \(\lambda\) 的時候，剩下括號裡的東西。</p>
<p>\(F_x\) 就是「\(F\) 對 \(x\) 微分」的寫法：</p>
\[F_x=y+\lambda=0\]
\[F_y=x+\lambda=0\]
\[F_\lambda=x+y-10=0\]
<p>4. 前兩條相減，\(\lambda\) 就不見了：\(y-x=0\)，所以 \(y=x\)。代進第三條，\(2x=10\)，得到 \(x=5\)、\(y=5\)，\(xy=25\)。</p></div>
<p>和剛剛在圖上拖出來的一樣。</p>`,
        think: [R`規定是 \(2x+y=60\)，要怎麼寫成「等於 0」？`, R`把 60 搬過來：\(2x+y-60=0\)。`] }
    ],
    steps: [
      ['把規定寫成等於 0', R`\[x+y=400\quad\Rightarrow\quad x+y-400=0\]`],
      ['組成新的函數 F', R`<p>利潤整串照抄，後面加上 \(\lambda\) 乘剛剛等號左邊那一串：</p>\[\begin{aligned}F={}&-0.005x^2-0.003y^2-0.002xy\\&+14x+12y-200+\lambda(x+y-400)\end{aligned}\]`],
      ['對 x 微分', R`<p>\(y\) 和 \(\lambda\) 都當成數字。後面的 \(\lambda(x+y-400)\) 先乘開，是 \(\lambda x+\lambda y-400\lambda\)。一項一項看：</p><ul><li>\(-0.005x^2\) 變成 \(-0.01x\)。</li><li>\(-0.002xy\) 變成 \(-0.002y\)。</li><li>\(14x\) 變成 14。</li><li>\(\lambda x\) 變成 \(\lambda\)。</li><li>其他項沒有 \(x\)，都變成 0。</li></ul>\[F_x=-0.01x-0.002y+14+\lambda=0\]`],
      ['對 y 微分', R`<p>這次 \(x\) 和 \(\lambda\) 當成數字：</p><ul><li>\(-0.003y^2\) 變成 \(-0.006y\)。</li><li>\(-0.002xy\) 變成 \(-0.002x\)。</li><li>\(12y\) 變成 12。</li><li>\(\lambda y\) 變成 \(\lambda\)。</li></ul>\[F_y=-0.006y-0.002x+12+\lambda=0\]`],
      ['對 λ 微分', R`<p>只有最後一塊有 \(\lambda\)，微分之後剩下括號裡的東西：</p>\[F_\lambda=x+y-400=0\]<p>它就是原來的規定，每一題都會這樣。</p>`],
      ['前兩條相減，λ 就不見了', R`<p>第一條減第二條。小心負號，一種一種減：</p><ul><li>\(x\) 的部分：\(-0.01x-(-0.002x)=-0.008x\)</li><li>\(y\) 的部分：\(-0.002y-(-0.006y)=+0.004y\)</li><li>數字：\(14-12=2\)</li><li>\(\lambda-\lambda=0\)</li></ul>\[-0.008x+0.004y+2=0\]`],
      ['把小數變成整數', R`<p>全部除以 0.004：</p>\[-2x+y+500=0\]<p>移項，把 \(y\) 單獨留下：</p>\[y=2x-500\]`],
      ['代進規定，解出來', R`<p>\(x+y=400\)，把 \(y\) 換成 \(2x-500\)：</p>\[x+(2x-500)=400\]\[3x=900\quad\Rightarrow\quad x=300\]\[y=400-300=100\]<p>拖動看看，沿著規定的那條線走，是不是在 300 的時候最高：</p>[[fig:weston]]`],
      ['回答題目', R`<p>每天印 <strong>300 本精裝版、100 本一般版</strong>。</p><p>題目沒有問利潤，不過可以算來檢查：\(P(300,100)=4660\) 元，比前面試的 4600 和 4645 都多。</p>`]
    ],
    traps: [R`\(-0.002xy\) 對 \(x\) 微分是 \(-0.002y\)，對 \(y\) 微分是 \(-0.002x\)，兩個不要寫反。`, R`相減的時候符號弄錯。減掉負的，要變成加。`, R`忘了限制，直接讓 \(P\) 的偏微分等於 0。那樣會算出精裝約 1071 本、一般約 1643 本，加起來兩千七百多本，早就超過 400。`, '最後沒有寫哪個是精裝、哪個是一般。'],
    exam: [
      [R`Maximize \(P(x,y)\) subject to \(\;g(x,y)=x+y-400=0\).`, R`先寫清楚要最大的是誰、限制是什麼。subject to 是「在這個限制下」，\(g\) 是替限制取的名字。`],
      [R`\[F(x,y,\lambda)=-0.005x^2-0.003y^2-0.002xy+14x+12y-200+\lambda(x+y-400)\]`, ''],
      [R`\[F_x=-0.01x-0.002y+14+\lambda=0\]\[F_y=-0.006y-0.002x+12+\lambda=0\]\[F_\lambda=x+y-400=0\]`, '三條都要寫。'],
      [R`Subtracting: \(\;-0.008x+0.004y+2=0\;\Rightarrow\;y=2x-500\).`, '第一條減第二條，λ 就不見了。'],
      [R`\(x+(2x-500)=400\;\Rightarrow\;x=300,\;\;y=100\).`, '代進限制式。'],
      [R`Weston should publish <strong>300 deluxe</strong> copies and <strong>100 standard</strong> copies each day.`, '寫清楚哪個是哪個。', 1]
    ],
    check: R`<p>換旁邊的分法比比看，總數一樣要是 400 本：</p>
<div class="tbl"><table><tr><th>精裝 \(x\)</th><th>一般 \(y\)</th><th>利潤</th></tr>
<tr><td>290</td><td>110</td><td>4659.4</td></tr>
<tr><td><strong>300</strong></td><td><strong>100</strong></td><td><strong>4660</strong></td></tr>
<tr><td>310</td><td>90</td><td>4659.4</td></tr></table></div>
<p>往兩邊移一點點都會變少，所以 300 和 100 是最好的。</p>`,
    quiz: [
      ['哪一個題目要用拉格朗日乘數法？', [R`利潤 \(P(x,y)\)，兩種產品隨便生產幾個，求最大利潤`, R`利潤 \(P(x,y)\)，兩種產品總共剛好生產 200 個，求最大利潤`, R`利潤 \(P(x)\)，只有一種產品，求最大利潤`], 1, '有「總共剛好 200 個」這個規定，就用它。第一個沒有規定，直接讓兩個偏微分等於 0；第三個只有一個變數，用一般的微分。'],
      [R`\(F=xy+\lambda(x+y-10)\)，\(F_x\) 是？`, [R`\(y+\lambda\)`, R`\(x+\lambda\)`, R`\(y\)`], 0, R`對 \(x\) 微分，\(xy\) 變成 \(y\)，\(\lambda x\) 變成 \(\lambda\)，其他沒有 \(x\) 的變成 0。`]
    ]
  }]
};
