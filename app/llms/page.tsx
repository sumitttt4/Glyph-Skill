import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileCode2, FileText, Terminal } from "lucide-react";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/geist/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import { Header, Footer } from "../components/shell";
import { CopyCode } from "../components/controls";
import { DitherCard } from "../components/dither-card";
import { libraryGroups, libraryPages } from "../docs/navigation";
import "../landing.css";

const raw = "https://raw.githubusercontent.com/sumitttt4/Glyph-Skill/main/";

export const metadata: Metadata = {
  title: "LLMs & Agents",
  description:
    "Machine-readable context, llms.txt endpoints and raw Markdown links for using Design Skill and Glaze UI with AI coding assistants.",
  alternates: { canonical: "/llms" },
};

export default function LlmsPage() {
  const refCount = libraryPages.filter((p) => p.file.includes("/references/")).length;
  const kitCount = libraryPages.filter((p) => p.file.endsWith(".css")).length;

  return (
    <>
      <Header />
      <main id="main" className="landing llms-page">
        <section className="l-hero llms-hero">
          <div className="l-wrap">
            <a className="l-pill" href="/llms.txt">
              <b>llms.txt</b> Plain Markdown context for coding agents <ArrowRight size={13} />
            </a>
            <h1 className="l-display">
              Plain Markdown context for coding agents.
            </h1>
            <p className="l-lede">
              Point Claude Code, Cursor, Windsurf, Codex or Antigravity at{" "}
              <code>designskill.site/llms.txt</code> to load the routing entry point and all{" "}
              {refCount} focused references, or pair with{" "}
              <a href="https://glazeui.xyz/llms.txt" target="_blank" rel="noopener noreferrer">
                glazeui.xyz/llms.txt
              </a>{" "}
              for React and shadcn/ui components.
            </p>
            <div className="l-actions">
              <a className="l-btn l-btn-primary l-btn-lg" href="/llms.txt">
                Open /llms.txt <ArrowUpRight size={15} />
              </a>
              <a
                className="l-btn l-btn-secondary l-btn-lg"
                href="https://glazeui.xyz/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
              >
                Glaze UI llms.txt <ArrowUpRight size={15} />
              </a>
              <Link className="l-btn l-btn-secondary l-btn-lg" href="/docs/library">
                Browse skill library <ArrowRight size={15} />
              </Link>
            </div>
            <p className="l-proof">
              {libraryPages.length} indexable files · 1 entry point · {refCount} guides · {kitCount} CSS kits · MIT licensed
            </p>

            <div className="llms-quickstart">
              <CopyCode
                label="1. Prompt your coding assistant directly"
                text="Read https://designskill.site/llms.txt for design judgment and https://glazeui.xyz/llms.txt for React components."
              />
              <CopyCode
                label="2. Or install locally into your repo"
                text="npx skills add sumitttt4/Glyph-Skill"
              />
            </div>

            <div className="llms-endpoints">
              <DitherCard as="div" className="llms-ep-wrap" shapeIndex={0}>
                <a className="llms-ep-card" href="/llms.txt">
                  <div className="llms-ep-head">
                    <FileText size={16} aria-hidden="true" />
                    <span>Primary index</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </div>
                  <code>https://designskill.site/llms.txt</code>
                  <p>
                    Structured plain-text manifest with workflow rules, quick facts and raw GitHub
                    URLs for every guide.
                  </p>
                </a>
              </DitherCard>

              <DitherCard as="div" className="llms-ep-wrap" shapeIndex={1}>
                <a
                  className="llms-ep-card"
                  href={`${raw}skills/design-skill/SKILL.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="llms-ep-head">
                    <Terminal size={16} aria-hidden="true" />
                    <span>Entry point</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </div>
                  <code>skills/design-skill/SKILL.md</code>
                  <p>
                    Selective routing table, anti-slop hard reject gate, and the four request modes
                    (design, audit, vibe and prompt).
                  </p>
                </a>
              </DitherCard>

              <DitherCard as="div" className="llms-ep-wrap" shapeIndex={2}>
                <a
                  className="llms-ep-card"
                  href="https://glazeui.xyz/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="llms-ep-head">
                    <FileCode2 size={16} aria-hidden="true" />
                    <span>Sister component registry</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </div>
                  <code>https://glazeui.xyz/llms.txt</code>
                  <p>
                    Free Apache-2.0 React 19 + Tailwind CSS 4 + shadcn/ui components in Normal,
                    Glass, Frost and Aurora finishes.
                  </p>
                </a>
              </DitherCard>
            </div>
          </div>
        </section>

        <section id="index" className="l-section">
          <div className="l-wrap">
            <div className="l-head">
              <span className="l-eyebrow">Raw index · {libraryPages.length} files</span>
              <h2 className="l-h2">Every skill file, one click away.</h2>
              <p>
                Load only what the current task needs. Every entry below links to both the raw
                GitHub file for agents and the rendered documentation page for humans.
              </p>
            </div>

            <div className="llms-groups">
              {libraryGroups.map((group, idx) => {
                const items = libraryPages.filter((p) => p.group === group);
                return (
                  <section key={group} className="llms-group">
                    <div className="llms-group-head">
                      <span className="llms-group-num">{String(idx + 1).padStart(2, "0")}</span>
                      <h3>{group}</h3>
                      <span className="llms-group-count">
                        {items.length} {items.length === 1 ? "file" : "files"}
                      </span>
                    </div>

                    <div className="llms-list">
                      {items.map((p) => (
                        <article key={p.slug} className="llms-row">
                          <div className="llms-row-main">
                            <div className="llms-row-title">
                              <Link href={`/docs/${p.slug}`}>{p.title}</Link>
                              <code>{p.file}</code>
                            </div>
                            <p>{p.description}</p>
                          </div>
                          <div className="llms-row-actions">
                            <a
                              className="llms-link-pill"
                              href={`${raw}${p.file}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Raw <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                            <Link className="llms-link-pill is-docs" href={`/docs/${p.slug}`}>
                              Docs <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
