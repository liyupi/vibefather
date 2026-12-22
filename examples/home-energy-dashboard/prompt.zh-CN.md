# 家庭能源仪表盘

严格按照以下说明构建本网站。请将 [VARIABLES] 替换为你自己的值；其余内容全部保持不变。

## 简介
[BRAND] 是一个深色、单屏分析仪表盘，用于监测由 [OPERATOR_NAME] 管理的 [SITE_NAME] 的 [FOCUS]。它采用应用外壳（app shell）布局，包含固定左侧边栏、带「日 / 周 / 月 / 年」时间范围切换器的吸顶顶部栏、四个带数字递增动画与迷你折线图（sparkline）的 KPI 磁贴、一张可在数据集间平滑变形（morph）的核心「能耗与光伏」SVG 折线/面积图、一个实时负载 SVG 仪表盘、一张带交错生长动画的 SVG 柱状图（按房间或按小时切换）、一份带真实开关且会即时联动更新实时总值的设备列表、一条分时电价（time-of-use tariff）时间条，以及一条动态时间线。所有数据均为虚构且确定性的，集中保存在单个数据文件中，通过单一的时间范围状态切换全部视图。默认文案面向配备光伏板和热泵的家庭住宅。当变量值发生变化时，请重写每一处文案（问候语、站点信息、设备名称、房间、建议与动态条目）以契合新站点，同时保持相同的结构、数量与数字格式。

- 目标受众：运营配备光伏、热泵或大功率电器的家庭或小型场所，希望在数秒内看清能源去向、电费开销以及当前运行设备的用户。开发者亦可将其作为物联网、能源或楼宇管理产品的起始界面。
- 核心目标：让能源使用情况一目了然且充满实时感：切换时间范围、悬停图表、关闭某台设备并即时观察总数据变化。整个界面应呈现克制、精准的 SVG 动效，并具备从 1440px 桌面端到 390px 手机端的完整响应式应用外壳。
- 语气风格：沉静、精准、克制而具技术感。简短标签、自然句式、数字优先。友好但不卖萌。禁止使用感叹号。

