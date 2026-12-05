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
  Star,
} from "lucide-react";
import { Header, Footer } from "./components/shell";
import { CopyCode } from "./components/controls";
import { Walkthrough } from "./components/walkthrough";
import { HeroSession } from "./components/hero-session";
import { GlazeShowcase } from "./components/glaze-showcase";
import { GitHubStarMetric, GitHubStarsButton } from "./components/github-stars";
import { CtaShader, HeroShader, StageShader } from "./components/shaders";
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
    text: "Inspect the existing UI, identify the primary task and compare meaningfully different compositions.",
    files: ["category-playbook", "style-directions", "landing-composition", "product-ui"],
  },
  {
    Icon: LayoutGrid,
    title: "Compose & express",
    text: "Write real copy first, resolve hierarchy and density, and choose what carries brand personality.",
    files: ["ux-writing", "visual-craft", "starter-kit", "glaze-ui", "design-tokens"],
  },
  {
    Icon: Hammer,
    title: "Build & interact",
    text: "Use the project's real stack, implement every state, and add motion only where it clarifies.",
    files: ["implementation", "ai-interfaces", "forms", "data-visualization", "motion-rules"],
  },
  {
    Icon: ScanSearch,
    title: "Verify & revise",
    text: "Inspect rendered desktop and 320px screens, keyboard order and contrast. Report remaining risks.",
    files: ["accessibility-rules", "responsive-rules", "performance", "verification", "audit-rubric"],
  },
];

const defaults = [
  ["Dashboard", "Four KPI cards across the top", "Lead with the queue that needs a decision"],
  ["Landing page", "Centered hero, three feature cards", "Section order driven by the visitor's real questions"],
  ["Components", "Hand-rolled buttons with inconsistent focus", "Existing system first, or Glaze UI (glazeui.xyz) with matched tokens"],
  ["Copy & voice", "Superlatives and em-dash-heavy filler", "Specific claims, active verbs and clean punctuation"],
  ["Color", "One accent painted on every surface", "Distinct roles for action, status, category and glass depth"],
  ["Motion", "Every section fades up on scroll", "Animate only what explains, transitions or confirms"],
  ["Verification", "It compiles, so it ships", "Checked at 320px, keyboard navigation, contrast and error states"],
];

const requests = [
  ["/design-skill design", "Compare fitting directions and return implementation-ready decisions."],
  ["/design-skill audit", "Inspect rendered UI and source code, then report observed fixes by severity."],
  ["/design-skill vibe", "Produce one self-contained implementation prompt with composition, states and checks."],
  ["/design-skill prompt", "Turn approved decisions into concise, reusable project design rules."],
];

