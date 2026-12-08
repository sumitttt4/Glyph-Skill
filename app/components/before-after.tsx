"use client";

import { useState } from "react";
import { AlertTriangle, Check, Clock, ShieldCheck } from "lucide-react";

type Mode = "with" | "without";

const auditDiffs = [
  {
    label: "Palette",
    without: "Mixed purple + blue glow, muted 3.1:1 text",
    withSkill: "Calibrated neutrals + 1 accent hue, 7.2:1 AA contrast",
  },
  {
    label: "Typography",
    without: "Gradient 800 headline with generic buzzwords",
    withSkill: "Balanced optical display + plain human copy",
  },
  {
    label: "Visual proof",
    without: "Three empty icon boxes with fake metrics",
    withSkill: "Real incident timeline with working status rows",
  },
  {
    label: "Verification",
    without: "Unchecked build, no 320px or keyboard pass",
    withSkill: "Desktop + 320px reflow, focus order and AA checked",
  },
];

export function BeforeAfter() {
  const [mode, setMode] = useState<Mode>("with");

  return (
    <div className="ds-cmp">
      <div className="ds-cmp-header">
        <div className="ds-cmp-title-col">
          <h2 className="l-h2">Same prompt. Different discipline.</h2>
          <p className="ds-cmp-sub">
            Switch between a raw prompt output and the exact same brief run through Design Skill&apos;s
            contract, anti-slop gate and visual craft baseline.
          </p>
        </div>
        <div className="ds-cmp-toggle" role="group" aria-label="Compare output without and with Design Skill">
          <button
            type="button"
            aria-pressed={mode === "without"}
            onClick={() => setMode("without")}
          >
            Without Design Skill
          </button>
          <button
            type="button"
            aria-pressed={mode === "with"}
            onClick={() => setMode("with")}
          >
            With Design Skill
          </button>
        </div>
      </div>

      <div className="ds-cmp-shell">
        <div className="ds-cmp-prompt-row">
          <span className="ds-cmp-prompt-label">Brief</span>
          <code>&quot;Build a landing hero for an incident timeline tool for engineering teams.&quot;</code>
        </div>

        <div className={`ds-cmp-stage ${mode === "without" ? "is-slop" : "is-crafted"}`}>
          {mode === "without" ? (
            <div className="ds-slop-mock" aria-label="Example generic AI landing output">
              <div className="ds-slop-nav">
                <span className="ds-slop-logo">IncidentAI</span>
                <span className="ds-slop-links">Features · Pricing · Enterprise</span>
                <span className="ds-slop-cta-sm">Get Started</span>
              </div>
              <div className="ds-slop-hero">
                <span className="ds-slop-pill">Next-Gen AI Incident Platform</span>
                <h4>Revolutionize Your Outage Workflow Seamlessly</h4>
                <p>
                  Supercharge modern engineering teams with cutting-edge intelligent timelines and
                  effortless synergy at scale.
                </p>
                <div className="ds-slop-btns">
                  <span className="ds-slop-btn-primary">Start Free Trial</span>
                  <span className="ds-slop-btn-ghost">Watch Demo</span>
                </div>
                <div className="ds-slop-cards">
                  <div>
                    <b className="is-a">99.999%</b>
                    <span>AI-Powered Uptime</span>
                  </div>
                  <div>
                    <b className="is-b">10x Faster</b>
                    <span>Smart Resolution</span>
                  </div>
                  <div>
                    <b className="is-c">Zero Effort</b>
                    <span>Auto Magic Sync</span>
                  </div>
                </div>
              </div>
              <div className="ds-cmp-stamp is-warn">
                <AlertTriangle size={13} aria-hidden="true" />
                Flagged by anti-slop gate: unrequested purple-blue gradient, gradient H1, rainbow metrics, buzzword copy
              </div>
            </div>
          ) : (
            <div className="ds-craft-mock" aria-label="Example Design Skill landing output">
              <div className="ds-craft-nav">
                <span className="ds-craft-logo">Tracebook</span>
                <span className="ds-craft-links">Timeline · Postmortems · Pricing</span>
                <span className="ds-craft-cta-sm">Open demo</span>
              </div>
              <div className="ds-craft-grid">
                <div className="ds-craft-copy">
                  <h4>Every outage change, in one calm log.</h4>
                  <p>
                    Capture deploy hashes, alert triggers and responder notes as they happen so the
                    postmortem writes itself before standup.
                  </p>
                  <div className="ds-craft-btns">
                    <span className="ds-craft-btn-primary">Start a workspace</span>
                    <span className="ds-craft-btn-ghost">Read sample report</span>
                  </div>
                </div>
                <div className="ds-craft-panel">
                  <div className="ds-craft-panel-head">
                    <strong>INC-418 · Checkout latency spike</strong>
                    <span className="ds-craft-live">Resolved in 14m</span>
                  </div>
                  <ul className="ds-craft-log">
                    <li>
                      <Clock size={12} aria-hidden="true" />
                      <span>14:02</span>
                      <b>Deploy #891 rolled out to us-east</b>
                    </li>
                    <li>
                      <Clock size={12} aria-hidden="true" />
                      <span>14:05</span>
                      <b>p95 crossed 920ms on /v2/charge</b>
                    </li>
                    <li>
                      <Check size={12} aria-hidden="true" />
                      <span>14:16</span>
                      <b>Traffic shifted back to #890 · p95 110ms</b>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="ds-cmp-stamp is-pass">
                <ShieldCheck size={13} aria-hidden="true" />
                Passed Design Skill gate: 1 accent hue, AA contrast verified, real product frame, honest copy
              </div>
            </div>
          )}
        </div>

        <dl className="ds-cmp-diffs">
          {auditDiffs.map((row) => (
            <div key={row.label} className="ds-cmp-diff-card">
              <dt className="ds-cmp-diff-label">{row.label}</dt>
              <dd>{mode === "without" ? row.without : row.withSkill}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
