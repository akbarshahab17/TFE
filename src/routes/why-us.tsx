import { createFileRoute } from "@tanstack/react-router";

import { WhyUsPage } from "@/components/terraforma/pages";

export const Route = createFileRoute("/why-us")({
  component: WhyUsPage,
  head: () => ({
    meta: [
      { title: "Safety & Quality | Why Terraforma Engineering" },
      {
        name: "description",
        content: "Learn about Terraforma Engineering’s safety-led planning, quality assurance, dedicated workforce, and industrial delivery approach.",
      },
      { property: "og:title", content: "Safety & Quality | Why Terraforma Engineering" },
      {
        property: "og:description",
        content: "Learn about Terraforma Engineering’s safety-led planning, quality assurance, dedicated workforce, and industrial delivery approach.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});