const R = String.raw;
export default {
  cards: [
    ['常用的積分', R`\[\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\;\;(n\ne-1)\]\[\int\frac1x\,dx=\ln|x|+C\]\[\int e^x\,dx=e^x+C\]\[\int e^{-x}\,dx=-e^{-x}+C\]`],
    ['代換積分（6.2、6.5）', R`\[u=g(x),\quad du=g'(x)\,dx\]\[\int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du\]<p>定積分的上下限要一起換。</p>`],
    ['兩線之間的面積（6.6）', R`\[A=\int_a^b\bigl[f(x)-g(x)\bigr]dx\]<p>\(f\) 在上，\(g\) 在下。上面或下面換人，就切開。</p>`],
    ['消費者與生產者剩餘（6.7）', R`\[CS=\int_0^{\bar x}D(x)\,dx-\bar p\,\bar x\]\[PS=\bar p\,\bar x-\int_0^{\bar x}S(x)\,dx\]<p>\((\bar x,\bar p)\)：先解 \(D(x)=S(x)\)。</p>`],
    ['分部積分（7.1）', R`\[\int u\,dv=uv-\int v\,du\]<p>微分會變簡單的當 \(u\)，好積分的當 \(dv\)。</p>`],
    ['瑕積分（7.4）', R`\[\int_{-\infty}^\infty f\,dx=\lim_{a\to-\infty}\int_a^0f\,dx+\lim_{b\to\infty}\int_0^bf\,dx\]<p>兩半都收斂才收斂。</p>`],
    ['兩個變數的極值（8.3）', R`\[f_x=0,\quad f_y=0\]\[D=f_{xx}f_{yy}-(f_{xy})^2\]<p>\(D>0\)、\(f_{xx}<0\) 極大；\(D>0\)、\(f_{xx}>0\) 極小；\(D<0\) 馬鞍點。</p>`],
    ['拉格朗日乘數（8.5）', R`\[F=f(x,y)+\lambda\,g(x,y)\]\[F_x=0,\quad F_y=0,\quad F_\lambda=0\]<p>限制先寫成 \(g(x,y)=0\)。</p>`],
    ['二重積分的平均值（8.6）', R`\[\text{average}=\frac{1}{\text{area of }R}\iint_Rf(x,y)\,dA\]<p>從裡面往外積，另一個變數當常數。</p>`],
    ['Gini Index（6.7 第 29 題）', R`\[L=2\int_0^1\bigl[x-f(x)\bigr]dx\]<p>答案在 0 到 1 之間。不在會考的 8 題裡。</p>`, 'rest']
  ],
  way: R`<div class="tbl"><table><tr><th>題目裡看到</th><th>用這個</th></tr>
<tr><td>括號、根號或分母裡有一坨，旁邊乘著它的微分</td><td>代換積分</td></tr>
<tr><td>給 rate of change，要找原來的函數</td><td>積分，再用已知條件算 \(C\)</td></tr>
<tr><td>兩個不相干的函數相乘，像 \(xe^x\)</td><td>分部積分</td></tr>
<tr><td>次方裡有根號，像 \(e^{-\sqrt x}\)</td><td>先代換，再分部</td></tr>
<tr><td>上下限有 \(\infty\)</td><td>瑕積分，先走到 \(b\) 再取極限</td></tr>
<tr><td class="en">area … completely enclosed</td><td>找交點，上減下</td></tr>
<tr><td class="en">equilibrium price, surplus</td><td>先解均衡，再代 CS、PS</td></tr>
<tr><td>兩個變數求最大最小，沒有限制</td><td>兩個偏微分等於 0，再做 \(D\) 檢定</td></tr>
<tr><td>盒子的體積固定</td><td>用體積把 \(z\) 換掉，再照上一列做</td></tr>
<tr><td class="en">restricted to a total of exactly …</td><td>拉格朗日乘數</td></tr>
<tr><td class="en">average value over R</td><td>二重積分，除以面積</td></tr></table></div>`,
  last: R`<ul><li>不定積分有沒有 \(+C\)？有沒有換回 \(x\)？</li><li>定積分換成 \(u\) 之後，上下限換了沒？</li><li>應用題有沒有寫單位？（thousand、in.、lb）</li><li>題目問幾件事，就要回答幾件事，最後用一句話寫結論。</li><li>瑕積分有沒有寫 \(\lim\)？求最大最小有沒有做 \(D\) 檢定？</li></ul>`
};