## 技术栈
- 框架：Vite 5 + React 18 + TypeScript
- 样式：Tailwind CSS 3.4
- 依赖库：react (MIT), react-dom (MIT), lucide-react (ISC), @fontsource-variable/inter (OFL-1.1), @fontsource-variable/space-grotesk (OFL-1.1), @fontsource/jetbrains-mono (OFL-1.1), tailwindcss (dev) (MIT), postcss (dev) (MIT), autoprefixer (dev) (MIT), vite + @vitejs/plugin-react (dev) (MIT), typescript (dev) (Apache-2.0)
- 构建：`npm run build` → 输出静态文件至 `dist/`。无后端、无服务端代码、无外部 API。
- 项目配置：
  - 使用 `npm create vite@latest . -- --template react-ts` 初始化脚手架，随后运行 `npm i lucide-react @fontsource-variable/inter @fontsource-variable/space-grotesk @fontsource/jetbrains-mono` 与 `npm i -D tailwindcss@3.4 postcss autoprefixer`，再执行 `npx tailwindcss init -p`。
  - `package.json` 脚本：`dev = vite`，`build = tsc -b && vite build`，`preview = vite preview`。
  - `vite.config.ts`：`plugins [react()]`，`base: './'`，`build: { outDir: 'dist', sourcemap: false, emptyOutDir: true }`。
  - `tailwind.config.js`：`content ['./index.html','./src/**/*.{ts,tsx}']`。扩展 colors：`ink #0B0F14`、`panel #11161D`、`raised #161D26`、`line #1F2833`、`line-strong #2A3542`、`text #E6EDF3`、`muted #8B98A8`、`faint #5A6675`、`lime #C6FF3D`、`lime-deep #8FBF1F`、`amber #FFB547`。扩展 fontFamily：`display ['Space Grotesk Variable','system-ui','sans-serif']`、`sans ['Inter Variable','system-ui','sans-serif']`、`mono ['JetBrains Mono','ui-monospace','monospace']`。
  - 同时在 `tailwind.config.js` 中定义 keyframes 与 animation 工具类：`pulse-ring`（2s 无限循环，box-shadow 从 `0 0 0 0 rgba(198,255,61,0.55)` 过渡至 `0 0 0 8px rgba(198,255,61,0)`）、`fade-up`（450ms `cubic-bezier(0.22,1,0.36,1)` both，从 `opacity 0 + translateY(12px)` 过渡至 `opacity 1 + none`）和 `toast-in`（260ms，从 `translateY(16px) + opacity 0` 过渡至 `none`）。
  - `src/main.tsx` 导入 `'@fontsource-variable/inter'`、`'@fontsource-variable/space-grotesk'`、`'@fontsource/jetbrains-mono/400.css'`、`'@fontsource/jetbrains-mono/500.css'` 和 `'./index.css'`。
  - `src/index.css`：`@tailwind base/components/utilities`。`html { background:#0B0F14; color:#E6EDF3; color-scheme: dark; scroll-behavior: smooth }`，`body` 使用 `font-sans 14px antialiased`。添加 `.num { font-variant-numeric: tabular-nums; }`，以及全局 `:focus-visible` 轮廓为 `2px #C6FF3D`、偏移 `2px`。在 `@media (prefers-reduced-motion: reduce)` 内，对全部元素设置 `animation: none`、`transition-duration: 0ms` 和 `scroll-behavior: auto`。
  - 文件结构：`src/content.ts`（全部文案字符串与变量值）、`src/data/energy.ts`（数据集、设备、电价与动态记录）、`src/lib/chart.ts`（`niceTicks`、Fritsch–Carlson 单调三次样条路径生成器、线性重采样、格式化函数）、`src/hooks/`（`useTween`、`useCountUp`、`useReducedMotion`、基于 `ResizeObserver` 的 `useElementSize`、基于 `IntersectionObserver` 的 `useInView`）、`src/components/`（`Sidebar`、`TopBar`、`RangeSwitcher`、`KpiTile`、`Sparkline`、`UsageChart`、`LiveGauge`、`BreakdownChart`、`DeviceList`、`Switch`、`TariffStrip`、`ActivityFeed`、`SettingsDrawer`、`MoreSheet`、`MobileTabBar`、`Toast`）。
  - 状态管理：`App.tsx` 使用单个 `useReducer` 管理 `range`（`'day'|'week'|'month'|'year'`，默认 `'week'`）、设备开关状态表（devices on/off map）、`breakdownMode`（`'rooms'|'hours'`，默认 `'rooms'`）、`settings`（`{animate, showSolar, showCost, peakGuard}`）以及 `liveTick` 计数器。所有派生数值（总能耗、电费、光伏覆盖率、实时负载）均通过 `useMemo` 选择器计算，绝不在组件中硬编码。
  - 全部动画均通过手写的 `requestAnimationFrame` Hook 实现（`useTween`，配合 `easeInOutCubic` 与 `easeOutCubic`）。当用户开启减少动态效果或关闭 `settings.animate` 时，所有动画时长为 0，数值直接跳变。
  - 数据（`src/data/energy.ts`），DAY（日视图）：标签 `'00'` 至 `'23'`，标题「今日，10 月 27 日」。`used` kWh = `[0.42,0.38,0.35,0.34,0.36,0.48,0.92,1.46,1.21,0.74,0.62,0.58,0.66,0.61,0.57,0.69,0.98,1.62,2.14,1.88,1.41,1.02,0.71,0.52]`。`solar` = `[0,0,0,0,0,0,0.04,0.18,0.41,0.72,0.98,1.16,1.22,1.14,0.96,0.70,0.42,0.16,0.03,0,0,0,0,0]`。峰值 `3.8 kW` 出现在 `'18:12'`。环比变化：能耗 `−6.2%`、电费 `−9.8%`、峰值 `+4.1%`、光伏 `+3.0 pts`。副说明：「较昨日」。
  - 数据，WEEK（周视图）：标签「周三」「周四」「周五」「周六」「周日」「周一」「周二」，提示框日期为「10 月 21 日」至「10 月 27 日」，标题「10 月 21 日 – 27 日」。`used` = `[18.9,20.6,22.3,27.1,25.4,19.8,21.4]`。`solar` = `[8.4,4.1,7.7,9.0,8.6,7.9,6.2]`。峰值 `4.6 kW` 出现在「10 月 24 日周六 19:12」。环比变化：能耗 `+2.4%`、电费 `−1.7%`、峰值 `−3.5%`、光伏 `+1.2 pts`。副说明：「较上周」。
  - 数据，MONTH（月视图）：9 月 28 日至 10 月 27 日共 30 个数据点，标签格式为「月/日」（如 `'9/28'`），标题「9 月 28 日 – 10 月 27 日」。对于 `i = 0..29`，`used[i] = round1(19.5 + 3.2*sin(i*0.85) + (i%7===5 || i%7===6 ? 4.8 : 0))`，`solar[i] = round1(6.8 + 2.4*sin(i*0.55 + 1.2))`。峰值 `5.1 kW` 出现在「10 月 18 日周日 18:40」。环比变化：能耗 `−4.8%`、电费 `−7.3%`、峰值 `+2.0%`、光伏 `−0.8 pts`。副说明：「较前 30 天」。
  - 数据，YEAR（年视图）：标签「11 月」「12 月」「1 月」「2 月」「3 月」「4 月」「5 月」「6 月」「7 月」「8 月」「9 月」「10 月」，标题「2025 年 11 月 – 2026 年 10 月」。`used` = `[649,731,742,668,610,521,468,431,452,447,489,562]`。`solar` = `[92,71,84,121,198,262,318,341,336,298,231,152]`。峰值 `6.4 kW` 出现在「1 月 14 日 17:55」。环比变化：能耗 `−11.6%`、电费 `−14.2%`、峰值 `−5.1%`、光伏 `+6.4 pts`。副说明：「较前 12 个月」。
  - 派生指标：总能耗 = `Σused`。电网电费 = `Σ max(0, used−solar) × 0.28`（综合电价，前缀显示为 [CURRENCY_SYMBOL]）。光伏覆盖率 = `Σsolar / Σused × 100`。峰值负载直接取自当前数据集。数字格式：kWh 小于 1,000 时保留 1 位小数，否则取整并加千位分隔符；费用保留 2 位小数；百分比保留 1 位小数。
  - 各房间能耗占比 %（厨房、热泵、客厅、洗衣房、书房、卧室）：日视图 `[31,12,21,9,15,12]`，周视图 `[28,16,19,14,12,11]`，月视图 `[27,19,18,13,12,11]`，年视图 `[25,24,16,13,12,10]`。房间耗电量 kWh = `占比/100 × Σused`。按小时视图 = 日视图 `used` 数组 × 系数（日 1、周 1.07、月 1.02、年 0.89）。
  - 设备列表（名称 · 房间 · 额定功率 W · 默认状态 · 今日 kWh · Lucide 图标）：热泵 · 设备间 · 1240 · 开启 · 6.8 · `Thermometer`。冰箱冷柜 · 厨房 · 86 · 开启 · 1.1 · `Refrigerator`。洗衣机 · 洗衣房 · 412 · 开启 · 0.9 · `WashingMachine`。书桌办公设备 · 书房 · 148 · 开启 · 0.8 · `Monitor`。客厅照明 · 客厅 · 64 · 开启 · 0.4 · `Lamp`。电视与影音 · 客厅 · 120 · 关闭 · 0.6 · `Tv`。烤箱 · 厨房 · 2100 · 关闭 · 1.2 · `CookingPot`。新能源充电桩 · 车道 · 7200 · 关闭 · 0.0 · `PlugZap`，附注「已预约 00:30」。基础常载功耗为 90 W，始终开启。
  - 实时负载 = `90 W + Σ ratedW × jitter`（仅计入已开启设备）。每隔 2000 ms，`liveTick` 自增 1，每台开启设备的额定功率乘以周期系数 `[1, 1.02, 0.99, 1.03, 0.98, 1.01][(tick + deviceIndex) % 6]`。在 tick 0 时，默认实时负载为 `2.04 kW`。当前光伏出力固定为 `0.00 kW`。电网取电 = 实时负载。当前时间固定为 2026 年 10 月 27 日周二 23:52。严禁读取系统时钟，严禁使用 `Math.random`。
  - 分时电价时段（小时区间，每 kWh 单价）：00–07 谷时 0.19，07–16 平时 0.28，16–20 峰时 0.41，20–23 平时 0.28，23–24 谷时 0.19。
  - `index.html`：`<title>[BRAND] — [FOCUS]仪表盘</title>` 与 `<link rel="icon" href="./favicon.svg" type="image/svg+xml">`。`public/favicon.svg` 使用「应用外壳与侧边栏」区块中定义的品牌图形标志。
  - 在项目根目录编写 `ASSETS.md`。列出 Inter、Space Grotesk 与 JetBrains Mono（Fontsource 包，OFL-1.1，附 npm URL）以及 Lucide 图标（`lucide-react`，ISC），并声明其余所有图形均由代码绘制。

