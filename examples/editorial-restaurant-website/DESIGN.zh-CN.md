---
name: "编辑风格餐厅网站"
name_en: "Editorial Restaurant Website"
colors:
  paper: "#F4EEE3"
  paper_deep: "#EAE1D1"
  ink: "#1E1B17"
  ink_soft: "#5B544B"
  hairline: "#CFC4B2"
  terracotta: "#A8502F"
  cream: "#FBF8F2"
  moss: "#5F6B47"
  ochre: "#C8963E"
  beet: "#7B3343"
typography:
  display_h1_h2_statements_dish_names_wordmarks_large_contact_links_use_upright_300_for_large_sizes_italic_300_for_accent_words_400_for_dish_names_and_the_header_wordmark_turn_font_optical_sizing_on: { family: "Fraunces", weights: [300, 400] }
  text_and_labels_body_17px_1_6_at_400_prices_500_with_tabular_nums_labels_12px_at_600_uppercase_with_letter_spacing_0_18em_buttons_12px_at_600_uppercase_with_letter_spacing_0_16em: { family: "Instrument Sans", weights: [400, 500, 600] }
spacing: "12 列网格置于最大宽 1360px 容器内，桌面端左右内边距 48px、移动端 24px，列间距 24px。区块上下内边距桌面端 128px、移动端 80px。标签至标题 24px，标题至正文 32px。分割线为 1px #CFC4B2。字阶：.display-xl clamp(3.5rem, 10.5vw, 10.5rem) 字重 300 行高 0.92 字距 -0.035em；.display-l clamp(2.5rem, 6vw, 6rem) 300 行高 0.98 字距 -0.03em；.statement clamp(1.75rem, 3.2vw, 3rem) 300 行高 1.15 字距 -0.015em。断点：768px 以下移动端单列，1024px 起桌面网格，平板（768–1023px）沿用移动端堆叠并加宽内边距。"
radius: "全站 0px 直角：按钮、标签、徽章、图框、卡片与地图边框。仅天生圆形的元素为正圆：地图图钉头部、今日圆点、导航圆点、脉冲光环与餐盘插画。"
---

# 编辑风格餐厅网站 — 设计系统与配色规范

将这套设计系统直接应用到你的现有项目中。本文档仅定义色彩、字体、间距与动效视觉规范；如需从零构建完整站点，请使用中文提示词或英文原版 prompt.md。

## 色彩规范
- **暖纸白 Paper** `#F4EEE3` — 页面背景、页眉与菜序导航背景、深色横幅上的文字色
- **深暖纸 Paper deep** `#EAE1D1` — 交替区块底色（首页菜单预览）、插画底板、地图地面
- **炭墨黑 Ink** `#1E1B17` — 全部标题与正文颜色、主按钮填充、订座横幅背景
- **柔和墨 Ink soft** `#5B544B` — 次级文案、菜品描述、图注、虚线引导线（50% 不透明度）
- **细线灰 Hairline** `#CFC4B2` — 1px 细分割线、边框、表格线、餐盘边缘
- **赤陶红 Terracotta** `#A8502F` — 唯一界面强调色：斜体标题词、今日圆点、激活导航圆点、菜序下划线、地图图钉与路线、悬停态
- **奶油白 Cream** `#FBF8F2` — 插画中的餐盘、桌布与价格签
- **苔藓绿 Moss** `#5F6B47` — 仅用于插画：叶片、丘陵、公园斜线纹理
- **赭石黄 Ochre** `#C8963E` — 仅用于插画：南瓜、秋梨、麦穗、天空色调
- **甜菜紫红 Beet** `#7B3343` — 仅用于插画：甜菜根与食物细节点缀

## 字体排版
- **展示字体：h1、h2、宣言、菜品名、文字标志、大号联系链接。大字号正体 300，强调词斜体 300，菜名与页眉标志 400，开启 font-optical-sizing。** — Fraunces（OFL），字重 300/400。请自托管字体文件。
- **正文与标签：正文 17px/1.6 字重 400，价格 500 配合 tabular-nums，标签 12px 600 大写字距 0.18em，按钮 12px 600 大写字距 0.16em** — Instrument Sans（OFL），字重 400/500/600。请自托管字体文件。

