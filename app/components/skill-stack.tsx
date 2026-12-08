"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { DitherCard } from "./dither-card";

interface StackLayer {
  id: string;
  num: string;
  short: string;
  title: string;
  summary: string;
  detail: string;
  metrics: [string, string];
  files: { label: string; href: string }[];
}

const layers: StackLayer[] = [
  {
    id: "contract",
    num: "01",
    short: "CONTRACT",
    title: "Brief & Design Contract",
    summary: "Locks audience, real copy, neutral ramp and one accent before coding.",
    detail:
      "Inspects the existing repository first, preserves any established brand, and fixes the palette, typography and hero pattern upfront so the assistant does not drift mid-file.",
    metrics: ["Inspects existing repo first", "Zero context dumping"],
    files: [
      { label: "SKILL.md", href: "/docs/library/entry-point" },
      { label: "direction-composition-assets.md", href: "/docs/library/direction-composition-assets" },
    ],
  },
  {
    id: "direction",
    num: "02",
    short: "DIRECTION",
    title: "Direction & Anti-Slop Gate",
    summary: "Maps the brief to 13 directions and blocks purple-blue AI defaults.",
    detail:
      "Chooses composition from real visitor needs rather than one house template. Hard-rejects unrequested purple-blue gradients, rainbow badge soup, sparkle filler and fake copy.",
    metrics: ["13 visual directions", "Hard reject on AI slop"],
    files: [
      { label: "category-playbook.md", href: "/docs/library/category-playbook" },
      { label: "anti-slop-rules.md", href: "/docs/library/anti-slop-rules" },
    ],
  },
  {
    id: "craft",
    num: "03",
    short: "CRAFT + SVG",
    title: "Visual Craft, Tokens & SVG Motion",
    summary: "Applies measured type scales, editorial spacing and bespoke SVG diagrams.",
    detail:
      "Builds on calibrated neutral surfaces, OKLCH token architecture, clean 1080px-1200px rhythm and lightweight interactive SVG visuals instead of bloated no-code templates.",
    metrics: ["Measured type & spacing", "Lightweight vector SVG"],
    files: [
      { label: "visual-craft.md", href: "/docs/library/visual-craft" },
      { label: "svg-animations.md", href: "/docs/library/svg-animations" },
    ],
  },
  {
    id: "glaze",
    num: "04",
    short: "GLAZE UI",
    title: "Glaze UI & Working States",
    summary: "Pairs React + shadcn/ui with 160+ components and real edge states.",
    detail:
      "Connects directly to Glaze UI (glazeui.xyz) for Normal, Glass, Frost and Aurora finishes alongside full loading, empty, error, focus and streaming AI interface states.",
    metrics: ["160+ Glaze UI parts", "4 switchable finishes"],
    files: [
      { label: "glaze-ui.md", href: "/docs/library/glaze-ui" },
      { label: "ai-interfaces.md", href: "/docs/library/ai-interfaces" },
    ],
  },
  {
    id: "audit",
    num: "05",
    short: "VERIFY",
    title: "Render, Contrast & Speed Audit",
    summary: "Checks desktop and 320px reflow, WCAG AA contrast and keyboard flow.",
    detail:
      "A green build is never the finish line. The final gate inspects real rendered views, light and dark contrast ratios, focus order, and Core Web Vitals before handoff.",
    metrics: ["Desktop + 320px verified", "WCAG AA light & dark"],
    files: [
      { label: "verification.md", href: "/docs/library/verification" },
      { label: "audit-rubric.md", href: "/docs/library/audit-rubric" },
    ],
  },
];