const faqs = [
  {
    q: "What is Design Skill?",
    a: `Design Skill is a free, open-source MIT frontend design skill for AI coding assistants. It bundles one routing entry point (SKILL.md), ${referenceCount} focused Markdown references and ${kitCount} CSS starter kits that guide assistants from product brief and visual direction to working UI states and rendered verification.`,
  },
  {
    q: "How do I install Design Skill in my coding assistant?",
    a: "Run npx skills add sumitttt4/Glyph-Skill from your project directory and select design-skill when prompted. You can also clone the repository and copy the skills/design-skill directory directly into your agent's skills folder. No API key, login or background service is required.",
  },
  {
    q: "How does Design Skill work with Glaze UI (glazeui.xyz)?",
    a: "Design Skill guides architecture, typography, layout, copy and verification; Glaze UI provides the free Apache-2.0 React and shadcn/ui component registry built by the same author. When a React + Tailwind project lacks a component library, the bundled glaze-ui.md reference tells your assistant how to install Glaze components and choose between Normal, Glass, Frost and Aurora finishes.",
  },
  {
    q: "Does Design Skill force one visual aesthetic or template?",
    a: "No. Design Skill supports judgment rather than a house style. Existing brand systems always take precedence, and greenfield projects choose from thirteen style directions, five hero patterns and product density modes matched to the audience and task.",
  },
  {
    q: "Which AI coding tools can read Design Skill?",
    a: "Any coding assistant or agent that reads Markdown skill bundles or project instructions can use Design Skill, including Claude Code, Cursor, Windsurf, Codex and Antigravity. Agents can also read the machine-readable index directly at https://designskill.site/llms.txt.",
  },
  {
    q: "What makes Design Skill different from a single system prompt?",
    a: "Instead of stuffing conflicting aesthetic rules into one giant prompt, SKILL.md routes the assistant to load only the references relevant to the current stage: landing composition, product UI, forms, AI interfaces, Glaze UI pairing, accessibility or the scored audit rubric.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://designskill.site/#website",
      name: "Design Skill",
      url: "https://designskill.site/",
      description:
        "Open-source frontend design skill for AI coding assistants, paired with Glaze UI components.",
      inLanguage: "en-US",
      publisher: { "@id": "https://designskill.site/#author" },
    },
    {
      "@type": "Person",
      "@id": "https://designskill.site/#author",
      name: "Sumit Sharma",
      url: "https://sumit-pfp.vercel.app/",
      sameAs: [
        "https://github.com/sumitttt4",
        "https://x.com/sumitthq",
        "https://glazeui.xyz",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://designskill.site/#software",
      name: "Design Skill",
      alternateName: ["Glyph Skill", "design-skill"],
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Cross-platform",
      url: "https://designskill.site/",
      downloadUrl: "https://github.com/sumitttt4/Glyph-Skill",
      codeRepository: "https://github.com/sumitttt4/Glyph-Skill",
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      dateModified: "2026-12-05",
      author: { "@id": "https://designskill.site/#author" },
      description: `An open-source Markdown frontend design skill for AI coding assistants with ${referenceCount} focused references, ${kitCount} CSS kits and Glaze UI component pairing.`,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Selective Markdown reference loading via SKILL.md",
        "13 style directions and 5 landing hero patterns",
        "Product UI, forms, data visualization and AI interface guidance",
        "Glaze UI (glazeui.xyz) component and 4-material finish pairing",
        "Scored UI audit rubric and verification checklist",
      ],
    },
    {
      "@type": "HowTo",
      name: "How to install and use Design Skill with an AI coding assistant",
      description: "Add Design Skill to your repository and run a deliberate frontend design pass.",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Install the skill bundle",
          text: "Run npx skills add sumitttt4/Glyph-Skill in your project directory and choose design-skill.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Optional: add Glaze UI components",
          text: "For React and Tailwind projects without a component library, run npx shadcn@latest add sumitttt4/glazeui/glaze#main.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Describe the product and primary task",
          text: "Ask your assistant with /design-skill design, /design-skill audit, /design-skill vibe or natural language, supplying real content and constraints.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://designskill.site/#faq",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="tag">{children}</span>;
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
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-meta">
                <span className="pill">
                  <b>Open source</b> MIT Markdown skill
                </span>
                <a className="pill pill-link" href="#glaze">
                  Paired with <strong>glazeui.xyz</strong> <ArrowUpRight size={13} />
                </a>
              </div>

              <h1>Give your coding assistant real design judgment.</h1>

              <p className="hero-lede">
                Design Skill is an open-source frontend skill bundle for AI
                coding assistants. It guides your agent to understand the
                product, compare distinct compositions, pair with{" "}
                <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
                  Glaze UI
                </a>{" "}
                components, implement every UI state and verify rendered screens
                before shipping.
              </p>

              <div className="hero-actions">
                <Link className="btn btn-solid" href="#install">
                  Install Design Skill
                  <span className="btn-icon">
                    <ArrowRight size={14} />
                  </span>
                </Link>
                <GitHubStarsButton variant="hero" />
                <Link className="btn btn-line" href="/docs">
                  Read the docs <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="hero-install">
                <CopyCode label="Install via skills CLI" text={install} />
              </div>
            </div>

            <div className="scene hero-scene">
              <div className="scene-art" aria-hidden="true">
                <HeroShader />
              </div>
              <HeroSession />
            </div>
          </div>
        </section>

        <dl className="facts wrap" aria-label="Design Skill overview metrics">
          <div>
            <dt>1</dt>
            <dd>
              <strong>Routing entry point</strong>
              <span>SKILL.md loads only what fits</span>
            </dd>
          </div>
          <div>
            <dt>{referenceCount}</dt>
            <dd>
              <strong>Focused references</strong>
              <span>Craft, product UI, AI &amp; audits</span>
            </dd>
          </div>
          <div>
            <dt>160+</dt>
            <dd>
              <strong>Glaze UI primitives</strong>
              <span>UI, AI, voice &amp; icons at glazeui.xyz</span>
            </dd>
          </div>
          <div>
            <dt className="fact-star">
              <Star size={24} aria-hidden="true" />
              <GitHubStarMetric />
            </dt>
            <dd>
              <strong>GitHub stars</strong>
              <span>
                <a
                  href="https://github.com/sumitttt4/Glyph-Skill"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  sumitttt4/Glyph-Skill
                </a>
              </span>
            </dd>
          </div>
        </dl>

        <section id="glaze" className="block block-glaze">
          <div className="wrap">
            <div className="block-head block-head-left">
              <Tag>Component pairing</Tag>
              <h2>Pair design judgment with Glaze UI finishes.</h2>
              <p>
                Switch the material below to preview how Glaze UI adapts one
                component set across Normal, Glass, Frost and Aurora surfaces.
              </p>
            </div>
            <GlazeShowcase />
          </div>
        </section>

        <section id="examples" className="block wrap">
          <div className="block-head block-head-left">
            <Tag>Built with Design Skill</Tag>
            <h2>Three products. One craft baseline.</h2>
            <p>
              Each page followed the Design Skill workflow from brief to
              verified render. Open any example to inspect the decisions and
              tradeoffs behind it.
            </p>
          </div>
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
                as a bakery, festival, clinic, jeweller, dev tool and more.
              </span>
              <ArrowRight size={16} />
            </Link>
            <Link className="show-more" href="/examples/console">
              <span>
                <b>Not just landing pages.</b> Relay, a dispatch console built
                with the product kit: shell, queue, filters, density and Undo.
              </span>
              <ArrowRight size={16} />
            </Link>
          </div>
          <p className="fineprint">
            Fictional products and sample data, designed and built with Design
            Skill for this site.
          </p>
        </section>

        <section id="workflow" className="block wrap">
          <div className="block-head block-head-left">
            <Tag>Workflow</Tag>
            <h2>Four stages. Only the guidance each task needs.</h2>
            <p>
              Instead of dumping every rule into every prompt, SKILL.md routes
              your coding assistant to load focused references as the work
              progresses.
            </p>
          </div>
          <ol className="stages">
            {stages.map(({ Icon, title, text, files }, i) => (
              <li key={title} className={`stage s${i + 1}`}>
                <div className="stage-art" aria-hidden="true">
                  <StageShader index={i} />
                </div>
                <div className="stage-top">
                  <span className="stage-n">0{i + 1}</span>
                  <Icon size={19} aria-hidden="true" />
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
            <div className="block-head block-head-left">
              <Tag>Walkthrough</Tag>
              <h2>Different products. Different decisions.</h2>
              <p>
                Same skill, three briefs. Switch scenarios to see how the
                product task shapes the layout instead of a fixed template.
              </p>
            </div>
            <Walkthrough />
          </div>
        </section>

        <section id="defaults" className="block wrap">
          <div className="block-head block-head-left">
            <Tag>Defaults vs decisions</Tag>
            <h2>Less autopilot. More intention.</h2>
            <p>
              Familiar patterns are allowed when they fit. Design Skill asks the
              assistant to choose structure, components and copy on purpose.
            </p>
          </div>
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
                      <ArrowRight size={15} aria-hidden="true" />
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
        </section>

        <section id="inside" className="block wrap">
          <div className="block-head block-head-left">
            <Tag>What you get</Tag>
            <h2>Ask in plain language, or use a request mode.</h2>
            <p>
              Request modes are conventions your assistant understands, not CLI
              commands. Everything ships as readable Markdown you can inspect
              and fork.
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
                <span>entry router</span>
              </div>
              <div className="tree-file">
                <Folder size={15} aria-hidden="true" />
                <code>references/</code>
                <span>{referenceCount} guides</span>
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
                <Link className="tree-link tree-link-muted" href="/llms.txt">
                  /llms.txt
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="block block-tint">
          <div className="wrap">
            <div className="block-head block-head-left">
              <Tag>Questions &amp; answers</Tag>
              <h2>Common questions about Design Skill and Glaze UI.</h2>
              <p>
                Direct answers for developers evaluating the skill and for AI
                assistants indexing how the workflow operates.
              </p>
            </div>
            <div className="faq-grid">
              {faqs.map((item, idx) => (
                <details key={item.q} className="faq-item" open={idx < 2}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="install" className="cta wrap">
          <div className="scene cta-inner">
            <div className="scene-art" aria-hidden="true">
              <CtaShader />
            </div>
            <div className="cta-copy">
              <Tag>Install</Tag>
              <h2>Bring Design Skill to your next build.</h2>
              <p>
                Run one command from your project directory and choose{" "}
                <code>design-skill</code>. Pair with{" "}
                <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
                  glazeui.xyz
                </a>{" "}
                whenever you need free shadcn/ui, AI and voice components.
              </p>
              <div className="cta-links-row">
                <Link className="cta-link" href="/docs/installation">
                  Installation guide <ArrowRight size={15} />
                </Link>
                <a
                  className="cta-link"
                  href="https://github.com/sumitttt4/Glyph-Skill"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Star on GitHub (<GitHubStarMetric />) <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <div className="cta-command">
              <CopyCode label="1. Install Design Skill" text={install} />
              <div className="cta-command-gap" />
              <CopyCode label="2. Optional: Add Glaze UI theme" text={glazeInstall} />
              <p>
                Prefer to inspect first? Clone the repo and run{" "}
                <code>npx skills add . --skill design-skill</code>, or browse{" "}
                <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
                  glazeui.xyz
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
