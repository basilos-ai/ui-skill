# UI SDK 设计变量

本页记录 Workbench 与 Studio 的 shadcn 主题在 Vite 项目中的用法。按[设计变量参考页](https://openai.github.io/apps-sdk-ui/?path=/docs/foundations-design-tokens--docs)的分组方式展示语义、预览和值。下方所有颜色均来自本地项目。

## 来源与取舍

路径以各自仓库根目录为起点，运行时无需关联这两个仓库。

| 来源 | 依据 | 采用范围 |
| --- | --- | --- |
| Workbench | `workbench-frontend/src/globals.css`、`src/components/ui/*.tsx` | 共用主题、滚动条、展示卡片、滑块 |
| Studio | `studio-frontend/packages/shadcn/src/styles/shadcn.css`、同目录 `icon-motion.css`、`packages/shadcn/src/ui/*.tsx` | 共用主题、通知色、图标动效、紧凑控件 |
| 两边的设计规范 | `.agents/skills/{basilos-portal,tyrion}-frontend-skill/references/design-spec/SKILL.md` | 页面留白、表单密度、排版层级。实现有差异时以组件源码为准 |

两套主题的 31 个基础语义色在浅色与深色下逐项一致，保留原名和原值。Studio 使用当前 shadcn 包的入口，未混入旧版 Ant Design 和独立业务主题。尺寸、排版、动效等条目将组件类名、Tailwind 默认值和交互规则归纳为本项目可复用的变量。rem 换算以浏览器默认 16px 为基准。

| 规则 | Workbench | Studio | 本项目 |
| --- | --- | --- | --- |
| 常规按钮、输入框 | 32px，圆角 8px | 相同 | 14px 常规字重，按钮左右 10px、图文间距 6px |
| 卡片圆角 | 14px | 8px | 展示卡片 14px，紧凑卡片 8px |
| 选择器触发按钮圆角 | 10px | 8px | 与输入框统一为 8px |
| Popover 圆角 | 10px | 14px | 菜单 10px，内容浮层 14px |
| Dialog | 14px，100ms | 14px，200ms | 16px 内边距、14px 圆角、200ms，遮罩为 10% 黑色 |
| 表单间距 | 16px | 12px | 示例内 12px，卡片之间 16px |
| Slider 轨道 | 4px | 6px | 4px |
| Tooltip 字号 | 14px | 12px | 12px |

## 界面文案与组件组合

- 页面、卡片和列表项优先只展示一个标题（`title`），尽量避免添加描述（`desc`）
- 必要的描述末尾不加中文或英文句号
- 现有组件无法满足需求时，可以组合基础组件，使用项目的 Design Tokens 定义布局、样式和交互状态

## 组件与状态

- 根节点 `.dark` 切换模式，首次跟随系统，手动选择保存在本地。正文使用系统字体栈。用 `bg-card text-card-foreground border-border` 或 `var(--card)` 引用同一语义。
- `src/index.css` 保留 UI SDK 示例的结构样式，`src/ui-sdk.css` 在所有 `[data-example]` 下映射变量和交互状态。官方 React 示例保持原样。色盘、图片和演示数据保留各自内容色。
- SDK 的 `--ink / --paper` 对应前景和页面，`--surface-1 / --surface-2` 对应卡片和浮层，`--line / --line-faint` 对应输入边框和分隔线。SDK 内的 `--muted` 表示次要文字，`--accent` 表示实心强调色，因此分别映射到 `--muted-foreground` 和 `--primary`。背景悬停与列表高亮在根级提前保存引用。
- 主操作使用 primary 色对，悬停 80%，普通操作悬停使用 muted。禁用控件降低到 50% 不透明度。焦点环 3px、ring 50%，校验错误用 destructive，浅色环 20%、深色环 40%。
- 复选框 16px、圆角 4px，单选框 16px、圆点 8px，开关 32 × 18.4px、滑块 16px。菜单高亮使用 accent 色对。图标常规线宽 2，方向图标悬停位移 2px。遵循系统减少动态效果偏好。

## 维护

修改 `src/tokens.ts` 后在项目根目录执行 `node scripts/sync-tokens.mjs`（Node 22.18+ 或 24+）。它同步生成 `src/tokens.css` 和下方表格。运行 `node scripts/sync-tokens.mjs --check` 可只读检查一致性。页面直接读取同一份清单，点击变量名复制 CSS 引用。断点变量用于记录和 Tailwind 前缀，在原生媒体查询中使用实际长度。

<!-- generated tokens -->

## 背景与文字

页面、卡片和浮层使用各自的背景与前景组合。深色下通过表面明度区分层级。

| 变量 | 用途 | 浅色 | 深色 |
| --- | --- | --- | --- |
| `--background` | 页面底色 | `oklch(1 0 0)` | `oklch(0.145 0 0)` |
| `--foreground` | 正文与标题 | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--card` | 卡片背景 | `oklch(1 0 0)` | `oklch(0.205 0 0)` |
| `--card-foreground` | 卡片正文 | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--popover` | 菜单与弹窗背景 | `oklch(1 0 0)` | `oklch(0.205 0 0)` |
| `--popover-foreground` | 浮层正文 | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--muted` | 弱化背景、控件悬停 | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` |
| `--muted-foreground` | 说明、占位符、次要文字 | `oklch(0.556 0 0)` | `oklch(0.708 0 0)` |

## 操作与状态

普通悬停使用 muted，菜单高亮使用 accent。焦点采用 ring 的 50% 透明度。

| 变量 | 用途 | 浅色 | 深色 |
| --- | --- | --- | --- |
| `--primary` | 主操作、选中状态 | `oklch(0.205 0 0)` | `oklch(0.922 0 0)` |
| `--primary-foreground` | 主操作上的文字与图标 | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` |
| `--secondary` | 次要按钮 | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` |
| `--secondary-foreground` | 次要按钮文字 | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` |
| `--accent` | 列表与菜单高亮 | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` |
| `--accent-foreground` | 高亮项文字 | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` |
| `--destructive` | 删除、错误与校验失败 | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` |
| `--border` | 分隔线与容器边框 | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` |
| `--input` | 输入框边框、关闭的开关 | `oklch(0.922 0 0)` | `oklch(1 0 0 / 15%)` |
| `--ring` | 键盘焦点 | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` |
| `--scrollbar-thumb` | 滚动条滑块 · Workbench | `oklch(0.78 0 0)` | `oklch(0.42 0 0)` |

## 侧边导航

侧栏有独立的选中、主操作和焦点色，避免和内容区的状态混用。

| 变量 | 用途 | 浅色 | 深色 |
| --- | --- | --- | --- |
| `--sidebar` | 侧栏背景 | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` |
| `--sidebar-foreground` | 导航文字 | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--sidebar-primary` | 侧栏主操作 | `oklch(0.205 0 0)` | `oklch(0.488 0.243 264.376)` |
| `--sidebar-primary-foreground` | 侧栏主操作文字 | `oklch(0.985 0 0)` | `oklch(0.985 0 0)` |
| `--sidebar-accent` | 当前项与悬停背景 | `#e8e8e8` | `#303138` |
| `--sidebar-accent-foreground` | 当前项文字 | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` |
| `--sidebar-border` | 侧栏分隔线 | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` |
| `--sidebar-ring` | 侧栏焦点 | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` |

## 图表

按系列顺序使用，两种模式下保持数据与序号对应。

| 变量 | 用途 | 浅色 | 深色 |
| --- | --- | --- | --- |
| `--chart-1` | 数据系列 1 | `oklch(0.646 0.222 41.116)` | `oklch(0.488 0.243 264.376)` |
| `--chart-2` | 数据系列 2 | `oklch(0.6 0.118 184.704)` | `oklch(0.696 0.17 162.48)` |
| `--chart-3` | 数据系列 3 | `oklch(0.398 0.07 227.392)` | `oklch(0.769 0.188 70.08)` |
| `--chart-4` | 数据系列 4 | `oklch(0.828 0.189 84.429)` | `oklch(0.627 0.265 303.9)` |
| `--chart-5` | 数据系列 5 | `oklch(0.769 0.188 70.08)` | `oklch(0.645 0.246 16.439)` |

## 消息反馈

取自 Studio 的 Sonner 主题。每种通知使用配套的背景、文字和边框。

| 变量 | 用途 | 浅色 | 深色 |
| --- | --- | --- | --- |
| `--sonner-normal-bg` | 默认通知背景 | `var(--popover)` | `var(--popover)` |
| `--sonner-normal-text` | 默认通知文字 | `var(--popover-foreground)` | `var(--popover-foreground)` |
| `--sonner-normal-border` | 默认通知边框 | `var(--border)` | `var(--border)` |
| `--sonner-success-bg` | 成功通知背景 | `oklch(0.975 0.03 156)` | `oklch(0.16 0.035 156)` |
| `--sonner-success-text` | 成功通知文字 | `oklch(0.46 0.16 156)` | `oklch(0.8 0.11 156)` |
| `--sonner-success-border` | 成功通知边框 | `oklch(0.92 0.08 156)` | `oklch(0.24 0.05 156)` |
| `--sonner-info-bg` | 提示通知背景 | `oklch(0.972 0.028 250)` | `oklch(0.16 0.035 250)` |
| `--sonner-info-text` | 提示通知文字 | `oklch(0.47 0.16 250)` | `oklch(0.8 0.11 250)` |
| `--sonner-info-border` | 提示通知边框 | `oklch(0.925 0.07 250)` | `oklch(0.24 0.05 250)` |
| `--sonner-warning-bg` | 警告通知背景 | `oklch(0.982 0.03 88)` | `oklch(0.17 0.04 88)` |
| `--sonner-warning-text` | 警告通知文字 | `oklch(0.55 0.16 70)` | `oklch(0.82 0.11 70)` |
| `--sonner-warning-border` | 警告通知边框 | `oklch(0.93 0.08 88)` | `oklch(0.26 0.055 88)` |
| `--sonner-error-bg` | 错误通知背景 | `oklch(0.975 0.03 24)` | `oklch(0.17 0.04 24)` |
| `--sonner-error-text` | 错误通知文字 | `oklch(0.54 0.18 24)` | `oklch(0.82 0.11 24)` |
| `--sonner-error-border` | 错误通知边框 | `oklch(0.925 0.08 24)` | `oklch(0.26 0.06 24)` |

## 字体与排版

两个项目都使用系统字体栈。正文和按钮为 14 / 20，标题为 16 / 24，代码与变量名使用等宽字体。

| 变量 | 用途 | 值 |
| --- | --- | --- |
| `--font-sans` | 界面与正文 | `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'` |
| `--font-mono` | 代码与变量名 | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace` |
| `--text-xs` | 辅助说明、快捷键 | `0.75rem` |
| `--text-sm` | 正文、表单、按钮 | `0.875rem` |
| `--text-base` | 卡片标题 | `1rem` |
| `--text-2xl` | 页面标题 | `1.5rem` |
| `--leading-body` | 正文行高 | `1.25rem` |
| `--leading-title` | 标题行高 | `1.5rem` |
| `--font-weight-normal` | 操作与正文 | `400` |
| `--font-weight-medium` | 标题与标签 | `500` |
| `--font-weight-semibold` | 页面标题与强调 | `600` |

## 间距

以 4px 为基本单位。展示页使用 Studio 的宽屏留白，控件与卡片内沿用双方的紧凑间距。

| 变量 | 用途 | 值 |
| --- | --- | --- |
| `--space-1` | 紧凑间隔 | `4px` |
| `--space-2` | 按钮组间距 | `8px` |
| `--space-3` | Studio 表单间距 | `12px` |
| `--space-4` | Workbench 表单间距、卡片内边距 | `16px` |
| `--space-6` | 复杂卡片内边距 | `24px` |
| `--space-8` | Studio 页面留白 | `32px` |

## 控件尺寸

按钮和输入框默认 32px 高，常规图标 16px。滑块轨道采用 Workbench 的 4px，Studio 为 6px。

| 变量 | 用途 | 值 |
| --- | --- | --- |
| `--control-xs` | 超小按钮 | `24px` |
| `--control-sm` | 小按钮 | `28px` |
| `--control-md` | 常规按钮、输入框、菜单项 | `32px` |
| `--control-lg` | 大按钮 | `36px` |
| `--control-px` | 按钮水平内边距 | `10px` |
| `--control-gap` | 按钮图标与文字间距 | `6px` |
| `--icon-sm` | 小图标 | `14px` |
| `--icon-md` | 常规图标、勾选控件 | `16px` |
| `--switch-height` | 开关高度 | `18.4px` |
| `--track-height` | 滑块轨道高度 | `4px` |
| `--focus-width` | 焦点环宽度 | `3px` |

## 圆角

基准为 10px。展示卡片沿用 Workbench 的 14px，紧凑卡片与控件沿用 Studio 的 8px。

| 变量 | 用途 | 值 |
| --- | --- | --- |
| `--radius` | 基准圆角 | `0.625rem` |
| `--radius-sm` | 菜单项 · 6px | `calc(var(--radius) * 0.6)` |
| `--radius-md` | 常规控件、紧凑卡片 · 8px | `calc(var(--radius) * 0.8)` |
| `--radius-lg` | 选择菜单 · 10px | `var(--radius)` |
| `--radius-xl` | 展示卡片、对话框 · 14px | `calc(var(--radius) * 1.4)` |
| `--radius-2xl` | 大容器 · 18px | `calc(var(--radius) * 1.8)` |
| `--radius-3xl` | 加大容器 · 22px | `calc(var(--radius) * 2.2)` |
| `--radius-4xl` | 超大容器 · 26px | `calc(var(--radius) * 2.6)` |

## 阴影

沿用 Tailwind 的阴影层级。内嵌区域优先用边框，菜单使用中等阴影。

| 变量 | 用途 | 值 |
| --- | --- | --- |
| `--shadow-xs` | 轻量抬升、滑块 | `0 1px 2px 0 rgb(0 0 0 / 0.05)` |
| `--shadow-sm` | 选中分段、通知 | `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)` |
| `--shadow-md` | 下拉菜单与浮层 | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` |

