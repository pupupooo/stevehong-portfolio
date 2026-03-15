# 个人主页 UI 风格与调性规范

本文档将当前项目的 UI 审美、设计语言、组件约定和内容调性归纳为可执行规范，便于后续新增/修改简历、作品集、文章时保持风格一致。存放于 `docs/UI-STYLE-AND-TONE.md`，供团队与后续协作引用。

---

## 1. 技术栈与设计实现方式

- **栈**：React 19 + Vite + TypeScript；样式为 Tailwind CSS v4 + 少量全局 CSS（[src/index.css](../src/index.css)）。
- **字体**：Inter（Google Fonts），字重 300 / 400 / 500 / 700 / 900，italic 400/700；通过 `@theme { --font-sans: "Inter", ... }` 注入。
- **实现特点**：主界面单文件组件（[src/App.tsx](../src/App.tsx)），无独立 UI 组件库；颜色与间距以 Tailwind 工具类 + 少量内联 style（背景光晕、点阵）为主。

---

## 2. 色彩系统（Color System）

| 用途 | 色值 | 使用场景 |
|------|------|----------|
| 页面背景 | `#0a0a0a` | body、根容器、部分 tag 背景 |
| 卡片/表面 | `#111111` | Bento 卡片、文章内容区、侧栏卡片默认 |
| 卡片 hover | `#1a1a1a` | 卡片、列表项 hover |
| 边框 | `#333333` | 卡片、分割线、列表左边线、装饰线 |
| 主强调色 | `#00ff9d` | 标题装饰、链接感、Mission/章节标签、选中态、blockquote 左边线、hover 高亮 |
| 正文主色 | `#f5f5f5` | 标题、重要文本、技能 tag 文字 |
| 正文辅色 | `#a0a0a0` | 正文、副标题、说明、时间/元信息 |
| 选中高亮 | 背景 `#00ff9d`、字 `black` | `selection:` 样式 |

**规范要点**：深色主导、单一高亮色（青绿）、无多余彩色，保持「暗底 + 灰字 + 一点绿」的克制对比。

---

## 3. 版式与布局（Layout）

- **最大宽度**：`max-w-[1600px] mx-auto`。
- **水平内边距**：`px-4 sm:px-6 md:px-12 lg:px-24`（移动端到桌面递增）。
- **垂直节奏**：`py-12 md:py-20`（首屏）、`pb-20 md:pb-32`（简历区块）、`gap-4 md:gap-6` / `gap-12 lg:gap-24`（网格与栏距）。
- **首页结构**：
  - Hero：姓名大标题（响应式 `text-[15vw]` → `md:text-[8vw]`）+ 职位 + 联系方式（右对齐、mono、小字号）+ Mission Profile 段落。
  - Bento 网格：`grid-cols-1 md:grid-cols-4`，三张卡片（Experience / Skillset / Case Study），Case Study 占 2 列并带「→」与左侧绿条 hover 动效。
  - 完整简历区：`lg:grid-cols-12`，左侧 4 列（Education 等），右侧 8 列（Experience Logs 逐条展开）。
- **文章页**：左侧 1/3 为章节导航（sticky），右侧 2/3 为 Markdown 内容区；底部 Prev/Next 部分导航。

---

## 4. 字体层级（Typography）

- **Hero 姓名**：`font-black tracking-tighter leading-[0.85] uppercase`，色 `#f5f5f5`。
- **区块标签**（如 "Mission Profile"、"Experience / Timeline"）：`text-xs font-bold uppercase tracking-widest`，色 `#00ff9d` 或 `#a0a0a0`。
- **正文/描述**：`text-sm` ~ `text-[15px]`，`leading-[1.7]` ~ `leading-[1.8]`，色 `#a0a0a0`。
- **强调/小标题**：`font-bold text-[#f5f5f5]`。
- **时间/技术元信息**：`font-mono`、小字号（`text-xs` / `text-sm`）。
- **Markdown 内**：h3 大号加粗、blockquote 左侧绿线 + 浅绿底、strong 用 `#f5f5f5`（见 [src/index.css](../src/index.css)）。

---

## 5. 背景与氛围（Background & Atmosphere）

- **层级**：固定全屏底层 `z-0 pointer-events-none`，保证内容可点。
- **光晕**：顶部椭圆 `radial-gradient` 青绿 `rgba(0,255,157,0.35)`；右下角弱白 `rgba(255,255,255,0.1)`。
- **点阵**：`radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)`，`32px` 网格，配合 `mask` 做顶部渐变削弱，形成轻微「科技/网格」感。
- 整体保持低调，不抢内容。

---

## 6. 组件与交互约定

- **卡片**：`bg-[#111111] border border-[#333333]`，hover 时 `bg-[#1a1a1a]` 或 `border-[#00ff9d]`；Case Study 卡片带左侧 `bg-[#00ff9d]` 条 `group-hover:translate-x-0`。
- **技能 tag**：小字号、`border border-[#333333]`、`bg-[#0a0a0a]`、`text-[#f5f5f5]`，`px-2 sm:px-3 py-1`。
- **列表**：左侧 `border-l border-[#333333]`，列表项前 `before:content-['•']`、`before:text-[#333333]`；详情项前可选小绿点 `w-2 h-2 bg-[#00ff9d]`。
- **按钮/链接感**：`hover:text-[#00ff9d] transition-colors`；上/下一部分为「小标签 + 标题」组合，标题 hover 变绿。
- **动效**：`scroll-behavior: smooth`；文章部分切换 `animate-fade-in`（opacity + translateY 0.4s）；hover 用 `transition-colors` / `transition-transform duration-300`。

---

## 7. 内容调性（Tone of Voice）

- **定位**：个人作品集 + 简历 + 一篇深度分析长文（如 Arc Raiders 5500 字），偏游戏/系统设计从业者。
- **语气**：专业、克制、信息密度高；区块标题全大写、tracking-widest，强调「Mission Profile」「Experience Logs」等术语。
- **内容结构**：先建立身份（姓名、职位、Mission）→ 再 Bento 速览 → 再完整简历与教育/经历 → 作品集通过单篇长文 + 章节导航呈现，保持阅读路径清晰。

---

## 8. 响应式与可访问性

- 断点与 Tailwind 一致：sm / md / lg；关键处用 `md:flex-row`、`lg:grid-cols-12`、`lg:sticky` 等保证桌面与移动布局切换。
- 选区高对比（绿底黑字），利于可读性；交互元素有明确 hover 状态。

---

## 9. 后续更新时的检查清单

- 新加区块是否沿用 `#0a0a0a` / `#111111` / `#333333` / `#00ff9d` / `#f5f5f5` / `#a0a0a0`？
- 标题是否使用 Inter + 既定字重与 tracking（如 section 用 uppercase + tracking-widest）？
- 新卡片是否统一 border + hover 规则？新文章是否继续用侧栏 + markdown-body 的 h3/blockquote/strong 样式？
- 是否保持「单页 + 简历/文章视图切换」的导航模式与 max-width/padding 一致？
