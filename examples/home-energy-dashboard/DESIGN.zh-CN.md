---
name: "家庭能源仪表盘"
name_en: "Home Energy Dashboard"
colors:
  ink: "#0B0F14"
  panel: "#11161D"
  raised: "#161D26"
  line: "#1F2833"
  line_strong: "#2A3542"
  text: "#E6EDF3"
  muted: "#8B98A8"
  faint: "#5A6675"
  lime: "#C6FF3D"
  lime_deep: "#8FBF1F"
  amber: "#FFB547"
  lime_glow: "rgba(198,255,61,0.10)"
  amber_glow: "rgba(255,181,71,0.12)"
typography:
  display_greeting_brand_wordmark_kpi_and_gauge_numbers_card_titles_on_mobile: { family: "Space Grotesk Variable (@fontsource-variable/space-grotesk)", weights: [500, 600] }
  ui_text_nav_labels_body_buttons: { family: "Inter Variable (@fontsource-variable/inter)", weights: [400, 500, 600] }
  data_axis_labels_timestamps_wattage_readouts_tooltip_values_chips: { family: "JetBrains Mono (@fontsource/jetbrains-mono)", weights: [400, 500] }
spacing: "以 4px 为基准单位。桌面端主内容区：上内边距 28px、左右 32px、下内边距 40px，最大宽度 1320px。12 列网格，间距 20px。卡片内边距 20px，卡片标题与内容间距 16px。移动端（<768px）：页面内边距 16px，网格间距 12px，卡片内边距 16px，底部留出 88px 内边距以避开底部标签栏。所有数字均使用等宽表格数字（.num）。"
radius: "卡片 16px。按钮、输入框、图标底块与导航项 10px。分段控制器外框 12px、内部滑块 9px。标签胶囊与开关为全圆角。柱状图顶部圆角 6px（按房间模式）与 3px（按小时模式）。提示框 10px。"
---

# 家庭能源仪表盘 — 设计系统与配色规范

将这套设计系统直接应用到你的现有项目中。本文档仅定义色彩、字体、间距与动效视觉规范；如需从零构建完整站点，请使用中文提示词或英文原版 prompt.md。

## 色彩规范
- **墨黑 Ink** `#0B0F14` — 应用主背景、侧边栏背景、青柠色按钮上的文字
- **深板 Panel** `#11161D` — 卡片表面、分段控制器轨道
- **浮层 Raised** `#161D26` — 激活导航项、图标底块、提示框、悬停行、抽屉面板
- **细线 Line** `#1F2833` — 1px 边框、分割线、图表网格线、仪表盘底轨
- **强线 Line strong** `#2A3542` — 悬停边框、非激活柱条、关闭态开关轨道、十字准线
- **主文 Text** `#E6EDF3` — 主要文字与核心数字
- **柔灰 Muted** `#8B98A8` — 次要文字、导航标签、光伏折线
- **淡灰 Faint** `#5A6675` — 坐标轴标签、辅助说明、分组标题、关闭态图标
- **青柠 Lime** `#C6FF3D` — 唯一主强调色：激活范围胶囊、能耗曲线、开启态开关、正向变化、焦点环、实时圆点
- **深青柠 Lime deep** `#8FBF1F` — 仪表盘弧形渐变的起始色（渐变至青柠色）
- **琥珀 Amber** `#FFB547` — 峰值标记、峰时电价段、负向变化、峰值预警提示、通知圆点
- **青柠辉光 Lime glow** `rgba(198,255,61,0.10)` — 图表卡片背后的径向微光、正向变化标签背景、谷时电价段使用 0.14 不透明度
- **琥珀辉光 Amber glow** `rgba(255,181,71,0.12)` — 负向变化标签背景、峰时电价段使用 0.16 不透明度

## 字体排版
- **展示字体：问候语、品牌字标、KPI 与仪表盘数字、移动端卡片标题** — Space Grotesk Variable (@fontsource-variable/space-grotesk)（OFL），字重 500/600。请自托管字体文件。
- **界面正文：导航、标签、正文、按钮** — Inter Variable (@fontsource-variable/inter)（OFL），字重 400/500/600。请自托管字体文件。
- **数据字体：坐标轴标签、时间戳、功率读数、提示框数值、数据标签** — JetBrains Mono (@fontsource/jetbrains-mono)（OFL），字重 400/500。请自托管字体文件。