## 动效

悬停图标可预览 Studio 的缩放反馈。系统开启减少动态效果时，跳过装饰动效。

| 变量 | 用途 | 值 |
| --- | --- | --- |
| `--duration-fast` | 菜单反馈 | `100ms` |
| `--duration-normal` | 常规状态切换 | `150ms` |
| `--duration-icon` | 图标缩放 | `160ms` |
| `--duration-arrow` | 方向图标位移 | `180ms` |
| `--duration-panel` | 弹窗过渡 · Studio | `200ms` |
| `--ease-action` | 图标缓动 | `ease-out` |
| `--icon-hover` | 悬停缩放 | `1.08` |
| `--icon-active` | 按下缩放 | `0.92` |

## 响应式断点

沿用 Tailwind 默认断点。组件预览在 md 切换双列，xl 切换三列。媒体查询使用对应前缀。

| 变量 | 用途 | 值 |
| --- | --- | --- |
| `--breakpoint-sm` | sm: · 640px | `40rem` |
| `--breakpoint-md` | md: · 768px | `48rem` |
| `--breakpoint-lg` | lg: · 1024px | `64rem` |
| `--breakpoint-xl` | xl: · 1280px | `80rem` |
| `--breakpoint-2xl` | 2xl: · 1536px | `96rem` |