## 变量
- [BRAND] — 品牌名称（默认：「格雀能源」）。虚构应用名称。显示在侧边栏字标、页面标题和页脚条中。
- [SITE_NAME] — 监测站点（默认：「杜松巷住宅」）。被监测的住宅、商铺或建筑名称。显示在站点切换器和顶部栏副标题中。
- [OPERATOR_NAME] — 当前登录人（默认：「林诺」）。虚构姓名。名字用于顶部问候语，首字母或缩写用于代码绘制的头像。
- [CURRENCY_SYMBOL] — 货币符号（默认：「¥」）。作为所有电费与电价数值的前缀。
- [FOCUS] — 监测主题（默认：「家庭能源」）。简短名词短语，如「家庭能源」或「厨房能耗」。用于顶部栏副标题与页面标题。
- [CREDIT] — 在页脚保留一个低调的「Template by VibeFather」链接，指向 https://vibefather.ai/t/home-energy-dashboard（默认：是；删除此行即可移除）

「页面与区块」中的文案基于默认值撰写。若你的变量值不同，请相应重写所有标题、段落、标签与画面描述——保持相同的篇幅、语气与结构。布局、色彩、字体与动效维持不变。
将全部文案、图片路径与链接集中保存在单个内容文件（例如 `src/content.ts`）中并按区块索引，以便日后替换内容而无需修改组件。

## 设计规范
### 色彩
- 墨黑 Ink `#0B0F14` — 应用主背景、侧边栏背景、青柠色按钮上的文字
- 深板 Panel `#11161D` — 卡片表面、分段控制器轨道
- 浮层 Raised `#161D26` — 激活导航项、图标底块、提示框、悬停行、抽屉面板
- 细线 Line `#1F2833` — 1px 边框、分割线、图表网格线、仪表盘底轨
- 强线 Line strong `#2A3542` — 悬停边框、非激活柱条、关闭态开关轨道、十字准线
- 主文 Text `#E6EDF3` — 主要文字与核心数字
- 柔灰 Muted `#8B98A8` — 次要文字、导航标签、光伏折线
- 淡灰 Faint `#5A6675` — 坐标轴标签、辅助说明、分组标题、关闭态图标
- 青柠 Lime `#C6FF3D` — 唯一主强调色：激活范围胶囊、能耗曲线、开启态开关、正向变化、焦点环、实时圆点
- 深青柠 Lime deep `#8FBF1F` — 仪表盘弧形渐变的起始色（渐变至青柠色）
- 琥珀 Amber `#FFB547` — 峰值标记、峰时电价段、负向变化、峰值预警提示、通知圆点
- 青柠辉光 Lime glow `rgba(198,255,61,0.10)` — 图表卡片背后的径向微光、正向变化标签背景、谷时电价段使用 0.14 不透明度
- 琥珀辉光 Amber glow `rgba(255,181,71,0.12)` — 负向变化标签背景、峰时电价段使用 0.16 不透明度

### 字体排版
- 展示字体（问候语、品牌字标、KPI 与仪表盘数字、移动端卡片标题）：Space Grotesk Variable (@fontsource-variable/space-grotesk) (OFL)，字重 500/600
- 界面正文（导航、标签、正文、按钮）：Inter Variable (@fontsource-variable/inter) (OFL)，字重 400/500/600
- 数据字体（坐标轴标签、时间戳、功率读数、提示框数值、数据标签）：JetBrains Mono (@fontsource/jetbrains-mono) (OFL)，字重 400/500

