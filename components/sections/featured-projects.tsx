import PROJECTS from "@/content/projects";
import { ProjectRow } from "@/components/shared/project-row";
import { AnimatedLink } from "@/components/shared/animated-link";
import { Section, SectionTitle } from "@/components/shared/section";

// --------- COMPONENT ---------
export function FeaturedProjects() {
  return (
    <Section>
      <SectionTitle text="Selected work" />
      <div>
        {PROJECTS.filter((p) => p.featured).map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </div>
      <AnimatedLink href="/projects">
        All {PROJECTS.length} projects
      </AnimatedLink>
    </Section>
  );
}
