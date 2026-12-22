---
name: "WebGL 渐变 SaaS 落地页"
name_en: "WebGL Gradient SaaS Landing Page"
colors:
  canvas: "#FBFAF8"
  surface: "#FFFFFF"
  mist: "#F3F1EE"
  line: "#E6E2DC"
  ink: "#0E1525"
  ink_soft: "#3A4458"
  muted: "#6B7487"
  logo_gray: "#8A92A3"
  iris: "#5B4BFF"
  iris_tint: "#EEEBFF"
  positive: "#12A26B"
  positive_tint: "#E6F6EE"
  caution: "#D98B06"
  caution_tint: "#FFF4DB"
  negative: "#E5484D"
  negative_tint: "#FDECEC"
  gradient_cream: "#FFF1E4"
  gradient_apricot: "#FF9E7A"
  gradient_lilac: "#B39DFF"
  gradient_glacier: "#8FD3FF"
  gradient_butter: "#FFE08A"
  gradient_seafoam: "#9EECD0"
typography:
  display_h1_h2_prices_big_numbers_tab_titles_quotes_instrument_sans_variable_h1_600_clamp_44px_6vw_84px_1_02_letter_spacing_0_035em_h2_600_clamp_34px_4vw_56px_1_06_0_03em_h3_600_22px_1_25_0_015em: { family: "Instrument Sans", weights: [500, 600] }
  text_body_17px_1_6_400_ui_15px_500_buttons_15_5px_600_eyebrows_13px_600_uppercase_with_0_08em_tracking_in_iris_inter_variable_with_cv11: { family: "Inter", weights: [400, 500, 600, 700] }
  mono_amounts_and_ids_in_panels_tabular_code_card_13px_1_7_step_numbers_12px_timestamps_jetbrains_mono_variable: { family: "JetBrains Mono", weights: [400, 500, 600] }
spacing: "8px 基准网格。主容器最大宽度 1200px，左右内边距 24px（640px 以下为 20px）。12 列网格，栏间距 24px。区块上下内边距桌面端 128px、768px 以下 88px。页头高 72px。卡片内边距桌面端 32px / 移动端 24px。产品面板内边距 20px。"
radius: "所有按钮、状态胶囊、开关以及移动端标签均采用全胶囊圆角（9999px）。悬浮产品面板与小卡片 20px。Bento 卡片、定价卡片与标签面板舞台 28px。收尾 CTA 画框 32px。面板内小磁贴 12px，表格状态标签 6px。"
---

# WebGL 渐变 SaaS 落地页 — 设计系统与配色规范

将这套设计系统直接应用到你的现有项目中。本文档仅定义色彩、字体、间距与动效视觉规范；如需从零构建完整站点，请使用中文提示词或英文原版 prompt.md。

## 色彩规范
- **画布白（Canvas）** `#FBFAF8` — 页面底色、滚动后页头背景（78% 透明度）、页脚底色
- **表面白（Surface）** `#FFFFFF` — 普通卡片、定价卡片、激活态标签卡、实体面板底色
- **薄雾灰（Mist）** `#F3F1EE` — 客户评价区块背景与功能标签面板舞台底色
- **细线灰（Line）** `#E6E2DC` — 细分隔线、卡片描边、分割线、描边按钮边框
- **墨蓝黑（Ink）** `#0E1525` — 标题、主胶囊按钮、深色代码卡片背景
- **柔墨灰（Ink Soft）** `#3A4458` — 正文文字、导航链接
- **静谧灰（Muted）** `#6B7487` — 次级说明、未激活标签标题、注脚
- **徽标灰（Logo Gray）** `#8A92A3` — 客户标识条中的文字标识色
- **鸢尾紫（Iris）** `#5B4BFF` — 唯一 UI 强调色：眉标、文字链接、图表折线、勾选图标、聚焦外环基色
- **浅鸢尾（Iris Tint）** `#EEEBFF` — 搭配鸢尾紫文字的胶囊底色
- **翡翠绿（Positive）** `#12A26B` — 已完成状态、正向增幅、服务状态圆点
- **浅翡翠（Positive Tint）** `#E6F6EE` — 正向状态胶囊底色
- **琥珀黄（Caution）** `#D98B06` — 复核中状态、异常波动标记、缺票提示
- **浅琥珀（Caution Tint）** `#FFF4DB` — 警示状态胶囊底色
- **珊瑚红（Negative）** `#E5484D` — 仅用于阻塞状态
- **浅珊瑚（Negative Tint）** `#FDECEC` — 阻塞状态胶囊底色
- **渐变奶油（Gradient Cream）** `#FFF1E4` — 着色器基底色与 CSS 降级底色
- **渐变杏橙（Gradient Apricot）** `#FF9E7A` — 网格渐变色相 1；进度环起点色
- **渐变丁香（Gradient Lilac）** `#B39DFF` — 网格渐变色相 2；面积图填充色
- **渐变冰川（Gradient Glacier）** `#8FD3FF` — 网格渐变色相 3
- **渐变黄油（Gradient Butter）** `#FFE08A` — 网格渐变色相 4
- **渐变海沫（Gradient Seafoam）** `#9EECD0` — 网格渐变色相 5

