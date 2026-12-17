import { Github, Linkedin, Mail, type LucideIcon } from "lucide-react";

// Pinned to lucide-react 0.545.0 (see package.json): Lucide has since removed
// its brand icons (Linkedin, Github), so upgrading past it needs a replacement.
const ICONS: Record<string, LucideIcon> = { Email: Mail, LinkedIn: Linkedin, GitHub: Github };

/** The Lucide icon for a contact link; a link without one falls back to its first letter. */
export function ContactIcon({ label }: { label: string }) {
  const Icon = ICONS[label];
  if (!Icon) {
    return (
      <span aria-hidden="true" className="text-body-sm font-medium">
        {label[0]}
      </span>
    );
  }
  return <Icon aria-hidden="true" strokeWidth={1.6} className="size-5" />;
}
