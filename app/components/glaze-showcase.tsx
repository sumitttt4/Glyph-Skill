"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Layers,
  Mic,
  Sparkles,
} from "lucide-react";
import { CopyCode } from "./controls";
import { GlazeAuroraShader } from "./shaders";

type Material = "solid" | "glass" | "frost" | "aurora";

const materials: { id: Material; name: string; desc: string }[] = [
  {
    id: "solid",
    name: "Normal",
    desc: "Opaque porcelain and slate surfaces with crisp borders for dense workspaces.",
  },
  {
    id: "glass",
    name: "Glass",
    desc: "Smoky translucent layers with specular rims for inspectors and overlays.",
  },
  {
    id: "frost",
    name: "Frost",
    desc: "Clear frosted panels over vivid ambient light for floating UI surfaces.",
  },
  {
    id: "aurora",
    name: "Aurora",
    desc: "Frosted glass resting above moving shader light, freezing under reduced motion.",
  },
];

const inventory = [
  ["~65", "Core UI components", "Buttons, dialogs, tables, command menus, sheets and sidebars"],
  ["~26", "AI & voice primitives", "Chat windows, streaming text, reasoning, tool steps and voice orbs"],
  ["~65", "Animated icons", "Hover, loop and two-state icons tuned for dashboards"],
  ["~12", "Drop-in blocks", "Agent workspaces, sidebars, dashboards and sign-in screens"],
];

export function GlazeShowcase() {
  const [material, setMaterial] = useState<Material>("frost");
  const [stepsOpen, setStepsOpen] = useState(true);
  const [approved, setApproved] = useState(false);

  const current = materials.find((m) => m.id === material)!;

  return (
    <div className="glaze-grid">
      <div className="glaze-info">
        <div className="glaze-eyebrow">
          <Layers size={14} aria-hidden="true" />
          <span>Sister registry: glazeui.xyz</span>
        </div>
        <h3>Design Skill guides the decisions. Glaze UI gives you the components.</h3>
        <p className="glaze-lede">
          Built by the same author on shadcn/ui, Base UI and Tailwind CSS 4.
          Copy individual components or install them in one command, each
          available in four switchable finishes without rewriting markup.
        </p>

        <dl className="glaze-stats">
          {inventory.map(([count, title, note]) => (
            <div key={title}>
              <dt>{count}</dt>
              <dd>
                <strong>{title}</strong>
                <span>{note}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="glaze-install">
          <CopyCode
            label="Install Glaze theme & materials"
            text="npx shadcn@latest add sumitttt4/glazeui/glaze#main"
          />
        </div>

        <div className="glaze-links">
          <a
            className="btn btn-solid"
            href="https://glazeui.xyz"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore glazeui.xyz
            <span className="btn-icon">
              <ArrowUpRight size={14} />
            </span>
          </a>
          <a
            className="btn btn-line"
            href="https://glazeui.xyz/components"
            target="_blank"
            rel="noopener noreferrer"
          >
            Browse components <ArrowUpRight size={14} />
          </a>
          <a
            className="glaze-llms-link"
            href="https://glazeui.xyz/llms.txt"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read glazeui.xyz/llms.txt
          </a>
        </div>
      </div>

      <div className="glaze-studio">
        <div className="glaze-toolbar">
          <div className="glaze-switcher" role="group" aria-label="Choose Glaze material finish">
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
              <GlazeAuroraShader />
            ) : (
              <div className="glaze-stage-lights" />
            )}
          </div>

          <div className="glaze-preview-panel">
            <div className="glaze-preview-head">
              <div className="glaze-agent-status">
                <span className="glaze-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <strong>Agent Workspace</strong>
              </div>
              <div className="glaze-badges">
                <span className="glaze-pill-badge">design-skill</span>
                <span className="glaze-token-ring" title="Context usage">
                  <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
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
                  <span>44%</span>
                </span>
              </div>
            </div>

            <button
              type="button"
              className="glaze-tool-toggle"
              aria-expanded={stepsOpen}
              onClick={() => setStepsOpen((v) => !v)}
            >
              {stepsOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              <span>Tool steps</span>
              <small>3 completed</small>
            </button>

            {stepsOpen && (
              <ul className="glaze-tool-list">
                <li>
                  <Check size={12} aria-hidden="true" />
                  <span>Read <code>SKILL.md</code> and <code>glaze-ui.md</code></span>
                </li>
                <li>
                  <Check size={12} aria-hidden="true" />
                  <span>Selected <code>chat-window</code> + <code>ask-card</code> primitives</span>
                </li>
                <li>
                  <Check size={12} aria-hidden="true" />
                  <span>Verified light &amp; dark contrast across finish</span>
                </li>
              </ul>
            )}

            <div className="glaze-ask-card">
              <div className="glaze-ask-head">
                <Sparkles size={13} aria-hidden="true" />
                <span>Apply finish to settings surface?</span>
              </div>
              <p>
                Keep <code>solid</code> on dense data tables and apply{" "}
                <code>{material}</code> to the floating inspector drawer.
              </p>
              <div className="glaze-ask-actions">
                <button
                  type="button"
                  className="glaze-btn-primary"
                  onClick={() => setApproved(true)}
                >
                  {approved ? (
                    <>
                      <Check size={13} /> Finish applied
                    </>
                  ) : (
                    "Approve change"
                  )}
                </button>
                <button
                  type="button"
                  className="glaze-btn-secondary"
                  onClick={() => setApproved(false)}
                >
                  Keep Normal
                </button>
                <span className="glaze-voice-chip" aria-hidden="true">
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

        <p className="glaze-caption">{current.desc}</p>
      </div>
    </div>
  );
}
