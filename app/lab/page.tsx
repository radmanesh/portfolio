import type { Metadata } from "next";

import LABS from "@/content/labs";
import { ExperimentCard } from "@/components/shared/experiment-card";
import { Section, SectionTitle } from "@/components/shared/section";

// --------- METADATA ---------
export const metadata: Metadata = {
  title: "Lab",
  description: "Small experiments and prototypes by Arman Radmanesh.",
};

// --------- PAGE LAYOUT ---------
export default function LabPage() {
  return (
    <Section>
      <SectionTitle as="h1" text="Lab" />
      <p className="text-base text-muted-foreground">
        Small experiments and prototypes. Most run in your browser.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {LABS.map((exp) => (
          <ExperimentCard key={exp.id} experiment={exp} headingAs="h2" />
        ))}
      </div>
    </Section>
  );
}
