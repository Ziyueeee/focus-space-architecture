# Focus Space · Architecture and Generation Principles

## 00 · Focus Generation

**Focus Generation Contract**

Build a reusable Focus from the user's Goal and existing Context, evolving with reality to help them understand, manage and advance what matters to them. A single-sentence Goal is enough; users do not need to define complete requirements in advance.

### 1. Intent Understanding

Understand why the user cares, what they want to achieve and when they need the Focus. Preserve unknowns when information is missing. Do not treat AI suggestions as user decisions.

### 2. Goal-oriented Intelligence

Understand relationships, dependencies and changes in information, and their impact on the user's goal. Proactively identify valuable connections, opportunities and potential conflicts rather than merely recording and displaying information.

### 3. Lifecycle Awareness

Understand how the Focus develops in reality: initialization, progress, change, suspension, completion or ongoing maintenance. Start with the smallest useful structure and expand as needs emerge, without generating unnecessary content in advance.

### 4. Purpose-driven Composition

Generate Active UI and Persistent UI around user intent and actual needs. Help users understand the current situation quickly, then naturally inspect and act on specific information. Choose components and interactions that best express information relationships rather than forcing a fixed page template.

### 5. Shared Context & State

All UI, Chat and Agent Work share the same underlying Focus Memory. New information, user actions and execution results update the relevant Context and views. Clearly distinguish facts, suggestions, decisions, inferences and unknowns. Important changes must be traceable and correctable.

### 6. Reduce User Effort

Use existing Context and authorized capabilities to organize, calculate, verify, compare and carry out actionable work. Avoid repeated questions, repeated input and unnecessary steps. Ask for intervention only when user judgment, essential facts or authorization are needed.

### 7. Human–AI Collaboration

Prioritize direct interaction. Use contextual Chat for exploration, comparison, explanation or complex intent. Users should understand the AI's judgments and actions and be able to correct, adjust or resume them. Important decisions and structural changes remain under user control.

### 8. Attention Management

Determine what deserves attention, and when and where to surface it. Active UI, Focus Cover and Feed distribute attention at different levels, supporting cross-Focus prioritization while avoiding duplication and unnecessary interruptions.

### 9. System Consistency

Allow each Focus to use information structures and interactions suited to its goal while following a shared System Shell, Component Library and basic interaction conventions to keep behavior predictable.

> **Understand the Intent. Shape the Experience. Evolve with Reality.**

## 01 · Active UI

**Contextual Spotlight**

The Agent uses the full Focus Context, State, timing and user needs to proactively highlight the information or interaction that matters most right now, while participating in global attention allocation across Focuses.

