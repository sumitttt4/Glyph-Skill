# SVG diagrams and motion

Load when designing interactive architecture diagrams, layered system stacks, flow visualizations, or lightweight animated hero visuals in inline SVG.

Inline SVG beats bloated no-code embeds and heavy canvas bundles for structured product storytelling: it stays crisp at every DPI, adapts cleanly to light and dark CSS custom properties, remains keyboard-accessible, and ships in a few kilobytes.

## 1. When to use interactive SVG

- **Architecture and system stacks**: Show how layers connect (for example, a 3-5 layer isometric stack synced to an interactive accordion or tab list).
- **Data flow and pipeline traces**: Show request paths, ingestion steps, or state transitions with subtle animated `stroke-dashoffset` connectors.
- **Technical marks and blueprint frames**: Hairline grids, node graphs, and product schematics that explain what the software actually does.
- **Skip SVG animation when**: A real interactive product window, live table, or real screenshot explains the product better. Never add decorative floating blobs or generic abstract squiggles.

## 2. Geometry and painter order

- **Fixed `viewBox`, fluid container**: Always set an explicit integer `viewBox` (such as `0 0 460 404`) with `width: 100%; height: auto;` so the diagram scales down to 320px without clipping or horizontal overflow.
- **Painter's order for stacked isometric plates**: Render from bottom layer to top layer so upper plates naturally occlude lower geometry. Place a solid surface mask (`fill="var(--bg)"` or `var(--card)`) beneath each translucent top face so lower strokes do not muddy through.
- **Snap strokes cleanly**: Keep stroke widths restrained (`1px` to `1.6px`), use consistent corner geometry, and leave at least `16px` of breathing room around the outer paths inside the `viewBox` so hover lifts and drop shadows never clip.

## 3. Color and theme integration

- **Bind directly to CSS tokens**: Use `var(--fg)`, `var(--muted)`, `var(--line)`, `var(--card)`, and your single `var(--accent)` inside SVG attributes so light and dark themes switch with zero duplicate SVGs.
- **One accent for focus, neutrals for structure**: Keep inactive nodes and plates in calibrated neutrals (`4%-10%` opacity fills and hairline borders). Reserve the single accent hue for the active layer, active connector, and focused state.
- **Avoid rainbow layer coloring**: Do not color layer 1 blue, layer 2 purple, layer 3 green, layer 4 orange, layer 5 pink unless each color encodes a real semantic category used elsewhere in the product.

## 4. Motion, performance and reduced motion

- **Animate compositor-friendly properties**: Prefer CSS `transform` (`translateY`), `opacity`, and subtle `stroke-dashoffset` loops on a small number of paths (`<= 6` animated nodes per diagram). Avoid animating complex SVG blur filters (`feGaussianBlur`) on every frame.
- **Keep durations crisp**: Use `240ms-300ms` ease-out transitions (`cubic-bezier(0.22, 1, 0.36, 1)`) for layer lifts and focus switches, and slow calm loops (`10s-14s` linear) for subtle dashed signal traces.
- **Honor `prefers-reduced-motion`**: Always include `@media (prefers-reduced-motion: reduce)` to disable continuous loops and shorten or remove layer transforms while keeping active/selected contrast unmistakable.

## 5. Sync and accessibility

- **Synchronize with text controls**: Pair clickable SVG regions with a semantic accordion or tab list (`role="tablist"` / `role="tab"` / `aria-selected` / `aria-expanded`) so screen-reader and keyboard users get the full explanation without relying on spatial clicks.
- **Keyboard focus on interactive SVG groups**: Give interactive `<g>` nodes `role="button"`, `tabIndex={0}`, `aria-label`, `aria-pressed`, `Enter`/`Space` handlers, and a visible `:focus-visible` stroke ring.
- **Always provide a meaningful `role="img"` and `aria-label`** on the outer `<svg>`, or `aria-hidden="true"` when the diagram is strictly redundant with adjacent controls.

## 6. Verification checklist

- Check the SVG at `1440px`, `768px`, and `320px`: labels remain legible and no edges clip.
- Toggle light and dark themes: every stroke, fill, and text label passes WCAG AA contrast.
- Tab through every interactive layer with the keyboard and confirm the synced panel updates.
- Enable `prefers-reduced-motion: reduce` and confirm continuous animations stop cleanly.
