import { createFileRoute } from "@tanstack/react-router";

import { ProjectsPage } from "@/components/terraforma/pages";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () => ({
    meta: [
      { title: "Industrial Construction Projects | Terraforma Engineering" },
      {
        name: "description",
        content: "View representative pipeline, plant, tank, structural, and maintenance project profiles from Terraforma Engineering in Pakistan.",
      },
      { property: "og:title", content: "Industrial Construction Projects | Terraforma Engineering" },
      {
        property: "og:description",
        content: "View representative pipeline, plant, tank, structural, and maintenance project profiles from Terraforma Engineering in Pakistan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});