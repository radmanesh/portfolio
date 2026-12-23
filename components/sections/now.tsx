import { AnimatedLink } from "@/components/shared/animated-link";
import { Section, SectionTitle } from "@/components/shared/section";

// --------- CONTENT ---------
const NOW = [
  {
    label: "Work",
    text: "Graduate Assistant at the University of Oklahoma's Price College of Business, building agents that help instructors.",
  },
  {
    label: "Research",
    text: "Testing how an email agent behaves when the question is ambiguous or its documents do not cover the answer.",
  },
  {
    label: "Study",
    text: "MS in Data Science and Analytics at the University of Oklahoma, graduating May 2027.",
  },
];

// --------- COMPONENT LAYOUT ---------
export function Now() {
  return (
    <Section>
      <SectionTitle text="Now" />
      <dl className="space-y-4">
        {NOW.map(({ label, text }) => (
          <div
            key={label}
            className="grid gap-x-6 gap-y-1 md:grid-cols-[9rem_1fr]"
          >
            <dt className="font-mono text-xs leading-6 text-muted-foreground">
              {label}
            </dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <AnimatedLink href="/about">More about me</AnimatedLink>
    </Section>
  );
}
