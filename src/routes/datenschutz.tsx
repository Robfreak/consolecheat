import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { privacyDocs } from "@/lib/legal-copy";

export const Route = createFileRoute("/datenschutz")({
  component: () => <LegalPage docs={privacyDocs} />,
  head: () => ({
    meta: [
      { title: "Datenschutz · consolecheat" },
      {
        name: "description",
        content: "Privacy notice for consolecheat.com. No profile is stored. Questions go to support@consolecheat.com.",
      },
    ],
    links: [{ rel: "canonical", href: "https://consolecheat.com/datenschutz" }],
  }),
});
