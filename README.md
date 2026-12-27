# 微積大典：微積分期末考 15 題

網站：https://ethan78855-code.github.io/calculus-final/

把期末考範圍的 15 題課本習題，從最基本的觀念講到考卷上該怎麼寫。每題都有：英文題目和中文對照、一步一步的白話解說、可以拖動的圖、容易錯的地方、考卷上的標準寫法、自己驗算的方法。

| 頁面 | 內容 |
|---|---|
| `basics.html` | 從頭講起：微分、反導數、面積、e 和 ln |
| `6-2.html` ～ `6-7.html` | 代換積分、定積分的代換、兩線之間的面積、經濟應用 |
| `7-1.html`、`7-4.html` | 分部積分、瑕積分 |
| `8-3.html` ～ `8-6.html` | 兩個變數的極值、拉格朗日乘數、二重積分 |
| `sheet.html` | 考前一頁：公式、怎麼選方法、15 題的寫法，可以列印 |
| `exam.html` | 從 15 題隨機抽 7 題自己寫 |

題號和章節依照 Tan, *Applied Calculus for the Managerial, Life, and Social Sciences: A Brief Approach*, 10th ed.

## 修改內容

HTML 是產生出來的，不要直接改。改 `src/content/` 裡的內容，再執行（需要 Node，不用安裝套件）：

```
node src/build.mjs
```

- `src/content/`：各章講解、題目、小考
- `src/parts.mjs`、`src/shell.mjs`：版型
- `src/ornaments.mjs`：產生 `assets/ornament/` 的屋簷、斗拱、彩畫、槅扇、欄杆
- `assets/fig.js`、`assets/figs.js`：互動圖的引擎和每一張圖
- `assets/site.css`、`assets/site.js`：樣式、點燈、小考、抽題

數學式用 KaTeX，字型用 Google Fonts，都從網路載入，所以要連網才會完整顯示。點燈進度只存在自己的瀏覽器裡。

## 設計

整個頁面是一座明代殿宇：黃琉璃瓦簷、青綠斗拱、旋子彩畫的額枋、朱漆柱、雲紋紅牆、藍底金字匾、漢白玉欄杆。內頁是朱絲欄的書頁，參考《永樂大典》的版式。裝飾都是自己畫的 SVG。
