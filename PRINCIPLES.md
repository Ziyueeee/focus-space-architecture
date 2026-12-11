# Focus Space · 架构与生成原则

[打开 Demo](https://ziyueeee.github.io/focus-space-architecture/) · [编辑此文档](https://github.com/Ziyueeee/focus-space-architecture/edit/main/PRINCIPLES.md)

## 00 · Focus Generation

**Focus Generation Contract**

基于用户的 Goal 和已有 Context，建立一个可持续使用、随现实变化演进的 Focus，帮助用户理解、管理和推进自己关心的事情。输入可以只有一句 Goal，不要求用户预先定义完整需求。

### 1. Intent Understanding

理解用户为什么关注这件事、希望达成什么，以及在什么情境下需要使用 Focus。信息不足时保留未知，不将 AI 建议视为用户决定。

### 2. Goal-oriented Intelligence

理解信息之间的关系、依赖、变化及其对用户目标的影响。主动发现有价值的关联、机会与潜在冲突，而非仅记录和呈现信息。

### 3. Lifecycle Awareness

理解 Focus 在现实中的发展过程，包括初始化、推进、变化、搁置、完成或长期维持。从当前有用的最小结构开始，随实际需求逐步扩展，不提前生成不必要的内容。

### 4. Purpose-driven Composition

根据用户意图和实际使用需求生成 Active UI 与 Persistent UI，确保用户能够快速理解现状，并自然地查看和操作具体信息。选择最适合表达信息关系的组件与交互方式，而非强制套用固定页面模板。

### 5. Shared Context & State

所有 UI、Chat 和 Agent Work 共享底层 Focus Memory。新信息、用户操作及执行结果同步更新相关 Context 和视图。明确区分事实、建议、决定、推断与未知信息，重要变化可追溯、可纠正。

### 6. Reduce User Effort

充分利用已有 Context 和授权能力，主动承担信息整理、推算、核对、比较及可执行的工作。避免重复询问、重复输入和不必要的操作，仅在需要用户判断、补充关键事实或授权时请求介入。

### 7. Human–AI Collaboration

优先支持直接操作；需要探索、比较、解释或表达复杂意图时，通过带上下文的 Chat 协作。用户能够理解 AI 的判断与行动，并随时纠正、调整或接续。重要决定和结构变更由用户控制。

### 8. Attention Management

根据当前情境判断什么值得用户关注，以及何时、何地呈现。Active UI、Focus Cover 和 Feed 承担不同层级的注意力分配，支持跨 Focus 的优先级判断，避免重复呈现与不必要的打扰。

### 9. System Consistency

允许不同 Focus 拥有适合自身目标的信息结构与交互形式，但遵循统一的 System Shell、Component Library 和基础交互规范，保持操作体验的可预测性。

> **Understand the Intent. Shape the Experience. Evolve with Reality.**

## 01 · Active UI

**Contextual Spotlight**

由 Agent 基于完整的 Focus Context、State、时机及用户需求，主动突出此刻最值得用户关注的信息或交互，并参与跨 Focus 的全局注意力分配。

[查看 Active UI 交互图谱](https://ziyueeee.github.io/active-ui-wireframes/)

### Attention-driven

由 Agent 判断当前最值得用户关注的内容，而非展示所有未完成事项。Active UI 的目的是降低用户主动寻找信息和判断下一步行动的成本，而非将所有待处理事项交给用户。

### Contextual & Timely

可呈现提醒、建议、重要变化、成果或下一步行动，不要求用户必须回复。根据现实情境与时间变化判断合适的呈现时机。

### Contextual Synthesis

基于完整 Focus Context 综合生成有意义的 Active UI，而非针对每个缺失字段或待决策事项分别生成卡片。

具有共同目标、依赖关系或操作路径的事项应尽可能整合呈现。综合 Context 不等于展示全部 Context，避免为了合并而牺牲信息清晰度。

### Single Spotlight

单个 Focus 内同时最多呈现一个 Active UI，不采用 Stack 形式。若多个独立事项无法合理整合，则优先呈现当前最值得关注的一项，其余事项在后台保留并等待重新评估。

首页允许来自不同 Focus 的 Active UI 以 Stack / List 形式聚合，单个 Focus 同时最多贡献一个 Active UI。

### Priority-aware

根据紧迫性、影响程度、情境相关性、即时使用价值及用户偏好动态评估优先级。

优先级随 Context、State 和时间变化，而非固定不变。新的高优先级事项可替换当前 Spotlight，但应避免打断用户正在进行的操作，并保留未完成的交互状态。

### Cross-focus Attention

区分 Focus 内部优先级与全局优先级。进入首页的 Active UI 参与跨 Focus 的统一排序，使首页优先呈现用户此刻最值得关注的内容。

### Selective Visibility

分别判断 Active UI 是否应该生成、是否值得在首页呈现，以及在首页的排序位置。并非所有 Focus 内的 Active UI 都需要冒泡到首页。

### Selective & Ephemeral

默认保持 Quiet；根据情境出现、更新或消退。记录用户反馈与历史曝光，避免重复打扰。

当前 Active UI 被处理、关闭、暂缓或失效后，重新评估是否有其他值得呈现的内容，而非自动推进固定队列。没有足够呈现价值的事项时，保持 Quiet。

Active UI 不限制用户的操作顺序，用户仍可通过 Persistent UI 或 Chat 自由推进其他事项。

### Action Composition

根据 Active UI 的沟通目的决定是否需要交互，以及采用何种交互形式。

选项应基于已有 Context，具有明确、不同且有实际价值的用户意图。避免重复询问、模糊选项及不必要的选择，使用户能够预判操作结果。

每个 Active UI 提供 2–4 个有实际价值的可见 CTA，具体分类、数量、层级与路由遵循下方 CTA Rules。

### Experience Pattern-guided Generation

根据 Active UI 的沟通目的、用户意图及当前 Context，优先参考经过设计验证的 Experience Patterns，生成具有实际使用价值的 GenUI。

Experience Patterns 应定义适用情境、所需 Context、信息层级、推荐组件组合、核心操作、交互反馈及生命周期。

- 优先使用能够降低用户理解、判断和操作成本的成熟交互模式。
- 根据具体 Context 调整组件组合、内容及操作，不强制套用固定布局。
- 当用户调整条件时，尽可能实时反馈其对目标、计划或结果的影响。
- 当已有 Pattern 不适用时，允许 AI 使用通用组件自由组合。
- 缺少必要数据或系统能力时，采用合理的 Fallback，不生成无法实现的交互。

Experience Patterns 按通用用户需求与交互情境组织，而非按具体业务领域预设。

**核心原则：Reusable Intelligence, Adaptive Experience.**

### Actionable when needed

当前 GenUI 足以完成操作时，直接执行或更新状态；需要进一步探索、比较、生成或多轮协作时，拉起 Contextual Chat，并自动传递对应的用户意图、关联对象及相关 Context，无需用户重复输入。

自动传递的意图不得超出用户操作所表达的范围。操作结果同步至对应 Focus Memory 和相关 UI，并重新评估 Active UI 的呈现价值。

### Spatial Constraint

Active UI 应保持紧凑，优先呈现关键信息与核心操作，避免过度占用屏幕空间。

- 在 Focus Detail 中，理想高度为页面可用视口的 1/3 以内，最大不得超过 2/3，根据内容自然适配，不强制填满。
- 在首页 Active UI List 中，采用更紧凑的表达形式，以适应跨 Focus 的信息浏览。
- 当内容超出空间限制时，优先提炼关键信息，通过 Progressive Disclosure 或 Contextual Chat 承载更多内容与复杂交互。

> **Agent brings what matters into focus.**

### Active UI · CTA Rules

#### 1. Action-oriented

Active UI 基于当前 Context 为用户提供有价值的推进机会，而非单纯传递信息。不具备有效推进价值的信息，默认更新 Persistent UI，不生成 Active UI。

#### 2. CTA Classification

CTA 根据用户意图分为 Content Actions 和 Attention Actions。

**Content Actions — 推进事项**

- **Direct Action：** 用户意图明确，已有 Context 足以完成操作时，直接执行、反馈结果并更新 State。例如发送消息、确认出发时间。
- **Collaborative Action：** 需要进一步探索、讨论、补充信息或决策时，唤起 Contextual Chat。例如探索赏樱地点、比较候选日期。
- **Delegated Action：** 用户希望 AI 生成成果或执行复杂工作时，启动 Agent Work，根据协作、授权及进展展示需求决定是否唤起 Chat。例如生成 PPT、制作视频。

**Attention Actions — 管理注意力**

- **Dismiss：** 关闭当前 Active UI，避免针对同一事项重复提醒，不默认改变底层 Focus State。
- **Defer：** 暂缓处理当前事项，在指定时间或条件下重新评估并触发 Active UI。

若用户明确决定跳过某个事项（Skip），则属于 Content Action，需要更新对应 Focus State，而非仅关闭提醒。

#### 3. CTA Quantity & Composition

- 每个 Active UI 至少提供 2 个、至多提供 4 个可见 CTA。
- 根据已有 Context 覆盖当前情境下具有实际价值的用户意图，确保用户拥有直接推进、进一步协作或暂不处理的合理入口。
- 用户始终拥有不推进当前事项的选择。
- 不强制同时提供所有 Action 类型，不为满足数量要求生成重复、无效或语义模糊的选项。
- 当候选项超过 4 个时，优先通过 Selection、List 或 Contextual Chat 承载。

#### 4. Action Hierarchy

- 存在明确推荐行动时，突出 Primary Action。
- 多个操作具有同等价值时，采用平等的视觉层级，不强制推荐。
- 根据操作性质和重要程度选择 Primary、Secondary 或 Tertiary Button。
- Attention Actions 通常采用较低的视觉权重，避免干扰核心操作。

#### 5. Intent-based Routing

- 当前 GenUI 足以完成操作时，优先直接执行或更新状态。
- 需要进一步协作时，唤起 Contextual Chat，自动传递并提交对应的用户意图、关联对象及相关 Context。
- 即使多个 CTA 进入相同的 Chat，也应根据各自的 Intent 生成不同的后续体验。
- 是否唤起 Chat 取决于用户的协作需求，而非是否需要调用 Tool。
- 涉及现实世界影响的操作，根据风险及已有授权判断是否需要用户确认。
- 自动传递及执行的意图不得超出 CTA 所表达的范围。

#### 6. State Update & Attention Re-evaluation

- 操作过程中提供明确的交互反馈，包括执行中、成功、失败及等待用户介入等状态。
- 操作结果同步至 Shared Focus Memory、Persistent UI 及其他相关界面。
- 操作完成后，根据最新 Context 和 State 重新评估当前 Active UI，决定保留、更新、替换或消退。
- 不强制唤起下一张 Active UI，避免将 Active UI 演变为连续的任务队列。
- 没有值得用户介入的事项时，保持 Quiet。

> **Anticipate the intent. Minimize the effort. Preserve user choice.**

## 02 · Persistent UI

**Schema-based GenUI**

基于 Focus Intent 和 Context 生成的、持续可访问的工作空间，帮助用户快速理解当前状况，并主动查看、管理和操作具体信息。

### 1. Intent-driven Generation

根据 Focus Intent、已有 Context 和 Few-shot 参考案例生成初始 UI Schema，在 Generation Contract 和 Component Library 的约束下选择合适的组件，不强制套用固定模板。

### 2. At-a-glance Understanding

确保用户进入 Focus 时，无需逐一查看详情即可快速理解当前的关键事实、状态与进展。

- 对于一体式界面，通过整体场景、对象及其关系直接传达当前状况。
- 对于模块式界面，在 Persistent UI 顶部呈现 Facts GenUI，综合概括当前状况。
- 根据数据特点选择合适的概览形式，如结构化信息、图表、时间线等；没有更合适的表达时，以简短文字兜底。

### 3. Purpose-driven Composition

根据 Focus 的信息关系和实际操作需求选择合适的信息组织方式，允许一体式与模块式 GenUI 灵活组合。

概览负责整体理解，详情负责具体信息的查看与操作。允许信息重叠，但不机械重复相同字段。

不为了视觉差异化而强制使用游戏化形式，也不为了统一结构而强制使用卡片式布局。

### 4. Stable Schema

初始 Schema 生成后持久保存，已有组件、布局及概览形式默认保持稳定，不因 Context 更新或用户重新进入 Focus 而自动重组。

### 5. Context-driven Data

新 Context 更新对应字段、组件内容及状态，确保概览与详情共享同一套底层 Memory，并同步反映最新情况，明确区分已确认、待定与未知信息。

### 6. User-controlled Structure

用户可通过 Chat 或直接操作增加、移除、调整组件；AI 可根据需求或 Focus 阶段变化提出结构调整建议，但需用户确认。

### 7. Bidirectional Editing

Chat 和直接操作均可修改组件数据，并保持同步。

### 8. Data–View Separation

隐藏或移除组件不等于删除底层数据。

> **Intent-driven Generation, At-a-glance Understanding, Stable Structure, Evolving Content.**

## 03 · Chat Interaction Contract

**Conversational Interaction Layer**

Chat 是 Focus 中承载连续沟通、探索、决策、生成与执行的协作空间。与 Active UI、Persistent UI 共享底层 Focus Memory、Context、State 和交互历史。用户既可以通过自然语言主动发起协作，也可以通过 GenUI 中的直接操作进入 Chat。

### 1. Intent-based Routing

根据用户在 GenUI 中的操作意图决定交互路径。当前界面足以完成操作时，直接执行或更新状态；需要进一步探索、比较、生成、执行或多轮决策时，拉起 Contextual Chat 继续协作。避免不必要的界面切换。

### 2. Intent Handoff

用户在 Active UI 或 Persistent UI 中点击的选项及 CTA，可直接作为 Chat Input。拉起 Chat 时自动传递并提交对应的用户意图，同时继承相关 Focus Context、来源对象、已选条件及交互状态，无需用户重复输入。自动传递的意图不得超出用户操作所表达的范围。

### 3. Response Composition

根据当前交互意图选择最合适的回复形式：

- **Text**：解释、回答与开放式讨论。
- **Question / Input**：补充关键事实或条件。
- **Selection / Form**：选择方案或收集结构化信息。
- **Visual GenUI**：呈现数据、关系、地图及方案比较。
- **Artifact**：生成可独立访问、编辑和持续使用的成果。
- **Agent Work**：执行任务，呈现工作进展、授权请求及执行结果。

允许多种回复形式组合，优先选择交互成本最低、最有助于用户理解和操作的表达方式，不强制使用 GenUI。

涉及范围调整和方案选择时，可以在同一次 Chat 协作中衔接用户请求、生成反馈、结构化选择和推荐结果。赏樱中，点击「调整时间范围」等同在 Chat 发出请求。助手先显示生成中的反馈，再在回复中给出带当前范围的日历。用户点选或拖动起止日期，提交后继续在 Chat 查看新推荐。确认具体日期后回到来源 Focus，并同步对应的时间信息。关闭 Chat 后可继续此前的选择。

### 4. Progressive Disclosure

优先在 Chat 内完成简单的信息理解与操作。需要更大空间的复杂比较、地图、编辑或独立成果，通过 Expanded GenUI 或 Artifact Workspace 承载，并保留原有交互上下文。

### 5. Contextual Anchoring

Chat 保留来源界面、关联对象及返回锚点。关闭 Chat 后自然返回原有情境，并呈现最新状态；原对象已解决或失效时，返回相关 Focus 或有效详情。Chat 中产生的结果同步至对应对象及视图。

### 6. Background Continuity

Chat 与 Agent Work 拥有独立的生命周期。关闭 Chat 不等于停止生成或取消工作。在 Runtime 支持及用户授权范围内，未完成的工作继续运行，结果按内容性质保存和呈现。

- **Close**：离开当前交互界面，不主动中断工作。
- **Stop**：停止正在进行且可中断的生成或工作，保留已有进展。
- **Cancel**：取消尚未完成的操作，不等于撤销已经发生的现实行为。

等待用户输入或授权的工作保持等待，不擅自继续执行。

### 7. Content Routing & Persistence

根据内容性质及持续使用价值决定其归属，而非根据内容在哪里生成决定。

- **Context & State**：事实、条件、偏好及决定写入 Focus Memory，并更新相关视图。
- **Artifacts**：网页、文档、方案及其他具有持续使用价值的成果，保存为独立对象并关联当前 Focus。
- **Agent Work**：执行任务、监控、自动化及其进展与结果，由独立的工作生命周期维护。
- **Interaction History**：讨论、解释、临时比较及有意义的协作过程保留在交互历史中。

同一个对象可在 Chat、Active UI 和 Persistent UI 中以不同形式呈现，保持数据同步，不重复创建独立对象。

### 8. Selective Surfacing

内容保存、界面呈现与主动提醒是三个独立的判断。

- 普通回复与临时讨论保留在 Chat。
- 新事实与决定自动更新已有 Persistent UI。
- 新生成的 Artifact 保存并关联 Focus，优先通过已有视图或相关对象提供访问入口。
- 新增 Persistent UI 组件或改变界面结构，遵循用户控制原则。
- 值得用户关注的成果、变化、待回答问题或执行阻塞，根据 Attention Rules 生成 Active UI，并判断是否冒泡至首页。

用户关闭 Chat 后产生的新内容，同样遵循上述规则，不强制拉起 Chat，也不自动将所有结果转化为 Active UI。

### 9. Interaction Resumption

保留未完成的输入、选择、编辑、授权及工作状态。用户重新进入 Chat 时能够自然接续此前的协作，无需重复输入或重新生成已有成果。

### 10. Selective History

保留有意义的沟通、发现、决定与执行结果。Active UI 的更新或消退不等于相关信息丢失，但不将所有 UI 操作、数据更新及系统事件机械转化为 Chat 消息。

### 11. Shared Resolution

无论用户通过 Chat、Active UI 还是 Persistent UI 完成操作、决策或生成，所有有效结果均写回同一份 Focus Memory，并同步更新相关对象、工作状态及界面。

> **核心原则：One Interaction, Shared State, Multiple Surfaces.**

Direct when sufficient. Conversational when needed. Continuous beyond Chat.

## 编辑方式

在 GitHub 中点击上方「编辑此文档」，修改后提交到 `main`。GitHub Pages 发布完成后，打开或刷新 Demo，页面与整组复制都会读取最新内容。

可直接修改标题、正文、核心原则和列表，也可以增加、移除或调整三级标题下的规则。保留四组二级标题的编号 `00`、`01`、`02`、`03`；各组开头的加粗行是副标题，结尾引用块是核心原则，引用块后的段落作为结语。Chat 说明独立读取 `03` 分区。

支持普通段落、加粗、斜体、行内代码、链接和一级列表。GitHub 上提交的版本才会更新公开网页；只修改电脑里的文件时，请先提交并推送。
