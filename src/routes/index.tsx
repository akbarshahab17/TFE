import { createFileRoute } from "@tanstack/react-router";
import { HomePageRoute } from "@/components/terraforma/pages";

export const Route = createFileRoute("/")({
  component: HomePageRoute,
  head: () => ({
    meta: [
      { title: "Terraforma Engineering | Pakistan’s Oil & Gas Construction Partner" },
      {
        name: "description",
        content: "Terraforma Engineering delivers oil and gas construction and industrial contracting across Pakistan, backed by 35+ years of experience, a dedicated workforce, and safety-led execution.",
      },
      { property: "og:title", content: "Terraforma Engineering | Pakistan’s Oil & Gas Construction Partner" },
      {
        property: "og:description",
        content: "Terraforma Engineering delivers oil and gas construction and industrial contracting across Pakistan, backed by 35+ years of experience, a dedicated workforce, and safety-led execution.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