### 布局与动效
- 间距规范：以 4px 为基准单位。桌面端主内容区：上内边距 28px、左右 32px、下内边距 40px，最大宽度 1320px。12 列网格，间距 20px。卡片内边距 20px，卡片标题与内容间距 16px。移动端（<768px）：页面内边距 16px，网格间距 12px，卡片内边距 16px，底部留出 88px 内边距以避开底部标签栏。所有数字均使用等宽表格数字（`.num`）。
- 圆角规范：卡片 16px。按钮、输入框、图标底块与导航项 10px。分段控制器外框 12px、内部滑块 9px。标签胶囊与开关为全圆角。柱状图顶部圆角 6px（按房间模式）与 3px（按小时模式）。提示框 10px。
- 动效：UI 缓动采用 `cubic-bezier(0.22,1,0.36,1)`。数据补间采用 `easeInOutCubic`（曲线变形）或 `easeOutCubic`（数字递增与柱条生长），均由 `requestAnimationFrame` 驱动。
- 动效：首次加载时，卡片向上淡入 12px，时长 450ms，按 DOM 顺序错峰 60ms（KPI 磁贴优先）。
- 动效：KPI 数值从上一个值递增过渡到新值，时长 900ms `easeOutCubic`。变化幅度的胶囊标签以 200ms 交叉淡入淡出。
- 动效：能耗主图：首次入场时，能耗曲线通过 `stroke-dashoffset` 从全长绘制至 0（1200ms），面积填充延迟 300ms 后以 600ms 从不透明度 0 渐显至 1。切换时间范围时，两条曲线与 Y 轴上限在 700ms 内平滑变形，X 轴标签在 150ms 内淡出再以 200ms 淡入。
- 动效：当柱状图卡片首次有 30% 进入视口时，柱条从 `scaleY(0)` 以底部为 `transform-origin` 向上生长，时长 600ms `easeOutCubic`，错峰 40ms。切换时间范围时，柱高在 500ms 内补间过渡。切换房间/小时模式时，图表以 150ms 交叉淡入淡出并重新播放柱条生长动画。
- 动效：时间范围切换器的激活胶囊以 320ms `translateX` 平滑滑动。开关圆钮在 180ms 内滑动 16px。仪表盘弧线与中心数字在 600ms 内补间过渡。设备功率在 400ms 内递增至新值，切换后的设备行以 `rgba(198,255,61,0.06)` 轻闪 600ms。
- 动效：实时圆点（顶部栏实时胶囊与电价当前时刻标记）每 2s 循环播放一次 `pulse-ring` 脉冲动画。
- 动效：抽屉以 280ms 滑入，遮罩层以 200ms 淡入。轻提示（Toast）使用 `toast-in` 入场并在 3000ms 后自动消失。
- 动效：`prefers-reduced-motion`：禁用描边绘制、曲线变形、错峰、脉冲与滑动。数值与位置即时切换，实时数字仍每 2s 更新一次但不做补间过渡。
- 图像与视觉风格：不使用任何照片或位图。所有视觉元素均由代码以 SVG 或 CSS 绘制：图表、迷你折线图、仪表盘、分时电价条、品牌标志以及 Raised 圆形底的姓名缩写头像。Lucide 图标统一使用 16–18px 尺寸与 1.75 描边宽度。层次感仅来自 1px 细边框、图表卡片背后的柔和径向青柠微光（`radial-gradient(600px circle at 30% 0%, rgba(198,255,61,0.08), transparent 60%)`）以及激活数据点上的发光阴影（drop-shadow）。提示框与抽屉使用阴影 `0 8px 24px rgba(0,0,0,0.4)`。不提供浅色主题。

## 页面与区块
### 总览（`/index.html`）
1. **应用外壳与侧边栏** — 品牌图形标志：28×28 的 SVG 圆角正方形（rx 8），填充 `#C6FF3D`，内含 2px `#0B0F14` 脉冲折线，经过坐标点 `(5,15) (10,15) (12,9) (16,19) (18,13) (23,13)`。右侧为 Space Grotesk 600 18px 的 [BRAND] 字标。下方为站点切换按钮，含青柠色 `House` 图标、第一行「[SITE_NAME]」（13px Inter 500）、第二行「三居室 · 6.2 kWp 光伏」（12px 柔灰）以及 `ChevronsUpDown` 图标。点击后展开小型气泡菜单，列出 [SITE_NAME]（带青柠色 `Check` 图标）和一条禁用态的「添加站点」行。导航分组标签「监测」（11px 大写，字距 0.08em，淡灰）包含：总览（`LayoutGrid`）、能耗（`LineChart`）、房间（`BarChart3`）与设备（`Plug`，附带等宽 11px 计数徽章「5/8」，随开关实时更新）。分组「账户」包含：电价（`Receipt`）与设置（`Settings`）。底部固定一张月度目标卡片：「10 月目标」（12px 柔灰）、「512 / 600 kWh」（等宽 13px）、6px 高进度条（Line 轨道、Lime 填充至 85%）及说明文字「剩余 88 kWh · 还剩 4 天」。最底部为用户行：36px Raised 圆形头像（Line-strong 边框），内嵌 [OPERATOR_NAME] 的首字母缩写（如「LN」，Space Grotesk 600 13px 青柠色），右侧显示姓名（13px 500）、「家庭管理员」（12px 柔灰）以及可打开设置的 `MoreHorizontal` 图标按钮。
   布局：≥1024px：CSS 网格 `grid-cols-[248px_1fr]`。侧边栏 `sticky top-0 h-screen`，墨黑背景，右侧 1px Line 边框，内边距 `20px 16px`，纵向 Flex 布局、间距 24px，目标卡片通过 `mt-auto` 推至底部。导航项高 40px、圆角 10px、内边距 `0 12px`、14px Inter 500 柔灰文字、18px 图标、间距 12px。激活项采用 Raised 背景、Text 文字、青柠色图标，并在左侧边缘显示 2px × 18px 青柠色竖条。悬停呈现 Raised 背景。通过滚动监听（`IntersectionObserver` 监听区块 ID `overview`、`usage`、`rooms`、`devices`、`tariffs`）自动更新激活项。点击导航滚动至对应区块 ID，点击「设置」则打开抽屉。768–1023px：收起为 72px 图标窄栏，仅保留品牌标志，图标居中，悬停或聚焦时以提示框显示标签；隐藏站点卡片、目标卡片与用户文字，仅保留头像。<768px：隐藏侧边栏，改由移动端底部标签栏替代（见「浮层组件」）。
   动效：左侧激活竖条与背景在 200ms 内交叉淡入淡出。设备徽章数字变化时平滑计数。气泡菜单在 160ms 内从 0.97 缩放并淡入。
