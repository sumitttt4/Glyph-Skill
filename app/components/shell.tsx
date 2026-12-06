import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ThemeControl } from "./controls";
import { GitHubStars } from "./github-stars";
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
          <Link href="/#glaze" className="how-link">
            Glaze UI
          </Link>
          <Link href="/#examples" className="how-link">
            Examples
          </Link>
          <Link href="/#workflow" className="how-link">
            Workflow
          </Link>
          <Link href="/docs" aria-current={docs ? "page" : undefined}>
            Docs
          </Link>
        </nav>
        {search}
        <div className="header-end">
          <a
            className="github-link"
            href="https://github.com/sumitttt4/Glyph-Skill"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <GitHubStars />
          </a>
          <ThemeControl />
        </div>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <Brand />
        <p>Better decisions. More considered interfaces.</p>
      </div>
      <div>
        <a href="https://sumit-pfp.vercel.app/">
          Built by Sumit Sharma <ArrowUpRight size={13} />
        </a>
        <a href="https://x.com/sumitthq">
          @sumitthq <ArrowUpRight size={13} />
        </a>
        <a href="https://glazeui.xyz">
          Glaze UI components <ArrowUpRight size={13} />
        </a>
        <Link href="/docs">Documentation</Link>
        <Link href="/llms.txt">llms.txt</Link>
        <small>Open source · MIT</small>
      </div>
    </footer>
  );
}
