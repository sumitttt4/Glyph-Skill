import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  FileText,
  Folder,
  Hammer,
  LayoutGrid,
  ScanSearch,
} from "lucide-react";
import { Header, Footer } from "./components/shell";
import { CopyCode } from "./components/controls";
import { Walkthrough } from "./components/walkthrough";
import { HeroSession } from "./components/hero-session";
import { GlazeShowcase } from "./components/glaze-showcase";
import { GitHubStars } from "./components/github-stars";
import { HeroShader, StageShader } from "./components/shaders";
import { examples } from "./examples/data";
import libraryNav from "./generated/library-nav.json";
import "./landing.css";

const install = "npx skills add sumitttt4/Glyph-Skill";
const glazeInstall = "npx shadcn@latest add sumitttt4/glazeui/glaze#main";
const referenceCount = libraryNav.filter((x) => x.file.includes("/references/")).length;
const kitCount = libraryNav.filter((x) => x.file.endsWith(".css")).length;

const stages = [
  {
    Icon: Compass,
    title: "Understand & choose",
    text: "Inspect the existing UI, find the primary task and compare meaningfully different compositions.",
    files: ["category-playbook", "style-directions", "landing-composition", "product-ui"],
  },
  {
    Icon: LayoutGrid,
    title: "Compose & express",
    text: "Write real copy first, resolve hierarchy and density, and choose what carries personality.",
    files: ["ux-writing", "visual-craft", "starter-kit", "glaze-ui", "design-tokens"],
  },
  {
    Icon: Hammer,
    title: "Build & interact",
    text: "Use the project's actual stack. Implement every state, then add motion only where it explains.",
    files: ["implementation", "ai-interfaces", "forms", "data-visualization", "motion-rules"],
  },
  {
    Icon: ScanSearch,
    title: "Verify & revise",
    text: "Inspect real renders, keyboard navigation and 320px screens. Report what passed and what remains a risk.",
    files: ["accessibility-rules", "responsive-rules", "performance", "verification", "audit-rubric"],
  },
];

const defaults = [
  ["Dashboard", "Four KPI cards across the top", "Lead with the queue that needs a decision"],
  ["Landing page", "Centered hero, three feature cards", "Section order driven by the visitor's questions"],
  ["Components", "Hand-rolled controls with uneven focus", "Existing system first, or Glaze UI (glazeui.xyz) with mapped tokens"],
  ["Copy & voice", "Superlatives and em-dash-heavy filler", "Specific claims, active verbs and clean punctuation"],
  ["Color", "One accent painted on everything", "Distinct roles for action, status, category and glass depth"],
  ["Motion", "Every section fades in on scroll", "Animate only what explains, transitions or confirms"],
  ["Done", "It builds, so it ships", "Renders checked at 320px, keyboard and failure states"],
];

const requests = [
  ["/design-skill design", "Compare directions and return implementation-ready decisions."],
  ["/design-skill audit", "Inspect the rendered UI and report concrete, observed fixes."],
  ["/design-skill vibe", "Write one complete implementation prompt for the build."],
  ["/design-skill prompt", "Turn approved decisions into reusable project rules."],
];

