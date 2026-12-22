---
name: "新粗野主义博客与作品集"
name_en: "Neo-Brutalist Blog and Portfolio"
colors:
  paper: "#F4EEE1"
  card: "#FFFDF8"
  ink: "#111111"
  signal_orange: "#FF5A1F"
  pencil: "#5B564D"
  dot: "rgba(17,17,17,0.07)"
typography:
  display_hero_name_section_headlines_card_and_post_titles_marquee_items_giant_contact_link_drop_cap: { family: "Archivo Black", weights: [400] }
  body_paragraphs_excerpts_post_body_hero_sentence: { family: "Inter Variable", weights: [400, 500, 700] }
  labels_nav_links_buttons_chips_dates_section_numbers_captions_counters: { family: "Space Mono", weights: [400, 700] }
spacing: "8px 基准单位。容器最大宽度 1280px，左右内边距在 ≥1024px 时为 48px、640–1023px 时为 32px、640px 以下为 20px。区块上下内边距桌面端 112px、移动端 72px。卡片内边距 24px（移动端 20px）。网格间距桌面端 32px、移动端 24px。边框：卡片、按钮、输入框、分隔线与导航栏 3px；标签胶囊 2px；英雄区高亮块、灯箱与关于我卡片 4px。阴影：--shadow-sm 4px 4px 0 #111（按钮与悬停标签），--shadow 6px 6px 0 #111（卡片），--shadow-lg 10px 10px 0 #111（悬停卡片、关于我卡片、灯箱）。640px 以下阴影降一级（卡片 4px）。字号体系：区块大标题 clamp(44px, 7vw, 96px) 行高 0.9 字距 -0.03em 全大写；卡片标题 24px；列表标题 clamp(24px, 3vw, 36px)；正文 18px/1.65（文章正文 19px/1.7）；标签 13px 全大写 字距 0.06em。"
radius: "所有常规元素（卡片、按钮、输入框、插画面板、灯箱、导航栏）均为 0px 直角。仅有的圆润形态是标签胶囊（999px 全圆角）与圆形英雄区贴纸。"
---

# 新粗野主义博客与作品集 — 设计系统与配色规范

将这套设计系统直接应用到你的现有项目中。本文档仅定义色彩、字体、间距与动效视觉规范；如需从零构建完整站点，请使用中文提示词或英文原版 prompt.md。

## 色彩规范
- **暖纸底色** `#F4EEE1` — 除跑马灯色带外的全站页面背景色，也是波点网格的底色。
- **卡片白** `#FFFDF8` — 卡片、按钮、输入框与标签胶囊填充色，以及 SVG 插画中的浅色填充。
- **墨黑** `#111111` — 所有正文与标题文字、全部边框、硬偏移阴影、跑马灯背景色与选中态标签背景色。
- **信号橙** `#FF5A1F` — 全站唯一强调色：姓名高亮块、贴纸、主按钮、悬停背景填充、奇数序号插画底板、首字下沉、阅读进度条、跑马灯分隔符与焦点环。
- **铅笔灰** `#5B564D` — 仅用于次要文字：日期、阅读时长、图注与摘要元信息。
- **波点纹理** `rgba(17,17,17,0.07)` — 页面背景纹理：在暖纸底色上叠加 24px 24px 重复的 radial-gradient(var(--dot) 1px, transparent 1.4px)。

## 字体排版
- **展示字体：英雄区姓名、区块大标题、卡片与文章标题、跑马灯条目、巨型联系链接、首字下沉** — Archivo Black（OFL），字重 400。请自托管字体文件。
- **正文字体：段落、摘要、文章正文、英雄区介绍句** — Inter Variable（OFL），字重 400/500/700。请自托管字体文件。
- **标签字体：导航链接、按钮、标签胶囊、日期、区块编号、图注、计数器** — Space Mono（OFL），字重 400/700。请自托管字体文件。

