import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FileCode2 } from "lucide-react";
import library from "../../../generated/library.json";

type Entry = { slug: string; title: string; description: string; file: string; html: string };
const pages = library as Entry[];
const find = (ref: string) => pages.find((x) => x.slug === "library/" + ref);

export function generateStaticParams() {
  return pages.map((x) => ({ ref: x.slug.replace("library/", "") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ref: string }>;
}): Promise<Metadata> {
  const { ref } = await params;
  const page = find(ref);
  return page
    ? {
        title: page.title,
        description: page.description,
        alternates: { canonical: `/docs/library/${ref}` },
      }
    : {};
}

export default async function LibraryPage({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  const page = find(ref);
  if (!page) notFound();
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://designskill.site/" },
      { "@type": "ListItem", position: 2, name: "Skill library", item: "https://designskill.site/docs/library" },
      {
        "@type": "ListItem",
        position: 3,
        name: page.title,
        item: `https://designskill.site/docs/library/${ref}`,
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <a
        className="doc-source-link"
        href={`https://github.com/sumitttt4/Glyph-Skill/blob/main/${page.file}`}
      >
        <FileCode2 size={14} aria-hidden="true" />
        <code>{page.file}</code>
      </a>
      <div className="doc-section doc-md" dangerouslySetInnerHTML={{ __html: page.html }} />
    </>
  );
}
