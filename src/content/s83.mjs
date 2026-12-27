const R = String.raw;
export default {
  slug: '8-3', sec: '8.3', ch: 8, short: '極大極小', zh: '兩個變數的極大與極小', en: 'Maxima and Minima of Functions of Several Variables', where: 'Section 8.3', plaque: '極大極小',
  lead: R`一次有兩個東西可以調整，例如兩種肉的價格，要怎麼調才會最好？做法和一個變數幾乎一樣：找到平的地方，再檢查它是山頂還是谷底。`,
  lead0: '偏微分、臨界點與 D 檢定從頭講起，詳解課本 8.3 第 25、35 題，附考卷寫法。',
  ideaTitle: '找到平的地方，再看它是山頂還是谷底',
  lesson: [
    { h: '兩個變數的函數，是一片地形', html: R`
<p>\(z=f(x,y)\)：給一個位置 \((x,y)\)，得到一個高度 \(z\)。\(x\) 是東西向、\(y\) 是南北向，整個函數就是一片高高低低的地形。求最大值就是找山頂，求最小值就是找谷底。</p>` },
    { h: '偏微分：只動一個，另一個當成常數', html: R`
<p>站在山坡上，往東走的坡度和往北走的坡度不一樣，所以斜率有兩個：</p>
<ul><li>\(f_x\)：只動 \(x\)，把 \(y\) 當成普通的數字，對 \(x\) 微分。</li><li>\(f_y\)：只動 \(y\)，把 \(x\) 當成普通的數字，對 \(y\) 微分。</li></ul>
[[fig:partial]]
<div class="eg"><b>例子：\(f(x,y)=x^2+3xy+y^3\)</b>
<p>對 \(x\)：\(3xy\) 裡的 \(3y\) 是常數，所以 \(f_x=2x+3y\)。\(y^3\) 裡面沒有 \(x\)，整項變成 0。</p>
<p>對 \(y\)：\(3x\) 是常數，所以 \(f_y=3x+3y^2\)。</p>
<p>再微分一次叫二階：\(f_{xx}=2\)，\(f_{yy}=6y\)，\(f_{xy}=3\)（先對 \(x\) 再對 \(y\)）。</p></div>` },
    { h: '山頂和谷底都是平的', html: R`
<p>站在山頂，往東、往北都是平的，所以兩個偏微分都等於 0：</p>
\[f_x=0\quad\text{而且}\quad f_y=0\]
<p>兩條方程式聯立，解出來的點叫<strong>臨界點</strong>（critical point）。可是平的地方不一定是山頂，還有另外兩種：</p>
[[fig:terrain]]` },
    { h: 'D 檢定：判斷是哪一種', html: R`
<p>把臨界點代進二階偏微分，算這個數：</p>
\[D=f_{xx}\,f_{yy}-(f_{xy})^2\]
<div class="tbl"><table><tr><th>\(D\)</th><th>\(f_{xx}\)</th><th>結論</th></tr>
<tr><td>\(D>0\)</td><td>\(f_{xx}<0\)</td><td>相對極<strong>大</strong>（兩個方向都往下彎）</td></tr>
<tr><td>\(D>0\)</td><td>\(f_{xx}>0\)</td><td>相對極<strong>小</strong>（兩個方向都往上彎）</td></tr>
<tr><td>\(D<0\)</td><td>不用看</td><td>馬鞍點，不是極大也不是極小</td></tr>
<tr><td>\(D=0\)</td><td>不用看</td><td>這個方法看不出來</td></tr></table></div>
<p class="zhu"><b>記法：</b>先看 D。D 是正的，再看 \(f_{xx}\)：負的像哭臉（往下彎）是極大，正的像笑臉（往上彎）是極小。</p>` }
  ],
  problems: [{
    id: '8.3-25', ex: 25, page: 596, name: '兩種肉各賣多少錢', fig: 'revenue',
    key: 'R = xp + yq，兩個偏微分等於 0，得到 p = 6、q = 4。記得做 D 檢定，三個問題都要回答。',
    en: R`<p><strong>Maximizing revenue.</strong> The quantity demanded per week of Cal Supermarkets’ 90% lean ground sirloin, \(x\), and of their 80% ground beef, \(y\) (both in pounds), are related to their unit prices \(p\) and \(q\) (in dollars), respectively, by</p>\[x=6400-400p-200q\qquad y=5600-200p-400q\]<p><b>a.</b> What is the total revenue function \(R(p,q)\)? <i>Hint:</i> \(R(p,q)=xp+yq\).</p><p><b>b.</b> What price should be charged for each product to maximize the weekly revenue? How many pounds of each product will then be sold? What is the maximum revenue?</p>`,
    zh: '超市每週賣出 90% 瘦肉的沙朗絞肉 x 磅、80% 瘦肉的牛絞肉 y 磅，價格分別是 p 元和 q 元，關係如上。(a) 求總收益函數 R(p, q)。(b) 兩種肉各訂多少錢，每週收益最大？這時候各賣幾磅？最大收益是多少？',
    terms: [['quantity demanded per week', '每週需求量'], ['unit price', '單價'], ['respectively', '依序對應：x 對 p，y 對 q'], ['total revenue function', '總收益函數'], ['maximize', '使…最大']],
    look: R`<p>收益就是「價格 × 數量」，兩種肉加起來：\(R=xp+yq\)。題目要我們調整的是價格，所以把 \(x\)、\(y\) 都換成 \(p\)、\(q\) 的式子，最後只剩兩個變數。</p><p>注意兩條需求式子裡都有 \(p\) 和 \(q\)，因為其中一種漲價，兩種的銷量都會受影響，所以不能分開算。</p>`,
    steps: [
      ['(a) 把 x、y 代進 R', R`\[R=(6400-400p-200q)\,p+(5600-200p-400q)\,q\]\[=6400p-400p^2-200pq+5600q-200pq-400q^2\]<p>兩個 \(-200pq\) 合起來：</p>\[R(p,q)=-400p^2-400q^2-400pq+6400p+5600q\]`],
      ['(b) 兩個偏微分等於 0', R`\[R_p=-800p-400q+6400=0\]\[R_q=-400p-800q+5600=0\]<p>兩條都除以 \(-400\)，數字變小很多：</p>\[2p+q=16,\qquad p+2q=14\]`],
      ['解聯立', R`<p>第一條得到 \(q=16-2p\)，代進第二條：</p>\[p+2(16-2p)=14\;\Rightarrow\;32-3p=14\;\Rightarrow\;p=6,\quad q=4\]`],
      ['D 檢定，確認是最大', R`\[R_{pp}=-800,\quad R_{qq}=-800,\quad R_{pq}=-400\]\[D=(-800)(-800)-(-400)^2=640{,}000-160{,}000=480{,}000>0\]<p>\(D>0\) 而且 \(R_{pp}<0\)，是極大。</p>`],
      ['把數量和收益算出來', R`\[x=6400-400(6)-200(4)=3200\]\[y=5600-200(6)-400(4)=2800\]\[R=(3200)(6)+(2800)(4)=19{,}200+11{,}200=30{,}400\]`]
    ],
    traps: ['算出 p = 6、q = 4 就停筆。題目問了三件事：價格、磅數、最大收益。', R`\(-200pq\) 有兩個，合起來是 \(-400pq\)。`, R`\((R_{pq})^2=(-400)^2\) 是正的，前面再減，所以是 \(640{,}000-160{,}000\)。`, '沒有做 D 檢定就說是最大。少了這一步，沒有說明為什麼不是最小或馬鞍點。'],
    exam: [
      [R`<b>a.</b> \(R=xp+yq=(6400-400p-200q)p+(5600-200p-400q)q\)`, ''],
      [R`\[R(p,q)=-400p^2-400q^2-400pq+6400p+5600q\]`, '(a) 的答案。', 1],
      [R`<b>b.</b> \(R_p=-800p-400q+6400=0\), \(R_q=-400p-800q+5600=0\)`, ''],
      [R`\(\Rightarrow\;2p+q=16,\;\;p+2q=14\;\Rightarrow\;p=6,\;q=4.\) Critical point: \((6,4)\).`, '除以 −400 再解。'],
      [R`\(R_{pp}=-800\), \(R_{qq}=-800\), \(R_{pq}=-400\); \(D=(-800)(-800)-(-400)^2=480{,}000>0\) and \(R_{pp}<0\), so \(R\) has a maximum at \((6,4)\).`, 'D 檢定和理由要寫出來。'],
      [R`\(x=6400-2400-800=3200\), \(y=5600-1200-1600=2800\)`, ''],
      [R`\(R(6,4)=3200(6)+2800(4)=30{,}400\)`, ''],
      [R`Charge <strong>$6/lb</strong> for the ground sirloin and <strong>$4/lb</strong> for the ground beef. Then <strong>3200 lb</strong> and <strong>2800 lb</strong> will be sold per week, and the maximum revenue is <strong>$30,400</strong>.`, '三個問題，一句話全部回答。', 1]
    ],
    check: R`隨便換一組附近的價格，收益應該會變小。試 \(p=6,\,q=5\)：\(x=3000\)、\(y=2400\)，收益 \(18{,}000+12{,}000=30{,}000\)，比 30,400 少，合理。`
  }, {
    id: '8.3-35', ex: 35, page: 597, name: '最省材料的隔板盒子', fig: 'box35',
    key: '用 z = 48/(xy) 把 z 消掉，S = xy + 96/y + 144/x。答案 6 × 4 × 2。',
    en: R`<p><strong>Packaging.</strong> An open box having a volume of 48 in.³ is to be constructed. The box is to include a partition that is parallel to a side of the box, as shown in the figure. If the amount of material used is to be minimal, what should be the dimensions of the box?</p>[[bare:stmtbox]]`,
    zh: '要做一個沒有蓋子的盒子，體積 48 立方英寸，裡面有一片和側面平行的隔板（如圖）。要讓用的材料最少，盒子的長寬高應該是多少？',
    terms: [['open box', '開口的盒子（沒有上蓋）'], ['volume', '體積'], ['partition', '隔板'], ['parallel to a side', '和側面平行'], ['material', '材料，也就是全部紙板的面積'], ['dimensions', '尺寸（長、寬、高）']],
    look: R`<p>材料就是每一片板子的面積加起來。先數有幾片：底 1 片、前後 2 片、左右 2 片，再加中間隔板 1 片。隔板和左右側面一樣大，所以那種尺寸一共 3 片。沒有蓋子。</p><p>有三個變數 \(x,y,z\)，但是體積固定，可以用它消掉一個，就變成兩個變數的題目。</p>`,
    steps: [
      ['寫出材料面積', R`<p>底是 \(xy\)，前後各是 \(xz\)，左右和隔板各是 \(yz\)：</p>\[S=xy+2xz+3yz\]`],
      ['用體積把 z 換掉', R`\[xyz=48\;\Rightarrow\;z=\frac{48}{xy}\]\[S=xy+2x\cdot\frac{48}{xy}+3y\cdot\frac{48}{xy}=xy+\frac{96}{y}+\frac{144}{x}\]`],
      ['兩個偏微分等於 0', R`<p>\(\frac{144}{x}=144x^{-1}\)，微分是 \(-\frac{144}{x^2}\)，另一個一樣：</p>\[S_x=y-\frac{144}{x^2}=0,\qquad S_y=x-\frac{96}{y^2}=0\]`],
      ['解聯立', R`<p>第一條得到 \(y=\frac{144}{x^2}\)。代進第二條，寫成 \(xy^2=96\) 比較好算：</p>\[x\cdot\frac{144^2}{x^4}=96\;\Rightarrow\;x^3=\frac{20736}{96}=216\;\Rightarrow\;x=6\]\[y=\frac{144}{36}=4,\qquad z=\frac{48}{6\cdot4}=2\]`],
      ['D 檢定，確認是最小', R`\[S_{xx}=\frac{288}{x^3}=\frac{288}{216}=\frac43,\quad S_{yy}=\frac{192}{y^3}=\frac{192}{64}=3,\quad S_{xy}=1\]\[D=\tfrac43\cdot3-1^2=3>0,\qquad S_{xx}>0\]<p>兩個都是正的，是極小。</p>`]
    ],
    traps: ['沒有蓋子，底只算 1 片，寫成 2xy 就錯了。', '忘了隔板，寫成 2yz。左右 2 片加隔板 1 片，是 3yz。', R`約分弄錯：\(2x\cdot\frac{48}{xy}\) 約掉的是 \(x\)，剩下 \(\frac{96}{y}\)。`, '只寫 x 和 y，忘了算 z，或忘了寫單位 in.。'],
    exam: [
      [R`Let the dimensions be \(x\), \(y\), \(z\) (in.) as in the figure. The amount of material is \(S=xy+2xz+3yz\).`, '底 1 片、前後 2 片、左右加隔板 3 片。'],
      [R`Since \(xyz=48\), \(\;z=\dfrac{48}{xy}\), so \(\;S(x,y)=xy+\dfrac{96}{y}+\dfrac{144}{x}\) \(\;(x>0,\;y>0)\).`, '消掉 z，變成兩個變數。'],
      [R`\[S_x=y-\frac{144}{x^2}=0,\qquad S_y=x-\frac{96}{y^2}=0\]`, ''],
      [R`\(y=\dfrac{144}{x^2}\;\Rightarrow\;x\cdot\dfrac{144^2}{x^4}=96\;\Rightarrow\;x^3=216\;\Rightarrow\;x=6,\;y=4.\)`, ''],
      [R`\(S_{xx}=\dfrac{288}{x^3}=\dfrac43\), \(S_{yy}=\dfrac{192}{y^3}=3\), \(S_{xy}=1\) at \((6,4)\); \(\;D=4-1=3>0\) and \(S_{xx}>0\), so \(S\) is a minimum.`, 'D 檢定。'],
      [R`\(z=\dfrac{48}{(6)(4)}=2\)`, ''],
      [R`The box should be <strong>6 in. × 4 in. × 2 in.</strong> \(\;(x=6,\;y=4,\;z=2)\).`, '寫清楚哪個是高：z = 2。', 1]
    ],
    check: R`先看體積：\(6\times4\times2=48\)，對。再看材料：底 24、前後 \(2\cdot6\cdot2=24\)、左右加隔板 \(3\cdot4\cdot2=24\)，三種剛好一樣多，總共 72。這種「剛好平均」是最省的樣子。`
  }],
  quiz: [
    [R`\(f=x^2y+5y\)，\(f_x\) 是？`, [R`\(2xy\)`, R`\(2xy+5\)`, R`\(x^2+5\)`], 0, R`對 \(x\) 微分時 \(y\) 是常數。\(5y\) 裡沒有 \(x\)，變成 0。`],
    [R`\(D=12\)、\(f_{xx}=3\)，這個臨界點是？`, ['極大', '極小', '馬鞍點'], 1, R`\(D>0\) 表示是山頂或谷底，\(f_{xx}>0\) 往上彎，所以是谷底。`]
  ]
};
