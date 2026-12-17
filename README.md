# UI SDK + shadcn

这个项目把 Workbench 和 Studio 的 shadcn 主题应用到 UI SDK 的 React 组件上。你可以查找 **99 个设计变量**，试用 **55 个交互示例**，再到 **7 个 Playground 模板**中查看它们如何组成完整的业务页面。

模板使用本地示例数据。你可以在新对话中选择模型、展开数据库查看数据表、切换资源视图，或在 OA 中发起模拟审批，无需连接业务后端。

## 以 100% 为目标，如何还原 UI

1. **从原项目提取设计变量**。Workbench 与 Studio 共用的 31 个基础语义色保留原名和浅色、深色两套值。排版、圆角、间距和动效也统一维护在 [tokens.ts](./src/tokens.ts) 中。
2. **按用途映射组件样式**。在 [ui-sdk.css](./src/ui-sdk.css) 中，UI SDK 的 `--ink` 对应正文色 `--foreground`，`--surface-1` 对应卡片背景 `--card`。SDK 用 `--muted` 表示次要文字，因此映射到 `--muted-foreground`，避免把背景色当成文字色。
3. **用实际尺寸校准布局**。例如 Aos Work 的侧栏宽 256 px，双列任务区宽 848 px，卡片间距 12 px，输入区宽 752 px。Library 的标签栏高 44 px，表头和数据行均高 40 px。
4. **对照同一页面状态逐项复查**。固定桌面视口、主题和侧栏状态，先比较区域边界，再检查图标、文字截断、焦点、选中和禁用状态。例如，Aos Work 输入区只保留外层边框，避免文本域与容器各画一层边框。

## PC 端 UI 还原对照

四组截图均使用 **1629 × 773** 的桌面视口和浅色主题。左图为原站，右图为 [Playground](http://localhost:5173/playground) 实现，点击可查看原图。

| 页面 | 原站 | Playground |
| --- | --- | --- |
| **Aos Work**<br>新对话<br>[原站](https://dev.workbench.aos.work/chat) · [本地](http://localhost:5173/playground/aos-work) | [![Aos Work 原站的推荐任务与输入框](./docs/images/aos-work-original.jpg)](./docs/images/aos-work-original.jpg) | [![Aos Work 模板的推荐任务与输入框](./docs/images/aos-work-playground.jpg)](./docs/images/aos-work-playground.jpg) |
| **Base**<br>多维表格<br>[原站](https://studio.dev.workbench.aos.work/basilos/studio/multi-dim-table) · [本地](http://localhost:5173/playground/base) | [![Base 原站的数据库列表](./docs/images/base-original.jpg)](./docs/images/base-original.jpg) | [![Base 模板的数据库列表](./docs/images/base-playground.jpg)](./docs/images/base-playground.jpg) |
| **Library**<br>企业资源<br>[原站](https://studio.dev.workbench.aos.work/basilos/asset/manage/p/%E4%BC%81%E4%B8%9A%E8%B5%84%E6%BA%90?nodeId=2113595702918647808&nodeType=folder&spaceType=TEAM) · [本地](http://localhost:5173/playground/library) | [![Library 原站的企业资源目录与文件列表](./docs/images/library-original.jpg)](./docs/images/library-original.jpg) | [![Library 模板的企业资源目录与文件列表](./docs/images/library-playground.jpg)](./docs/images/library-playground.jpg) |
| **OA**<br>审批工作台<br>[原站](https://oa.dev.workbench.aos.work/) · [本地](http://localhost:5173/playground/oa) | [![OA 原站展开侧栏的待我审批视图](./docs/images/oa-original.jpg)](./docs/images/oa-original.jpg) | [![OA 模板展开侧栏的待我审批视图](./docs/images/oa-playground.jpg)](./docs/images/oa-playground.jpg) |

**对照结果**

- **Aos Work** 的双列推荐卡片和底部输入框位置一致，模型图标与历史会话数量有差异
- **Base** 的工具栏、表头和行高接近，原站比模板多一行数据库记录
- **Library** 的目录树、路径栏和列表布局接近，文件夹名称与部分业务列不同。打开本地模板后，选择「团队空间 → Root → 企业资源」可复现截图中的目录
- **OA** 两侧均展开导航并选中「待我审批」。模板将筛选器放到单独一行，简化了管理菜单和空状态

<details>
<summary>查看 Playground 全部模板</summary>

![Playground 模板目录](./docs/images/playground.jpg)

</details>

## Design Tokens · 设计变量

[打开设计变量页](http://localhost:5173/tokens) 后，可按用途筛选 12 组变量，切换浅色和深色预览，点击变量名复制 CSS 引用。变量来源和选值依据见 [设计规范](./DESIGIN.md)。

![Design Tokens 分类、颜色预览和 CSS 变量值](./docs/images/design-tokens.jpg)

## Components · 组件预览

[组件预览页](http://localhost:5173/components) 支持中英文搜索。输入「对话框」或「Dialog」即可找到并操作 [Dialog 示例](http://localhost:5173/components/dialog)。每张卡片右下角都可以打开对应的 UI SDK 文档。

![组件预览中的按钮、开关、评分、头像、滑块和分段控件](./docs/images/components.jpg)

## 本地运行

```sh
pnpm install
pnpm dev
```

本地链接使用 Vite 默认端口 `5173`。如端口已被占用，请使用终端输出的地址。原站链接需要相应的访问权限。

修改 [设计变量](./src/tokens.ts) 后，使用 Node.js 22.18+ 或 24+ 运行 `node scripts/sync-tokens.mjs`，同步生成 [tokens.css](./src/tokens.css) 和设计规范中的表格。只检查一致性时运行 `node scripts/sync-tokens.mjs --check`。
