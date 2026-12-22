---
name: "咖啡店网站"
name_en: "Coffee Shop Website"
colors:
  cream: "#FAF5EC"
  latte: "#F1E7D6"
  foam: "#FFFDF8"
  espresso: "#2B211B"
  grounds: "#241A14"
  crema: "#7A6A5C"
  rule: "#E3D5BE"
  terracotta: "#C05A2E"
  terracotta_deep: "#A2481F"
  terracotta_light: "#E9A275"
  olive: "#67784B"
  caramel: "#B98A4E"
typography:
  display_h1_h2_h3_drink_and_pastry_names_prices_in_large_sizes_the_wordmark_ticket_totals: { family: "Fraunces", weights: [500, 600] }
  text_and_ui_body_eyebrows_buttons_nav_form_fields_menu_descriptions_captions_numbers_font_variant_numeric_tabular_nums_for_prices_hours_and_totals: { family: "Nunito Sans", weights: [400, 600, 700] }
spacing: "以 8px 为基准单位。容器 max-width 1200px 居中，左右内边距桌面端 48px、平板 32px、640px 以下 20px。12 列网格，列间距 24px。区块上下内边距桌面端 112px、1024px 以下 80px、640px 以下 64px。字阶规范：H1 clamp(44px, 6.4vw, 96px) Fraunces 500，行高 1.0，字距 -0.01em；H2 clamp(34px, 4.2vw, 60px) Fraunces 500，行高 1.06；H3 26px Fraunces 600，行高 1.2；标题中的斜体短语采用 Fraunces 500 斜体（在 content.ts 中用 *星号* 标记并渲染为 <em>）；导语段落 Nunito 400 18px / 1.65 浓缩棕 85% 不透明度；正文 Nunito 400 16px / 1.7（max-width 62ch）；眉标 Nunito 700 12px 大写 字距 0.16em 油脂褐，前方配一根 24px x 1px 赤陶红短线并留 12px 间距；图注 Nunito 400 13px 油脂褐。按钮：高度 50px，内边距 0 26px，Nunito 700 14px 大写 字距 0.1em。主按钮：赤陶红填充，奶泡白文字。次按钮：1px 浓缩棕描边，浓缩棕文字，透明背景（照片之上改为 1px 奶泡白描边，奶泡白文字）。小按钮高 38px，内边距 0 16px，12px 字号。输入框：高 50px，1px 分割砂边框，奶泡白填充，16px Nunito，聚焦边框为赤陶红。全站统一聚焦环：2px 赤陶红轮廓线，偏移 3px。"
radius: "卡片、按钮、输入框、筛选胶囊、照片与取餐小票统一使用 14px。999px 仅用于徽标、营业中指示圆点、饮食标签胶囊、杯型切换圆点与地图定位针。"
---

# 咖啡店网站 — 设计系统与配色规范

将这套设计系统直接应用到你的现有项目中。本文档仅定义色彩、字体、间距与动效视觉规范；如需从零构建完整站点，请使用中文提示词或英文原版 prompt.md。

## 色彩规范
- **奶油白** `#FAF5EC` — 三个页面的主背景色，以及页面滚动后的顶栏背景色。
- **拿铁米** `#F1E7D6` — 交替区块背景色（招牌饮品、烘焙故事、常见问题）、图片底槽、列表行与筛选胶囊的悬停填充色。
- **奶泡白** `#FFFDF8` — 卡片表面（饮品卡片、营业时间卡、取餐小票）、输入框背景、移动端菜单背景。
- **浓缩棕** `#2B211B` — 浅色背景上的标题与正文文字、次要描边按钮、图标颜色。
- **咖啡渣黑** `#241A14` — 下单引导横幅、页脚、取餐小票顶栏、照片暗色遮罩（以 rgba(36,26,20,x) 使用）。
- **油脂褐** `#7A6A5C` — 次级文案、图片说明、眉标文字、禁用时段胶囊（45% 不透明度）。
- **分割砂** `#E3D5BE` — 1px 极细分割线、卡片边框、输入框边框、地图街道辅助线。
- **赤陶红** `#C05A2E` — 全站唯一核心强调色：主按钮、价格数字、徽标、选中态标签与胶囊、地图定位针、聚焦环、时间线圆点。
- **深赤陶** `#A2481F` — 主按钮悬停与按压状态色。
- **浅赤陶** `#E9A275` — 在咖啡渣黑深色背景上替代赤陶红的文字与线条色（价格、激活胶囊边框）。
- **橄榄绿** `#67784B` — 克制的第二辅助色：营业中指示圆点与「营业中」文字、纯素与无乳制品徽标、地图中的公园绿地、低因徽标。
- **焦糖金** `#B98A4E` — 小号数字、烘焙故事里的年份、烘焙日标记、地图中的窗边长凳高亮。绝不用于正文排版。

