const R = String.raw;
export default {
  slug: '6-7', sec: '6.7', ch: 6, short: '經濟應用', zh: '積分在經濟上的應用', en: 'Applications of the Definite Integral to Business and Economics', where: 'Section 6.7', plaque: '經濟應用',
  lead: R`兩題都是「兩條線之間的面積」，只是線有了經濟上的意思。一題算買賣雙方各賺到多少，一題算所得分配有多不平均。`,
  lead0: '消費者剩餘、生產者剩餘與 Gini Index，詳解課本 6.7 第 10、29 題，附考卷寫法。',
  ideaTitle: '兩條線之間的面積，有了名字',
  lesson: [
    { h: '需求線在說什麼', html: R`
<p>需求曲線 \(p=D(x)\) 可以這樣讀：<span class="dot">第 x 個，買的人最多願意付 D(x) 元</span>。最前面的人最想要，願意付很多；越後面的人願意付的越少，所以線往下走。</p>
<p>但是實際買的時候，大家都付同一個價格 \(\bar p\)。願意付 135 元的人只付 80 元，等於賺到 55 元。把每個人賺到的加起來，就是<strong>消費者剩餘</strong>（<span class="en">consumers’ surplus</span>，CS），也就是需求線和價格線之間的面積。</p>` },
    { h: '供給線反過來', html: R`
<p>供給曲線 \(p=S(x)\) 說的是：第 \(x\) 個，廠商最低 \(S(x)\) 元就肯賣。實際收到 \(\bar p\) 元，多出來的就是賺到的。加起來是<strong>生產者剩餘</strong>（<span class="en">producers’ surplus</span>，PS），也就是價格線和供給線之間的面積。</p>
\[CS=\int_0^{\bar x}D(x)\,dx-\bar p\,\bar x\qquad\qquad PS=\bar p\,\bar x-\int_0^{\bar x}S(x)\,dx\]
<p>\(\bar p\,\bar x\) 是實際付的總金額（價格 × 數量），在圖上是一個長方形。</p>
[[fig:surplus]]
<p class="zhu">記法：CS 是需求線在上面，所以是「積分減長方形」。PS 是價格線在上面，所以是「長方形減積分」。兩個算出來都應該是正的。</p>` },
    { h: '均衡價格：兩條線的交點', html: R`
<p>equilibrium price 是需求剛好等於供給的那個價格。做法是讓 \(D(x)=S(x)\)，解出 \(\bar x\)，再代回任一個函數得到 \(\bar p\)。</p>` },
    { h: 'Gini Index：離完全平均有多遠', html: R`
<p>把所有家庭從最窮排到最有錢。\(f(x)\) 表示<span class="dot">最窮的那 x 比例的家庭，總共拿走全部所得的多少比例</span>。\(f(0.5)=0.23\) 的意思就是最窮的一半家庭，只分到 23% 的所得。這條線叫羅倫茲曲線（Lorenz curve）。</p>
<p>如果每家都一樣多，最窮的一半就會拿到一半，圖形是 \(y=x\)。實際的線一定在它下面，兩條線之間的面積越大，表示越不平均。</p>
<p>Gini Index 把這塊面積和 \(y=x\) 底下的三角形（面積 ½）相比：</p>
\[L=\frac{\text{中間的面積}}{1/2}=2\int_0^1\bigl[x-f(x)\bigr]\,dx\]
<p>所以 0 是完全平均，1 是一個人全拿。</p>` }
  ],
  problems: [{
    id: '6.7-10', ex: 10, page: 491, name: '輪胎市場的兩種剩餘', fig: null,
    key: '先解均衡：x̄ = 8、p̄ = 80。x 的單位是千個，所以答案要乘 1000。',
    en: R`<p><strong>Consumers’ and producers’ surplus.</strong> The quantity demanded \(x\) of a certain make of tires per week is related to the unit price \(p\) by</p>\[p=144-x^2\]<p>where \(p\) is measured in dollars and \(x\) is measured in units of a thousand. The company will make \(x\) units of the tires available in the market if the unit price is</p>\[p=48+\tfrac12x^2\]<p>dollars. Determine the consumers’ surplus and the producers’ surplus when the market unit price is set at the equilibrium price.</p>`,
    zh: R`某款輪胎每週的需求量 \(x\)（千個）和單價 \(p\)（元）的關係是 \(p=144-x^2\)；單價是 \(48+\tfrac12x^2\) 元時，公司願意供應 \(x\) 千個。市場價格訂在均衡價格的時候，求消費者剩餘和生產者剩餘。`,
    terms: [['quantity demanded', '需求量'], ['make … available in the market', '願意供應到市場上（這句給的是供給函數）'], ['in units of a thousand', '以一千為單位'], ['equilibrium price', '均衡價格']],
    look: R`<p>題目給了兩條線：第一條是需求，第二條「公司願意供應」是供給。價格訂在均衡，所以第一步一定是找交點 \((\bar x,\bar p)\)，然後代兩個公式。上面觀念裡那張圖就是這一題。</p>`,
    steps: [
      ['找均衡數量', R`<p>需求等於供給：</p>\[144-x^2=48+\tfrac12x^2\;\Rightarrow\;96=\tfrac32x^2\;\Rightarrow\;x^2=64\]<p>數量不會是負的，所以 \(\bar x=8\)。</p>`],
      ['找均衡價格', R`\[\bar p=144-8^2=80\]<p>代供給檢查：\(48+\tfrac12\cdot64=80\)，一樣。</p>`],
      ['長方形', R`\[\bar p\,\bar x=80\times8=640\]`],
      ['消費者剩餘', R`\[CS=\int_0^8(144-x^2)\,dx-640=\Bigl[144x-\tfrac{x^3}3\Bigr]_0^8-640\]\[=\Bigl(1152-\tfrac{512}3\Bigr)-640=\tfrac{1024}3\approx341.333\]`],
      ['生產者剩餘', R`\[PS=640-\int_0^8\bigl(48+\tfrac12x^2\bigr)dx=640-\Bigl[48x+\tfrac{x^3}6\Bigr]_0^8\]\[=640-\Bigl(384+\tfrac{256}3\Bigr)=\tfrac{512}3\approx170.667\]`],
      ['換回真正的單位', R`<p>\(x\) 的單位是千個，\(p\) 的單位是元，乘起來是「千元」。所以 341.333 是 341,333 元，170.667 是 170,667 元。</p>`]
    ],
    traps: ['忘了單位是「千」。寫 $341 會被扣分，正確是 $341,333。', R`CS 和 PS 的減法順序寫反，算出負的。剩餘一定是正的。`, R`沒有先找均衡，直接拿 144 或 48 當價格。`, R`\(\tfrac12x^2\) 積分是 \(\tfrac{x^3}{6}\)，不是 \(\tfrac{x^3}{3}\)。`],
    exam: [
      [R`At equilibrium, \(144-x^2=48+\tfrac12x^2\;\Rightarrow\;x^2=64\;\Rightarrow\;\bar x=8\) \(\;(x>0)\).`, '負的不要，寫 x > 0。'],
      [R`\(\bar p=144-8^2=80\).`, ''],
      [R`\[CS=\int_0^8(144-x^2)\,dx-(80)(8)=\Bigl[144x-\tfrac{x^3}{3}\Bigr]_0^8-640=\tfrac{1024}{3}\approx341.333\]`, '積分減長方形。'],
      [R`\[PS=(80)(8)-\int_0^8\bigl(48+\tfrac12x^2\bigr)dx=640-\Bigl[48x+\tfrac{x^3}{6}\Bigr]_0^8=\tfrac{512}{3}\approx170.667\]`, '長方形減積分。'],
      [R`Since \(x\) is in thousands, the consumers’ surplus is about <strong>$341,333</strong> and the producers’ surplus is about <strong>$170,667</strong>.`, '單位換算和結論寫成一句。', 1]
    ],
    check: R`兩個都是正的，這是第一關。另外需求線是 \(-x^2\)、供給線是 \(+\tfrac12x^2\)，彎的程度剛好兩倍，所以 CS 也剛好是 PS 的兩倍：\(\tfrac{1024}3=2\times\tfrac{512}3\)。`
  }, {
    id: '6.7-29', ex: 29, page: 492, name: '算 Gini Index', fig: 'gini',
    key: 'L = 2∫₀¹[x − f(x)]dx，一項一項積分，上下限是 0 和 1，很好代。',
    en: R`<p><strong>Gini Index.</strong> The income distribution of a certain country is described by the function</p>\[f(x)=0.3x^{1.5}+0.7x^{2.5}\]<p>Find the Gini Index for the country.</p>`,
    zh: R`某國的所得分配可以用函數 \(f(x)=0.3x^{1.5}+0.7x^{2.5}\) 描述，求該國的 Gini Index。`,
    terms: [['income distribution', '所得分配'], ['Gini Index', '吉尼係數（課本也叫 coefficient of inequality）']],
    look: R`<p>題目直接給羅倫茲曲線 \(f(x)\)，代公式就好。這題考的是你記不記得公式，還有小數次方會不會積。</p>`,
    steps: [
      ['寫公式，把 f 代進去', R`\[L=2\int_0^1\bigl[x-f(x)\bigr]dx=2\int_0^1\bigl(x-0.3x^{1.5}-0.7x^{2.5}\bigr)dx\]<p class="zhu">減的是整個 f(x)，兩項都要變成減的。</p>`],
      ['一項一項積分', R`<p>次方加 1，再除以新的次方：\(x^{1.5}\) 變成 \(\frac{x^{2.5}}{2.5}\)，\(x^{2.5}\) 變成 \(\frac{x^{3.5}}{3.5}\)。</p>\[L=2\Bigl[\tfrac{x^2}2-\tfrac{0.3}{2.5}x^{2.5}-\tfrac{0.7}{3.5}x^{3.5}\Bigr]_0^1\]`],
      ['算係數', R`\[\tfrac{0.3}{2.5}=0.12,\qquad\tfrac{0.7}{3.5}=0.2\]`],
      ['代 1 和 0', R`<p>1 的任何次方都是 1，0 的都是 0：</p>\[L=2(0.5-0.12-0.2)=2(0.18)=0.36\]`]
    ],
    traps: ['忘了前面的 2，算成 0.18。', R`寫成 \(f(x)-x\)，算出負的。Gini Index 一定在 0 到 1 之間。`, R`只有第一項變號，寫成 \(x-0.3x^{1.5}+0.7x^{2.5}\)。`],
    exam: [
      [R`\[L=2\int_0^1\bigl[x-f(x)\bigr]dx=2\int_0^1\bigl(x-0.3x^{1.5}-0.7x^{2.5}\bigr)dx\]`, '公式先寫出來。'],
      [R`\[=2\Bigl[\tfrac12x^2-\tfrac{0.3}{2.5}x^{2.5}-\tfrac{0.7}{3.5}x^{3.5}\Bigr]_0^1\]`, ''],
      [R`\[=2(0.5-0.12-0.2)=0.36\]`, ''],
      [R`The Gini Index for the country is <strong>0.36</strong>.`, '', 1]
    ],
    check: R`答案要在 0 和 1 之間。也可以看 \(f(1)=0.3+0.7=1\)（全部家庭拿全部所得），表示題目給的函數沒抄錯。`
  }],
  quiz: [
    ['消費者剩餘在圖上是哪一塊？', ['需求線和價格線之間', '供給線和價格線之間', '需求線和供給線之間全部'], 0, '買的人願意付的（需求線）減掉實際付的（價格線）。需求線和供給線之間全部是 CS 加 PS。'],
    ['Gini Index = 0 表示什麼？', ['一個人拿走全部所得', '每個家庭拿的一樣多', '算錯了'], 1, '羅倫茲曲線和 y = x 重疊，中間沒有面積，所以是 0。']
  ]
};
