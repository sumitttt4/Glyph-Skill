import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocContent } from "../content";
import { guidePages as docPages } from "../navigation";

export function generateStaticParams() {
  return docPages.filter((x) => x.slug).map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = docPages.find((x) => x.slug === slug);
  if (!page) return { title: "Documentation" };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/docs/${page.slug}` },
  };
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = docPages.find((x) => x.slug === slug);
  if (!page) notFound();
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://designskill.site/" },
      { "@type": "ListItem", position: 2, name: "Docs", item: "https://designskill.site/docs" },
      {
        "@type": "ListItem",
        position: 3,
        name: page.title,
        item: `https://designskill.site/docs/${page.slug}`,
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <DocContent slug={slug} />
    </>
  );
}
