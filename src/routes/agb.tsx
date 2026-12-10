import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { agbDocs } from "@/lib/legal-copy";

export const Route = createFileRoute("/agb")({
  component: () => <LegalPage docs={agbDocs} />,
  head: () => ({
    meta: [
      { title: "AGB · consolecheat" },
      {
        name: "description",
        content: "Terms of use for consolecheat.com. The tools are free. This site is not Sony.",
      },
    ],
    links: [{ rel: "canonical", href: "https://consolecheat.com/agb" }],
  }),
});