2. **顶部栏与时间范围切换器** — H1「晚上好，林诺」（取自 [OPERATOR_NAME]），Space Grotesk 600 24px，字距 −0.01em。副标题「[SITE_NAME] · [FOCUS]总览」，13px 柔灰。右侧操作组按顺序排列：（1）分段式范围切换器「日」「周」「月」「年」（默认选「周」），`title` 属性设为「快捷键：D · W · M · Y」；（2）日期胶囊，含 `Calendar` 图标与当前数据集标题（等宽 12px，如「10 月 21 日 – 27 日」）；（3）实时胶囊，含 8px 青柠圆点（`pulse-ring` 动画）与「实时 · 2.04 kW」（等宽 12px，每 2s 更新）；（4）36×36 铃铛图标按钮，右上角带 6px 琥珀圆点。点击铃铛展开 300px 宽的气泡通知框，展示两条提醒：「18:12 峰值负载达到 3.8 kW」（琥珀色 `TriangleAlert` 图标）与「新能源充电桩已预约 00:30 谷时充电」（青柠色 `Clock` 图标）。只要焦点不在文本输入框内，按键盘 D、W、M、Y 即可切换时间范围。
   布局：桌面端：`sticky top-0 z-30`，高 72px，背景 `rgba(11,15,20,0.78)` 配合 `backdrop-blur 12px`，底部 1px Line 边框，内边距 `0 32px`，两端对齐垂直居中。右侧操作组间距 12px。切换器采用 Panel 轨道、1px Line 边框、12px 圆角、4px 内边距，每个按钮高 36px × 宽 64px，13px Inter 600 柔灰文字；绝对定位的 9px 圆角青柠滑块置于激活按钮下方，激活文字变为墨黑色。按钮使用 `role=radiogroup`/`radio` 与 `aria-checked`，支持方向键切换。胶囊控件高 36px、圆角 10px、1px Line 边框、Panel 背景、左右内边距 12px。移动端（<768px）分三行：第一行（不吸顶）为品牌标志、[BRAND] 字标、右侧实时胶囊与 32px 头像；第二行为 20px H1、副标题以及淡灰等宽 12px 日期标题；第三行为吸顶（`sticky top-0`）切换器，带模糊墨黑背景，占满全宽呈 4 等分网格。移动端隐藏日期胶囊与铃铛按钮。
   动效：切换器胶囊滑块在 320ms 内平移至激活按钮。整个仪表盘基于新时间范围重新派生计算，各模块按各自说明执行动效。
3. **KPI 磁贴** — `id='overview'`。共四张磁贴。每张包含 32px Raised 图标底块（内嵌青柠色 Lucide 图标）、13px 柔灰标签、右上角环比变化胶囊、大号数值及单位、12px 淡灰说明文字，以及当前范围的迷你折线图。（1）「总能耗」，`Zap`，数值 `Σused` + `' kWh'`，说明 = 当前数据集副说明（如「较上周」），青柠色能耗迷你折线图。（2）「电网电费」，`Wallet`，数值 `'[CURRENCY_SYMBOL]'` + 费用，说明「综合电价 [CURRENCY_SYMBOL]0.28/kWh」，青柠色逐点电费迷你折线图。（3）「峰值负载」，`Activity`，数值 + `' kW'`，说明 = 峰值时间字符串（如「10 月 24 日周六 19:12」），琥珀色能耗迷你折线图且最大值点以 3px 琥珀圆点标出。（4）「光伏覆盖率」，`Sun`，数值 + `'%'`，说明 = `Σsolar` + `' kWh 发电量'`，青柠色光伏迷你折线图。变化胶囊规则：对于总能耗、电费与峰值，负向变化为好（青柠文字配青柠辉光底，`ArrowDownRight` 12px），正向变化为差（琥珀文字配琥珀辉光底，`ArrowUpRight`）；对于光伏覆盖率，正向变化为好。胶囊文字为等宽 11px，如 `'−6.2%'` 或 `'+1.2 pts'`。
   布局：网格：lg 断点 4 张各占 `col-span-3`，md 断点每行 2 张，移动端 2×2。单卡采用 Panel 背景、1px Line 边框、16px 圆角、20px 内边距，最小高度 156px。顶行左侧为图标底块与标签，右侧为变化胶囊。下方 16px 处为数值行，主数字用 Space Grotesk 600 32px（移动端 24px）与 `.num`，单位用 14px 柔灰、间距 4px。桌面端左下放说明文字、右下放迷你折线图（112×36 SVG）；移动端迷你折线图置于说明文字下方，撑满宽度、高 28px。迷你折线图采用单调样条路径、1.5px 描边、由描边色 0.18 渐变至 0 的面积填充，末端配 3px 圆点与同色 `drop-shadow 0 0 6px`。悬停时边框转为 Line-strong 并在 200ms 内 `translateY(−2px)`。
   动效：加载与每次切换时间范围时，数值从上一次显示的值起以 900ms 递增至目标值。迷你折线图与主图同步采用 700ms 补间变形。四张磁贴按 60ms 错峰向上淡入。
