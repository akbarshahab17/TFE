import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/terraforma/pages";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Terraforma Engineering | Islamabad, Pakistan" },
      {
        name: "description",
        content: "Contact Terraforma Engineering for oil and gas construction, technical workforce, and contracting enquiries in Pakistan, or visit our Islamabad office.",
      },
      { property: "og:title", content: "Contact Terraforma Engineering | Islamabad, Pakistan" },
      {
        property: "og:description",
        content: "Contact Terraforma Engineering for oil and gas construction, technical workforce, and contracting enquiries in Pakistan, or visit our Islamabad office.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});