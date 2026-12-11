# Focus Space

可交互的 Focus Space 架构与生成原则 demo。

版本：**v011 · 2026-12-11**

发布约定：仅在用户明确要求上线时提交并推送；本地编辑不自动发布。

## CTA 交互

线框及示例增加 CTA；新增 Active UI · CTA Rules 六条。示例支持完成、关闭、暂缓和带 Context 的协作，清单与工作为本地模拟。后续修改仍需用户明确要求后再发布。

SDK 版本、样式作用范围和重建方式见 [vendor/README.md](vendor/README.md)。设计结构参考：[Alert with Action Buttons](https://21st.dev/@sean0205/components/alert-with-action-buttons)，保留当前项目视觉。

## 修改原则

[查看原则文档](PRINCIPLES.md) · [直接编辑](https://github.com/Ziyueeee/focus-space-architecture/edit/main/PRINCIPLES.md)

`PRINCIPLES.md` 是界面原则的唯一内容来源。提交到 `main` 后 GitHub Pages 自动发布，刷新 demo 即可读取最新内容；无需改 JavaScript。格式说明在文档末尾。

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
