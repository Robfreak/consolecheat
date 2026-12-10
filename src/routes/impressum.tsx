import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { impressumDocs } from "@/lib/legal-copy";

export const Route = createFileRoute("/impressum")({
  component: () => <LegalPage docs={impressumDocs} />,
  head: () => ({
    meta: [
      { title: "Impressum · consolecheat" },
      {
        name: "description",
        content: "Legal notice for consolecheat.com. Questions go to support@consolecheat.com. No personal address is published.",
      },
    ],
    links: [{ rel: "canonical", href: "https://consolecheat.com/impressum" }],
  }),
});
