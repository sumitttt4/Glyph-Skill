import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/geist/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import { Header, Footer } from "./components/shell";
import { CopyCode, CopyInline } from "./components/controls";
import { SkillWindow } from "./components/skill-window";
import { SkillStack } from "./components/skill-stack";
import { BeforeAfter } from "./components/before-after";
import { DitherCard } from "./components/dither-card";
import { CtaShader, HeroShader } from "./components/shaders";
import { examples } from "./examples/data";
import libraryNav from "./generated/library-nav.json";
import "./landing.css";

const install = "npx skills add sumitttt4/Glyph-Skill";
const glazeInstall = "npx shadcn@latest add sumitttt4/glazeui/glaze#main";
const referenceCount = libraryNav.filter((x) => x.file.includes("/references/")).length;
const kitCount = libraryNav.filter((x) => x.file.endsWith(".css")).length;

const faqs = [
  [
    "What is Design Skill?",
    `A free, MIT-licensed frontend design skill for AI coding assistants: one SKILL.md entry point, ${referenceCount} focused Markdown references and ${kitCount} CSS kits guiding assistants from brief to verified renders.`,
  ],
  [
    "How does it work with Glaze UI?",
    "Design Skill guides composition, typography, copy and verification. Glaze UI (glazeui.xyz) is a free Apache-2.0 shadcn/ui registry from the same author with UI, AI and voice components in Normal, Glass, Frost and Aurora finishes.",
  ],
  [
    "Does it force one aesthetic or template?",
    "No. An existing brand always comes first. New projects choose from thirteen style directions, five hero patterns and product density modes matched to the audience and task.",
  ],
  [
    "Which AI coding assistants support it?",
    "Any assistant that reads Markdown skills or project instructions, including Claude Code, Cursor, Windsurf, Codex and Antigravity. Agents can also read https://designskill.site/llms.txt directly.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Design Skill",
      url: "https://designskill.site/",
      description:
        "Open-source frontend design skill for AI coding assistants, paired with Glaze UI components.",
    },
    {
      "@type": "SoftwareApplication",
      name: "Design Skill",
      alternateName: ["Glyph Skill", "design-skill"],
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Cross-platform",
      url: "https://designskill.site/",
      downloadUrl: "https://github.com/sumitttt4/Glyph-Skill",
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: {
        "@type": "Person",
        name: "Sumit Sharma",
        url: "https://sumit-pfp.vercel.app/",
        sameAs: ["https://github.com/sumitttt4", "https://x.com/sumitthq", "https://glazeui.xyz"],
      },
      description: `Open-source Markdown frontend design skill for AI coding assistants with ${referenceCount} focused references, ${kitCount} CSS kits and Glaze UI component pairing.`,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

const pillars = [
  {
    title: "Selective context loading",
    detail:
      "SKILL.md loads only the 2-3 references a screen actually needs instead of stuffing the context window with boilerplate.",
    meta: "2-3 files per task",
  },
  {
    title: "Paired with Glaze UI",
    detail:
      "Drop in 160+ free Apache-2.0 React 19 + shadcn/ui components across Normal, Glass, Frost and Aurora finishes.",
    meta: "glazeui.xyz",
    href: "https://glazeui.xyz",
  },
  {
    title: "Four request modes",
    detail:
      "Trigger /design-skill design, audit, vibe or prompt, or simply describe what you want in plain language.",
    meta: "Claude · Cursor · Codex",
  },
  {
    title: "Measured render verification",
    detail:
      "Checks real desktop and 320px reflow, WCAG AA light and dark contrast, focus order and zero AI slop before handoff.",
    meta: "AA contrast · 0 overflow",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header />
      <main id="main" className="landing">
        {/* 1. Editorial asymmetric hero + live specification strip + framed SkillWindow */}
        <section className="l-hero">
          <div className="l-wrap">
            <div className="l-hero-grid">
              <div className="l-hero-lead">
                <h1 className="l-display">
                  Real interface craft for coding agents.
                </h1>
                <div className="l-hero-actions">
                  <CopyInline text={install} />
                  <Link className="l-btn l-btn-primary l-btn-lg" href="/docs">
                    Read the docs
                  </Link>
                </div>
              </div>

              <div className="l-hero-aside">
                <p className="l-lede">
                  One Markdown entry point and {referenceCount} focused guides that turn Claude
                  Code, Cursor, Codex and Antigravity into disciplined UI builders, paired with{" "}
                  <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
                    Glaze UI
                  </a>
                  .
                </p>
                <div className="l-hero-links">
                  <Link href="/llms">Agent context (/llms)</Link>
                  <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
                    glazeui.xyz <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <dl className="l-spec-strip" aria-label="Skill bundle specifications">
              <div>
                <dt>Focused guides</dt>
                <dd>{referenceCount}</dd>
              </div>
              <div>
                <dt>Glaze UI components</dt>
                <dd>160+</dd>
              </div>
              <div>
                <dt>Style directions</dt>
                <dd>13</dd>
              </div>
              <div>
                <dt>License &amp; runtime</dt>
                <dd>MIT / Zero keys</dd>
              </div>
            </dl>

            <div className="l-frame l-hero-frame">
              <div className="l-frame-art" aria-hidden="true">
                <HeroShader />
              </div>
              <SkillWindow referenceCount={referenceCount} />
            </div>
          </div>
        </section>

        {/* 2. Interactive Same Prompt Comparison */}
        <section id="compare" className="l-section">
          <div className="l-wrap">
            <BeforeAfter />
          </div>
        </section>

        {/* 3. Interactive 5-Layer Architecture Stack + Pointer-Revealed Dither Pillars */}
        <section id="workflow" className="l-section">
          <div className="l-wrap">
            <div className="l-head-split" id="glaze">
              <h2 className="l-h2">Five layers, loaded on demand.</h2>
              <p>
                Inspect any layer in the stack to see which guides the assistant loads, or point
                your agent directly at <Link href="/llms">/llms</Link>.
              </p>
            </div>

            <SkillStack />

            <div className="l-pillars" aria-label="Core capabilities">
              {pillars.map((item, i) => (
                <DitherCard key={item.title} as="article" className="l-pillar" shapeIndex={i}>
                  <div className="l-pillar-top">
                    <span className="l-pillar-idx">{String(i + 1).padStart(2, "0")}</span>
                    {item.href ? (
                      <a
                        className="l-pillar-meta"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.meta} <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="l-pillar-meta">{item.meta}</span>
                    )}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </DitherCard>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Built with Design Skill Showcase */}
        <section id="examples" className="l-section">
          <div className="l-wrap">
            <div className="l-head-split">
              <h2 className="l-h2">Three products, one craft floor.</h2>
              <div className="l-head-links">
                <p>
                  Every example followed the workflow from brief to verified render.
                </p>
                <div className="l-inline-links">
                  <Link href="/examples/directions">13 starter directions</Link>
                  <Link href="/examples/console">Relay dispatch console</Link>
                </div>
              </div>
            </div>

            <div className="l-showcase">
              {examples.map((e, i) => (
                <article key={e.slug} className="l-show-card">
                  <Link
                    className="l-show-shot"
                    href={`/examples/${e.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <span className="l-show-chrome">
                      <i />
                      <i />
                      <i />
                      <span>{e.name.toLowerCase().replace(/ /g, "")}.example</span>
                    </span>
                    <img
                      src={`/examples/${e.slug}${i === 0 ? "-tall" : ""}.webp`}
                      alt=""
                      width={i === 0 ? 1000 : 1200}
                      height={i === 0 ? 1094 : 800}
                      loading="lazy"
                    />
                  </Link>
                  <div className="l-show-body">
                    <span className="l-show-kind">{e.kind}</span>
                    <h3>
                      <Link href={`/examples/${e.slug}`}>{e.name}</Link>
                    </h3>
                    <p>{e.chosen}</p>
                    <div className="l-show-links">
                      <Link href={`/examples/${e.slug}`}>
                        Open example <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                      <Link href={`/examples/${e.slug}#design-notes`}>Design notes</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Asymmetric Editorial FAQ */}
        <section id="faq" className="l-section">
          <div className="l-wrap">
            <div className="l-faq-grid">
              <div className="l-faq-lead">
                <h2 className="l-h2">Questions</h2>
                <p>
                  Everything is plain Markdown and MIT licensed. Read the full reference library
                  or inspect the raw files on GitHub.
                </p>
              </div>
              <div className="l-faq">
                {faqs.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Paper Shaders Closing CTA */}
        <section id="install" className="l-section l-cta-wrap">
          <div className="l-wrap">
            <div className="l-cta">
              <div className="l-frame-art l-cta-art" aria-hidden="true">
                <CtaShader />
              </div>
              <h2 className="l-h2">Give your next build real taste.</h2>
              <p className="l-lede">
                Install Design Skill in one command, and pair with Glaze UI whenever your React
                project needs free shadcn/ui components.
              </p>
              <div className="l-cta-cmds">
                <CopyCode label="1. Install Design Skill" text={install} />
                <CopyCode label="2. Optional: Add Glaze UI theme" text={glazeInstall} />
              </div>
              <div className="l-actions">
                <Link className="l-btn l-btn-primary l-btn-lg" href="/docs/installation">
                  Installation guide
                </Link>
                <a
                  className="l-btn l-btn-secondary l-btn-lg"
                  href="https://glazeui.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore glazeui.xyz <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
