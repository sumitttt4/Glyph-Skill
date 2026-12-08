"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  Layers,
  LayoutGrid,
  ShieldCheck,
} from "lucide-react";

type Tab = "all" | "glaze" | "product" | "quality";
type Finish = "solid" | "glass" | "frost" | "aurora";

const rows: [string, string, string, Tab, string][] = [
  ["SKILL.md", "Routes workflow and selective reference loading", "Entry", "all", "Ready"],
  ["glaze-ui.md", "Pairs shadcn/ui + 4 Glaze finishes (glazeui.xyz)", "Components", "glaze", "Paired"],
  ["ai-interfaces.md", "Streaming scroll, tool traces, approval cards & voice", "AI UI", "glaze", "Ready"],
  ["visual-craft.md", "Type scale, spacing, surfaces, shadows and contrast", "Craft", "product", "Ready"],
  ["svg-animations.md", "Isometric SVG stacks, stroke traces and reduced motion", "SVG", "product", "Ready"],
  ["product-ui.md", "Exception queues, shells, density modes and tables", "Product", "product", "Ready"],
  ["ux-writing.md", "Active verbs, honest errors and zero em-dash filler", "Copy", "quality", "Checked"],
  ["audit-rubric.md", "Scored visual, keyboard, 320px and contrast review", "Audit", "quality", "Checked"],
];

const finishes: { id: Finish; label: string }[] = [
  { id: "solid", label: "Normal" },
  { id: "glass", label: "Glass" },
  { id: "frost", label: "Frost" },
  { id: "aurora", label: "Aurora" },
];

const sidebar: [typeof Compass, string, Tab][] = [
  [Compass, "Overview", "all"],
  [Layers, "Glaze UI", "glaze"],
  [LayoutGrid, "Product UI", "product"],
  [ShieldCheck, "Quality & Audit", "quality"],
];

export function SkillWindow({ referenceCount = 30 }: { referenceCount?: number }) {
  const [tab, setTab] = useState<Tab>("all");
  const [finish, setFinish] = useState<Finish>("solid");
  const shown = tab === "all" ? rows : rows.filter((r) => r[3] === tab);

  return (
    <div className="ds-win" data-glaze-finish={finish} aria-label="Interactive Design Skill and Glaze UI explorer">
      <div className="ds-win-bar">
        <span className="ds-win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ds-win-title">skills/design-skill + glazeui.xyz</span>
        <div className="ds-win-finishes" role="group" aria-label="Preview Glaze UI surface finish">
          {finishes.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={finish === f.id}
              onClick={() => setFinish(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="ds-win-grid">
        <aside className="ds-win-side" aria-label="Skill categories">
          <span className="ds-win-org">
            <BookOpen size={15} aria-hidden="true" /> design-skill
          </span>
          {sidebar.map(([Icon, label, id]) => (
            <button
              key={id}
              type="button"
              className={tab === id ? "is-active" : ""}
              onClick={() => setTab(id)}
            >
              <Icon size={15} aria-hidden="true" />
              {label}
            </button>
          ))}
          <a
            className="ds-win-glaze-link"
            href="https://glazeui.xyz"
            target="_blank"
            rel="noopener noreferrer"
          >
            glazeui.xyz <ArrowUpRight size={13} />
          </a>
        </aside>

        <div className="ds-win-main">
          <div className="ds-win-head">
            <div>
              <h4>Skill bundle &amp; Glaze pairing</h4>
              <span>
                Finish: <code>data-material=&quot;{finish}&quot;</code>
              </span>
            </div>
            <div className="ds-seg" role="group" aria-label="Filter skill guides">
              {(
                [
                  ["all", "All"],
                  ["glaze", "Glaze UI"],
                  ["product", "Product"],
                  ["quality", "Audit"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={tab === id}
                  onClick={() => setTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <dl className="ds-stats">
            <div>
              <dt>Guides</dt>
              <dd className="is-cobalt">{referenceCount}</dd>
            </div>
            <div>
              <dt>Glaze UI</dt>
              <dd className="is-violet">160+</dd>
            </div>
            <div>
              <dt>Directions</dt>
              <dd className="is-amber">13</dd>
            </div>
            <div>
              <dt>Contrast</dt>
              <dd className="is-ok">
                AA Pass
                <i className="ds-bar">
                  <b style={{ width: "100%" }} />
                </i>
              </dd>
            </div>
          </dl>

          <div className="ds-table-wrap">
            <table className="ds-table">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>What it guides</th>
                  <th>Area</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {shown.map(([file, desc, area, cat, status]) => (
                  <tr key={file}>
                    <td className="ds-mono">{file}</td>
                    <td>{desc}</td>
                    <td>
                      <span className={`ds-cat ds-cat-${cat}`}>{area}</span>
                    </td>
                    <td>
                      <span className="ds-status">
                        <Check size={11} strokeWidth={3} aria-hidden="true" />
                        {status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
