import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ThemeControl } from "./controls";
import { GitHubStarsButton } from "./github-stars";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Design Skill home">
      <img src="/mark.svg" width="30" height="30" alt="" />
      <strong>
        Design <span>Skill</span>
      </strong>
    </Link>
  );
}

export function Header({
  docs = false,
  search,
}: {
  docs?: boolean;
  search?: React.ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={`site-header ${docs ? "docs-header" : ""}`}>
        <Brand />
        <nav aria-label="Main">
          <Link href="/#workflow" className="how-link">
            Workflow
          </Link>
          <Link href="/#glaze" className="how-link">
            Glaze UI
          </Link>
          <Link href="/#examples" className="how-link">
            Examples
          </Link>
          <Link href="/docs" aria-current={docs ? "page" : undefined}>
            Docs
          </Link>
        </nav>
        {search}
        <div className="header-end">
          <GitHubStarsButton variant="header" />
          <ThemeControl />
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Brand />
          <p>
            Open-source frontend design judgment for AI coding assistants.
            Understand the product, pick a direction, build working states and
            verify real renders.
          </p>
          <small>MIT License. Plain Markdown, zero API keys.</small>
        </div>

        <div className="footer-cols">
          <div>
            <h3>Design Skill</h3>
            <Link href="/#workflow">Four-stage workflow</Link>
            <Link href="/#examples">Live examples</Link>
            <Link href="/#faq">Frequently asked questions</Link>
            <Link href="/docs">Documentation</Link>
            <Link href="/docs/library">Skill library</Link>
          </div>
          <div>
            <h3>Ecosystem</h3>
            <a href="https://glazeui.xyz" target="_blank" rel="noopener noreferrer">
              Glaze UI components <ArrowUpRight size={13} />
            </a>
            <a href="https://glazeui.xyz/components" target="_blank" rel="noopener noreferrer">
              Glaze live previews <ArrowUpRight size={13} />
            </a>
            <a href="https://github.com/sumitttt4/Glyph-Skill" target="_blank" rel="noopener noreferrer">
              GitHub repository <ArrowUpRight size={13} />
            </a>
            <Link href="/llms.txt">llms.txt for agents</Link>
          </div>
          <div>
            <h3>Author</h3>
            <a href="https://sumit-pfp.vercel.app/" target="_blank" rel="noopener noreferrer">
              Sumit Sharma <ArrowUpRight size={13} />
            </a>
            <a href="https://x.com/sumitthq" target="_blank" rel="noopener noreferrer">
              @sumitthq on X <ArrowUpRight size={13} />
            </a>
            <a href="https://github.com/sumitttt4/glazeui" target="_blank" rel="noopener noreferrer">
              Glaze UI on GitHub <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
