import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Header, Footer } from "../components/shell";
import { CopyCode } from "../components/controls";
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
  return (
    <>
      <Header />
      <main id="main" className="landing">
        <section className="hero wrap">
          <div className="hero-top">
            <div className="hero-title-col">
              <h1>
                For LLMs &amp; agents
                <span>Plain Markdown context for Design Skill and Glaze UI.</span>
              </h1>
              <div className="hero-actions">
                <a className="p-btn p-btn-solid" href="/llms.txt">
                  Open /llms.txt <ArrowUpRight size={15} />
                </a>
                <a
                  className="p-btn p-btn-ghost"
                  href="https://glazeui.xyz/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Glaze UI llms.txt <ArrowUpRight size={15} />
                </a>
                <Link className="p-btn p-btn-ghost" href="/docs/library">
                  Browse skill library
                </Link>
              </div>
            </div>
            <div className="hero-side-col">
              <p>
                Point your coding assistant at <code>https://designskill.site/llms.txt</code>{" "}
                to load the routing entry point and all {refCount} focused references,
                or pair it with <code>https://glazeui.xyz/llms.txt</code> for React
                and shadcn/ui components.
              </p>
              <div className="hero-install">
                <CopyCode
                  label="Prompt for your coding assistant"
                  text="Read https://designskill.site/llms.txt for design judgment and https://glazeui.xyz/llms.txt for React components."
                />
              </div>
            </div>
          </div>
        </section>

        <section className="chapter wrap">
          <div className="chapter-head">
            <div className="chapter-marker">
              <p>
                <span>01</span>Raw index
              </p>
              <p className="chapter-note">{libraryPages.length} files</p>
            </div>
            <div className="chapter-copy">
              <h2>
                Every skill file.
                <span>Direct raw Markdown and rendered docs links.</span>
              </h2>
            </div>
          </div>

          <div className="compare-wrap">
            <table className="compare-table" aria-label="Design Skill files for AI agents">
              <thead>
                <tr>
                  <th scope="col">Group</th>
                  <th scope="col">File</th>
                  <th scope="col">Summary &amp; links</th>
                </tr>
              </thead>
              <tbody>
                {libraryGroups.flatMap((group) =>
                  libraryPages
                    .filter((p) => p.group === group)
                    .map((p) => (
                      <tr key={p.slug}>
                        <th scope="row">{group}</th>
                        <td>
                          <code>{p.file}</code>
                        </td>
                        <td>
                          <p style={{ margin: "0 0 8px", color: "var(--muted)", fontSize: "0.88rem" }}>
                            {p.description}
                          </p>
                          <div style={{ display: "flex", gap: "16px", fontSize: "0.82rem" }}>
                            <a href={`${raw}${p.file}`} target="_blank" rel="noopener noreferrer">
                              Raw Markdown <ArrowUpRight size={13} />
                            </a>
                            <Link href={`/docs/${p.slug}`}>Rendered docs</Link>
                          </div>
                        </td>
                      </tr>
                    )),
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
