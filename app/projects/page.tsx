import type { Metadata } from "next";

import PROJECTS, { PROJECT_GROUPS } from "@/content/projects";
import { Section, SectionTitle } from "@/components/shared/section";
import { ProjectRow } from "@/components/shared/project-row";

// --------- METADATA ---------
export const metadata: Metadata = {
  title: "Projects",
  description:
    "Research, tools and platforms by Arman Radmanesh, with the question behind each project, its results and its code.",
};

// --------- PAGE ---------
export default function ProjectsPage() {
  return (
    <div className="space-y-16">
      <div className="space-y-4">
        <SectionTitle as="h1" text="Projects" />
        <p className="text-muted-foreground">
          Each project starts with the question it tries to answer. Where there
          are results, they are listed with their sample size.
        </p>
      </div>
      {PROJECT_GROUPS.map((group) => (
        <Section key={group}>
          <SectionTitle text={group} />
          <div>
            {PROJECTS.filter((project) => project.group === group).map(
              (project) => (
                <ProjectRow key={project.id} project={project} />
              )
            )}
          </div>
        </Section>
      ))}
    </div>
  );
}
