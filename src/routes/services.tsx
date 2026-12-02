import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/terraforma/pages";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Oil & Gas Construction Services | Terraforma Engineering" },
      {
        name: "description",
        content: "Explore plant construction, pipeline installation, mechanical, civil, fabrication, maintenance, and workforce services from Terraforma Engineering in Pakistan.",
      },
      { property: "og:title", content: "Oil & Gas Construction Services | Terraforma Engineering" },
      {
        property: "og:description",
        content: "Explore plant construction, pipeline installation, mechanical, civil, fabrication, maintenance, and workforce services from Terraforma Engineering in Pakistan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});