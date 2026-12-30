/* 內文換行：只在詞和詞之間換，不把「所以」「連鎖律」拆成兩行。
   作法：可以換行的地方放 <wbr>，樣式配 word-break: keep-all（標點和空白後面本來就可以換）。
   同一份給兩邊用：產生網頁的時候（src/lib/parts.mjs）、圖的說明在瀏覽器裡（fig.js）。瀏覽器不會斷詞就沒有 softWords。 */
(function (g) {
  'use strict';
  if (typeof Intl === 'undefined' || !Intl.Segmenter) return;
  var seg = new Intl.Segmenter('zh-Hant', { granularity: 'word' });
  var HAN = /\p{sc=Han}/u, END = /[，。、；：！？」』）》…]/;
  /* 跟在前面那個詞後面的字詞：不能放在一行開頭 */
  var TAIL = /^(?:[的了著過嗎呢吧啊們裡上下中內外後前時些]|起來|出來|下來|出去|過來|過去|時候|以後|之後|之前|不下|不了|不到|為止|而已|一次|左右)$/u;
  /* 要跟後面的詞黏在一起的單字：前面可以換行，後面不行 */
  var LEAD = /^[不沒很更最太再又就才都也還只先把被讓給在從往向用對跟和與或是要會能可每這那哪某各第一二兩三四五六七八九十幾多半整全有為比越所當若如而且並但因等叫做寫算代乘除加減變改換你我它他問走切看拆畫找放取付賣買賺訂想選挑猜求移搬存試]$/u;
  /* 斷詞程式會切壞、或是拆開不好讀的詞 */
  var KEEP = '連鎖律 偏微分 不定積分 定積分 瑕積分 分部積分 二重積分 代換積分 積分符號 臨界點 等高線 拉格朗日 乘數法 絕對值 自然對數 反過來 倒過來 消費者剩餘 生產者剩餘 均衡價格 均衡數量 需求函數 需求線 供給線 價格線 變化率 上下限 底面積 平均值 一項一項 一步一步 一件一件 一條一條 一片一片 一塊一塊 一種一種 一個一個 一點一點 一模一樣 細長條 長方形 三角形 停不下來 停得下來 算不出來 寫不出來 看不出來 猜不出來 積得出來 算得出來 寫得出來 百萬美元 馬鞍點 計算機 不等於 中括號 式子 次方 負號 根號 函數值 分子 分母 左半邊 右半邊 最後面 這一題 那一題 上一題 下一題 這一課 上一課 下一課 哪一個 每一個 同一個 每一項 每一塊 每一片 每一條 幾次方 一小步 一點點 沙朗 笑臉 哭臉 女靴 總共 為什麼'.split(' ');
  var KEEPRE = new RegExp(KEEP.sort(function (a, b) { return b.length - a.length; }).join('|'), 'g');
  /* 段落最後不要只剩一兩個字掉到下一行 */
  var LAST = /^\p{sc=Han}{1,2}[，。、；：！？」』）》…]*\s*$/u;
  g.softWords = function (t) {
    if (!HAN.test(t)) return t;
    var cut = {}, k = 0, w = Array.from(seg.segment(t), function (x) { return x.segment; }), m, i, s = '';
    w.forEach(function (x, i) {
      var a = w[i - 1], n = w[i + 1];
      if (i && HAN.test(a.charAt(a.length - 1)) && HAN.test(x.charAt(0)) && !TAIL.test(x) && !LEAD.test(a)
        && (x.length > 1 || LEAD.test(x) && n && !END.test(n.charAt(0))) && (a.length > 1 || TAIL.test(a)) && !LAST.test(t.slice(k))) cut[k] = 1;
      k += x.length;
    });
    KEEPRE.lastIndex = 0;
    while ((m = KEEPRE.exec(t))) for (i = m.index + 1; i < m.index + m[0].length; i++) delete cut[i];
    for (i = 0; i < t.length; i++) s += (cut[i] ? '<wbr>' : '') + t.charAt(i);
    return s;
  };
})(typeof window === 'undefined' ? globalThis : window);
