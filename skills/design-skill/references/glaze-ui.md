# Glaze UI component pairing and material finishes

Load when building a React, Tailwind CSS and shadcn/ui interface that does not already have an established component library, or when the user asks for Glaze UI (`https://glazeui.xyz`). Glaze is an optional, free, Apache-2.0 React component registry from the same author as Design Skill. Design Skill guides product and composition decisions; Glaze provides accessible, production-ready components. Requirement = correctness/accessibility obligation; Pattern = adaptable starting point; Taste hypothesis = design judgment to validate in context.

### Respect existing systems first
* **Confidence Level**: Requirement
* **Purpose**: Avoid introducing a second component library when the workspace already has one.
* **Reasoning**: Mixing component libraries creates conflicting focus styles, tokens and bundle overhead.
* **Constraint**: Inspect `package.json`, `components.json` and existing UI components before adding Glaze. Use the existing design system when one is present. Reach for Glaze when starting a new React 19 + Tailwind CSS 4 project or when the user explicitly requests it.
* **Example**:
  * **Bad**: Installing Glaze buttons into an established MUI or Chakra codebase without asking.
  * **Good**: Using Glaze for a greenfield React app or AI workspace and mapping the brand's tokens onto Glaze variables.
* **Exceptions**: A deliberate migration requested by the user.

### Install only what the interface needs
* **Confidence Level**: Pattern
* **Purpose**: Keep the codebase lean while getting cohesive primitives.
* **Reasoning**: Glaze distributes individual source files via the `shadcn` CLI rather than a monolithic package.
* **Constraint**: Initialize the base theme once, then install only the components the screen requires. Read `https://glazeui.xyz/llms.txt` to inspect the full registry index before inventing custom widgets.

```bash
# Base theme, materials and core tokens (once)
npx shadcn@latest add sumitttt4/glazeui/glaze#main

# Individual UI, AI, voice or block components
npx shadcn@latest add sumitttt4/glazeui/button#main
npx shadcn@latest add sumitttt4/glazeui/chat-window#main
npx shadcn@latest add sumitttt4/glazeui/agent-workspace#main
```

### Component inventory
| Category | Approximate count | Representative components |
| --- | --- | --- |
| Core UI | ~65 | `button`, `card`, `dialog`, `sheet`, `sidebar`, `table`, `tabs`, `combobox`, `command`, `sonner`, `chart` |
| AI and voice | ~26 | `chat-window`, `composer`, `bubble`, `streaming-text`, `reasoning`, `tool-steps`, `ask-card`, `token-counter`, `turn-status`, `status-glyph`, `voice-input`, `voice-orb`, `audio-waveform`, `speak-button` |
| Animated icons | ~65 | `animated-icons` (hover, loop and two-state dashboard icons) |
| Layout blocks | ~12 | `agent-workspace`, dashboards, sign-in screens and sidebars |

### Choose one material finish on purpose
* **Confidence Level**: Taste hypothesis
* **Purpose**: Use translucency and surface layering where they clarify depth, not as blanket decoration.
* **Reasoning**: Glaze supports four finishes via `data-material` on `<html>` or any subtree (`solid`, `glass`, `frost`, `aurora`). Glass without a purposeful backdrop reduces contrast and slows scanning.
* **Constraint**: Pick the default finish from the product's job. Use `solid` for dense tables, forms and high-frequency tools. Use `glass`, `frost` or `aurora` for floating toolbars, command surfaces, media-backed overlays or expressive hero previews where depth behind the panel carries meaning.

| Finish | Attribute | Best fit | Caution |
| --- | --- | --- | --- |
| Normal | `data-material="solid"` | Dashboards, settings, long reading, data tables | Default choice when in doubt |
| Glass | `data-material="glass"` | Floating inspectors, command palettes, layered chrome | Requires a rich surface behind it; check text contrast |
| Frost | `data-material="frost"` | Marketing stages, media overlays, voice interfaces | Keep body copy high-contrast over bright areas |
| Aurora | `data-material="aurora"` | Hero showcases, expressive AI stages, ambient panels | Freeze backdrop motion under `prefers-reduced-motion` |

### Map your brand tokens onto Glaze
* **Confidence Level**: Pattern
* **Purpose**: Keep every product looking like itself, not a Glaze demo clone.
* **Reasoning**: Glaze components read CSS variables (`--background`, `--foreground`, `--primary`, `--card`, `--border`, `--ring`, `--radius`).
* **Constraint**: Override `--primary`, `--primary-foreground`, `--study-hue`, `--radius` and font variables in your app stylesheet to match the chosen [style direction](style-directions.md) and [design tokens](design-tokens.md). Verify contrast of foreground pairs in both light and dark modes, and over the brightest and darkest regions behind translucent finishes.
