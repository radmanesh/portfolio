import Link from "next/link";

import SOCIALS from "@/content/socials";
import { Section, SectionTitle } from "@/components/shared/section";

export function Socials() {
  return (
    <Section>
      <SectionTitle text="Contact" />
      <p className="text-muted-foreground">
        Questions about a project, or a research role to discuss? Email is the
        best way to reach me.
      </p>
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
        {SOCIALS.map(({ href, title }) => (
          <li key={title}>
            <Link
              href={href}
              className="inline-block py-1 font-mono text-sm underline decoration-highlight underline-offset-4 hover:text-highlight"
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