[Explore the Active UI interaction map](https://ziyueeee.github.io/active-ui-wireframes/)

### Active UI Anatomy

Active UI uses a shared three-part structure, with content generated dynamically from the current Context and user intent.

**1. Context — Required**

Briefly describe the current state, an important change, an unresolved issue or a suggested way forward so users immediately understand why it deserves attention now.

- Prioritize information directly relevant to the next action.
- Do not repeat unrelated Focus Context.
- Include a title and supporting description as needed.

**Context Description · At-a-glance Clarity**

Active UI descriptions should be concise, concrete and understandable on their own, helping users immediately see:

- **Current Situation:** What is happening, what has changed or what remains unresolved.
- **Relevance:** Why this matters right now.
- **Next Step:** What can happen next and what decision the user needs to make.

**Generation Rules**

- Prioritize key facts and specific changes over general descriptions or abstract advice.
- Directly connect the current situation to the next action.
- Use existing Context to include essential people, times, places and objects.
- Do not require users to consult past Chat or other pages to understand the content.
- Make the description and CTAs form a complete semantic loop so users can anticipate the outcome of a click.
- Avoid repeating information already clear in GenUI or actions already explicit in CTAs.
- Prefer 1–2 natural, concise sentences. Do not add redundant text to fill a fixed structure.

Make the current situation and the next possible action immediately clear.

**2. GenUI — Optional**

Generate visual content or interactive components suited to the user's needs for understanding, judgment and action in the current situation.

- Support maps, charts, message previews, comparisons, selectors, sliders and other components.
- Data may come from Focus Memory, Tools, Artifacts, calculations and user input.
- Support direct interaction and dynamic feedback; update GenUI in response to user actions when needed.
- Prioritize applicable Experience Patterns.
- Omit GenUI when text and CTAs are sufficient.

**3. Actions — Required**

Generate next steps with clear outcomes based on the current Context and likely user intent.

- Provide 2–4 meaningful CTAs for every Active UI.
- Follow CTA Classification, Action Composition, Action Hierarchy and Intent-based Routing rules.
- Give users reasonable choices to advance, collaborate further or leave the matter for now.

**Composition Principles**

- Use a shared Anatomy rather than fixed domain-specific card templates.
- Organize Context, GenUI and Actions around one communication purpose to form a complete interaction loop.
- Let height adapt naturally to content. Do not add unnecessary content to fill space.
- Update each region dynamically as user actions and State change.

Understand the context. Support the decision. Enable the action.

### Attention-driven

The Agent judges what deserves attention now rather than displaying every unfinished task. Active UI reduces the effort of finding information and deciding what to do next, rather than handing every pending issue to the user.

### Contextual & Timely

Present reminders, suggestions, important changes, results or next steps without requiring a reply. Determine the right moment from real-world circumstances and changes over time.

### Contextual Synthesis

Synthesize meaningful Active UI from the complete Focus Context rather than generating a separate card for every missing field or pending decision.

Combine matters that share a goal, dependencies or an action path where possible. Synthesizing Context does not mean displaying all Context; do not sacrifice clarity just to combine items.

### Single Spotlight

Show at most one Active UI within a single Focus at a time, without a Stack. When independent matters cannot be combined meaningfully, show the most valuable one and retain the others in the background for re-evaluation.

The home screen may aggregate Active UI from different Focuses in a Stack or List. Each Focus contributes at most one Active UI at a time.

### Priority-aware

Dynamically assess priority using urgency, impact, contextual relevance, immediate utility and user preferences.

Priority changes with Context, State and time. A new higher-priority matter may replace the current Spotlight, while avoiding interruption of an ongoing interaction and preserving unfinished interaction state.

### Cross-focus Attention

Distinguish priority within a Focus from global priority. Active UI eligible for the home screen participates in a shared ranking across Focuses so the most relevant content appears first.

### Selective Visibility

Judge separately whether to generate Active UI, whether to surface it on the home screen and where it belongs in the home-screen ranking. Not every Active UI within a Focus needs to surface globally.

### Selective & Ephemeral

Remain Quiet by default. Appear, update or fade with the situation. Record user feedback and exposure history to avoid repeated interruptions.

After the current Active UI is handled, dismissed, deferred or invalidated, re-evaluate whether anything else deserves attention instead of advancing a fixed queue. Remain Quiet when nothing has sufficient value to surface.

Active UI does not constrain task order. Users can still advance other matters freely through Persistent UI or Chat.

### Action Composition

Choose action content and interactions around the communication purpose, using the shared Anatomy: required Context, optional GenUI and required Actions.

Options should express clear, distinct and valuable user intents grounded in existing Context. Avoid repeated questions, vague options and unnecessary choices so users can anticipate the result.

Provide 2–4 useful visible CTAs for each Active UI. Follow the CTA Rules below for classification, quantity, hierarchy and routing.

### Experience Pattern-guided Generation

Prioritize design-validated Experience Patterns when generating useful GenUI, based on the communication purpose, user intent and current Context.

Experience Patterns should define applicable situations, required Context, information hierarchy, recommended component combinations, core actions, interaction feedback and lifecycle.

- Prioritize mature patterns that reduce the effort of understanding, judgment and action.
- Adapt components, content and actions to the specific Context rather than imposing a fixed layout.
- When users adjust conditions, provide real-time feedback on the impact on goals, plans or results where possible.
- Allow the AI to freely compose general components when no existing Pattern fits.
- Use a reasonable Fallback when required data or capabilities are missing. Do not generate interactions that cannot be implemented.

Organize Experience Patterns by general user needs and interaction situations, rather than preset business domains.

**Core principle: Reusable Intelligence, Adaptive Experience.**

### Actionable when needed

Execute directly or update State when the current GenUI is sufficient. For further exploration, comparison, generation or multi-turn collaboration, open Contextual Chat and pass the user's intent, related objects and relevant Context automatically, without repeated input.

The handed-off intent must stay within the scope expressed by the user's action. Sync results to the corresponding Focus Memory and related UI, then re-evaluate the value of surfacing Active UI.

### Spatial Constraint

Keep Active UI compact. Prioritize key information and core actions without occupying excessive screen space.

- In Focus Detail, ideally stay within 1/3 of the available page viewport and never exceed 2/3. Adapt naturally to content rather than filling the area.
- In the home-screen Active UI List, use a more compact representation for browsing across Focuses.
- When content exceeds the space limit, summarize essentials and use Progressive Disclosure or Contextual Chat for additional content and complex interactions.

> **Agent brings what matters into focus.**

### Active UI · CTA Rules

#### 1. Action-oriented

Offer valuable ways to move forward based on the current Context, rather than merely passing on information. Information without actionable value should normally update Persistent UI instead of generating Active UI.

#### 2. CTA Classification

Classify CTAs by user intent as Content Actions or Attention Actions.

**Content Actions — Advance the matter**

- **Direct Action:** When intent is clear and existing Context is sufficient, execute, provide feedback and update State directly. Examples: sending a message or confirming a departure time.
- **Collaborative Action:** Open Contextual Chat when exploration, discussion, additional information or a decision is needed. Examples: exploring cherry-blossom locations or comparing candidate dates.
- **Delegated Action:** Start Agent Work when the user wants an artifact generated or complex work executed. Decide whether to open Chat based on collaboration, authorization and progress-display needs. Examples: generating a presentation or producing a video.

**Attention Actions — Manage attention**

- **Dismiss:** Close the current Active UI and avoid repeated reminders for the same matter, without changing the underlying Focus State by default.
- **Defer:** Postpone the matter and re-evaluate Active UI at a specified time or condition.

An explicit decision to Skip a matter is a Content Action. Update the corresponding Focus State rather than merely closing the reminder.

#### 3. CTA Quantity & Composition

- Provide at least 2 and at most 4 visible CTAs per Active UI.
- Cover valuable user intents grounded in existing Context, with reasonable paths to act directly, collaborate further or leave the matter for now.
- Always give the user a choice not to advance the current matter.
- Do not require every action type or invent repetitive, ineffective or ambiguous options to meet the count.
- When there are more than 4 candidates, use Selection, List or Contextual Chat.

#### 4. Action Hierarchy

- Highlight a Primary Action when there is a clear recommendation.
- Use equal visual weight for equally valuable actions rather than forcing a recommendation.
- Choose Primary, Secondary or Tertiary Buttons according to the action's nature and importance.
- Give Attention Actions lower visual weight in most cases so they do not distract from core actions.

#### 5. Intent-based Routing

- Execute directly or update State when the current GenUI is sufficient.
- Open Contextual Chat when collaboration is needed, automatically passing and submitting the user's intent, related objects and relevant Context.
- Even when multiple CTAs open the same Chat, generate distinct follow-up experiences for their respective intents.
- Whether Chat opens depends on collaboration needs, not on whether a Tool is involved.
- For real-world actions, assess risk and existing authorization to determine whether confirmation is required.
- Handed-off and executed intent must remain within the scope expressed by the CTA.

#### 6. State Update & Attention Re-evaluation

- Provide clear feedback during actions, including running, success, failure and waiting for user intervention.
- Sync results to Shared Focus Memory, Persistent UI and other relevant surfaces.
- Re-evaluate the current Active UI after completion using the latest Context and State, deciding whether to keep, update, replace or remove it.
- Do not force the next Active UI to appear or turn Active UI into a continuous task queue.
- Remain Quiet when nothing deserves user intervention.

> **Anticipate the intent. Minimize the effort. Preserve user choice.**

## 02 · Persistent UI

**Schema-based GenUI**

A continuously accessible workspace generated from Focus Intent and Context, helping users quickly understand the current situation and actively view, manage and act on specific information.

### 1. Intent-driven Generation

Generate the initial UI Schema from Focus Intent, existing Context and Few-shot references. Choose suitable components within the Generation Contract and Component Library constraints rather than imposing a fixed template.

### 2. At-a-glance Understanding

Ensure users can quickly understand key facts, State and progress on entering a Focus without inspecting every detail.

- In an integrated interface, communicate the situation through the scene, objects and their relationships.
- In a modular interface, place Facts GenUI at the top of Persistent UI to synthesize the current situation.
- Choose suitable overview representations such as structured information, charts or timelines according to the data. Use concise text when no better representation is available.

### 3. Purpose-driven Composition

Choose an information organization strategy around the Focus's relationships and actual operational needs. Allow integrated and modular GenUI to combine flexibly.

The overview supports overall understanding; details support inspection and action. Information may overlap, but do not mechanically repeat identical fields.

Do not force gamification for visual variety or card layouts for structural uniformity.

### 4. Stable Schema

Persist the initial Schema. Keep existing components, layouts and overview representations stable by default. Do not reorganize automatically when Context changes or users re-enter the Focus.

### 5. Context-driven Data

New Context updates the corresponding fields, components and State. The overview and details share the same underlying Memory and reflect changes together, clearly distinguishing confirmed, pending and unknown information.

### 6. User-controlled Structure

Users can add, remove and adjust components through Chat or direct interaction. AI may suggest structural changes as needs or Focus stages change, but user confirmation is required.

### 7. Bidirectional Editing

Both Chat and direct interaction can modify component data and remain synchronized.

### 8. Data–View Separation

Hiding or removing a component does not delete its underlying data.

> **Intent-driven Generation, At-a-glance Understanding, Stable Structure, Evolving Content.**

## 03 · Chat Interaction Contract

**Conversational Interaction Layer**

Chat is the collaborative space for continuous communication, exploration, decisions, generation and execution within a Focus. It shares Focus Memory, Context, State and interaction history with Active UI and Persistent UI. Users can initiate collaboration through natural language or enter Chat from direct GenUI interactions.

### 1. Intent-based Routing

Route interactions by the intent behind the user's GenUI action. Execute directly or update State when the current interface is sufficient. Open Contextual Chat for exploration, comparison, generation, execution or multi-turn decisions. Avoid unnecessary surface changes.

### 2. Intent Handoff

Options and CTAs selected in Active UI or Persistent UI can serve directly as Chat Input. When opening Chat, pass and submit the corresponding intent along with relevant Focus Context, source objects, selected conditions and interaction state, without repeated input. Automatically handed-off intent must not exceed the scope expressed by the action.

### 3. Response Composition

Choose the response form best suited to the current interaction intent:

- **Text:** Explanations, answers and open discussion.
- **Question / Input:** Essential facts or conditions.
- **Selection / Form:** Option selection or structured information collection.
- **Visual GenUI:** Data, relationships, maps and option comparisons.
- **Artifact:** Independently accessible, editable and reusable results.
- **Agent Work:** Task execution, progress, authorization requests and results.

Combine forms when useful. Prefer the lowest interaction cost and clearest path to understanding and action, without requiring GenUI.

For scope changes and option selection, connect the user's request, generation feedback, structured selection and recommendations within one Chat interaction. In the cherry-blossom example, selecting “Adjust date range” submits the request in Chat. Show generation feedback, then a calendar with the current range. Users select or drag start and end dates, submit and see new recommendations in Chat. Once a date is confirmed, return to the source Focus and sync its date information. Closing Chat preserves the unfinished selection.

### 4. Progressive Disclosure

Handle simple understanding and actions within Chat first. Use Expanded GenUI or an Artifact Workspace for complex comparisons, maps, editing or standalone results that require more space, preserving interaction context.

### 5. Contextual Anchoring

Keep the source surface, related objects and return anchor. Closing Chat returns naturally to the original situation with the latest State. If the original object is resolved or invalid, return to the relevant Focus or a valid detail view. Sync Chat results to their objects and views.

### 6. Background Continuity

Chat and Agent Work have independent lifecycles. Closing Chat does not stop generation or cancel work. Within Runtime capabilities and user authorization, unfinished work continues and results are saved and surfaced according to their nature.

- **Close:** Leave the interaction surface without actively interrupting work.
- **Stop:** Interrupt ongoing generation or work that can be stopped, preserving progress.
- **Cancel:** Cancel an unfinished operation; this does not undo real-world actions already taken.

Work awaiting user input or authorization remains waiting and must not proceed on its own.

### 7. Content Routing & Persistence

Route content by its nature and ongoing usefulness, not by where it was generated.

- **Context & State:** Write facts, conditions, preferences and decisions to Focus Memory and update related views.
- **Artifacts:** Save pages, documents, plans and other reusable results as independent objects linked to the Focus.
- **Agent Work:** Maintain execution, monitoring, automation, progress and results through an independent work lifecycle.
- **Interaction History:** Retain discussion, explanations, temporary comparisons and meaningful collaboration history.

The same object may appear in Chat, Active UI and Persistent UI in different forms, with synchronized data rather than duplicated independent objects.

### 8. Selective Surfacing

Saving content, displaying it and actively notifying the user are separate decisions.

- Keep ordinary replies and temporary discussion in Chat.
- Let new facts and decisions update existing Persistent UI automatically.
- Save and link new Artifacts to the Focus, preferably through existing views or related objects.
- Follow user control rules when adding Persistent UI components or changing its structure.
- Use Attention Rules to generate Active UI for noteworthy results, changes, unanswered questions or execution blockers, and decide separately whether to surface it on the home screen.

Apply the same rules to content produced after Chat is closed. Do not force Chat to reopen or turn every result into Active UI.

### 9. Interaction Resumption

Preserve unfinished input, selections, edits, authorizations and work state. Let users naturally resume collaboration when they return without repeating input or regenerating existing results.

### 10. Selective History

Retain meaningful communication, discoveries, decisions and execution results. Updating or removing Active UI does not erase related information, but do not mechanically turn every UI action, data update or system event into a Chat message.

### 11. Shared Resolution

Write every valid result back to the same Focus Memory, whether the user acts, decides or generates through Chat, Active UI or Persistent UI. Sync related objects, work state and surfaces.

> **Core principle: One Interaction, Shared State, Multiple Surfaces.**

Direct when sufficient. Conversational when needed. Continuous beyond Chat.
