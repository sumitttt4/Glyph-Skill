import type { Metadata } from "next";
import "@fontsource-variable/geist/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import "./globals.css";

const siteUrl = "https://designskill.site";

export const metadata: Metadata = {
  title: {
    default: "Design Skill: Frontend Design Judgment for AI Coding Assistants",
    template: "%s | Design Skill",
  },
  description:
    "Open-source frontend design skill for AI coding assistants. Choose a visual direction, pair with Glaze UI components, build working states and verify real renders.",
  keywords: [
    "Design Skill",
    "Glyph Skill",
    "AI coding assistant design skill",
    "frontend design skill",
    "Claude Code design skill",
    "Cursor design skill",
    "Glaze UI",
    "shadcn ui components",
    "UI audit rubric",
    "anti-slop frontend",
  ],
  authors: [{ name: "Sumit Sharma", url: "https://sumit-pfp.vercel.app/" }],
  creator: "Sumit Sharma",
  publisher: "Design Skill",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Design Skill",
    title: "Design Skill: Frontend Design Judgment for AI Coding Assistants",
    description:
      "Teach coding assistants to understand the product, choose a visual direction, pair with Glaze UI components, build working states and verify real renders.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Design Skill: Frontend design judgment for AI coding assistants",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@sumitthq",
    title: "Design Skill: Frontend Design Judgment for AI Coding Assistants",
    description:
      "Open-source Markdown design skill for coding assistants, paired with Glaze UI components.",
    images: [
      {
        url: "/og.png",
        alt: "Design Skill: Frontend design judgment for AI coding assistants",
      },
    ],
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem('ds-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}catch(e){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
