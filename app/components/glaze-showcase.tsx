"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Mic,
  Sparkles,
} from "lucide-react";
import { CopyCode } from "./controls";
import { Mesh } from "./shaders";

type Material = "solid" | "glass" | "frost" | "aurora";

const materials: { id: Material; name: string; note: string }[] = [
  {
    id: "solid",
    name: "Normal",
    note: "Opaque surfaces with crisp borders for dense tables, forms and daily tools.",
  },
  {
    id: "glass",
    name: "Glass",
    note: "Smoky translucent layers with specular rims for inspectors and floating overlays.",
  },
  {
    id: "frost",
    name: "Frost",
    note: "Clear frosted glass over soft light for layered controls and command panels.",
  },
  {
    id: "aurora",
    name: "Aurora",
    note: "Frosted glass resting above moving shader light, paused under reduced motion.",
  },
];

const inventory = [
  ["~65", "Core UI", "Buttons, dialogs, tables, command menus, sheets and sidebars"],
  ["~26", "AI & voice", "Chat windows, streaming text, reasoning, tool steps and voice orbs"],
  ["~65", "Animated icons", "Hover, loop and two-state icons tuned for product interfaces"],
  ["~12", "Drop-in blocks", "Agent workspaces, sidebars, dashboards and sign-in screens"],
];

export function GlazeShowcase() {
  const [material, setMaterial] = useState<Material>("frost");
  const [stepsOpen, setStepsOpen] = useState(true);
  const [approved, setApproved] = useState(false);

  const current = materials.find((m) => m.id === material)!;

  return (
    <div className="glaze-bento">
      <div className="glaze-preview-cell">
        <div className="glaze-bar">
          <div className="glaze-tabs" role="group" aria-label="Choose Glaze material finish">
            {materials.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={material === m.id}
                onClick={() => setMaterial(m.id)}
              >
                {m.name}
              </button>
            ))}
          </div>
          <code className="glaze-attr">data-material=&quot;{material}&quot;</code>
        </div>

        <div className="glaze-stage" data-glaze-finish={material}>
          <div className="glaze-stage-bg" aria-hidden="true">
            {material === "aurora" ? (
              <Mesh
                colors={["#09090b", "#1e293b", "#334155", "#1d4ed8", "#0f766e"]}
                distortion={0.85}
                swirl={0.5}
                grain={0.08}
              />
            ) : (
              <div className="glaze-stage-lights" />
            )}
          </div>

          <div className="glaze-panel">
            <div className="glaze-panel-head">
              <div className="glaze-status">
                <span className="glaze-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <strong>Agent Workspace</strong>
              </div>
              <div className="glaze-badges">
                <span className="glaze-badge">design-skill</span>
                <span className="glaze-meter" title="Context window">
                  <svg width="15" height="15" viewBox="0 0 18 18" aria-hidden="true">
                    <circle cx="9" cy="9" r="6.5" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
                    <circle
                      cx="9"
                      cy="9"
                      r="6.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="40.8"
                      strokeDashoffset="23"
                      transform="rotate(-90 9 9)"
                    />
                  </svg>
                  44%
                </span>
              </div>
            </div>

            <button
              type="button"
              className="glaze-steps-btn"
              aria-expanded={stepsOpen}
              onClick={() => setStepsOpen((v) => !v)}
            >
              {stepsOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              <span>Tool steps</span>
              <small>3 completed</small>
            </button>

            {stepsOpen && (
              <ul className="glaze-steps-list">
                <li>
                  <Check size={12} aria-hidden="true" />
                  <span>Read <code>SKILL.md</code> and <code>glaze-ui.md</code></span>
                </li>
                <li>
                  <Check size={12} aria-hidden="true" />
                  <span>Installed <code>chat-window</code> and <code>ask-card</code></span>
                </li>
                <li>
                  <Check size={12} aria-hidden="true" />
                  <span>Verified light &amp; dark contrast on backdrop</span>
                </li>
              </ul>
            )}

            <div className="glaze-ask">
              <div className="glaze-ask-title">
                <Sparkles size={13} aria-hidden="true" />
                <span>Apply finish to floating inspector?</span>
              </div>
              <p>
                Keep <code>solid</code> on data tables and apply <code>{material}</code> to
                the floating panel.
              </p>
              <div className="glaze-ask-row">
                <button
                  type="button"
                  className="glaze-act-primary"
                  onClick={() => setApproved(true)}
                >
                  {approved ? (
                    <>
                      <Check size={13} /> Applied
                    </>
                  ) : (
                    "Approve"
                  )}
                </button>
                <button
                  type="button"
                  className="glaze-act-ghost"
                  onClick={() => setApproved(false)}
                >
                  Keep Normal
                </button>
                <span className="glaze-voice" aria-hidden="true">
                  <Mic size={12} />
                  <span className="glaze-wave">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="glaze-note">{current.note}</p>
      </div>

      <div className="glaze-meta-cell">
        <dl className="glaze-inv">
          {inventory.map(([n, label, desc]) => (
            <div key={label}>
              <dt>{n}</dt>
              <dd>
                <strong>{label}</strong>
                <span>{desc}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="glaze-cmd">
          <CopyCode
            label="Add Glaze theme & materials (shadcn CLI)"
            text="npx shadcn@latest add sumitttt4/glazeui/glaze#main"
          />
          <div className="glaze-ext-links">
            <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
              glazeui.xyz <ArrowUpRight size={14} />
            </a>
            <a href="https://glazeui.xyz/components" target="_blank" rel="noopener noreferrer">
              Live components <ArrowUpRight size={14} />
            </a>
            <a href="https://glazeui.xyz/llms.txt" target="_blank" rel="noopener noreferrer">
              glazeui.xyz/llms.txt <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