## 字体排版
- **展示标题：H1、H2、H3、饮品与点心名称、大号价格、品牌字标、小票总计** — Fraunces（OFL），字重 500/600。请自托管字体文件。
- **正文与界面：正文、眉标、按钮、导航、表单字段、菜单简介、图注、数字（价格、时间与总计使用 font-variant-numeric: tabular-nums）** — Nunito Sans（OFL），字重 400/600/700。请自托管字体文件。

## 间距与圆角
- 间距：以 8px 为基准单位。容器 max-width 1200px 居中，左右内边距桌面端 48px、平板 32px、640px 以下 20px。12 列网格，列间距 24px。区块上下内边距桌面端 112px、1024px 以下 80px、640px 以下 64px。字阶规范：H1 clamp(44px, 6.4vw, 96px) Fraunces 500，行高 1.0，字距 -0.01em；H2 clamp(34px, 4.2vw, 60px) Fraunces 500，行高 1.06；H3 26px Fraunces 600，行高 1.2；标题中的斜体短语采用 Fraunces 500 斜体（在 content.ts 中用 *星号* 标记并渲染为 <em>）；导语段落 Nunito 400 18px / 1.65 浓缩棕 85% 不透明度；正文 Nunito 400 16px / 1.7（max-width 62ch）；眉标 Nunito 700 12px 大写 字距 0.16em 油脂褐，前方配一根 24px x 1px 赤陶红短线并留 12px 间距；图注 Nunito 400 13px 油脂褐。按钮：高度 50px，内边距 0 26px，Nunito 700 14px 大写 字距 0.1em。主按钮：赤陶红填充，奶泡白文字。次按钮：1px 浓缩棕描边，浓缩棕文字，透明背景（照片之上改为 1px 奶泡白描边，奶泡白文字）。小按钮高 38px，内边距 0 16px，12px 字号。输入框：高 50px，1px 分割砂边框，奶泡白填充，16px Nunito，聚焦边框为赤陶红。全站统一聚焦环：2px 赤陶红轮廓线，偏移 3px。
- 圆角：卡片、按钮、输入框、筛选胶囊、照片与取餐小票统一使用 14px。999px 仅用于徽标、营业中指示圆点、饮食标签胶囊、杯型切换圆点与地图定位针。

