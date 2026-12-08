import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import "@fontsource-variable/inter/opsz.css";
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

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header />
      <main id="main" className="landing">
        <section className="l-hero">
          <div className="l-wrap">
            <a
              className="l-pill"
              href="https://glazeui.xyz"
              target="_blank"
              rel="noopener noreferrer"
            >
              <b>Open source</b> Built for coding agents · paired with glazeui.xyz <ArrowRight size={13} />
            </a>
            <h1 className="l-display">
              Ship real interface craft with your coding assistant.
            </h1>
            <p className="l-lede">
              One Markdown entry point and {referenceCount} focused guides that turn
              Claude Code, Cursor, Codex and Antigravity into disciplined UI builders,
              paired with{" "}
              <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
                Glaze UI
              </a>{" "}
              components.
            </p>
            <div className="l-actions">
              <Link className="l-btn l-btn-primary l-btn-lg" href="/docs">
                Read the docs <ArrowUpRight size={15} />
              </Link>
              <CopyInline text={install} />
            </div>
            <p className="l-proof">
              MIT licensed · {referenceCount} focused guides · 160+ Glaze UI components · WCAG AA verified · zero API keys
            </p>

            <div className="l-frame l-hero-frame">
              <div className="l-frame-art" aria-hidden="true">
                <HeroShader />
              </div>
              <SkillWindow referenceCount={referenceCount} />
            </div>
          </div>
        </section>

        <section id="glaze" className="l-section">
          <div className="l-wrap">
            <div className="l-head">
              <span className="l-eyebrow">What you get</span>
              <h2 className="l-h2">Better decisions, paired with real components.</h2>
              <p>
                Rules clear the boilerplate. Your assistant spends its tokens on
                product fit, real content and verified craft.
              </p>
            </div>

            <div className="l-bento">
              <DitherCard className="l-card l-span-7" shapeIndex={0}>
                <div className="l-card-visual l-v-match">
                  {[
                    ["Landing brief", "landing-composition.md", "5 heroes"],
                    ["React + Tailwind", "glaze-ui.md · glazeui.xyz", "160+ parts"],
                    ["AI chat / agent", "ai-interfaces.md", "Streaming"],
                  ].map(([a, b, tag]) => (
                    <div key={a} className="l-match">
                      <span>{a}</span>
                      <i />
                      <span>{b}</span>
                      <b>{tag}</b>
                    </div>
                  ))}
                </div>
                <div className="l-card-body">
                  <h3>Selective routing, never a bloated prompt</h3>
                  <p>
                    SKILL.md loads only the references a task needs instead of
                    dumping every rule into context.
                  </p>
                </div>
              </DitherCard>

              <DitherCard className="l-card l-span-5" shapeIndex={1}>
                <div className="l-card-visual l-v-glaze">
                  {[
                    ["Normal", "Opaque crisp surfaces"],
                    ["Glass", "Smoky translucent layers"],
                    ["Frost", "Clear frosted panels"],
                    ["Aurora", "Frost over moving light"],
                  ].map(([name, desc]) => (
                    <div key={name}>
                      <span>{name}</span>
                      <em>{desc}</em>
                    </div>
                  ))}
                </div>
                <div className="l-card-body">
                  <h3>
                    Paired with{" "}
                    <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
                      Glaze UI <ArrowUpRight size={15} />
                    </a>
                  </h3>
                  <p>
                    Free Apache-2.0 shadcn/ui registry from the same author: UI,
                    AI &amp; voice components in four switchable finishes.
                  </p>
                </div>
              </DitherCard>

              <DitherCard className="l-card l-span-5" shapeIndex={2}>
                <div className="l-card-visual l-v-modes">
                  {[
                    ["/design-skill design", "Compare directions"],
                    ["/design-skill audit", "Observed UI fixes"],
                    ["/design-skill vibe", "Full build prompt"],
                    ["/design-skill prompt", "Reusable project rules"],
                  ].map(([cmd, note]) => (
                    <div key={cmd}>
                      <code>{cmd}</code>
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
                <div className="l-card-body">
                  <h3>Four request modes or plain language</h3>
                  <p>
                    Conventions your coding assistant understands out of the box,
                    shipped as readable Markdown.
                  </p>
                </div>
              </DitherCard>

              <DitherCard className="l-card l-span-7" shapeIndex={3}>
                <div className="l-card-visual l-v-check">
                  {[
                    ["Desktop & 320px mobile reflow verified", "0 overflow"],
                    ["WCAG AA contrast in light & dark themes", "7.2:1 text"],
                    ["Keyboard order & visible focus rings", "Tab pass"],
                    ["Anti-slop gate (no purple-blue or em dashes)", "0 tells"],
                  ].map(([label, metric]) => (
                    <div key={label} className="is-done">
                      <i><Check size={11} strokeWidth={3} /></i>
                      <span>{label}</span>
                      <b>{metric}</b>
                    </div>
                  ))}
                </div>
                <div className="l-card-body">
                  <h3>Measured verification built into the loop</h3>
                  <p>
                    A green build is not a finished UI. The skill checks rendered
                    views, contrast ratios, keyboard flow and anti-slop rules before handoff.
                  </p>
                </div>
              </DitherCard>
            </div>
          </div>
        </section>

        <section id="compare" className="l-section">
          <div className="l-wrap">
            <div className="l-head">
              <span className="l-eyebrow">Why a skill matters</span>
              <h2 className="l-h2">Same prompt. Different discipline.</h2>
              <p>
                Toggle between a raw prompt output and the exact same brief run through
                Design Skill&apos;s contract, anti-slop gate and craft baseline.
              </p>
            </div>
            <BeforeAfter />
          </div>
        </section>

        <section id="examples" className="l-section">
          <div className="l-wrap">
            <div className="l-head">
              <span className="l-eyebrow">Built with Design Skill</span>
              <h2 className="l-h2">Three products. One craft baseline.</h2>
              <p>
                Each page followed the Design Skill workflow from brief to
                verified render. Open any example to inspect the decisions behind it.
              </p>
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
                        Open example <ArrowUpRight size={14} />
                      </Link>
                      <Link href={`/examples/${e.slug}#design-notes`}>Design notes</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="l-more-grid">
              <Link className="l-more" href="/examples/directions">
                <span>
                  <b>One kit, thirteen directions.</b> Same starter kit styled across
                  thirteen distinct visual directions.
                </span>
                <ArrowRight size={16} />
              </Link>
              <Link className="l-more" href="/examples/console">
                <span>
                  <b>Not just landing pages.</b> Relay dispatch console with shell,
                  queue, filters, density and Undo.
                </span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section id="workflow" className="l-section">
          <div className="l-wrap">
            <div className="l-head">
              <span className="l-eyebrow">Architecture</span>
              <h2 className="l-h2">Five layers. Selective context.</h2>
              <p>
                Works with Claude Code, Cursor, Windsurf, Codex and Antigravity,
                or directly via <Link href="/llms">/llms</Link>. Click any layer to inspect
                what the assistant loads.
              </p>
            </div>
            <SkillStack />
            <ol className="l-steps l-steps-compact">
              {[
                [
                  "Install",
                  "Run npx skills add sumitttt4/Glyph-Skill. Add Glaze UI if your React project needs components.",
                ],
                [
                  "Compose",
                  "Share the product, audience and real content. The assistant loads only the guides that fit.",
                ],
                [
                  "Verify",
                  "Inspect real desktop and 320px renders, keyboard navigation, contrast and edge states.",
                ],
              ].map(([t, d], i) => (
                <DitherCard as="li" key={t} shapeIndex={i}>
                  <span>{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </DitherCard>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="l-section">
          <div className="l-wrap">
            <div className="l-head">
              <h2 className="l-h2">Questions</h2>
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
        </section>

        <section id="install" className="l-section l-cta-wrap">
          <div className="l-wrap">
            <div className="l-cta">
              <div className="l-frame-art l-cta-art" aria-hidden="true">
                <CtaShader />
              </div>
              <h2 className="l-h2">Give your next build a little more thought.</h2>
              <p className="l-lede">
                Install Design Skill in one command, and pair with Glaze UI whenever
                you need free React and shadcn/ui components.
              </p>
              <div className="l-cta-cmds">
                <CopyCode label="1. Install Design Skill" text={install} />
                <CopyCode label="2. Optional: Add Glaze UI theme" text={glazeInstall} />
              </div>
              <div className="l-actions">
                <Link className="l-btn l-btn-primary l-btn-lg" href="/docs/installation">
                  Installation guide <ArrowRight size={15} />
                </Link>
                <a
                  className="l-btn l-btn-secondary l-btn-lg"
                  href="https://glazeui.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore glazeui.xyz <ArrowUpRight size={15} />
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
