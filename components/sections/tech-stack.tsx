import { Section, SectionTitle } from "@/components/shared/section";
import { TechBadge } from "@/components/badges/tech-badge";

// --------- CONTENT ---------
const TECH_STACK = {
  "AI and machine learning": [
    "PyTorch",
    "Hugging Face",
    "vLLM",
    "LangGraph",
    "LlamaIndex",
    "Copilot Studio",
    "KNIME",
  ],
  Languages: ["Python", "TypeScript", "Java", "Scala", "SQL", "R"],
  "Web and infrastructure": [
    "FastAPI",
    "React",
    "Next.js",
    "Docker",
    "Google Cloud",
    "Firebase",
    "Playwright",
  ],
};

// --------- COMPONENT ---------
export function TechStack() {
  return (
    <Section>
      <SectionTitle text="Tools I use" />
      <dl className="space-y-4">
        {Object.entries(TECH_STACK).map(([category, technologies]) => (
          <div
            key={category}
            className="grid gap-x-6 gap-y-2 md:grid-cols-[9rem_1fr]"
          >
            <dt className="font-mono text-xs leading-6 text-muted-foreground">
              {category}
            </dt>
            <dd className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <TechBadge key={tech} tech={tech} />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
