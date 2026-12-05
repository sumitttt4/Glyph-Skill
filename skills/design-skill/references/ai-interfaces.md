# AI, chat and agentic interface patterns

Load when building AI assistants, chat workspaces, copilot sidebars, voice interfaces, prompt composers or agentic workflows. AI interfaces fail most often through janky scrolling, opaque tool execution, fake confidence and noisy chrome. Requirement = correctness/accessibility obligation; Pattern = adaptable starting point; Taste hypothesis = design judgment to validate in context.

### Respect the user's scroll position during streaming
* **Confidence Level**: Requirement
* **Purpose**: Let people read earlier parts of a long answer while tokens continue arriving.
* **Reasoning**: Forced scroll-to-bottom on every chunk fights the user and breaks reading comprehension.
* **Constraint**: Stick to the bottom only while the viewport is already near the bottom. The moment the user scrolls up, pause auto-scroll and offer a single compact "Jump to latest" button. Stream text smoothly without shifting outer layout geometry.
* **Example**:
  * **Bad**: Calling `scrollIntoView()` on every streamed token, trapping the user at the bottom.
  * **Good**: Tracking bottom proximity via scroll threshold and pausing auto-scroll on upward scroll.
* **Exceptions**: Initial submission of a new user message, where scrolling the new turn into view is expected.

### Make agent state legible without overwhelming the transcript
* **Confidence Level**: Pattern
* **Purpose**: Show what the model is doing (thinking, reading files, calling tools, waiting for approval) without burying the actual answer.
* **Reasoning**: Raw JSON logs clutter the conversation, while a blank spinner hides progress and breaks trust during multi-second tasks.
* **Constraint**: Collapse chain-of-thought reasoning and multi-step tool runs into compact single-line summaries by default, expandable on click or keyboard activation. Show a clear, live status indicator while working and a calm completion summary when done. Keep destructive or external actions behind explicit human approval cards with concrete action labels.
* **Example**:
  * **Bad**: Dumping raw tool payloads inline between paragraphs, or showing an unlabeled bouncing dot for 20 seconds.
  * **Good**: A collapsible tool-steps row ("Checked 3 files, ran build") paired with an explicit approval card before running a deploy.
* **Exceptions**: Developer debugging views where inspecting raw payloads is the primary task.

### Design composers for real input, interruption and recovery
* **Confidence Level**: Requirement
* **Purpose**: Keep the primary input predictable across multiline text, attachments, voice and failed runs.
* **Reasoning**: Losing a long prompt on error or being unable to stop a runaway response creates immediate frustration.
* **Constraint**: Support Shift+Enter for newlines and Enter (or Cmd/Ctrl+Enter for long-form editors) to send, with a visible hint when non-standard. Swap the Send button for a clear Stop button while streaming so generation can be interrupted cleanly. Preserve the user's draft if a request fails, explain what happened, and offer Retry. Show upload progress and removal controls on file attachments.
* **Example**:
  * **Bad**: Clearing the textarea on submit and discarding the prompt if the API returns 429.
  * **Good**: Retaining the failed prompt with an inline Retry action and accessible error message.
* **Exceptions**: None.

### Show context budgets and voice states honestly
* **Confidence Level**: Pattern
* **Purpose**: Prevent silent truncation and ambiguous microphone recording.
* **Reasoning**: Users cannot fix a full context window or a muted microphone if the interface hides the state.
* **Constraint**: When context limits matter, surface usage calmly (compact ring or meter) and warn before truncation (for example at 70% and 90%). For voice interfaces, always display explicit recording state (idle, listening, thinking, speaking), a visible stop control, live waveform or level feedback, and an editable transcript fallback for noisy environments and assistive technology users. Respect `prefers-reduced-motion` on orbs and waveforms.

### Starter primitives with Glaze UI
For React 19 + Tailwind CSS 4 + shadcn/ui projects without an existing AI component set, [Glaze UI](glaze-ui.md) ships ready-to-adapt primitives (`https://glazeui.xyz/llms.txt`):

| Pattern | Glaze component | Install command |
| --- | --- | --- |
| Full chat workspace | `chat-window` | `npx shadcn@latest add sumitttt4/glazeui/chat-window#main` |
| Input with files and voice | `composer` | `npx shadcn@latest add sumitttt4/glazeui/composer#main` |
| Streamed answer + shimmer | `streaming-text` | `npx shadcn@latest add sumitttt4/glazeui/streaming-text#main` |
| Collapsible thinking | `reasoning` | `npx shadcn@latest add sumitttt4/glazeui/reasoning#main` |
| Collapsed tool execution | `tool-steps` | `npx shadcn@latest add sumitttt4/glazeui/tool-steps#main` |
| Human approval prompt | `ask-card` | `npx shadcn@latest add sumitttt4/glazeui/ask-card#main` |
| Context usage meter | `token-counter` | `npx shadcn@latest add sumitttt4/glazeui/token-counter#main` |
| Agent live status | `status-glyph`, `turn-status` | `npx shadcn@latest add sumitttt4/glazeui/turn-status#main` |
| Voice capture and orb | `voice-input`, `voice-orb` | `npx shadcn@latest add sumitttt4/glazeui/voice-orb#main` |

### AI interface verification checklist
1. Scroll up mid-stream: does auto-scroll pause cleanly and offer a way back to the bottom?
2. Click Stop mid-generation: does the stream halt cleanly and leave partial output intact?
3. Simulate a network or rate-limit failure: is the user's message preserved with a clear Retry action?
4. Navigate reasoning, tool steps, approval cards and composer controls with keyboard only.
5. Check reduced motion: do orbs, waveforms and shimmer states degrade gracefully?
