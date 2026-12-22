---
name: "3D 动物细胞讲解"
name_en: "3D Animal Cell Explainer"
colors:
  warm_paper: "#FAF4E8"
  deep_ink: "#1E1B3A"
  riso_coral: "#FF7B6B"
  riso_mint: "#6FD3B8"
  riso_butter: "#FFD66B"
  cream_card: "#FFFDF7"
typography:
  editorial_display_organelle_headings: { family: "Fraunces", weights: [600, 700] }
  plain_language_captions_ui: { family: "Plus Jakarta Sans", weights: [400, 500, 600, 700] }
  micrometer_scale_bars_atlas_codes: { family: "JetBrains Mono", weights: [400, 500] }
spacing: "60px 纸墨风吸顶顶栏，1280px 最大宽度分栏工作区——桌面端左侧为吸顶 3D 剖面细胞视口、右侧为可滚动的细胞器图鉴手册；390px 移动端清晰堆叠于页面上方。"
radius: "孔版标本卡片采用 14px 圆角、2px 锐利墨色边框与偏移硬质墨影；细胞器芯片与模式开关采用全圆角胶囊按钮。"
---

# 3D 动物细胞讲解 — 设计系统与配色规范

将这套设计系统直接应用到你的现有项目中。本文档仅定义色彩、字体、间距与动效视觉规范；如需从零构建完整站点，请使用中文提示词或英文原版 prompt.md。

## 色彩规范
- **暖调纸白** `#FAF4E8` — 孔版印刷纸张主背景与 3D 舞台画布底色
- **深邃墨青** `#1E1B3A` — 主排版文字、利落的 3D 细胞墨线轮廓与卡片边框
- **孔版珊瑚** `#FF7B6B` — 细胞核、线粒体强调色、激活状态胶囊与蛋白质路径轨迹
- **孔版薄荷** `#6FD3B8` — 细胞膜剖面外壳、高尔基体高光与测验答对状态
- **孔版奶油黄** `#FFD66B` — ATP 能量火花、溶酶体、比例尺标注与交互标签
- **乳白卡片** `#FFFDF7` — 干净抬升的阅读卡片与细胞器检视卡座

## 字体排版
- **编辑展示标题与细胞器标题** — Fraunces（OFL），字重 600/700。请自托管字体文件。
- **通俗图说与界面控件** — Plus Jakarta Sans（OFL），字重 400/500/600/700。请自托管字体文件。
- **微米级比例尺与图鉴编号** — JetBrains Mono（OFL），字重 400/500。请自托管字体文件。

## 间距与圆角
- 间距：60px 纸墨风吸顶顶栏，1280px 最大宽度分栏工作区——桌面端左侧为吸顶 3D 剖面细胞视口、右侧为可滚动的细胞器图鉴手册；390px 移动端清晰堆叠于页面上方。
- 圆角：孔版标本卡片采用 14px 圆角、2px 锐利墨色边框与偏移硬质墨影；细胞器芯片与模式开关采用全圆角胶囊按钮。

## 动效语言
- 点击索引中的任意 10 大细胞器或滚动经过其观察笔记卡片时，触发带平滑阻尼的相机飞入聚焦。
- 持续运转的细胞器微观动画——囊泡自高尔基体反面出芽、金色 ATP 能量火花环绕线粒体嵴闪烁、核糖体在粗面内质网上串珠般合成新生肽链、膜通道蛋白沿细胞膜周期脉动。
- 「追踪蛋白质之旅」引导模式驱动一颗发光的珊瑚金色蛋白质货球，沿 3D 样条曲线依次穿行：核染色质 → 粗面内质网 → 转运囊泡 → 高尔基体叠层 → 分泌囊泡 → 细胞膜胞吐释放。
- 在 prefers-reduced-motion 模式下冻结环境微观动画，并以无惯性平滑方式直接切换相机焦距。

## 视觉与图像风格
100% 程序化 Three.js 剖面 3D 动物细胞，搭配孔版颗粒 CanvasTexture 填充与锐利深墨轮廓线——零外部 3D 模型或位图素材。

## 品牌语气
温暖、好奇、如课堂般明晰且秉持科学诚实——为便于直觉理解而适度简化，并坦诚注明模型边界。

---
灵感来源：Interactive 3D Animal Cell Risograph Model（作者 @kevin_t_ngo） — https://autoshowcaser.com/
— VibeFather 原创提示词 · https://vibefather.ai/t/3d-animal-cell-explainer · CC BY-NC 4.0（个人非商用免费；商业与客户交付需 VibeFather Pro 授权） · 权利申诉：https://vibefather.ai/takedown
