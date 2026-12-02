import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/terraforma/pages";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Terraforma Engineering | 35+ Years in Pakistan" },
      {
        name: "description",
        content: "Discover Terraforma Engineering’s background, values, workforce, and experience supporting oil and gas construction across Pakistan.",
      },
      { property: "og:title", content: "About Terraforma Engineering | 35+ Years in Pakistan" },
      {
        property: "og:description",
        content: "Discover Terraforma Engineering’s background, values, workforce, and experience supporting oil and gas construction across Pakistan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});