const faqs = [
  [
    "What is Design Skill?",
    `A free, MIT-licensed frontend design skill for AI coding assistants: one SKILL.md entry point, ${referenceCount} focused Markdown references and ${kitCount} CSS kits. It guides the assistant from brief and visual direction to working UI states and verified renders.`,
  ],
  [
    "How do I install it?",
    "Run npx skills add sumitttt4/Glyph-Skill in your project and select design-skill. You can also copy skills/design-skill directly into your agent's skills folder. No API key or background service is required.",
  ],
  [
    "How does Design Skill work with Glaze UI?",
    "Design Skill guides composition, typography, layout, copy and verification. Glaze UI (glazeui.xyz) is a free Apache-2.0 shadcn/ui registry from the same author with UI, AI and voice components in Normal, Glass, Frost and Aurora finishes. The bundled glaze-ui.md reference tells your assistant when and how to pair them.",
  ],
  [
    "Does it force one aesthetic or template?",
    "No. An existing brand always comes first. Greenfield projects choose from thirteen style directions, five hero patterns and product density modes matched to the product and audience.",
  ],
  [
    "Which AI coding assistants work with it?",
    "Any assistant that reads Markdown skills or project instructions, including Claude Code, Cursor, Windsurf, Codex and Antigravity. Agents can also read the index at https://designskill.site/llms.txt.",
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

function Chapter({
  id,
  index,
  name,
  note,
  title,
  subtitle,
  description,
  cta,
  children,
}: {
  id: string;
  index: string;
  name: string;
  note?: string;
  title: string;
  subtitle: string;
  description?: string;
  cta?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="chapter wrap">
      <div className="chapter-head">
        <div className="chapter-marker">
          <p>
            <span>{index}</span>
            {name}
          </p>
          {note ? <p className="chapter-note">{note}</p> : null}
        </div>
        <div className="chapter-copy">
          <h2>
            {title}
            <span>{subtitle}</span>
          </h2>
          {description ? <p className="chapter-desc">{description}</p> : null}
          {cta ? <div className="chapter-cta">{cta}</div> : null}
        </div>
      </div>
      <div className="chapter-body">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header />
      <main id="main" className="landing">
        <section className="hero wrap">
          <div className="hero-top">
            <div className="hero-title-col">
              <h1>
                Meet Design Skill
                <span>Frontend design judgment for AI coding assistants.</span>
              </h1>
              <div className="hero-actions">
                <Link className="p-btn p-btn-solid" href="#install">
                  Install Design Skill <ArrowRight size={15} />
                </Link>
                <Link className="p-btn p-btn-ghost" href="/docs">
                  Read the docs <ArrowUpRight size={15} />
                </Link>
                <a
                  className="p-btn p-btn-ghost"
                  href="https://github.com/sumitttt4/Glyph-Skill"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Star on GitHub <GitHubStars />
                </a>
              </div>
            </div>

            <div className="hero-side-col">
              <p>
                An open-source Markdown skill bundle that teaches coding
                assistants to understand the product, choose a direction, pair
                with{" "}
                <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
                  Glaze UI
                </a>{" "}
                components, build every UI state and verify rendered screens.
              </p>
              <div className="hero-install">
                <CopyCode label="Install via skills CLI" text={install} />
              </div>
            </div>
          </div>

          <div className="scene hero-scene">
            <div className="scene-art" aria-hidden="true">
              <HeroShader />
            </div>
            <HeroSession />
          </div>

          <dl className="facts" aria-label="Skill bundle overview">
            <div>
              <dt>1</dt>
              <dd>
                <strong>Entry point</strong>
                <span>SKILL.md routes every task</span>
              </dd>
            </div>
            <div>
              <dt>{referenceCount}</dt>
              <dd>
                <strong>Focused references</strong>
                <span>Loaded only when relevant</span>
              </dd>
            </div>
            <div>
              <dt>160+</dt>
              <dd>
                <strong>Glaze UI components</strong>
                <span>Paired registry at glazeui.xyz</span>
              </dd>
            </div>
            <div>
              <dt>0</dt>
              <dd>
                <strong>API keys or services</strong>
                <span>Plain MIT Markdown files</span>
              </dd>
            </div>
          </dl>
        </section>

        <Chapter
          id="glaze"
          index="01"
          name="Glaze UI"
          note="glazeui.xyz"
          title="Design Skill decides what to build."
          subtitle="Glaze UI gives you the components."
          description="Built by the same author on shadcn/ui, Base UI and Tailwind CSS 4. Switch finishes live below across Normal, Glass, Frost and Aurora without rewriting component markup."
          cta={
            <a
              className="p-link"
              href="https://glazeui.xyz"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore glazeui.xyz <ArrowUpRight size={15} />
            </a>
          }
        >
          <GlazeShowcase />
        </Chapter>

        <Chapter
          id="examples"
          index="02"
          name="Built with it"
          note="Three products"
          title="Three products."
          subtitle="One craft baseline."
          description="Each page followed the Design Skill workflow from brief to verified render. Open any example to inspect the decisions and tradeoffs behind it."
        >
          <div className="showcase">
            {examples.map((e, i) => (
              <article key={e.slug} className="show-card">
                <Link
                  className="show-shot"
                  href={`/examples/${e.slug}`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <span className="show-chrome">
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
                <div className="show-body">
                  <span className="show-kind">{e.kind}</span>
                  <h3>
                    <Link href={`/examples/${e.slug}`}>{e.name}</Link>
                  </h3>
                  <p>{e.chosen}</p>
                  <div className="show-links">
                    <Link href={`/examples/${e.slug}`}>
                      Open example <ArrowUpRight size={14} />
                    </Link>
                    <Link href={`/examples/${e.slug}#design-notes`}>Design notes</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="show-more-grid">
            <Link className="show-more" href="/examples/directions">
              <span>
                <b>One kit, thirteen directions.</b> The same starter kit styled
                as a bakery, festival, clinic, jeweller and dev tool.
              </span>
              <ArrowRight size={16} />
            </Link>
            <Link className="show-more" href="/examples/console">
              <span>
                <b>Not just landing pages.</b> Relay, a dispatch console with
                shell, queue, filters, density, dark mode and Undo.
              </span>
              <ArrowRight size={16} />
            </Link>
          </div>
          <p className="fineprint">
            Fictional products and sample data, designed and built with Design
            Skill for this site.
          </p>
        </Chapter>

        <Chapter
          id="workflow"
          index="03"
          name="Workflow"
          note="Four stages"
          title="Four stages."
          subtitle="Only the guidance each task needs."
          description="Your assistant starts with one entry point and loads focused references as the work moves forward, instead of reading every rule for every task."
        >
          <ol className="stages">
            {stages.map(({ Icon, title, text, files }, i) => (
              <li key={title} className={`stage s${i + 1}`}>
                <div className="stage-art" aria-hidden="true">
                  <StageShader index={i} />
                </div>
                <div className="stage-top">
                  <span className="stage-n">0{i + 1}</span>
                  <Icon size={18} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <ul aria-label={`${title} references`}>
                  {files.map((f) => (
                    <li key={f}>
                      <Link href={`/docs/library/${f}`}>
                        <code>{f}.md</code>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Chapter>

        <Chapter
          id="walkthrough"
          index="04"
          name="Walkthrough"
          note="Three briefs"
          title="Different products."
          subtitle="Different decisions."
          description="Same skill, three briefs. Pick a scenario to see how the product task shapes the composition rather than repeating a house style."
        >
          <Walkthrough />
        </Chapter>

        <Chapter
          id="defaults"
          index="05"
          name="Decisions"
          note="Defaults vs craft"
          title="Less autopilot."
          subtitle="More intention."
          description="Familiar patterns are allowed. Design Skill asks the assistant to choose layout, components and copy on purpose."
        >
          <div className="compare-wrap">
            <table className="compare-table" aria-label="Defaults compared with Design Skill decisions">
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Unconsidered default</th>
                  <th scope="col">With a Design Skill pass</th>
                </tr>
              </thead>
              <tbody>
                {defaults.map(([area, before, after]) => (
                  <tr key={area}>
                    <th scope="row">{area}</th>
                    <td className="compare-before">{before}</td>
                    <td className="compare-after">
                      <ArrowRight size={14} aria-hidden="true" />
                      <span>{after}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fineprint">
            Illustrative patterns summarized from the skill&apos;s references,
            not measured benchmark claims.
          </p>
        </Chapter>

        <Chapter
          id="inside"
          index="06"
          name="Bundle"
          note="Plain Markdown"
          title="Ask in plain language."
          subtitle="Or use a request mode."
          description="Request modes are conventions your assistant understands, not CLI commands. Everything ships as readable Markdown you can inspect and adapt."
        >
          <div className="inside">
            <ul className="requests">
              {requests.map(([name, text]) => (
                <li key={name}>
                  <code>{name}</code>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <div className="tree">
              <div className="tree-root">
                <Folder size={16} aria-hidden="true" /> skills/design-skill/
              </div>
              <div className="tree-file">
                <FileText size={15} aria-hidden="true" />
                <code>SKILL.md</code>
                <span>entry router</span>
              </div>
              <div className="tree-file">
                <Folder size={15} aria-hidden="true" />
                <code>references/</code>
                <span>{referenceCount} files (incl. glaze-ui.md)</span>
              </div>
              <div className="tree-file">
                <Folder size={15} aria-hidden="true" />
                <code>assets/</code>
                <span>{kitCount} CSS kits, 13 directions</span>
              </div>
              <div className="tree-file">
                <FileText size={15} aria-hidden="true" />
                <code>LICENSE, THIRD_PARTY_NOTICES.md</code>
              </div>
              <div className="tree-actions">
                <Link className="tree-link" href="/docs/library">
                  Read every file in docs <ArrowRight size={15} />
                </Link>
                <Link className="tree-link tree-muted" href="/llms.txt">
                  /llms.txt
                </Link>
              </div>
            </div>
          </div>
        </Chapter>

        <Chapter
          id="faq"
          index="07"
          name="Questions"
          note="FAQ"
          title="Short answers."
          subtitle="For developers and agents."
        >
          <div className="faq">
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </Chapter>

        <section id="install" className="closing wrap">
          <div className="closing-head">
            <h2>
              From brief to verified UI.
              <span>Install in one command.</span>
            </h2>
          </div>
          <div className="closing-commands">
            <CopyCode label="1. Install Design Skill" text={install} />
            <CopyCode label="2. Optional: Add Glaze UI theme" text={glazeInstall} />
          </div>
          <div className="closing-links">
            <Link className="p-btn p-btn-solid" href="/docs/installation">
              Installation guide <ArrowRight size={15} />
            </Link>
            <a
              className="p-btn p-btn-ghost"
              href="https://glazeui.xyz"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit glazeui.xyz <ArrowUpRight size={15} />
            </a>
            <a
              className="p-btn p-btn-ghost"
              href="https://github.com/sumitttt4/Glyph-Skill"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <GitHubStars />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