## 间距与圆角
- 间距：12 列网格置于最大宽 1360px 容器内，桌面端左右内边距 48px、移动端 24px，列间距 24px。区块上下内边距桌面端 128px、移动端 80px。标签至标题 24px，标题至正文 32px。分割线为 1px #CFC4B2。字阶：.display-xl clamp(3.5rem, 10.5vw, 10.5rem) 字重 300 行高 0.92 字距 -0.035em；.display-l clamp(2.5rem, 6vw, 6rem) 300 行高 0.98 字距 -0.03em；.statement clamp(1.75rem, 3.2vw, 3rem) 300 行高 1.15 字距 -0.015em。断点：768px 以下移动端单列，1024px 起桌面网格，平板（768–1023px）沿用移动端堆叠并加宽内边距。
- 圆角：全站 0px 直角：按钮、标签、徽章、图框、卡片与地图边框。仅天生圆形的元素为正圆：地图图钉头部、今日圆点、导航圆点、脉冲光环与餐盘插画。

## 动效语言
- 平滑滚动：new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })，由单一 requestAnimationFrame 循环同步驱动视差；锚点链接调用 lenis.scrollTo(target, { offset: -140 })。
- 加载标题入场：每行 h1 外包 overflow-hidden 块级 span，内层 span 在 150ms 延迟后以 90ms 交错从 translateY(105%) 升至 0（1000ms，cubic-bezier(0.22,1,0.36,1)）；标签行先在 400ms 内淡入。
- 滚动显现：[data-reveal] 元素（仅 html.js 下）初始 opacity 0、translateY(24px)，进入视口后 900ms 过渡至 1 与 0（cubic-bezier(0.22,1,0.36,1)），由 IntersectionObserver（threshold 0.15，rootMargin '0px 0px -8% 0px'）单次触发，同组通过 --d 交错 80ms。
- 视差长条：绝对定位图层（top -20%、height 140%）带 data-speed（back 0.08、mid 0.18、front 0.32、叠字 0.45）；每帧对视口内长条算 p = clamp((innerHeight - rect.top) / (innerHeight + rect.height), 0, 1) 并设置 translate3d(0, (0.5 - p) * speed * rect.height px, 0) 与 will-change: transform。
- 首屏餐盘：首屏插画中的餐盘分组随首屏滚动进度从 0deg 旋转至 10deg。
- 数字递增：首页数据首次进入视口时以 easeOutCubic 在 1200ms 内从 0 递增至目标值。
- 链接下划线：导航与正文链接使用 background-size 绘制 1px currentColor 下划线，悬停 400ms 从左至右由 0% 延展至 100%；常驻文字 CTA 保留下划线并在悬停时变赤陶红。
- 菜品行（支持悬停指针）：300ms 内菜名右移 4px，虚线引导线转为赤陶红。
- 订座横幅链接：300ms 内文字右移 8px，arrow-up-right 旋转 45deg，顶边框转为赤陶红。
- 地图动效：30% 进入视口时虚线路径借 SVG 遮罩 stroke-dashoffset 在 1800ms 内 ease-in-out 绘制一次；图钉从 translateY(-24px) opacity 0 下落就位（500ms，cubic-bezier(0.34,1.56,0.64,1)），标签卡 300ms 淡入，脉冲环无限循环（r 10→34，opacity 0.5→0，2400ms ease-out）。
- 移动端导航抽屉：clip-path 600ms 从 inset(0 0 100% 0) 展开至 inset(0)（cubic-bezier(0.22,1,0.36,1)），链接交错 70ms 上浮 24px 淡入；打开时暂停 Lenis。
- 页脚巨幅文字标志：进入视口时字母交错 40ms 上浮 40% 并淡入。
- prefers-reduced-motion: reduce：不初始化 Lenis，无视差、无显现动画、数字直显终值、餐盘不旋转、地图路线静态绘就且图钉无脉冲，所有 CSS 动画与过渡时长设为 0.01ms。

## 视觉与图像风格
无照片。全站图像均为 src/art/ 内联 SVG 平面微肌理插画，仅使用既定调色板，图形组施加共享手绘微颤 SVG 滤镜（feTurbulence fractalNoise + feDisplacementMap scale 3），全局叠加 0.07 不透明度 multiply 纸纹（.grain）。包含首屏餐盘 HERO PLATE（400×500）、静物画 STILL LIFE（360×480）、三组三层视差长条 TABLE/FIELD/MARKET（1600×900）及手绘 32×32 餐盘 Favicon。

## 品牌语气
平静、温暖且具文学气息，宛如一张精心印制的纸质菜单卡或美食志专栏。采用第一人称复数（「我们」）的简短平实句式，落脚于具体的食材、地点与时间。不使用感叹号、最高级浮夸词或营销陈词。

---
— VibeFather 原创提示词 · https://vibefather.ai/t/editorial-restaurant-website · CC BY-NC 4.0（个人非商用免费；商业与客户交付需 VibeFather Pro 授权） · 权利申诉：https://vibefather.ai/takedown