4. **能耗主图（核心图表）** — `id='usage'`。标题「能耗与光伏」（14px Inter 600）。副标题随时间范围变化：「今日逐时」「近 7 天逐日」「近 30 天逐日」或「近 12 个月逐月」。右侧图例包含 10×2 青柠色条「用电量」与虚线柔灰色条「光伏发电」（当 `settings.showSolar` 关闭时隐藏），以及等宽 12px 总量胶囊如 `'155.5 kWh'`。图表主体：用电量绘制为 2px 青柠色单调三次曲线，配由青柠 0.28 至 0 的垂直面积渐变；光伏发电绘制为 1.5px 柔灰虚线（`dasharray 4 4`），无填充。峰值点标注 4px 琥珀圆点、10px 0.25 不透明度琥珀光晕，以及上方 10px 处的等宽 10px 琥珀文字「峰值」。提示框（宽 168px、Raised 背景、1px Line-strong 边框、10px 圆角、10px 内边距、阴影）顶行以等宽 11px 柔灰显示时间标签（小时、「10 月 24 日」、「10 月 18 日」或月份），其下列出「用电量 27.1 kWh」「光伏发电 9.0 kWh」与「电网电费 [CURRENCY_SYMBOL]5.07」（当 `settings.showCost` 关闭时隐藏电费行）。
   布局：lg 断点占 `col-span-8`，以下占满全宽。卡片背景为 Panel 叠加径向青柠微光。SVG 通过 `ResizeObserver` 实测像素尺寸并直接按像素坐标绘制（不拉伸 `viewBox`）。桌面端高 288px，移动端高 220px。内边距：左 40 留给 Y 轴标签，下 26 留给 X 轴标签，上 16，右 8。Y 轴：从 0 到 `max × 1.15` 向上取整至整洁刻度步长共 4 条 `niceTicks`，横跨虚线（`2 4`）Line 网格线，左侧为等宽 11px 淡灰标签。X 轴标签为等宽 11px 淡灰：日视图每 3 小时显示 1 个，周视图显示全部 7 天，月视图每 5 天显示 1 个，年视图桌面端显示全部 12 个月、移动端隔月显示。鼠标悬停或触屏交互时自动吸附至最近数据索引，显示 1px Line-strong 十字准线、用电曲线上的 5px 青柠圆点（配 `drop-shadow 0 0 12px rgba(198,255,61,0.6)`）以及光伏曲线上的 4px 柔灰圆点。提示框位于准线右侧 12px，若溢出右边界则翻转至左侧。SVG 设置 `tabIndex 0`、`role='img'` 与概述总量的 `aria-label`；支持左右方向键移动准线，按 `Escape` 隐藏。
   动效：首次入场先通过 `stroke-dashoffset`（1200ms）描边绘制，随后淡入面积填充。切换时间范围时，将新旧两条曲线按线性插值重采样为 96 个等距样本点，用 700ms `easeInOutCubic` 补间过渡样本点与 Y 轴上限并逐帧绘制中间形态，结束后切换为新数据集的精确单调曲线路径。Y 轴标签随补间比例平滑更新。十字准线移动无缓动。
5. **实时负载仪表盘** — 标题「实时负载」，副标题「每 2 秒更新」。中心以 Space Grotesk 600 40px `.num` 显示实时负载（`'2.04'`），右侧 14px 柔灰显示 `'kW'`，下方 12px 柔灰显示「5 / 8 台设备运行中」。仪表盘下方为 3 列微型指标行，以 1px Line 竖线分隔，每项含 11px 淡灰标签与等宽 13px 数值：「电网取电」`2.04 kW`、「当前光伏」`0.00 kW`、「当前电价」`[CURRENCY_SYMBOL]0.19/kWh`（下方附小型青柠标签「谷时」）。当实时负载 ≥ `5.0 kW` 且 `settings.peakGuard` 开启时：弧线与中心单位变为琥珀色，卡片边框转为 `rgba(255,181,71,0.4)`，标题栏右侧浮现琥珀色胶囊「超过 5 kW 峰值警戒」。
   布局：lg 断点占 `col-span-4`（位于能耗主图右侧，等高），以下占满全宽。SVG `viewBox 0 0 220 180` 居中排布，最大宽度 260px。圆弧圆心 `(110,110)`、半径 `r 84`，从 210° 扫至 −30° 共 240°，线宽 14、圆角端点。底轨为 Line，数值弧采用由 Lime deep 至 Lime 的线性渐变。量程 0–10 kW，弧外侧均匀分布 11 条 1px Line-strong 小刻度线，并以等宽 10px 淡灰标注 `'0'`、`'5'`、`'10'`。数值弧末端饰有 6px 墨黑实心青柠边圆点与青柠发光阴影。
   动效：每次实时心跳更新或切换设备开关时，弧线长度与中心数值在 600ms 内补间过渡。琥珀警戒态以 200ms 交叉淡入淡出。
6. **能耗分布柱状图** — `id='rooms'`。标题「能耗去向」。按房间模式下副标题为「各房间用电占比」，按小时模式下为「按小时平均用电」。标题栏右侧提供小型分段切换「按房间 | 按小时」。按房间模式：6 根柱条按数值降序排列，柱顶显示等宽 12px 数值（「43.5 kWh」），柱底显示 12px Inter 柔灰房间名与等宽 11px 淡灰占比（「28%」）。最高柱条填充青柠色并带 `drop-shadow 0 0 16px rgba(198,255,61,0.35)`；其余柱条为 Line-strong，悬停变为 `rgba(198,255,61,0.55)`。提示框格式：「厨房 · 28% · 43.5 kWh · [CURRENCY_SYMBOL]12.18」。按小时模式：24 根柱条，16–19 时（峰时）为琥珀色，23 时与 0–6 时（谷时）为 `rgba(198,255,61,0.45)`，其余时段为 Line-strong。每 3 小时显示一个 X 轴标签。图表下方展示带 8px 色块的图例行：「谷时」「平时」「峰时」。提示框格式：「18:00 · 2.29 kWh · 峰时」。
   布局：lg 断点占 `col-span-7`，以下占满全宽。模式切换器高 28px、Panel 轨道与 1px Line 边框，激活项为 Raised 背景、Line-strong 边框与 Text 文字（不使用青柠色）。图表高度桌面端 260px、移动端 220px，以 `ResizeObserver` 实测尺寸。按房间模式：单槽宽 = 内宽 / 6，柱宽为 `min(56px, 槽宽 40%)`，顶部 6px 圆角路径。按小时模式：柱宽为槽宽 60%，顶部 3px 圆角。底部配 Line 虚线基准线。每根柱条均可聚焦（`tabIndex 0`），聚焦时显示提示框。
   动效：卡片首次有 30% 进入视口时，柱条以 40ms 错峰在 600ms 内向上生长。切换时间范围时柱高以 500ms 补间过渡。切换模式时图表以 150ms 交叉淡入淡出并重新播放柱条生长动画。
