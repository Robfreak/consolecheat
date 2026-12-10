import type { copy } from "@/lib/messages";

type Labels = Pick<(typeof copy)["en"], "impressumLink" | "agbLink" | "privacyLink" | "tosLink">;

export function LegalNav({ t }: { t: Labels }) {
  const items = [
    ["/impressum", t.impressumLink],
    ["/agb", t.agbLink],
    ["/datenschutz", t.privacyLink],
    ["/tos", t.tosLink],
  ] as const;
  return (
    <nav className="flex flex-col gap-2">
      {items.map(([href, label]) => (
        <a key={href} href={href} className="text-steel underline-offset-4 hover:underline">
          {label}
        </a>
      ))}
    </nav>
  );
}