## 字体排版
- **展示字体：H1、H2、价格、大数字、标签标题、引述语（Instrument Sans Variable）。H1 字重 600，clamp(44px, 6vw, 84px)/1.02，字距 -0.035em。H2 字重 600，clamp(34px, 4vw, 56px)/1.06，字距 -0.03em。H3 字重 600，22px/1.25，字距 -0.015em。** — Instrument Sans（OFL），字重 500/600。请自托管字体文件。
- **正文字体：正文 17px/1.6 字重 400，界面文案 15px 字重 500，按钮 15.5px 字重 600，鸢尾紫眉标 13px 字重 600 大写、字距 0.08em（启用 cv11 的 Inter Variable）** — Inter（OFL），字重 400/500/600/700。请自托管字体文件。
- **等宽字体：面板内金额与编号（等宽对齐数字）、代码卡片 13px/1.7、步骤序号 12px、时间戳（JetBrains Mono Variable）** — JetBrains Mono（OFL），字重 400/500/600。请自托管字体文件。

## 间距与圆角
- 间距：8px 基准网格。主容器最大宽度 1200px，左右内边距 24px（640px 以下为 20px）。12 列网格，栏间距 24px。区块上下内边距桌面端 128px、768px 以下 88px。页头高 72px。卡片内边距桌面端 32px / 移动端 24px。产品面板内边距 20px。
- 圆角：所有按钮、状态胶囊、开关以及移动端标签均采用全胶囊圆角（9999px）。悬浮产品面板与小卡片 20px。Bento 卡片、定价卡片与标签面板舞台 28px。收尾 CTA 画框 32px。面板内小磁贴 12px，表格状态标签 6px。

## 动效语言
- 全场仅使用两种缓动曲线：入场与加载采用 [0.16, 1, 0.3, 1]（expo out），标签、轮播与价格切换采用 [0.22, 1, 0.36, 1]。
- 区块入场：每个区块的标题区与主体网格在进入视口 20% 时，在 0.7s 内由透明度 0、y 24px 渐显上移至 1、0（whileInView，viewport 设 once）。网格子项错峰 0.06s。
- 悬停反馈：卡片在 0.25s 内上浮 y -4px 并由 shadow-card 过渡至 shadow-lift；主按钮加深至 #1F2940 并上移 1px；链接内箭头图标向右轻滑 3px。
- 首屏网格渐变持续缓慢流动（完整视觉周期约 40 秒），并带阻尼延迟向光标弯曲聚拢；首屏离开视口或标签页隐藏时自动暂停。
- 悬浮面板：错峰加载入场、6px 幅度闲置缓浮、弹簧驱动光标倾斜、三档不同速率的滚动视差（详见首屏规范）。
- 客户标识跑马灯 38s 线性循环，悬停暂停。核心指标在 1.4s 内一次性滚动计数。
- prefers-reduced-motion：以 CSS 渐变替代着色器，禁用视差、倾斜、浮动、跑马灯、数字递增与自动轮播；区块入场降级为 0.2s 纯透明度淡入。

## 视觉与图像风格
全站零照片、零位图文件。所有视觉内容均由代码绘制：WebGL 网格渐变（附 CSS 径向渐变降级）、HTML 与内联 SVG 构建的带虚构数据的磨砂玻璃产品面板、SVG 图表与进度环、代码绘制的客户文字标识、渐变首字母头像（无人像）及 Lucide 图标。视觉质感源自柔和粉彩、磨砂白玻璃、利落近黑排版与多层次阴影。

## 品牌语气
沉着、笃定、具象。采用简短陈述句与确切数字，绝不使用浮夸营销词、感叹号或表情符号。字里行间流露出由亲历过月末结账的团队打磨而成的专业感。

---
— VibeFather 原创提示词 · https://vibefather.ai/t/webgl-gradient-saas-landing-page · CC BY-NC 4.0（个人非商用免费；商业与客户交付需 VibeFather Pro 授权） · 权利申诉：https://vibefather.ai/takedown