export function SkillStack() {
  const [activeId, setActiveId] = useState<string>("craft");
  const activeLayer = layers.find((l) => l.id === activeId) ?? layers[2];
  const activeIndex = layers.findIndex((l) => l.id === activeId);

  return (
    <div className="ds-stack">
      <DitherCard as="div" className="ds-stack-stage" shapeIndex={0}>
        <div className="ds-stack-stage-head">
          <span className="ds-stack-badge">
            Layer {activeLayer.num} / 05
          </span>
          <span className="ds-stack-meta">{activeLayer.short}</span>
        </div>

        <svg
          className="ds-stack-svg"
          viewBox="0 0 470 390"
          role="img"
          aria-label={`Five-layer Design Skill pipeline highlighting ${activeLayer.title}`}
        >
          <defs>
            <linearGradient id="ds-plate-active" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--l-accent)" stopOpacity="0.24" />
              <stop offset="100%" stopColor="var(--l-accent)" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="ds-plate-idle" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--l-fg)" stopOpacity="0.05" />
              <stop offset="100%" stopColor="var(--l-fg)" stopOpacity="0.01" />
            </linearGradient>
            <filter id="ds-soft-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#1e40e6" floodOpacity="0.16" />
            </filter>
          </defs>

          {/* Subtle vertical spine connecting all 5 isometric plates */}
          <line
            x1="176"
            y1="38"
            x2="176"
            y2="356"
            stroke="var(--l-line)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />

          {/* Isometric plates rendered bottom-to-top for proper painter overlap */}
          {layers.map((layer, idx) => {
            // idx 0 is bottom (01 Contract), idx 4 is top (05 Verify)
            const reverseIdx = layers.length - 1 - idx;
            const baseY = 34 + reverseIdx * 62;
            const isActive = layer.id === activeId;
            const isAboveActive = idx > activeIndex;
            const shiftY = isActive ? -6 : isAboveActive ? -10 : 0;

            return (
              <g
                key={layer.id}
                className={`ds-iso-layer ${isActive ? "is-active" : ""}`}
                transform={`translate(0, ${baseY + shiftY})`}
                onClick={() => setActiveId(layer.id)}
                role="button"
                tabIndex={0}
                aria-label={`Select layer ${layer.num}: ${layer.title}`}
                aria-pressed={isActive}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(layer.id);
                  }
                }}
              >
                {/* Solid surface mask underneath so upper plates occlude lower lines cleanly */}
                <path
                  d="M 176 4 L 306 42 L 306 51 L 176 89 L 46 51 L 46 42 Z"
                  fill="var(--l-card)"
                />

                {/* Plate side thickness */}
                <path
                  d="M 46 42 L 176 80 L 306 42 L 306 51 L 176 89 L 46 51 Z"
                  fill={isActive ? "var(--l-accent)" : "var(--l-raised)"}
                  fillOpacity={isActive ? 0.28 : 0.94}
                  stroke={isActive ? "var(--l-accent)" : "var(--l-line)"}
                  strokeWidth={isActive ? 1.2 : 1}
                />

                {/* Top isometric diamond surface */}
                <path
                  d="M 176 4 L 306 42 L 176 80 L 46 42 Z"
                  fill={isActive ? "url(#ds-plate-active)" : "url(#ds-plate-idle)"}
                  stroke={isActive ? "var(--l-accent)" : "var(--l-strong)"}
                  strokeWidth={isActive ? 1.6 : 1}
                  filter={isActive ? "url(#ds-soft-glow)" : undefined}
                />

                {/* Subtle inner blueprint grid lines on active plate */}
                {isActive && (
                  <g className="ds-iso-grid" stroke="var(--l-accent)" strokeOpacity="0.34" strokeWidth="0.9">
                    <line x1="111" y1="23" x2="241" y2="61" />
                    <line x1="241" y1="23" x2="111" y2="61" />
                    <path
                      className="ds-iso-pulse"
                      d="M 176 11 L 290 42 L 176 73 L 62 42 Z"
                      fill="none"
                      stroke="var(--l-accent)"
                      strokeWidth="1.4"
                      strokeDasharray="6 6"
                    />
                  </g>
                )}

                {/* Left-edge layer index marker (never occluded) */}
                <text
                  x="22"
                  y="46"
                  textAnchor="middle"
                  className="ds-iso-num"
                  fill={isActive ? "var(--l-accent)" : "var(--l-muted)"}
                >
                  {layer.num}
                </text>

                {/* Right-side connector line + unobstructed callout label */}
                <line
                  x1="312"
                  y1="42"
                  x2="342"
                  y2="42"
                  stroke={isActive ? "var(--l-accent)" : "var(--l-line)"}
                  strokeWidth={isActive ? 1.6 : 1}
                />
                <circle
                  cx="346"
                  cy="42"
                  r={isActive ? 3.5 : 2.2}
                  fill={isActive ? "var(--l-accent)" : "var(--l-muted)"}
                />
                <text
                  x="358"
                  y="46"
                  textAnchor="start"
                  className="ds-iso-label"
                  fill={isActive ? "var(--l-fg)" : "var(--l-muted)"}
                >
                  {layer.short}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="ds-stack-stage-foot">
          <span>
            Loaded on demand: <code>{activeLayer.files.map((f) => f.label).join(" + ")}</code>
          </span>
        </div>
      </DitherCard>

      <div className="ds-stack-list" role="tablist" aria-label="Design Skill pipeline layers">
        {layers.map((layer) => {
          const isOpen = layer.id === activeId;
          return (
            <div key={layer.id} className={`ds-stack-item ${isOpen ? "is-open" : ""}`}>
              <button
                type="button"
                role="tab"
                aria-selected={isOpen}
                aria-expanded={isOpen}
                className="ds-stack-trigger"
                onClick={() => setActiveId(layer.id)}
              >
                <span className="ds-stack-num">{layer.num}</span>
                <span className="ds-stack-heading">
                  <strong>{layer.title}</strong>
                  <small>{layer.summary}</small>
                </span>
                <ChevronDown size={16} className="ds-stack-chev" aria-hidden="true" />
              </button>

              {isOpen && (
                <div className="ds-stack-panel" role="tabpanel">
                  <p>{layer.detail}</p>
                  <div className="ds-stack-tags">
                    {layer.metrics.map((m) => (
                      <span key={m} className="ds-stack-tag">
                        {m}
                      </span>
                    ))}
                  </div>
                  <div className="ds-stack-files">
                    {layer.files.map((file) => (
                      <Link key={file.href} href={file.href}>
                        <code>{file.label}</code>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
