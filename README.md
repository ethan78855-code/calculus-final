# 紙山：微積分期末考 15 題

網站：https://ethan78855-code.github.io/calculus-final/

期末考範圍的 15 題課本習題，一題一頁，每一頁都從最基本的觀念教起，慢慢教到會寫考卷。會考的 8 題（4 題必考，另外 4 題考 3 題）排在最前面，其他 7 題在後面。

一題的頁面照這個順序：

1. 英文題目、單字、中文
2. 先看懂題目
3. 從最基本開始：4 到 6 堂小課，一課只講一件事，每課最後先自己想一下再掀開看答案
4. 一步一步做：一次只看一步
5. 考卷上這樣寫：英文寫法和中文說明，可以把說明抽掉自己寫一次
6. 怎麼確定自己對了、換你試試看

| 頁面 | 內容 |
|---|---|
| `index.html` | 紙山：一題一層，會寫了就替那一層上色；紅線以下的 8 層是會考的 |
| `basics.html` | 從頭講起：函數、次方、e 和 ln、微分、積分、極限 |
| `6-2-48.html` ～ `8-6-45.html` | 15 題，檔名是「章-節-題號」 |
| `sheet.html` | 考前一頁：公式、交卷前的檢查、會考的 8 題的寫法（列印只印這三樣），下面還有其他 7 題和怎麼選方法 |
| `exam.html` | 模擬考 7 題：4 題必考，再從另外 4 題抽 3 題，寫完再對答案 |
| `6-2.html` ～ `8-6.html` | 舊網址，會自動轉到新的頁面 |

題號和章節依照 Tan, *Applied Calculus for the Managerial, Life, and Social Sciences: A Brief Approach*, 10th ed.，題幹是重新改寫的。

## 修改內容

HTML 是產生出來的，不要直接改。改 `src/` 或 `assets/` 裡的東西，再執行（需要 Node，不用安裝套件）：

```
node src/build.mjs
```

- `src/content/`：講解、題目、小考。每題的 `base` 是小課，`steps` 是步驟，`exam` 是考卷寫法；`[[fig:名字]]` 會放進一張互動圖
- `src/lib/data.mjs`：哪幾題會考（`MUST` 必考、`PICK` 四題考三題）；首頁的順序、上一頁下一頁、考前一頁、模擬考都跟著它排
- `src/theme.mjs`：每一種頁面的版型
- `src/lib/`：內容零件、頁面外殼、上一頁下一頁
- `assets/style.css`、`assets/home.css`：樣式
- `assets/kit.js`：一次一步、遮住說明、小考、上色進度
- `assets/fig.js`、`assets/figs.js`：互動圖的引擎和每一張圖
- `assets/words.js`：讓中文只在詞和詞中間換行，產生網頁和互動圖都會用到
- `assets/img/`：紙的圖片，用 Blender 算的

數學式用 KaTeX，字型用 Google Fonts，都從網路載入，所以要連網才會完整顯示。上色進度只存在自己的瀏覽器裡。