7. **设备列表** — `id='devices'`。标题「设备」，实时副标题「5 / 8 台运行 · 2.04 kW」。标题栏右侧提供与「按房间/按小时」同款的小型筛选切换「全部 | 运行中 | 已关闭」。列表行对应数据文件中的设备表。每行包含：36px Raised 图标底块（开启态为青柠图标，关闭态为淡灰图标）、设备名（14px 500）与下方的房间名（12px 柔灰）、文字下方一条 4px 高今日用电条（按 `今日 kWh / 6.8` 计算比例，开启为青柠、关闭为 Line-strong）及右侧等宽 11px 淡灰文字「今日 6.8 kWh」。右侧列显示等宽 13px 实时功率（`'1,240 W'`，关闭时以淡灰显示「已关闭」；充电桩关闭时以琥珀色等宽 11px 显示「已预约 00:30」）和一个拨动开关。开关为 40×24 按钮，具备 `role='switch'`、`aria-checked` 与 `aria-label`（如「关闭热泵」/「开启烤箱」）；开启态轨道为青柠、圆钮为墨黑；关闭态轨道为 Line-strong、圆钮为柔灰。拨动开关会即时更新设备副标题、侧边栏徽章、仪表盘、顶部实时胶囊及微型指标。若开启某设备使实时负载达到或超过 5 kW，弹出轻提示：「实时负载已超过 5 kW，峰值警戒监测中。」
   布局：lg 断点占 `col-span-5`，以下占满全宽。每行高 64px，网格列为 `[36px_1fr_auto_auto]`、间距 12px，行间 1px Line 分割线。悬停行呈现 60% 不透明度的 Raised 背景。筛选器隐藏不匹配行。移动端功率读数移至设备名下方，用电条横跨整行。
   动效：开关圆钮在 180ms 内滑动。功率数字在 400ms 内递增至新值。切换行以 `rgba(198,255,61,0.06)` 闪烁 600ms。实时功率每 2s 按抖动周期刷新一次。
8. **分时电价时间条** — `id='tariffs'`。标题「今日分时电价」，副标题「分时单价（[CURRENCY_SYMBOL]/kWh）」。标题栏右侧显示青柠字配青柠辉光底的胶囊「当前谷时」。时间条按电价时段分段，时长满 3 小时及以上的区段内部居中标注：「谷时 0.19」「平时 0.28」「峰时 0.41」。下方时刻刻度标注 `'00 06 12 18 24'`。23:52 处放置当前时刻标记，上方显示等宽 11px 青柠标签 `'23:52'`。时间条下方为两条节能建议行，每行左侧配 28px Raised 底块与青柠色 `Lightbulb` 图标，右侧为 13px 文案：「新能源充电桩已预约于 00:30 启动。谷时充电较平时电价约可节省 [CURRENCY_SYMBOL]3.15。」与「18:12 时烤箱、电磁炉与热泵在峰时重叠运行。若在 16:00 前提前预热室内，可削减约 0.9 kW 峰值负载。」
   布局：lg 断点占 `col-span-7`。时间条高 40px、圆角 10px、`overflow hidden`，各段宽度按小时数比例分配。谷时区段用 `rgba(198,255,61,0.14)` 配青柠文字，平时区段用 Raised 配柔灰文字，峰时区段用 `rgba(255,181,71,0.16)` 配琥珀文字与 2px 琥珀色顶边。区段标签为等宽 11px 居中。当前时刻标记为一条 2px 青柠竖线（上下各超出时间条 6px），顶部配 8px 青柠圆点。两条建议行间距 12px。移动端隐藏区段内文字，并在刻度下方展示带色块与单价的图例行。
   动效：当前时刻标记圆点循环播放 `pulse-ring` 动画。卡片首次进入视口时，各时段从左向右以 50ms 错峰淡入。
9. **动态记录** — 标题「动态」，副标题「今日」。按时间倒序展示五条记录（时间用等宽 12px 淡灰 · 正文）：「23:31 · 洗衣机启动谷时洗涤程序」、「21:05 · 夜间计划将热泵设定温度调低至 19.5 °C」、「18:12 · 烤箱、电磁炉与热泵重叠运行，峰值负载达到 3.8 kW」（琥珀圆点）、「18:20 · 今日光伏发电结束——累计发电 8.1 kWh」以及「07:02 · 晨间计划开启厨房回路」。保持此固定顺序。
   布局：lg 断点占 `col-span-5`（位于分时电价卡片右侧）。纵向时间线布局：左侧 48px 时间列、中间 1px Line 竖线与 8px 圆点（除警戒条目为琥珀色外其余均为青柠色）、右侧 13px Text 正文，条目间距 16px。
   动效：卡片首次进入视口时，各条目以 50ms 错峰向上淡入。
10. **页脚条** — 左侧：「[BRAND] 演示仪表盘 · 数据为模拟生成 · 上次同步 23:52」。右侧：「v2.4.0」。
   布局：置于主内容列网格下方，上外边距 24px、顶部 1px Line 边框、上下内边距 16px，12px 淡灰文字，两端对齐；移动端纵向堆叠。
   动效：无。
