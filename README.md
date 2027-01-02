# 骨小老师 · Math is Fun

高中数学讲义、故事汇与 buff实验室（个人教学站点）：导数 / 圆锥曲线 / 三角 / 数列 / 概率统计 / 立体几何 六门题型讲义 + 113 篇数学故事 + 做题小灵感。

## 目录结构

```
/
├── index.html            入口页（知识地图）
├── jiangyi.html          讲义选择页
├── 404.html              旧链接兼容：/daoshu.html 等自动跳到新地址
├── sw.js                 Service Worker（HTML 网络优先，静态资源缓存优先）
│
├── assets/               公共资源
│   ├── css/v2-theme.css      全站统一主题（含夜间模式 html.mf-dark）
│   ├── js/v2.js              阅读进度条、回到顶部
│   └── ip/                   个人 IP 悬浮窗（widget.js）、故事页探头贴图（story-ip.js）及图片
│
├── daoshu/index.html     讲义：导数
├── yuanzhui/index.html   讲义：圆锥曲线
├── sanjiao/index.html    讲义：三角函数与解三角形（lecture.css 为其专用样式）
├── shulie/index.html     讲义：数列
├── liti/                 讲义：立体几何（单页应用）
│   ├── index.html
│   ├── app.bundle.js         打包产物（由 src/ 拼接：data → questions → sphere-questions → geometry → sphere-lab → exam-figures → app）
│   ├── src/                  未打包源码与样式源 styles.css（index.html 内联样式与其对应）
│   └── vendor/tex-chtml.js   MathJax
├── gailv/                讲义：概率统计
│   ├── index.html
│   └── assets/{css,js,katex}
│
├── gushihui/             故事汇
    ├── index.html            故事列表（筛选/搜索/分页）
    ├── style.css
    ├── story-nav.js          上一篇/下一篇翻页转场
    └── stories/*.html        113 篇故事正文

└── buff/                 buff实验室（做题小灵感）
    ├── index.html            灵感列表（磨砂玻璃卡片）
    ├── buff.css              列表页样式（含暗色适配）
    ├── reflection.html       灵感 01：直线关于直线对称 · 一次矩阵乘法（reflection.css / .js）
    ├── tangents.html         灵感 02：圆公切线问题研究 · 交互式几何专题（tangents.css / .js）
    ├── centroid.html         灵感 03：重心之约 · 回归直线为什么总经过平均值中心（centroid.css / .js）
    ├── fonts/                centroid 页自带的展示字体（Noto Serif/Sans SC、Fraunces、JetBrains Mono）
    └── （新灵感沿用同一套皮肤：磨砂玻璃卡片 + 留白 + html.mf-dark 暗色；公式用 ../gailv/assets/katex）
```

## 约定

- 颜色与版式统一走 `assets/css/v2-theme.css` 的 CSS 变量；夜间模式是 `html.mf-dark` 下的一整套变量与覆盖规则。
- 带悬浮窗的页面在 `<head>` 里有一行防闪脚本（读取 `localStorage.mf_dark` 提前挂 `mf-dark`）。
- 讲义页使用 `aside.chapters nav a[href^="#"]` 作为章节目录（立体几何为 `#chapter-nav a`），悬浮窗的「章节目录」面板会自动读取。
- 修改立体几何题目/内容时，改 `liti/src/` 后需重新拼进 `liti/app.bundle.js` 才能生效。
