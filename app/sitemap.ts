import type { MetadataRoute } from "next";
import { docPages, hrefFor } from "./docs/navigation";

export const dynamic = "force-static";

const site = "https://designskill.site";
const lastModified = new Date("2026-12-05");

export default function sitemap(): MetadataRoute.Sitemap {
  const examples = ["directions", "halo", "ledgerline", "lumen", "console"];
  return [
    { url: `${site}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site}/llms`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/llms.txt`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    ...docPages.map((p) => ({
      url: site + hrefFor(p.slug),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: p.slug ? 0.75 : 0.9,
    })),
    ...examples.map((e) => ({
      url: `${site}/examples/${e}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