## 间距与圆角
- 间距：以 4px 为基准单位。桌面端主内容区：上内边距 28px、左右 32px、下内边距 40px，最大宽度 1320px。12 列网格，间距 20px。卡片内边距 20px，卡片标题与内容间距 16px。移动端（<768px）：页面内边距 16px，网格间距 12px，卡片内边距 16px，底部留出 88px 内边距以避开底部标签栏。所有数字均使用等宽表格数字（.num）。
- 圆角：卡片 16px。按钮、输入框、图标底块与导航项 10px。分段控制器外框 12px、内部滑块 9px。标签胶囊与开关为全圆角。柱状图顶部圆角 6px（按房间模式）与 3px（按小时模式）。提示框 10px。

## 动效语言
- UI 缓动采用 cubic-bezier(0.22,1,0.36,1)。数据补间采用 easeInOutCubic（曲线变形）或 easeOutCubic（数字递增与柱条生长），均由 requestAnimationFrame 驱动。
- 首次加载时，卡片向上淡入 12px，时长 450ms，按 DOM 顺序错峰 60ms（KPI 磁贴优先）。
- KPI 数值从上一个值递增过渡到新值，时长 900ms easeOutCubic。变化幅度的胶囊标签以 200ms 交叉淡入淡出。
- 能耗主图：首次入场时，能耗曲线通过 stroke-dashoffset 从全长绘制至 0（1200ms），面积填充延迟 300ms 后以 600ms 从不透明度 0 渐显至 1。切换时间范围时，两条曲线与 Y 轴上限在 700ms 内平滑变形，X 轴标签在 150ms 内淡出再以 200ms 淡入。
- 当柱状图卡片首次有 30% 进入视口时，柱条从 scaleY(0) 以底部为 transform-origin 向上生长，时长 600ms easeOutCubic，错峰 40ms。切换时间范围时，柱高在 500ms 内补间过渡。切换房间/小时模式时，图表以 150ms 交叉淡入淡出并重新播放柱条生长动画。
- 时间范围切换器的激活胶囊以 320ms translateX 平滑滑动。开关圆钮在 180ms 内滑动 16px。仪表盘弧线与中心数字在 600ms 内补间过渡。设备功率在 400ms 内递增至新值，切换后的设备行以 rgba(198,255,61,0.06) 轻闪 600ms。
- 实时圆点（顶部栏实时胶囊与电价当前时刻标记）每 2s 循环播放一次 pulse-ring 脉冲动画。
- 抽屉以 280ms 滑入，遮罩层以 200ms 淡入。轻提示（Toast）使用 toast-in 入场并在 3000ms 后自动消失。
- prefers-reduced-motion：禁用描边绘制、曲线变形、错峰、脉冲与滑动。数值与位置即时切换，实时数字仍每 2s 更新一次但不做补间过渡。

## 视觉与图像风格
不使用任何照片或位图。所有视觉元素均由代码以 SVG 或 CSS 绘制：图表、迷你折线图、仪表盘、分时电价条、品牌标志以及 Raised 圆形底的姓名缩写头像。Lucide 图标统一使用 16–18px 尺寸与 1.75 描边宽度。层次感仅来自 1px 细边框、图表卡片背后的柔和径向青柠微光（radial-gradient(600px circle at 30% 0%, rgba(198,255,61,0.08), transparent 60%)）以及激活数据点上的发光阴影（drop-shadow）。提示框与抽屉使用阴影 0 8px 24px rgba(0,0,0,0.4)。不提供浅色主题。

## 品牌语气
沉静、精准、克制而具技术感。简短标签、自然句式、数字优先。友好但不卖萌。禁止使用感叹号。

---
— VibeFather 原创提示词 · https://vibefather.ai/t/home-energy-dashboard · CC BY-NC 4.0（个人非商用免费；商业与客户交付需 VibeFather Pro 授权） · 权利申诉：https://vibefather.ai/takedown
