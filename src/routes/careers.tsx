import { createFileRoute } from "@tanstack/react-router";

import { CareersPage } from "@/components/terraforma/pages";

export const Route = createFileRoute("/careers")({
  component: CareersPage,
  head: () => ({
    meta: [
      { title: "Careers at Terraforma Engineering | Join Our Team" },
      {
        name: "description",
        content: "Explore career opportunities with Terraforma Engineering and prepare an application for industrial construction roles in Pakistan.",
      },
      { property: "og:title", content: "Careers at Terraforma Engineering | Join Our Team" },
      {
        property: "og:description",
        content: "Explore career opportunities with Terraforma Engineering and prepare an application for industrial construction roles in Pakistan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});