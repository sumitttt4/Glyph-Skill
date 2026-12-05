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
import { CtaShader, HeroShader, StageShader } from "./components/shaders";
import { examples } from "./examples/data";
import libraryNav from "./generated/library-nav.json";
import "./landing.css";
const install = "npx skills add sumitttt4/Glyph-Skill";
const referenceCount = libraryNav.filter((x) => x.file.includes("/references/")).length;
const kitCount = libraryNav.filter((x) => x.file.endsWith(".css")).length;
const facts = [
  ["1", "entry point", "SKILL.md routes the work"],
  [String(referenceCount), "focused references", "loaded only when relevant"],
  ["4", "request modes", "design, audit, vibe, prompt"],
  ["0", "API keys or services", "plain Markdown files"],
];
// Each stage lists the references SKILL.md tells the assistant to load there.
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
    text: "Resolve hierarchy, density and type with real content. Decide what carries the personality.",
    files: ["ux-writing", "visual-craft", "starter-kit", "design-tokens", "typography-rules"],
  },
  {
    Icon: Hammer,
    title: "Build & interact",
    text: "Use the project's actual stack. Implement every state, then add motion only where it explains.",
    files: ["implementation", "forms", "data-visualization", "component-rules", "motion-rules"],
  },
  {
    Icon: ScanSearch,
    title: "Verify & revise",
    text: "Inspect real renders, keyboard and small screens. Report what passed and what is still a risk.",
    files: ["accessibility-rules", "responsive-rules", "performance", "verification", "audit-rubric"],
  },
];
const defaults = [
  ["Dashboard", "Four KPI cards across the top", "Lead with the queue that needs a decision"],
  ["Landing page", "Centered hero, three feature cards", "Section order from the visitor's questions"],
  ["Color", "One accent on everything", "Roles for action, status and category"],
  ["Motion", "Every section fades in", "Animate what explains or confirms"],
  ["Done", "It builds, so it ships", "Renders checked at 320px, keyboard and failure states"],
];
const requests = [
  ["/design-skill design", "Compare directions and return implementation-ready decisions."],
  ["/design-skill audit", "Inspect the rendered UI and report concrete, observed fixes."],
  ["/design-skill vibe", "Write one complete implementation prompt for the build."],
  ["/design-skill prompt", "Turn approved decisions into reusable project rules."],
];
function Tag({ children }: { children: React.ReactNode }) {
  return <span className="tag">{children}</span>;
}
const faqs = [
  [
    "What is Design Skill?",
    `A free, MIT-licensed frontend design skill for AI coding assistants: one SKILL.md entry point, ${referenceCount} focused Markdown references and ${kitCount} CSS kits. It guides the assistant from brief and direction to working UI states and checked renders.`,
  ],
  [
    "How do I install it?",
    "Run npx skills add sumitttt4/Glyph-Skill in your project and choose design-skill. Or copy skills/design-skill into your agent's skills folder. No API key or service is needed.",
  ],
  [
    "Does it force one look?",
    "No. An existing brand always comes first. New projects choose from thirteen style directions and five hero patterns, picked for the product and audience.",
  ],
  [
    "How does it work with Glaze UI?",
    "Design Skill decides what to build. Glaze UI (glazeui.xyz) is a free shadcn/ui registry from the same author with UI, AI and voice components in Normal, Glass, Frost and Aurora finishes. Use it when a React project has no component library.",
  ],
];
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Design Skill",
      url: "https://designskill.site/",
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
      author: { "@type": "Person", name: "Sumit Sharma", url: "https://sumit-pfp.vercel.app/" },
      description:
        "Frontend design skill for AI coding assistants: understand the product, choose a direction, build working states and verify real renders.",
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
        <section className="hero wrap">
          <div className="hero-copy">
            <span className="pill">
              <b>Open source</b> Design skill for coding assistants
            </span>
            <h1>
              Give the design <em>a little more thought.</em>
            </h1>
            <p>
              Design Skill teaches your coding assistant to understand the product,
              choose a direction, build the interface and check what it actually
              rendered.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-solid" href="#install">
                Install Design Skill
                <span className="btn-icon">
                  <ArrowRight size={14} />
                </span>
              </Link>
              <Link className="btn btn-line" href="/docs">
                Read the docs <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="hero-install">
              <CopyCode label="Install with the skills CLI" text={install} />
            </div>
          </div>
          <div className="scene hero-scene">
            <div className="scene-art" aria-hidden="true">
              <HeroShader />
            </div>
            <span className="chip chip-a" aria-hidden="true">
              <i /> SKILL.md loaded
            </span>
            <span className="chip chip-b" aria-hidden="true">
              <i /> 3 directions compared
            </span>
            <span className="chip chip-c" aria-hidden="true">
              <i /> Verified at 320px
            </span>
            <HeroSession />
          </div>
        </section>
        <dl className="facts wrap">
          {facts.map(([n, label, note]) => (
            <div key={label}>
              <dt>{n}</dt>
              <dd>
                <strong>{label}</strong>
                <span>{note}</span>
              </dd>
            </div>
          ))}
        </dl>
        <section id="examples" className="block wrap">
          <div className="block-head">
            <Tag>Built with Design Skill</Tag>
            <h2>Three products. One craft baseline.</h2>
            <p>
              Each page followed the Design Skill workflow and its visual craft
              reference, from brief to verified render. Open one to see the
              decisions behind it.
            </p>
          </div>
          <div className="showcase">
            {examples.map((e, i) => (
              <article key={e.slug} className="show-card">
                <Link className="show-shot" href={`/examples/${e.slug}`} tabIndex={-1} aria-hidden="true">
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
          <Link className="show-more" href="/examples/directions">
            <span>
              <b>One kit, thirteen directions.</b> The same starter kit as a bakery,
              festival, clinic, jeweller, dev tool and more.
            </span>
            <ArrowRight size={16} />
          </Link>
          <Link className="show-more" href="/examples/console">
            <span>
              <b>Not just landing pages.</b> Relay, a dispatch console built with the
              product kit: shell, queue, filters, density, dark mode and Undo.
            </span>
            <ArrowRight size={16} />
          </Link>
          <a className="show-more" href="https://glazeui.xyz">
            <span>
              <b>Need components too?</b> Glaze UI is our free shadcn/ui registry:
              UI, AI and voice components in four finishes, at glazeui.xyz.
            </span>
            <ArrowUpRight size={16} />
          </a>
          <p className="fineprint">
            Fictional products and sample data, designed and built with Design Skill
            for this site.
          </p>
        </section>
        <section id="workflow" className="block wrap">
          <div className="block-head">
            <Tag>Workflow</Tag>
            <h2>Four stages. Only the guidance each one needs.</h2>
            <p>
              The assistant starts with one entry point and loads focused
              references as the work moves forward, instead of reading every
              rule for every task.
            </p>
          </div>
          <ol className="stages">
            {stages.map(({ Icon, title, text, files }, i) => (
              <li key={title} className={`stage s${i + 1}`}>
                <div className="stage-art" aria-hidden="true">
                  <StageShader index={i} />
                </div>
                <div className="stage-top">
                  <span className="stage-n">.0{i + 1}</span>
                  <Icon size={20} aria-hidden="true" />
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
        </section>
        <section id="walkthrough" className="block block-tint">
          <div className="wrap">
            <div className="block-head">
              <Tag>Walkthrough</Tag>
              <h2>Different products. Different decisions.</h2>
              <p>
                Same skill, three briefs. Pick one to see how the task shapes the
                composition, not a house style.
              </p>
            </div>
            <Walkthrough />
          </div>
        </section>
        <section id="defaults" className="block wrap">
          <div className="block-head">
            <Tag>Defaults vs decisions</Tag>
            <h2>Less autopilot. More intention.</h2>
            <p>
              Familiar patterns are allowed. Design Skill asks the assistant to choose
              them on purpose.
            </p>
          </div>
          <div className="compare" role="table" aria-label="Defaults compared with Design Skill decisions">
            <div className="compare-row compare-head" role="row">
              <span role="columnheader">Area</span>
              <span role="columnheader">Unconsidered default</span>
              <span role="columnheader">With a Design Skill pass</span>
            </div>
            {defaults.map(([area, before, after]) => (
              <div className="compare-row" role="row" key={area}>
                <span role="rowheader">{area}</span>
                <span role="cell">{before}</span>
                <span role="cell">
                  <ArrowRight size={15} aria-hidden="true" />
                  {after}
                </span>
              </div>
            ))}
          </div>
          <p className="fineprint">
            Illustrative patterns summarized from the skill’s references, not
            measured results.
          </p>
        </section>
        <section id="inside" className="block wrap">
          <div className="block-head">
            <Tag>What you get</Tag>
            <h2>Ask in plain language, or use a request mode.</h2>
            <p>
              Request modes are conventions your assistant understands, not CLI
              commands. Everything ships as readable Markdown.
            </p>
          </div>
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
              </div>
              <div className="tree-file">
                <Folder size={15} aria-hidden="true" />
                <code>references/</code>
                <span>{referenceCount} files</span>
              </div>
              <div className="tree-file">
                <Folder size={15} aria-hidden="true" />
                <code>assets/</code>
                <span>{kitCount} CSS kits · 13 directions</span>
              </div>
              <div className="tree-file">
                <FileText size={15} aria-hidden="true" />
                <code>LICENSE · THIRD_PARTY_NOTICES.md</code>
              </div>
              <Link className="tree-link" href="/docs/library">
                Read every file in the docs <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
        <section id="faq" className="block wrap">
          <div className="block-head">
            <Tag>Questions</Tag>
            <h2>Short answers.</h2>
          </div>
          <div className="faq">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="install" className="cta wrap">
          <div className="scene cta-inner">
            <div className="scene-art" aria-hidden="true">
              <CtaShader />
            </div>
            <div>
              <Tag>Install</Tag>
              <h2>Bring Design Skill to your next build.</h2>
              <p>
                One command from your project directory. Choose{" "}
                <code>design-skill</code> when the installer asks. Agent support depends
                on your installer.
              </p>
              <Link className="cta-link" href="/docs/installation">
                Installation & troubleshooting <ArrowRight size={16} />
              </Link>
            </div>
            <div className="cta-command">
              <CopyCode label="Terminal" text={install} />
              <p>
                Prefer to read first? Clone the repo and run{" "}
                <code>npx skills add . --skill design-skill</code>.
              </p>
              <p>
                Need components too? <a href="https://glazeui.xyz">Glaze</a> is our
                free shadcn/ui registry, built to the same craft baseline.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
