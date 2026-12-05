import type { Metadata } from "next";
import { DocContent } from "./content";

export const metadata: Metadata = {
  title: "Introduction",
  description:
    "Learn what Design Skill does, how coding assistants load its focused references, and how it pairs with Glaze UI components.",
  alternates: { canonical: "/docs" },
};

export default function Docs() {
  return <DocContent slug="" />;
}
