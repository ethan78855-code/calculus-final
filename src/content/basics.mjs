const R = String.raw;
export default {
  slug: 'basics', short: '從頭講起', zhName: '從頭講起', zh: '先把工具備好', en: 'What you need before the 15 problems', where: 'Basics', plaque: '從頭講起',
  lead: R`這一頁只放後面 15 題真的會用到的東西。每一段都看得懂，就可以直接去看題目；哪一段卡住，就先停在那一段。`,
  lead0: '次方、e 和 ln、導數、積分、極限，後面 15 題會用到的基本觀念。',
  lesson: [
    { nav: '函數', h: '函數：放進去一個數，出來一個數', html: R`
<p>\(f(x)=x^2+1\) 是一台機器。放進去 3，它先平方再加 1，出來就是 \(f(3)=10\)。</p>
<p>\(x\) 只是「放進去的那個數」的代號，換個字母，機器還是同一台：\(f(t)=t^2+1\) 做的事情一模一樣。後面的代換積分會一直換字母，原因就在這裡。</p>
<p>有三件事機器不能做，題目常常靠這三件事決定範圍：</p>
<ul><li>分母不能是 0。</li><li>根號裡面不能是負的。所以看到 \(\sqrt{x+1}\)，就知道 \(x\ge -1\)。</li><li>\(\ln\) 裡面一定要是正的。</li></ul>` },
    { nav: '次方', h: '根號和分母，都可以寫成次方', html: R`
<p>積分的公式只認得「\(x\) 的幾次方」，所以看到根號、看到分母，第一件事就是改寫。</p>
<div class="tbl"><table><tr><th>原來的樣子</th><th>改寫成次方</th><th>怎麼想</th></tr>
<tr><td>\(\sqrt{x}\)</td><td>\(x^{1/2}\)</td><td>開根號就是 ½ 次方</td></tr>
<tr><td>\(\dfrac1x\)</td><td>\(x^{-1}\)</td><td>放在分母，次方就變負的</td></tr>
<tr><td>\(\dfrac{1}{\sqrt{x}}\)</td><td>\(x^{-1/2}\)</td><td>兩件事一起做</td></tr>
<tr><td>\(\dfrac{1}{(16+x^2)^{3/2}}\)</td><td>\((16+x^2)^{-3/2}\)</td><td>整坨當成一個東西</td></tr></table></div>
<p>相乘的時候次方相加，次方再次方的時候相乘：\(x^a\cdot x^b=x^{a+b}\)，\((x^a)^b=x^{ab}\)。</p>
<p>算 \(\tfrac32\) 次方，先開根號再三次方最快：\(4^{3/2}=(\sqrt4)^3=8\)，\(3^{3/2}=3\sqrt3\approx5.196\)。</p>` },
    { nav: 'e 和 ln', h: 'e 和 ln 互相抵消', html: R`
<p>\(e\approx2.718\)，是一個固定的數。\(\ln x\) 問的是：<span class="dot">e 的幾次方會等於 x？</span>所以</p>
\[\ln 1=0,\qquad \ln e=1,\qquad \ln(e^x)=x,\qquad e^{\ln x}=x\]
<p>\(e^{-x}\) 就是 \(\dfrac{1}{e^x}\)。\(x\) 很大的時候它幾乎是 0；\(x\) 往負的方向走很遠，它會變得非常大。這兩句話是瑕積分那一節的關鍵。</p>
<p>\(\ln\) 可以把相乘拆成相加、把次方搬到前面：\(\ln(ab)=\ln a+\ln b\)，\(\ln(a^k)=k\ln a\)。</p>
<p class="zhu"><b>小心：</b>\(\ln(2^2)=2\ln2\)，但是 \((\ln2)^2\) 是「先算 ln 2，再平方」，不能改寫成 \(2\ln 2\)。第三題的答案就有 \((\ln2)^2\)。</p>` },
    { nav: '導數', h: '導數：這一刻變化有多快', html: R`
<p>導數就是切線的斜率。斜率是正的，往右走是上坡；是負的，往右走是下坡；等於 0，那裡是平的。</p>
[[fig:slope]]
<p>後面只需要這幾條微分公式：</p>
<div class="tbl"><table><tr><th>函數</th><th>微分之後</th></tr>
<tr><td>\(x^n\)</td><td>\(n\,x^{n-1}\)</td></tr><tr><td>\(\sqrt x\)</td><td>\(\dfrac{1}{2\sqrt x}\)</td></tr><tr><td>\(e^x\)</td><td>\(e^x\)（自己）</td></tr><tr><td>\(\ln x\)</td><td>\(\dfrac1x\)</td></tr><tr><td>常數</td><td>\(0\)</td></tr></table></div>
<h3>裡面還有一層的時候：連鎖律</h3>
<p>先微分外面、裡面照抄，最後<span class="dot">再乘上裡面的微分</span>。</p>
\[\frac{d}{dx}\,e^{-x^2}=e^{-x^2}\cdot(-2x)\qquad\qquad \frac{d}{dx}\ln(1+e^{-x})=\frac{-e^{-x}}{1+e^{-x}}\]
<h3>dy = f′(x) dx 在說什麼</h3>
<p>\(dx\) 是 \(x\) 走的一小步，\(dy\) 是 \(y\) 跟著走的一小步。斜率是幾倍，\(y\) 就走幾倍遠，所以「\(y\) 的一小步 = 斜率 × \(x\) 的一小步」。代換積分每一題都會用到這句話。</p>` },
    { nav: '反導數', h: '不定積分：把微分倒著做', html: R`
<p>\(\displaystyle\int f(x)\,dx\) 問的是：<span class="dot">哪個函數微分之後會變成 f？</span>找到的那個函數叫反導數，寫成 \(F(x)+C\)。</p>
<div class="tbl"><table><tr><th>要積分的</th><th>答案</th><th>微分回去檢查</th></tr>
<tr><td>\(x^n\)（\(n\ne-1\)）</td><td>\(\dfrac{x^{n+1}}{n+1}+C\)</td><td>次方先加 1，再除以新的次方</td></tr>
<tr><td>\(\dfrac1x\)</td><td>\(\ln|x|+C\)</td><td>\(x\) 可能是負的，所以要加絕對值</td></tr>
<tr><td>\(e^x\)</td><td>\(e^x+C\)</td><td>微分還是自己</td></tr>
<tr><td>\(e^{-x}\)</td><td>\(-e^{-x}+C\)</td><td>微分會多一個負號，所以前面先放負號抵掉</td></tr></table></div>
<p>為什麼要加 \(C\)？因為常數微分之後是 0，消失了。\(x^2\)、\(x^2+5\)、\(x^2-100\) 微分都是 \(2x\)，光看 \(2x\) 沒辦法知道原來加了多少，所以寫 \(+C\) 表示「還差一個不知道的常數」。</p>
<div class="eg"><b>次方是負的、又是分數的時候</b>
<p>\[\int u^{-3/2}\,du=\frac{u^{-3/2+1}}{-3/2+1}+C=\frac{u^{-1/2}}{-1/2}+C=-2u^{-1/2}+C\]</p>
<p>除以 \(-\tfrac12\) 就是乘以 \(-2\)。第二題會用到這一條。</p></div>` },
    { nav: '定積分', h: '定積分：把很多細長條的面積加起來', html: R`
<p>\(\displaystyle\int_a^b f(x)\,dx\) 可以照字面讀：那個拉長的 S 是「加起來」，\(f(x)\) 是長條的高，\(dx\) 是長條的寬，\(a\) 和 \(b\) 是從哪裡加到哪裡。</p>
[[fig:riemann]]
<p>長條有幾千幾萬條，不可能一條一條加。微積分基本定理告訴我們，找到反導數 \(F\)，把兩頭的值相減就好：</p>
\[\int_a^b f(x)\,dx=\Bigl[F(x)\Bigr]_a^b=F(b)-F(a)\]
[[fig:ftc]]
<div class="eg"><b>例子</b><p>\[\int_0^2x^2\,dx=\Bigl[\tfrac{x^3}{3}\Bigr]_0^2=\tfrac83-0=\tfrac83\]</p><p>上面用長條加出來的數字也是越來越靠近 2.667。</p></div>
<h3>給你「變化速度」，積分就是「總共變了多少」</h3>
<p>時速乘時間是距離。速度一直在變的時候，把每一小段時間的「速度 × 時間」加起來，就是積分。所以題目給 rate（變化率）、問總共累積多少，就是要你積分。</p>
<p class="zhu"><b>注意正負：</b>曲線在 \(x\) 軸下面的時候，高度是負的，那一塊積分出來也是負的。題目問「面積」的時候，要先確認函數在上面還是下面。</p>` },
    { nav: '極限', h: '極限：一直走下去，最後停在哪裡', html: R`
<p>\(\displaystyle\lim_{b\to\infty}\) 的意思是「讓 \(b\) 一直變大，看後面的式子會靠近哪個數」。瑕積分會用到這幾個：</p>
<div class="tbl"><table><tr><th>式子</th><th>結果</th><th>白話</th></tr>
<tr><td>\(\displaystyle\lim_{b\to\infty}\frac1b\)</td><td>\(0\)</td><td>分母越來越大，整個越來越小</td></tr>
<tr><td>\(\displaystyle\lim_{b\to\infty}e^{-b}\)</td><td>\(0\)</td><td>分母是 \(e^b\)，縮小得更快</td></tr>
<tr><td>\(\displaystyle\lim_{b\to\infty}\ln b\)</td><td>\(\infty\)</td><td>長得很慢，可是永遠不會停</td></tr>
<tr><td>\(\displaystyle\lim_{a\to-\infty}e^{-a}\)</td><td>\(\infty\)</td><td>\(a=-100\) 的時候是 \(e^{100}\)</td></tr></table></div>
<p class="zhu"><b>∞ 不是一個數，</b>它的意思是「沒有停下來」。所以不能寫 \(\infty-\infty=0\)，也不能拿它繼續做加減。</p>` },
    { nav: '考題英文', h: '考卷上的英文，看到就知道要做什麼', html: R`
<div class="tbl"><table><tr><th>題目寫</th><th>要你做的事</th></tr>
<tr><td class="en">Find the indefinite integral</td><td>求不定積分，最後要加 \(C\)</td></tr>
<tr><td class="en">Find the demand function</td><td>題目給的是價格的變化率，積分找回價格，再用已知條件算出 \(C\)</td></tr>
<tr><td class="en">area of the region under the graph of f on [a, b]</td><td>曲線底下的面積，算 \(\int_a^b f(x)\,dx\)</td></tr>
<tr><td class="en">completely enclosed by the graphs</td><td>兩條線完全圍住的那一塊，先找交點，再算「上減下」</td></tr>
<tr><td class="en">equilibrium price</td><td>均衡價格，讓需求等於供給</td></tr>
<tr><td class="en">consumers’ / producers’ surplus</td><td>消費者剩餘／生產者剩餘</td></tr>
<tr><td class="en">evaluate … if it is convergent</td><td>先判斷收斂還是發散，收斂才有答案</td></tr>
<tr><td class="en">maximize / minimize</td><td>找最大／最小，微分等於 0</td></tr>
<tr><td class="en">restricted to a total of exactly …</td><td>有限制條件，用拉格朗日乘數</td></tr>
<tr><td class="en">average value over the region R</td><td>二重積分，最後除以區域面積</td></tr></table></div>` }
  ]
};
