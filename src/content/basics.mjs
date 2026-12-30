const R = String.raw;
export default {
  slug: 'basics', short: '從頭講起', zhName: '從頭講起', zh: '先把工具備好', en: 'What you need before the 15 problems', where: 'Basics',
  lead: R`十五題都會用到的基本工具，一課只講一件事。每一題的頁面裡還會再教一次，所以這裡不用一口氣看完，想先去看題目也可以。`,
  lead0: '函數、次方、e 和 ln、微分、積分、極限，從最基本的開始，一課一課慢慢講。',
  lesson: [
    { nav: '函數', h: '函數：放進去一個數，出來一個數', html: R`
<p>把函數想成一台機器。\(f(x)=x^2+1\) 這台機器做的事情是：先平方，再加 1。</p>
<div class="tbl"><table><tr><th>放進去</th><th>怎麼算</th><th>出來</th></tr>
<tr><td>\(0\)</td><td>\(0^2+1\)</td><td>\(1\)</td></tr>
<tr><td>\(3\)</td><td>\(3^2+1\)</td><td>\(10\)</td></tr>
<tr><td>\(-3\)</td><td>\((-3)^2+1\)</td><td>\(10\)</td></tr></table></div>
<p>所以 \(f(3)=10\) 就是「放進去 3，出來 10」。</p>
<p>\(x\) 只是「放進去的那個數」的代號。換一個字母，還是同一台機器：\(f(t)=t^2+1\) 做的事情一模一樣。</p>`,
      think: [R`\(f(-2)\) 是多少？`, R`\((-2)^2+1=4+1=5\)。負的平方會變成正的。`] },
    { h: '有三件事，機器不能做', html: R`
<ul><li>分母不能是 0。</li><li>根號裡面不能是負的。</li><li>\(\ln\) 裡面一定要是正的。（\(\ln\) 是什麼，等一下就會講。）</li></ul>
<p>題目常常靠這三件事決定 \(x\) 的範圍。例如看到 \(\sqrt{x+1}\)，裡面不能是負的，所以：</p>
\[x+1\ge0\quad\Rightarrow\quad x\ge-1\]
<p>\(\ge\) 的意思是「大於或等於」，\(\Rightarrow\) 的意思是「所以」。</p>`,
      think: [R`\(\dfrac{1}{x-2}\) 裡面的 \(x\) 不能是多少？`, R`不能是 2。因為 \(2-2=0\)，分母會變成 0。`] },
    { nav: '次方', h: '根號和分母，都可以寫成次方', html: R`
<p>\(x^3\) 就是 \(x\cdot x\cdot x\)，右上角的小數字叫<strong>次方</strong>。</p>
<p>微分和積分的公式只認得「\(x\) 的幾次方」。所以看到根號、看到分母，第一件事就是改寫成次方：</p>
<div class="tbl"><table><tr><th>原來的樣子</th><th>改寫成次方</th><th>怎麼想</th></tr>
<tr><td>\(\sqrt{x}\)</td><td>\(x^{1/2}\)</td><td>開根號就是 ½ 次方</td></tr>
<tr><td>\(\dfrac1x\)</td><td>\(x^{-1}\)</td><td>在分母，次方就變成負的</td></tr>
<tr><td>\(\dfrac{1}{\sqrt{x}}\)</td><td>\(x^{-1/2}\)</td><td>上面兩件事一起做</td></tr></table></div>
<p>為什麼根號是 ½ 次方？因為<strong>相乘的時候，次方要相加</strong>：</p>
\[x^{1/2}\cdot x^{1/2}=x^{\frac12+\frac12}=x\]
<p>自己乘自己剛好等於 \(x\)，這不就是 \(\sqrt x\) 嗎？</p>`,
      think: [R`\(\dfrac{1}{x^2}\) 寫成次方是什麼？`, R`\(x^{-2}\)。在分母，次方就變成負的。`] },
    { h: '分數次方，先開根號再算', html: R`
<p>\(\frac32\) 次方可以拆成兩件事：下面的 2 是開根號，上面的 3 是三次方。先開根號，數字會變小，比較好算：</p>
\[4^{3/2}=(\sqrt4)^3=2^3=8\]
<p>次方是負的，就再翻到分母去：</p>
\[4^{-1/2}=\frac{1}{4^{1/2}}=\frac{1}{\sqrt4}=\frac12\]`,
      think: [R`\(9^{3/2}\) 是多少？`, R`\(\sqrt9=3\)，\(3^3=27\)。`] },
    { nav: 'e 和 ln', h: 'e 是一個數，ln 是在問次方', html: R`
<p>\(e\) 是一個固定的數，大約 2.718，就像 \(\pi\) 大約是 3.14。</p>
<p>\(\ln x\) 問的是：<span class="dot">\(e\) 的幾次方會等於 \(x\)？</span></p>
<div class="tbl"><table><tr><th>式子</th><th>值</th><th>為什麼</th></tr>
<tr><td>\(\ln1\)</td><td>\(0\)</td><td>\(e^0=1\)</td></tr>
<tr><td>\(\ln e\)</td><td>\(1\)</td><td>\(e^1=e\)</td></tr>
<tr><td>\(\ln2\)</td><td>約 \(0.693\)</td><td>\(e^{0.693}\approx2\)</td></tr></table></div>
<p>所以 \(e\) 和 \(\ln\) 碰在一起，會互相抵消：</p>
\[\ln(e^x)=x,\qquad e^{\ln x}=x\]
<p class="zhu">\((\ln2)^2\) 是「先算出 \(\ln2\)，再平方」，不能把 2 搬到前面變成 \(2\ln2\)。可以搬的是 \(\ln(2^2)=2\ln2\)，平方在裡面。</p>`,
      think: [R`\(\ln(e^5)\) 是多少？`, R`\(e\) 的幾次方會等於 \(e^5\)？5 次方，所以是 5。`] },
    { nav: '微分', h: '微分：這一刻變化有多快', html: R`
<p>在一條曲線上往右走，會上坡，也會下坡。<strong>微分</strong>就是在問：站在這一點，坡有多陡？這個數字叫<strong>斜率</strong>。</p>
[[fig:slope]]
<ul><li>斜率是正的，往右走是上坡。</li><li>斜率是負的，往右走是下坡。</li><li>斜率是 0，那裡是平的。</li></ul>
<p>\(f(x)\) 微分之後，寫成 \(f'(x)\)，那一撇就是「微分」的意思。也有人寫成 \(\dfrac{df}{dx}\)，是同一件事。</p>`,
      think: ['走到最高點的時候，斜率是多少？', '是 0，因為那裡是平的。第八章找最大、最小，就是靠這件事。'] },
    { h: '微分的公式，用到的只有這幾條', html: R`
<div class="tbl"><table><tr><th>原來</th><th>微分之後</th><th>怎麼想</th></tr>
<tr><td>\(x^3\)</td><td>\(3x^2\)</td><td>次方搬到前面，次方再減 1</td></tr>
<tr><td>\(7x\)</td><td>\(7\)</td><td>斜率一直是 7</td></tr>
<tr><td>\(5\)</td><td>\(0\)</td><td>常數不會變，沒有變化</td></tr>
<tr><td>\(e^x\)</td><td>\(e^x\)</td><td>還是自己</td></tr>
<tr><td>\(\ln x\)</td><td>\(\dfrac1x\)</td><td>這條要背</td></tr></table></div>
<p>好幾項加在一起，就一項一項分開做。前面有數字，就帶著一起乘：</p>
\[5x^3+7x-2\ \xrightarrow{\text{微分}}\ 5\cdot3x^2+7-0=15x^2+7\]
<p>根號也是用第一條，先寫成次方。\(\sqrt x=x^{1/2}\)，次方搬到前面，再減 1：</p>
\[x^{1/2}\ \xrightarrow{\text{微分}}\ \tfrac12x^{-1/2}=\frac{1}{2\sqrt x}\]`,
      think: [R`\(x^4-3x\) 微分之後是什麼？`, R`\(4x^3-3\)。`] },
    { nav: '連鎖律', h: '一層包一層，就多乘一次', html: R`
<p>\((x^2+1)^3\) 有兩層。外面那層是「三次方」，裡面那層是 \(x^2+1\)。微分的時候分兩步：</p>
<ol><li>先微分外面，裡面照抄：\(3(x^2+1)^2\)。</li><li>再乘上裡面的微分：\(2x\)。</li></ol>
\[(x^2+1)^3\ \xrightarrow{\text{微分}}\ 3(x^2+1)^2\cdot2x\]
<p>這叫<strong>連鎖律</strong>。後面會用到這兩個：</p>
\[e^{-x^2}\ \xrightarrow{\text{微分}}\ e^{-x^2}\cdot(-2x)\]
\[\ln(1+e^{-x})\ \xrightarrow{\text{微分}}\ \frac{1}{1+e^{-x}}\cdot(-e^{-x})\]
<p class="zhu">最常見的錯，就是忘了乘上裡面的微分。</p>`,
      think: [R`\(e^{3x}\) 微分之後是什麼？`, R`外面還是 \(e^{3x}\)，裡面 \(3x\) 的微分是 3，所以是 \(3e^{3x}\)。`] },
    { h: 'dx 和 du，都是「走一小步」', html: R`
<p>\(dx\) 是 \(x\) 走的一小步。假設 \(u=x^2+1\)，\(x\) 動了，\(u\) 也會跟著動，\(u\) 走的那一小步就叫 \(du\)。</p>
<p>\(u\) 走多遠？斜率是幾倍，就走幾倍遠。\(x^2+1\) 的微分是 \(2x\)，所以：</p>
\[du=2x\,dx\]
<p>拖拖看，\(x\) 走一樣大的一小步，\(u\) 有時候走得少，有時候走得多：</p>
[[fig:ruler]]
<p>寫法只有一句話：<strong>把 \(u\) 微分，後面加上 \(dx\)。</strong>代換積分每一題都會用到。</p>`,
      think: [R`\(u=x^3\)，\(du\) 是什麼？`, R`\(du=3x^2\,dx\)。`] },
    { nav: '積分', h: '積分：把微分倒著做', html: R`
<p>\(\int\) 是積分符號。\(\displaystyle\int f(x)\,dx\) 問的是：<span class="dot">哪一個函數，微分之後會變成 \(f\)？</span></p>
<p>例如 \(\displaystyle\int2x\,dx\)。誰微分會變成 \(2x\)？\(x^2\) 可以。可是 \(x^2+5\) 也可以，\(x^2-100\) 也可以，因為常數微分之後都是 0，不見了。</p>
<p>光看 \(2x\)，沒辦法知道原來加了多少，所以寫一個 \(C\)，意思是「還差一個不知道的常數」：</p>
\[\int2x\,dx=x^2+C\]`,
      think: [R`\(\displaystyle\int3x^2\,dx\) 是多少？`, R`\(x^3\) 微分是 \(3x^2\)，所以是 \(x^3+C\)。`] },
    { h: '積分的公式，也只有這幾條', html: R`
<p>微分是「次方搬到前面，再減 1」。倒過來就是<strong>「次方先加 1，再除以新的次方」</strong>：</p>
<div class="tbl"><table><tr><th>原來</th><th>積分之後</th><th>怎麼想</th></tr>
<tr><td>\(x^4\)</td><td>\(\dfrac{x^5}{5}+C\)</td><td>4 加 1 是 5，再除以 5</td></tr>
<tr><td>\(\dfrac1x\)</td><td>\(\ln|x|+C\)</td><td>\(x\) 可能是負的，所以加絕對值</td></tr>
<tr><td>\(e^x\)</td><td>\(e^x+C\)</td><td>還是自己</td></tr>
<tr><td>\(e^{-x}\)</td><td>\(-e^{-x}+C\)</td><td>微分會多一個負號，先放一個負號抵掉</td></tr></table></div>
<p>次方是負的分數，做法完全一樣，只是要慢慢算。例如 \(u^{-3/2}\)：</p>
<ol><li>次方加 1：\(-\frac32+1=-\frac12\)。</li><li>除以新的次方：除以 \(-\frac12\)，就是乘以 \(-2\)。</li></ol>
\[\int u^{-3/2}\,du=-2u^{-1/2}+C\]`,
      think: [R`\(\displaystyle\int x^2\,dx\) 是多少？`, R`2 加 1 是 3，再除以 3，所以是 \(\dfrac{x^3}{3}+C\)。`] },
    { nav: '定積分', h: '定積分：面積一條一條加起來', html: R`
<p>\(\displaystyle\int_a^bf(x)\,dx\) 多了上下兩個小數字，意思是<strong>從 \(a\) 加到 \(b\)</strong>。加的是曲線底下的細長條：\(f(x)\) 是長條的高，\(dx\) 是長條的寬。</p>
[[fig:riemann]]
<p>不用真的一條一條加。找到微分之後會等於 \(f\) 的那個函數 \(F\)，用上面的數字代進去，減掉下面的數字代進去，就是面積：</p>
\[\int_a^bf(x)\,dx=\Bigl[F(x)\Bigr]_a^b=F(b)-F(a)\]
<div class="eg"><b>算一次：\(\displaystyle\int_0^2x^2\,dx\)</b>
<p>\(x^2\) 積分是 \(\dfrac{x^3}{3}\)。代 2，減掉代 0：</p>
\[\Bigl[\frac{x^3}{3}\Bigr]_0^2=\frac83-0\approx2.67\]
<p>和圖上切很細的時候加出來的一樣。</p></div>
<p>為什麼會剛好相等？看這張圖，第一張圖塗了多少面積，第二張圖那條線就走到多高：</p>
[[fig:ftc]]`,
      think: [R`\(\displaystyle\int_0^32x\,dx\) 是多少？`, R`\(\Bigl[x^2\Bigr]_0^3=9-0=9\)。`] },
    { h: '給你速度，積分就是總共', html: R`
<p>水龍頭每分鐘流 3 公升，5 分鐘流了 \(3\times5=15\) 公升。速度乘時間，就是總共。</p>
<p>如果速度一直在變，就把每一小段時間的「速度 × 時間」加起來，也就是積分。所以題目給 rate（變化的速度），問 total（總共），就是要你積分。</p>
<p class="zhu">曲線在 \(x\) 軸下面的時候，高度是負的，那一塊積分出來也是負的。題目問「面積」，要先看函數在上面還是下面。</p>`,
      think: ['題目給「每年增加多少」，問「五年一共增加多少」，要做什麼？', '把它從 0 積分到 5。'] },
    { nav: '極限', h: '極限：一直走下去，會停在哪裡', html: R`
<p>\(\infty\) 是「無限大」。\(\displaystyle\lim_{b\to\infty}\) 的意思是：讓 \(b\) 一直變大，看後面的式子會<strong>靠近哪個數</strong>。</p>
<p>例如 \(\dfrac1b\)。\(b\) 是 10 的時候是 0.1，100 的時候是 0.01，1000 的時候是 0.001，越來越靠近 0。所以：</p>
\[\lim_{b\to\infty}\frac1b=0\]
<div class="tbl"><table><tr><th>式子</th><th>結果</th><th>怎麼想</th></tr>
<tr><td>\(\displaystyle\lim_{b\to\infty}e^{-b}\)</td><td>\(0\)</td><td>就是 \(\frac{1}{e^b}\)，分母越來越大</td></tr>
<tr><td>\(\displaystyle\lim_{b\to\infty}\ln b\)</td><td>\(\infty\)</td><td>長得很慢，可是永遠不會停</td></tr>
<tr><td>\(\displaystyle\lim_{a\to-\infty}e^{-a}\)</td><td>\(\infty\)</td><td>\(a=-100\) 的時候是 \(e^{100}\)</td></tr></table></div>
<p class="zhu">\(\infty\) 不是一個數，它的意思是「停不下來」。所以不能拿它來加減。</p>`,
      think: [R`\(\displaystyle\lim_{b\to\infty}\Bigl(3+\frac1b\Bigr)\) 是多少？`, R`\(\dfrac1b\) 靠近 0，所以整個靠近 3。`] },
    { nav: '考題英文', h: '考卷上的英文，看到就知道要做什麼', html: R`
<div class="tbl"><table><tr><th>題目寫</th><th>要你做的事</th></tr>
<tr><td class="en">Find the indefinite integral</td><td>求不定積分，最後要加 \(C\)</td></tr>
<tr><td class="en">Find the demand function</td><td>題目給的是價格的變化率，積分找回價格，再用已知條件算出 \(C\)</td></tr>
<tr><td class="en">area of the region under the graph of f on [a, b]</td><td>曲線底下的面積，算 \(\int_a^b f(x)\,dx\)</td></tr>
<tr><td class="en">completely enclosed</td><td>兩條線完全圍住的那一塊，先找交點，再算「上減下」</td></tr>
<tr><td class="en">equilibrium price</td><td>均衡價格，讓需求等於供給</td></tr>
<tr><td class="en">consumers’ / producers’ surplus</td><td>消費者剩餘／生產者剩餘</td></tr>
<tr><td class="en">evaluate … whenever it is convergent</td><td>先判斷收斂還是發散，收斂才有答案</td></tr>
<tr><td class="en">maximize / minimize</td><td>找最大／最小，微分等於 0</td></tr>
<tr><td class="en">restricted to a total of exactly …</td><td>總共剛好多少，用拉格朗日乘數</td></tr>
<tr><td class="en">average value over the region R</td><td>二重積分，最後除以區域的面積</td></tr></table></div>
<p>工具都備好了。下一頁就是會考的第 1 題，每一題都會再帶你慢慢走一次。</p>` }
  ]
};
