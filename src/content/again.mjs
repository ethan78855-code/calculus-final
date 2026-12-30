// 換數字練習：會考的 8 題各一題，題型一樣、數字換過，課本上沒有。
// en 英文題目、zh 中文、hints 卡住才看的提示（只說每一步做什麼）、exam 考卷寫法（同 problems 的 exam）、after 對完答案再看的：怎麼檢查、跟原題差在哪
const R = String.raw;

export default {
  '6.6-42': {
    en: R`<p>Sketch the graphs of the functions \(f\) and \(g\), and find the area of the region completely enclosed by them.</p>\[f(x)=3x\qquad\text{and}\qquad g(x)=x\sqrt{x+1}\]`,
    zh: R`畫出 \(f(x)=3x\) 和 \(g(x)=x\sqrt{x+1}\) 的圖形，求兩者完全圍住的區域面積。`,
    hints: [
      R`找交點。讓 \(3x=x\sqrt{x+1}\)，移到同一邊，把 \(x\) 提出來，不要約掉。`,
      R`看誰在上面。在兩個交點中間挑一個數代進去，挑 \(x=3\) 最好算，根號裡剛好是 4。`,
      R`上面減下面，拆成兩個積分。有根號的那個設 \(u=x+1\)，上下限也要一起換。`,
      R`代 9 的時候先開根號，再算次方：\(9^{5/2}=3^5\)，\(9^{3/2}=3^3\)。`
    ],
    exam: [
      [R`<em>(Sketch: the line \(y=3x\) lies above \(y=x\sqrt{x+1}\) between \((0,0)\) and \((8,24)\).)</em>`, '先畫草圖，標兩個交點，中間塗色。'],
      [R`\(3x=x\sqrt{x+1}\;\Rightarrow\;x\bigl(3-\sqrt{x+1}\bigr)=0\;\Rightarrow\;x=0\) or \(x=8\).`, R`\(\sqrt{x+1}=3\)，兩邊平方，\(x+1=9\)。`],
      [R`On \([0,8]\), \(f(x)\ge g(x)\) \(\;\bigl(\)e.g. \(f(3)=9>6=g(3)\bigr)\).`, '代一個數說明誰在上面。'],
      [R`\[A=\int_0^8\bigl(3x-x\sqrt{x+1}\bigr)dx=\Bigl[\tfrac32x^2\Bigr]_0^8-\int_0^8x\sqrt{x+1}\,dx\]`, R`前面這一塊是 \(\tfrac32\times64=96\)。`],
      [R`Let \(u=x+1\), \(\;x=u-1\), \(\;du=dx\); \(\;x=0\Rightarrow u=1\), \(\;x=8\Rightarrow u=9\).`, '上下限一起換。'],
      [R`\[\int_0^8x\sqrt{x+1}\,dx=\int_1^9(u-1)\,u^{1/2}\,du=\int_1^9\bigl(u^{3/2}-u^{1/2}\bigr)du\]`, R`\(x\) 要換成 \(u-1\)。`],
      [R`\[=\Bigl[\tfrac25u^{5/2}-\tfrac23u^{3/2}\Bigr]_1^9=\bigl(\tfrac{486}{5}-18\bigr)-\bigl(\tfrac25-\tfrac23\bigr)=\tfrac{1192}{15}\]`, R`\(9^{5/2}=243\)，\(9^{3/2}=27\)。`],
      [R`\[A=96-\tfrac{1192}{15}=\tfrac{248}{15}\approx16.53\ \text{square units}\]`, '', 1]
    ],
    after: R`<p>跟原題差在交點：原題是 0 和 3，這題是 0 和 8。其他每一步都一樣。</p><p>用高度檢查一下。中間最高的地方大約是 3.1，寬是 8，就算整塊都那麼高，面積也只有 \(8\times3.1\approx25\)。兩頭會縮到 0，所以 16.53 合理。</p>`
  },

  '6.7-10': {
    en: R`<p><strong>Consumers’ and producers’ surplus.</strong> The quantity demanded \(x\) of a certain brand of desk lamps per month is related to the unit price \(p\) by</p>\[p=90-x^2\]<p>where \(p\) is measured in dollars and \(x\) is measured in units of a hundred. The company will make \(x\) units of the lamps available in the market if the unit price is</p>\[p=36+\tfrac12x^2\]<p>dollars. Determine the consumers’ surplus and the producers’ surplus when the market unit price is set at the equilibrium price.</p>`,
    zh: R`某款檯燈每個月的需求量 \(x\)（百個）和單價 \(p\)（元）的關係是 \(p=90-x^2\)；單價是 \(36+\tfrac12x^2\) 元時，公司願意供應 \(x\) 百個。市場價格訂在均衡價格的時候，求消費者剩餘和生產者剩餘。`,
    hints: [
      R`找均衡。讓需求等於供給，\(90-x^2=36+\tfrac12x^2\)，解出 \(x\)，再代回去算價格。`,
      '算長方形，就是均衡價格乘均衡數量。',
      '消費者剩餘是積分減長方形，生產者剩餘是長方形減積分。',
      R`看清楚 \(x\) 的單位。這題是 hundred（一百），不是 thousand（一千）。`
    ],
    exam: [
      [R`At equilibrium, \(90-x^2=36+\tfrac12x^2\;\Rightarrow\;x^2=36\;\Rightarrow\;\bar x=6\) \(\;(x>0)\).`, R`負的不要，寫 \(x>0\)。`],
      [R`\(\bar p=90-6^2=54\).`, ''],
      [R`\[CS=\int_0^6(90-x^2)\,dx-(54)(6)=\Bigl[90x-\tfrac{x^3}{3}\Bigr]_0^6-324\]\[=468-324=144\]`, '積分減長方形。'],
      [R`\[PS=(54)(6)-\int_0^6\bigl(36+\tfrac12x^2\bigr)dx=324-\Bigl[36x+\tfrac{x^3}{6}\Bigr]_0^6\]\[=324-252=72\]`, '長方形減積分。'],
      [R`Since \(x\) is in hundreds, the consumers’ surplus is <strong>$14,400</strong> and the producers’ surplus is <strong>$7,200</strong>.`, '單位是 hundred，所以乘 100。', 1]
    ],
    after: R`<p>跟原題差在單位：原題的 \(x\) 是千個，要乘 1000。這題是百個，只乘 100。</p><p>檢查一下。需求線從 90 降到 54，降了 36。供給線從 36 升到 54，升了 18，剛好一半。所以 CS 應該是 PS 的兩倍，\(144=2\times72\)，對。</p>`
  },

  '7.1-26': {
    en: R`<p>Find the indefinite integral.</p>\[\int e^{-2\sqrt x}\,dx\]<p><i>Hint:</i> First, make the substitution \(u=\sqrt x\); then integrate by parts.</p>`,
    zh: R`求這個不定積分。提示：先設 \(u=\sqrt x\) 做代換，再用分部積分。`,
    hints: [
      R`第一招和原題一樣：\(u=\sqrt x\)，所以 \(x=u^2\)，\(dx=2u\,du\)。`,
      R`第二招是分部積分。\(u\) 拿來微分，\(e^{-2u}\,du\) 拿來積分。`,
      R`\(e^{-2u}\) 微分會多乘一個 \(-2\)。積分是倒過來，所以要除以 \(-2\)：\(\int e^{-2u}\,du=-\tfrac12e^{-2u}+C\)。`,
      R`最後把 \(u\) 換回 \(\sqrt x\)，加 \(C\)。`
    ],
    exam: [
      [R`Let \(u=\sqrt x\). Then \(x=u^2\) and \(dx=2u\,du\).`, '第一招：代換。'],
      [R`\[\int e^{-2\sqrt x}\,dx=2\int ue^{-2u}\,du\]`, ''],
      [R`Integrate by parts: differentiate \(u\) and integrate \(dv=e^{-2u}\,du\), so \(v=-\tfrac12e^{-2u}\).`, R`第二招：分部。次方有 \(-2\)，所以前面要放 \(-\tfrac12\)。`],
      [R`\[2\int ue^{-2u}\,du=2\Bigl[-\tfrac12ue^{-2u}+\tfrac12\int e^{-2u}\,du\Bigr]\]`, '負負得正，所以中間是加。'],
      [R`\[=-ue^{-2u}+\int e^{-2u}\,du=-ue^{-2u}-\tfrac12e^{-2u}+C\]`, R`前面的 2 乘進去，兩個 \(\tfrac12\) 都消掉。`],
      [R`\[\int e^{-2\sqrt x}\,dx=-\bigl(\sqrt x+\tfrac12\bigr)e^{-2\sqrt x}+C\]`, R`換回 \(x\)，加 \(C\)。`, 1]
    ],
    after: R`<p>跟原題差在次方多了一個 2，所以每積分一次 \(e^{-2u}\)，就多一個 \(\tfrac12\)。</p><p>把答案微分檢查一下，要輪流微分：</p><ul><li>微分前面的 \(-\bigl(\sqrt x+\tfrac12\bigr)\)，得到 \(-\dfrac{1}{2\sqrt x}\,e^{-2\sqrt x}\)。</li><li>微分後面的 \(e^{-2\sqrt x}\)，會多乘 \(-\dfrac{1}{\sqrt x}\)。負負得正，得到 \(\Bigl(1+\dfrac{1}{2\sqrt x}\Bigr)e^{-2\sqrt x}\)。</li></ul><p>加起來，\(\dfrac{1}{2\sqrt x}\) 一正一負抵消，剩下 \(e^{-2\sqrt x}\)，和題目一樣。</p>`
  },

  '7.4-44': {
    en: R`<p>Evaluate the improper integral whenever it is convergent.</p>\[\int_{-\infty}^{\infty}\frac{xe^{-x^2}}{3+e^{-x^2}}\,dx\]`,
    zh: '這個瑕積分如果收斂，求出它的值。',
    hints: [
      R`先不管上下限。設 \(u=3+e^{-x^2}\)，\(du=-2xe^{-x^2}\,dx\)，分子剛好可以換掉。`,
      '從 0 切成兩半，兩半都要寫 lim，各算各的。',
      R`代 \(x=0\) 的時候 \(e^0=1\)，所以是 \(\ln4\)。`,
      R`走到無窮遠的時候 \(e^{-b^2}\) 變成 0，剩下 \(\ln3\)。它不是 0，不能漏掉。`
    ],
    exam: [
      [R`Let \(u=3+e^{-x^2}\), \(\;du=-2xe^{-x^2}\,dx\). \(\;\displaystyle\int\frac{xe^{-x^2}}{3+e^{-x^2}}\,dx=-\tfrac12\ln(3+e^{-x^2})+C\).`, '先不管上下限，把積分找出來。'],
      [R`\[\int_{-\infty}^{\infty}\frac{xe^{-x^2}}{3+e^{-x^2}}\,dx=\lim_{a\to-\infty}\int_a^0\frac{xe^{-x^2}}{3+e^{-x^2}}\,dx+\lim_{b\to\infty}\int_0^b\frac{xe^{-x^2}}{3+e^{-x^2}}\,dx\]`, '一定要寫 lim，而且分兩半。'],
      [R`\[\lim_{b\to\infty}\int_0^b\frac{xe^{-x^2}}{3+e^{-x^2}}\,dx=\lim_{b\to\infty}\Bigl[-\tfrac12\ln(3+e^{-b^2})+\tfrac12\ln4\Bigr]\]\[=-\tfrac12\ln3+\tfrac12\ln4=\tfrac12\ln\tfrac43\]`, R`右半邊收斂。兩個 ln 相減，可以合成 \(\ln\tfrac43\)。`],
      [R`\[\lim_{a\to-\infty}\int_a^0\frac{xe^{-x^2}}{3+e^{-x^2}}\,dx=\lim_{a\to-\infty}\Bigl[-\tfrac12\ln4+\tfrac12\ln(3+e^{-a^2})\Bigr]\]\[=-\tfrac12\ln4+\tfrac12\ln3=-\tfrac12\ln\tfrac43\]`, '左半邊也收斂。'],
      ['Both integrals converge, so', '這句話要寫，它是可以相加的理由。'],
      [R`\[\int_{-\infty}^\infty\frac{xe^{-x^2}}{3+e^{-x^2}}\,dx=-\tfrac12\ln\tfrac43+\tfrac12\ln\tfrac43=0\]`, '', 1]
    ],
    after: R`<p>跟原題差在分母的 1 變成 3。原題走到無窮遠剩下 \(\ln1\)，剛好是 0，寫不寫都一樣。這題剩下 \(\ln3\)，漏掉就錯了。</p><p>答案還是 0，因為左右兩半大小一樣、一負一正。但是考卷上不能只寫 0，兩半都要先算出來。</p>`
  },

  '8.3-25': {
    en: R`<p><strong>Maximizing revenue.</strong> The quantities demanded per week of a fruit store’s blueberries, \(x\), and strawberries, \(y\) (both in pounds), are related to their unit prices \(p\) and \(q\) (in dollars), respectively, by</p>\[x=3600-300p-100q\qquad y=2200-100p-200q\]<p><b>a.</b> What is the total revenue function \(R(p,q)\)?</p><p><b>b.</b> What price should be charged for each product to maximize the weekly revenue? How many pounds of each product will then be sold? What is the maximum revenue?</p>`,
    zh: R`水果店每週賣出藍莓 \(x\) 磅、草莓 \(y\) 磅，價格分別是 \(p\) 元和 \(q\) 元，關係如上。(a) 求總收益函數 \(R(p,q)\)。(b) 兩種水果各訂多少錢，每週收益最大？這時候各賣幾磅？最大收益是多少？`,
    hints: [
      R`(a) 收益是數量乘價格，\(R=xp+yq\)。把 \(x\)、\(y\) 換掉，乘開，同類的加起來。`,
      R`(b) 對 \(p\) 微分的時候，\(q\) 當成常數。對 \(q\) 微分的時候，\(p\) 當成常數。兩個都等於 0。`,
      '兩條都先除以 −200，數字變小再解。',
      R`做 \(D\) 檢定，確認是最大。`,
      '把價格代回去，算兩種各賣幾磅，再算最大收益。'
    ],
    exam: [
      [R`<b>a.</b> \(R=xp+yq=(3600-300p-100q)p+(2200-100p-200q)q\)`, ''],
      [R`\[R(p,q)=-300p^2-200q^2-200pq+3600p+2200q\]`, R`(a) 的答案。兩個 \(-100pq\) 加起來是 \(-200pq\)。`, 1],
      [R`<b>b.</b> \(R_p=-600p-200q+3600=0\), \(R_q=-200p-400q+2200=0\)`, ''],
      [R`\(\Rightarrow\;3p+q=18,\;\;p+2q=11\;\Rightarrow\;p=5,\;q=3.\) Critical point: \((5,3)\).`, '除以 −200 再解。'],
      [R`\(R_{pp}=-600\), \(R_{qq}=-400\), \(R_{pq}=-200\); \(D=(-600)(-400)-(-200)^2=200{,}000>0\) and \(R_{pp}<0\), so \(R\) has a relative maximum at \((5,3)\), and this gives the maximum revenue.`, R`\(D\) 檢定和理由要寫出來。`],
      [R`\(x=3600-1500-300=1800\), \(y=2200-500-600=1100\)`, ''],
      [R`\(R(5,3)=1800(5)+1100(3)=12{,}300\)`, ''],
      [R`Charge <strong>$5/lb</strong> for the blueberries and <strong>$3/lb</strong> for the strawberries. Then <strong>1800 lb</strong> of blueberries and <strong>1100 lb</strong> of strawberries will be sold per week, and the maximum revenue is <strong>$12,300</strong>.`, '三個問題，一句話全部回答。', 1]
    ],
    after: R`<p>跟原題差在兩個平方項：原題都是 \(-400\)，這題是 \(-300\) 和 \(-200\)，所以 \(R_{pp}\) 和 \(R_{qq}\) 不一樣，算 \(D\) 的時候不要抄成同一個。</p><p>換旁邊的價格檢查一下，收益應該變少。試 \(p=5\)、\(q=4\)：</p>\[x=1700,\quad y=900,\quad R=1700\times5+900\times4=12{,}100\]<p>比 12,300 少，合理。</p>`
  },

  '8.3-35': {
    en: R`<p><strong>Minimizing material.</strong> An open storage bin having a volume of 6 ft³ is to be constructed. The bin is to include a partition that is parallel to a side of the bin, as shown in the figure. If the amount of material used is to be minimal, what should be the dimensions of the bin?</p>[[bare:stmtbox]]`,
    zh: '要做一個沒有蓋子的收納箱，體積 6 立方英尺，裡面有一片和側面平行的隔板（如圖）。要讓用的材料最少，箱子的長寬高應該是多少？',
    hints: [
      R`先數板子：底 1 片、前後 2 片、左右加隔板 3 片，寫出材料 \(S\)。`,
      R`體積是 6，所以 \(z=\dfrac{6}{xy}\)。代進去約分，\(S\) 就只剩 \(x\) 和 \(y\)。`,
      R`對 \(x\)、對 \(y\) 各微分一次，都等於 0。第一條可以寫成 \(y=\dfrac{18}{x^2}\)，再代進第二條。`,
      R`做 \(D\) 檢定，確認是最小。最後把 \(z\) 也算出來。`
    ],
    exam: [
      [R`Let the dimensions be \(x\), \(y\), \(z\) (ft) as in the figure. The amount of material is \(S=xy+2xz+3yz\).`, '底 1 片、前後 2 片、左右加隔板 3 片。'],
      [R`Since \(xyz=6\), \(\;z=\dfrac{6}{xy}\), so \(\;S(x,y)=xy+\dfrac{12}{y}+\dfrac{18}{x}\) \(\;(x>0,\;y>0)\).`, R`消掉 \(z\)，變成兩個變數。`],
      [R`\[S_x=y-\frac{18}{x^2}=0,\qquad S_y=x-\frac{12}{y^2}=0\]`, ''],
      [R`\(y=\dfrac{18}{x^2}\;\Rightarrow\;x\cdot\dfrac{18^2}{x^4}=12\;\Rightarrow\;x^3=27\;\Rightarrow\;x=3,\;y=2.\)`, R`\(18^2=324\)，\(324\div12=27\)。`],
      [R`\(S_{xx}=\dfrac{36}{x^3}=\dfrac43\), \(S_{yy}=\dfrac{24}{y^3}=3\), \(S_{xy}=1\) at \((3,2)\); \(\;D=4-1=3>0\) and \(S_{xx}>0\), so \(S\) has a relative minimum at \((3,2)\), and this gives the least material.`, R`\(D\) 檢定和理由要寫出來。`],
      [R`\(z=\dfrac{6}{(3)(2)}=1\)`, ''],
      [R`The bin should be <strong>3 ft × 2 ft × 1 ft</strong> \(\;(x=3,\;y=2,\;z=1)\).`, R`寫清楚哪個是高：\(z=1\)。`, 1]
    ],
    after: R`<p>先檢查體積：\(3\times2\times1=6\)，對。</p><p>還有一個檢查的方法。這種箱子（沒有蓋子、一片隔板）最省材料的時候，長、寬、高的比一定是 3：2：1。原題是 6、4、2，這題是 3、2、1，都符合。考試如果換成別的體積，算完可以看一下比例對不對。</p>`
  },

  '8.5-18': {
    en: R`<p><strong>Maximizing profit.</strong> The total daily profit (in dollars) of a bakery in making and selling its cakes is</p>\[P(x,y)=-0.02x^2-0.01y^2-0.01xy+16x+12y-100\]<p>where \(x\) is the number of chocolate cakes and \(y\) is the number of cheesecakes sold daily. Production should be restricted to a total of exactly 200 cakes per day. How many chocolate cakes and how many cheesecakes should be made each day to maximize the daily profit?</p>`,
    zh: R`蛋糕店每天的總利潤是 \(P(x,y)\) 元，\(x\) 是巧克力蛋糕的個數，\(y\) 是起司蛋糕的個數。規定每天總共剛好做 200 個，兩種各要做幾個，每天的利潤最大？`,
    hints: [
      R`「a total of exactly 200」就是限制條件，寫成 \(x+y-200=0\)。`,
      R`組成 \(F\)：原本的 \(P\) 加上 \(\lambda(x+y-200)\)。`,
      R`對 \(x\)、對 \(y\)、對 \(\lambda\) 各微分一次，三條都等於 0。`,
      R`前兩條相減，\(\lambda\) 就不見了。整條乘 100，把小數變成整數，得到 \(y\) 等於多少 \(x\)。`,
      R`代進 \(x+y=200\)，解出來。`
    ],
    exam: [
      [R`Maximize \(P(x,y)\) subject to \(\;g(x,y)=x+y-200=0\).`, '先寫清楚要最大的是誰、限制是什麼。'],
      [R`\[F(x,y,\lambda)=-0.02x^2-0.01y^2-0.01xy+16x+12y-100+\lambda(x+y-200)\]`, ''],
      [R`\[F_x=-0.04x-0.01y+16+\lambda=0\]\[F_y=-0.02y-0.01x+12+\lambda=0\]\[F_\lambda=x+y-200=0\]`, '三條都要寫。'],
      [R`Subtracting: \(\;-0.03x+0.01y+4=0\;\Rightarrow\;y=3x-400\).`, '第一條減第二條，λ 就不見了。'],
      [R`\(x+(3x-400)=200\;\Rightarrow\;x=150,\;\;y=50\).`, '代進限制式。'],
      ['The bakery should make <strong>150 chocolate cakes</strong> and <strong>50 cheesecakes</strong> each day.', '寫清楚哪個是哪個。', 1]
    ],
    after: R`<p>做法跟原題一模一樣，只有數字不同。</p><p>換旁邊的分法檢查一下，總數一樣要是 200 個：</p><ul><li>140 個和 60 個，利潤 2348 元</li><li><strong>150 個和 50 個，利潤 2350 元</strong></li><li>160 個和 40 個，利潤 2348 元</li></ul><p>往兩邊移都會變少，合理。</p>`
  },

  '8.6-45': {
    en: R`<p>Find the average value of the function \(f(x,y)\) over the plane region \(R\).</p>\[f(x,y)=e^{-x^2}\]<p>\(R\) is the triangle with vertices \((0,0)\), \((2,0)\), and \((2,2)\).</p>`,
    zh: R`求 \(f(x,y)=e^{-x^2}\) 在三角形區域 \(R\) 上的平均值，三個頂點是 \((0,0)\)、\((2,0)\)、\((2,2)\)。`,
    hints: [
      R`先畫三角形。斜邊還是 \(y=x\)，右邊那條變成 \(x=2\)。`,
      '算三角形的面積，底是 2，高也是 2。',
      R`列二重積分，先 \(dy\) 再 \(dx\)：\(y\) 從 0 到 \(x\)，\(x\) 從 0 到 2。`,
      '積分算完，最後除以面積。'
    ],
    exam: [
      [R`<em>(Sketch \(R\): bounded by \(y=0\), \(y=x\), and \(x=2\).)</em> \(\;\)Area of \(R=\tfrac12(2)(2)=2\).`, R`畫三角形，標出 \(y=x\) 和 \(x=2\)。`],
      [R`\[\iint_Re^{-x^2}\,dA=\int_0^2\int_0^xe^{-x^2}\,dy\,dx\]`, R`先 \(dy\)。上下限從圖上看。`],
      [R`\[=\int_0^2\Bigl[y\,e^{-x^2}\Bigr]_{y=0}^{y=x}dx=\int_0^2xe^{-x^2}\,dx\]`, ''],
      [R`\[=\Bigl[-\tfrac12e^{-x^2}\Bigr]_0^2=\tfrac12\bigl(1-e^{-4}\bigr)\]`, R`代 \(x=2\)，次方是 \(-2^2=-4\)。`],
      [R`\[\text{Average value}=\frac12\cdot\tfrac12\bigl(1-e^{-4}\bigr)=\tfrac14\bigl(1-e^{-4}\bigr)\approx0.245\]`, '最後除以面積 2。', 1]
    ],
    after: R`<p>跟原題差在面積。原題的面積是 \(\tfrac12\)，除以 \(\tfrac12\) 等於乘 2。這題的面積是 2，除以 2 等於乘 \(\tfrac12\)。</p><p>檢查一下範圍。這個三角形裡最高是 \(e^0=1\)，最低是 \(e^{-4}\approx0.018\)。0.245 在中間，合理。</p>`
  }
};