## 动效语言
- 缓动函数：--ease-out 为 cubic-bezier(0.22, 0.61, 0.36, 1)，用于显露动画与抽屉；--ease-io 为 cubic-bezier(0.65, 0, 0.35, 1)，用于标签页、手风琴与下单步骤。禁止任何弹跳回弹效果。
- 显露动画：被 <Reveal> 包裹的区块初始状态为 opacity 0、translateY(18px)，进入视口 15% 时以 700ms --ease-out 过渡至静止态（Motion whileInView，viewport once）。列表同级元素错峰延迟 80ms（通过 index 属性控制）。
- 首屏主图：加载时图片从 scale 1.07 平滑缩回 1.0，历时 2200ms --ease-out；随页面滚动离开首屏，图片沿纵轴平移自身高度的 0% 至 10%（在首屏容器上使用 Motion useScroll，offset ['start start', 'end start']），同时标题区块在相同滚动区间内淡出至 opacity 0.25 并上移 -32px。H1 每一行在加载 150ms 后从 translateY(26px) 与 opacity 0 依次升起，行间错峰 120ms。
- 招牌饮品卡片：悬停时照片以 700ms --ease-out 放大至 1.04，卡片边框转为浓缩棕，价格向上轻跳 4px 后落定。点击「点这杯」：按钮交叉淡化为 Check 图标与「已加入」，持续 1400ms。
- 菜单筛选：列表行使用 Motion layout 配合 AnimatePresence mode 'popLayout'；离场行在 200ms 内淡出并左移 8px，留存行在 380ms --ease-io 内平滑补位。切换分类标签时，2px 赤陶红下划线通过 Motion layoutId 在标签间滑动。
- 提前下单构建器：步骤切换采用 16px 水平位移与交叉淡化，耗时 280ms --ease-io（AnimatePresence mode 'wait'）。选择杯型、奶类或加料时，胶囊在 150ms 内完成填色；实时总价在 400ms 内数字滚动至新金额；提交后取餐小票以淡入与虚线边框绘制效果替换表单，取餐号在 800ms 内逐字符打出。
- 营业时间：「营业中」圆点仅在营业时段内脉冲呼吸（scale 1 至 1.25，1600ms 循环）；午夜跨日时「早 6:30 开始营业」提示行交叉淡化更新。
- 街区地图：进入视口时街道线条以 900ms 描边绘制（stroke-dashoffset 归 0），随后公园绿地填充显色，接着门店定位针从 scale 0.6 轻柔过冲落点，公交站、单车架与停车标记以 120ms 间隔依次弹出。
- 顶栏：在首页首屏照片之上初始透明并显示奶泡白文字；向下滚动超过 40px 后，以 250ms 过渡变为 94% 不透明奶油白背景、backdrop-filter blur(10px)、浓缩棕文字与 1px 分割砂底边框。在 menu.html 与 visit.html 页面中从一开始即保持实色状态。
- 常见问题手风琴：高度从 0 至 auto、透明度从 0 至 1，耗时 300ms --ease-io；右侧 Plus 图标旋转 45 度变为 X。
- 文字链接：.link-draw 类在悬停与 focus-visible 时，以 300ms --ease-out 让 1px currentColor 下划线从 0% 生长至 100% 宽度。
- prefers-reduced-motion: reduce——禁用首屏缩放与视差、H1 升起、街道绘制、定位针落点、数字滚动、圆点脉冲与布局重排动画（直接静止呈现；标签与手风琴即时切换）。保留颜色与边框悬停反馈。在 index.css 中使用 CSS @media 并在组件中结合 Motion 的 useReducedMotion。

## 视觉与图像风格
仅使用真实摄影作品，温暖自然，全套六张照片专为本模板按统一视觉风格拍摄：晨间窗光、橡木与赤陶色调、纪实编辑质感、细腻胶片颗粒。画面中不得出现人物、人脸、手部、可读文字、Logo、杯身品牌印花或带字菜单板。所有照片均使用 object-fit cover 并遵循「素材」章节指定的 object-position，圆角 14px，无投影；置于奶油白背景上的照片加 1px 分割砂外描边。照片下方图注使用 Nunito 13px 油脂褐。由代码绘制的元素包括：favicon、纯字体字标、插画街区地图、杯型圆点、饮食徽标图标、取餐小票与分割线。图标仅使用 lucide-react，描边宽度 1.5。

## 品牌语气
温暖、质朴且带一点俏皮，就像吧台后面那位记得你常点什么的咖啡师。多用短句与具体数字（杯型、价格、时间、克重），不堆砌无通俗解释的咖啡发烧友黑话，不使用感叹号。

---
— VibeFather 原创提示词 · https://vibefather.ai/t/coffee-shop-website · CC BY-NC 4.0（个人非商用免费；商业与客户交付需 VibeFather Pro 授权） · 权利申诉：https://vibefather.ai/takedown