11. **浮层组件：设置抽屉、移动端标签栏、更多面板、轻提示** — 设置抽屉：标题「显示设置」、关闭 `X` 按钮与四个设置行，每行含标题、12px 柔灰描述及同款开关。「图表动画」（默认开；若系统开启 `prefers-reduced-motion` 则默认关）「曲线描边、平滑变形与数字递增」；「显示光伏曲线」（开）「在能耗主图上叠加光伏发电量」；「提示框显示电费」（开）「在图表提示框中展示电网电费」；「峰值警戒提醒」（开）「实时负载超过 5 kW 时发出预警」。底部提供描边按钮「重置演示数据」，一键恢复默认时间范围、设备状态与设置。移动端底部标签栏：五项（图标配 11px 标签），分别为总览、能耗、房间、设备与更多（`Menu` 图标）。更多面板：包含站点卡片、电价锚点链接、设置按钮、月度目标卡片与用户行。轻提示（Toast）：Raised 背景、1px Line-strong 边框、左侧 3px 琥珀竖边、`TriangleAlert` 图标与 13px 文案。
   布局：设置抽屉：桌面端右侧固定、宽 380px、全高、Raised 背景、左侧 1px Line 边框、内边距 24px；遮罩 `rgba(0,0,0,0.5)`；支持 `Esc` 键与点击遮罩关闭，内部锁定焦点并在关闭时将焦点归还触发按钮。移动端变为底部抽屉，最大高度 85vh、顶部圆角 16px。底部标签栏（仅 <768px 显示）：底部固定、高 64px 加安全区留白、`rgba(11,15,20,0.92)` 配合 12px 模糊、顶部 1px Line 边框、5 列等分；激活项为青柠图标配 Text 标签，未激活为淡灰。更多面板沿用移动端设置抽屉样式。轻提示：桌面端固定于右下角 24px，移动端固定于标签栏上方，最大宽度 340px，`role='status'`。
   动效：抽屉与底部面板以 280ms 滑入，遮罩以 200ms 淡入；轻提示使用 `toast-in` 入场并在 3000ms 后淡出。在减少动态效果模式下全部即时显示。

## 素材
- 图标：通过 `lucide-react` (ISC) 引入 Lucide 图标：`Zap`, `Wallet`, `Activity`, `Sun`, `LayoutGrid`, `LineChart`, `BarChart3`, `Plug`, `Receipt`, `Settings`, `House`, `ChevronsUpDown`, `Check`, `Calendar`, `Bell`, `TriangleAlert`, `Clock`, `Lightbulb`, `MoreHorizontal`, `Menu`, `X`, `ArrowDownRight`, `ArrowUpRight`, `Thermometer`, `Refrigerator`, `WashingMachine`, `Monitor`, `Lamp`, `Tv`, `CookingPot`, `PlugZap`。尺寸 16–18px，`strokeWidth 1.75`。若所装版本缺少某个图标名，选用最接近的 Lucide 图标。
- 字体：通过 Fontsource npm 包在 `src/main.tsx` 中本地自托管导入：`@fontsource-variable/inter`、`@fontsource-variable/space-grotesk` 与 `@fontsource/jetbrains-mono`（400 与 500 字重）。全部为 OFL-1.1 协议。
- 图像：无任何位图。品牌标志、网站图标（`public/favicon.svg`）、姓名缩写头像、图表、迷你折线图、仪表盘与分时电价条全部采用内联 SVG 或 CSS 代码绘制。在 `ASSETS.md` 中列出字体与图标包的来源 URL 及许可证。

## 禁忌事项
- 禁止任何后端：不含服务端代码、API 路由、数据库、认证、第三方 API 或任何真实提交表单。所有数据均本地虚构，集中存放于 `src/data/energy.ts`。
- 禁止引入任何图表或可视化库（Recharts、Chart.js、D3、Nivo、ECharts、ApexCharts、Victory）以及动画库。全部图表与补间动画须手写 SVG 与 `requestAnimationFrame` 代码。
- 禁止在清单之外添加额外依赖，除非用户明确要求，否则不要更改技术栈。
- 禁止使用 Tailwind Plus / Tailwind UI、Aceternity UI、ThemeForest 或任何商业购买模板源码。
- 禁止使用真实电力公司、公用事业、光伏厂商、智能家居或应用品牌名、徽标及设备商标。一律使用 [BRAND] 与给定的通用设备名称。
- 禁止照搬现有能源应用的文案、口号或指标措辞。仅使用本提示词中的文案，并按变量要求改写。
- 禁止套用现有仪表盘的品牌配色方案。仅使用已列出的十六进制色值，坚持青柠色作为唯一主强调色，琥珀色仅用于峰值与预警。不提供浅色主题。
- 禁止使用人物照片与头像图片。头像仅限代码绘制的字母缩写。
- 禁止使用商业或定制字体，禁止从 fonts.googleapis.com、fonts.gstatic.com、Adobe Fonts 或任何 CDN 加载字体。字体仅来自 Fontsource 包。
- 禁止使用 CDN `<script>` 或 `<link>` 标签、外链文件、统计分析或埋点追踪。
- 禁止使用 `Math.random` 与系统时钟日期。所有数值与日期均固定在数据文件中，确保每次加载呈现完全一致。
- 生产构建要求：代码压缩、无 source maps、不得将 `src/` 内容复制到 `dist/`、使用相对资源路径（`base './'`），`dist/` 体积控制在 20 MB 以内。
- 站内导航统一使用页内锚点（`#usage`、`#rooms`、`#devices`、`#tariffs`）或 `./index.html` 等显式文件名，禁止裸目录链接，杜绝死链。
- 在 1440×900 与 390×844 分辨率下保证控制台零报错、无横向滚动条。
- 严格尊重 `prefers-reduced-motion`：禁用描边绘制、曲线变形、错峰、脉冲、滑动与平滑滚动。
- 禁止添加多余 SEO 配置：不写 meta description、Open Graph 标签、JSON-LD 或 sitemap，仅保留 `<title>` 与 favicon。
- 除提示词中可选的页脚署名链接外，页面任何位置均不得提及 VibeFather。

---
— Prompt by VibeFather · https://vibefather.ai/t/home-energy-dashboard · CC BY-NC 4.0（非商业使用；商业用途需获得 VibeFather Pro 许可） · 移除请求：https://vibefather.ai/takedown