## 间距与圆角
- 间距：8px 基准单位。容器最大宽度 1280px，左右内边距在 ≥1024px 时为 48px、640–1023px 时为 32px、640px 以下为 20px。区块上下内边距桌面端 112px、移动端 72px。卡片内边距 24px（移动端 20px）。网格间距桌面端 32px、移动端 24px。边框：卡片、按钮、输入框、分隔线与导航栏 3px；标签胶囊 2px；英雄区高亮块、灯箱与关于我卡片 4px。阴影：--shadow-sm 4px 4px 0 #111（按钮与悬停标签），--shadow 6px 6px 0 #111（卡片），--shadow-lg 10px 10px 0 #111（悬停卡片、关于我卡片、灯箱）。640px 以下阴影降一级（卡片 4px）。字号体系：区块大标题 clamp(44px, 7vw, 96px) 行高 0.9 字距 -0.03em 全大写；卡片标题 24px；列表标题 clamp(24px, 3vw, 36px)；正文 18px/1.65（文章正文 19px/1.7）；标签 13px 全大写 字距 0.06em。
- 圆角：所有常规元素（卡片、按钮、输入框、插画面板、灯箱、导航栏）均为 0px 直角。仅有的圆润形态是标签胶囊（999px 全圆角）与圆形英雄区贴纸。

## 动效语言
- 所有按钮与卡片的按压物理反馈：transform 与 box-shadow 过渡 140ms cubic-bezier(.2,.8,.2,1)。悬停 translate(-2px,-2px) 且阴影增大一级；按下 translate(4px,4px) 且 box-shadow 变为 0 0 0 #111，呈现压入阴影的手感。
- 贴纸倾斜效果：可悬停卡片在悬停时旋转，奇数卡片 -2deg、偶数卡片 2deg，并叠加悬停位移；其标签胶囊切换为信号橙背景并旋转 -3deg。
- 跑马灯：双份重复轨道在 40s 内以 linear infinite 从 translateX(0) 移动至 translateX(-50%)；悬停或内部聚焦时暂停动画。
- 英雄区加载入场：每行姓名在 overflow:hidden 容器中用 700ms cubic-bezier(.2,.8,.2,1) 从 translateY(105%) 升至 0，错开 90ms；贴纸在 500ms 起以 450ms cubic-bezier(.34,1.56,.64,1) 从 scale(0) rotate(-40deg) 弹至 scale(1) rotate(12deg)；简介句与按钮于 650ms 上浮 16px 淡入。
- 贴纸文字环：英雄区贴纸上的环形文字每 20s 匀速旋转 360deg，无限循环。
- 滚动显现：带 data-reveal 的元素从 opacity 0、translateY(24px) rotate(-1.5deg) 在可见达 15% 时（IntersectionObserver，仅触发一次）用 450ms cubic-bezier(.2,.8,.2,1) 归位至 opacity 1、none。网格子项以 calc(var(--i) * 70ms) 错峰。
- 灯箱与移动端菜单展开：200ms 内从 scale(.96) rotate(-1deg) opacity 0 过渡至 scale(1) rotate(0) opacity 1。
- 文章页阅读进度条：使用 transform scaleX(progress)（transform-origin: left），在 requestAnimationFrame 中随滚动更新。
- prefers-reduced-motion: reduce — 关闭跑马灯动画并退化为可横向滚动的单份列表；贴纸文字环静止；关闭英雄区入场与滚动显现过渡；悬停仅保留颜色与阴影变化，取消旋转与位移；所有过渡时长设为 0.01ms。

## 视觉与图像风格
不使用照片与位图文件。所有插画均为纯代码平涂内联 SVG：6px #111 粗描边搭配 round 转角与端点，平涂仅用 #111、#FFFDF8 与 var(--art-pop)（无渐变、无明暗阴影、无人物面孔与卡通角色）。插画置于纯色底板：奇数面板背景 #FF5A1F 配 --art-pop: #FFFDF8；偶数面板背景 #FFFDF8 配 --art-pop: #FF5A1F。装饰元素由 CSS 或 SVG 构成：路径文字圆形贴纸、倾斜矩形印章、波点网格与 3px 边框方块内的 Lucide 图标。

## 品牌语气
自信、温暖且略带奇趣。短句为主，第一人称叙述，充满具体可感的细节（列车、面包房、抽屉、墨水）。版式张扬，措辞克制，绝不堆砌空洞热词。

---
— VibeFather 原创提示词 · https://vibefather.ai/t/neo-brutalist-blog-and-portfolio · CC BY-NC 4.0（个人非商用免费；商业与客户交付需 VibeFather Pro 授权） · 权利申诉：https://vibefather.ai/takedown
