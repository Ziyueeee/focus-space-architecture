# Focus Space

可交互的 Focus Space 架构与生成原则 demo。

发布版本：**v015 · 2026-12-14**

Agent 交互规范已重组；网页展示已更新 Active UI Anatomy，其他三组讲解沿用原内容。

发布约定：仅在用户明确要求上线时提交并推送；本地编辑不自动发布。

## CTA 交互

线框及示例增加 CTA；新增 Active UI · CTA Rules 六条。示例支持完成、关闭、暂缓和带 Context 的协作，清单与工作为本地模拟。后续修改仍需用户明确要求后再发布。

SDK 版本、样式作用范围和重建方式见 [vendor/README.md](vendor/README.md)。设计结构参考：[Alert with Action Buttons](https://21st.dev/@sean0205/components/alert-with-action-buttons)，保留当前项目视觉。

## 修改原则

[查看原则文档](PRINCIPLES.md) · [直接编辑](https://github.com/Ziyueeee/focus-space-architecture/edit/main/PRINCIPLES.md)

`PRINCIPLES.md` 是面向 Agent 的完整交互规范；网页读取 `presentation.json` 中的 v014 讲解快照。修改规范不自动改变展示内容。以后明确更新网页时再生成展示快照，明确要求上线后才提交并推送。完整说明见规范 F 节。

## 中英文维护

后续默认只修改中文；英文保持既有版本，只有用户明确要求同步英文时才更新。单独要求发布不代表同步翻译。具体约定见 [AGENTS.md](AGENTS.md)。

## v015 · 2026-12-14

- 右上角颜色模式按钮替换为中 / EN 切换，记住语言选择并支持语言链接。
- 原则全文、Anatomy、线框、示例、协作及复制内容支持双语。
- 切换保留当前区域、展开状态和共享数据。

## v014 · 2026-12-12

- 展示 Context 必需、GenUI 可选、Actions 必需的三段结构及 2–4 个 CTA。
- 右侧线框新增 GenUI 显示／隐藏切换，左侧结构图支持查看完整定义。
- Active UI 规则与整组复制同步 Anatomy；其他三组讲解继续沿用原内容。
- 上传最新版 Agent MD，并同步 focus-generation 技能。

## v013 · 2026-12-12

- 新增 A0“原则即 Rules”，明确原则是生成和运行 Focus 时应遵循的行为规范。
- 解释 Rules、Experience Patterns 与 Examples 的关系，保留必须／默认／按需的约束强度。
- 网页仍使用 v011 展示快照，讲解、交互及整组复制保持不变。

## v012 · 2026-12-11

- PRINCIPLES.md 整理为 Agent 规范：范围与优先级、状态语义、决策流程、区域规则及正反例。
- 网页读取独立 presentation.json 快照，展示原则和整组复制与 v011 保持一致。
- 顶部原则文档入口继续打开更新后的 Agent MD。

## v011 · 2026-12-11

- 线框展示 CTA 层级，示例支持完成、带上下文协作、暂缓和关闭提醒。
- 新增六条 CTA Rules，明确 2–4 个 CTA、动作分类、层级、路由与状态同步。
- Active UI 介绍增加交互图谱链接；规则与整组复制同步。
- 接入本地 UI SDK Button/Dialog，协作与清单生成仍为本地模拟。

## v010 · 2026-12-04

- 加入 Contextual Synthesis、Single Spotlight 和 Action Composition，完善优先级替换、重新评估与意图传递。
- 补充 Experience Pattern-guided Generation，包含五条规则及 Reusable Intelligence, Adaptive Experience 核心原则。
- 完整同步 Markdown、页面展示与整组复制。

## v009 · 2026-12-04

- Chat 新增独立 Markdown 分区，完整展示 11 条规则及 18 个列表项。
- 保留核心原则与结语，整组复制覆盖全部内容。
- 保持现有线框、示例及其他三组原则。

## v008 · 2026-11-25

- 新增 PRINCIPLES.md，完整保留三组 25 条原则及子规则。
- 页面和整组复制统一读取 Markdown；Chat 关联随文档同步。
- 顶部新增原则文档入口，支持在 GitHub 直接编辑提交。
- 增加加载与失败重试状态，移除重复的 JS 原则副本。

## v007 · 2026-11-25

- 默认进入线框视图，初始按钮状态同步。
- 保留示例切换与明确指定 `view=example` 的链接。

## v006 · 2026-11-25

- Facts 纳入 Persistent UI，统一线框与定义。
- Focus Generation 9 条原则；Active UI 8 条（含 Spatial Constraint）；Persistent UI 8 条。
- 求婚与装修 3D mock 示例，按案例选择五种模拟情境。
- 00 / 01 / 02 入口、标题整组复制、精简辅助文字。

## 运行

直接打开 GitHub Pages，或在此目录运行 `python3 -m http.server 8806`。

示例数据保存在各自浏览器中；装修模型是模拟示意图。未连接真实 AI 或外部服务。

## 发布

使用 GitHub Pages 从 `main` 根目录发布。每次上线同步页面版本、`release.json` 和此版本说明。代码发布时的文件 SHA-256 记录在 `release.json`；之后直接编辑 Markdown 的内容修订可在 GitHub 文件历史中追溯。

- 补充 Context Description：当前情况、为何关注、下一步；以 1–2 句形成描述与 CTA 的语义闭环。
