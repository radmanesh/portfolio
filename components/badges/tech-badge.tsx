import { Badge } from "../ui/badge";

// --------- COLOR MAPPING ---------
const getTechColor = (tech: string): string => {
  const colorMap: Record<string, string> = {
    "PyTorch": "#EE4C2C",
    "Hugging Face": "#FFD21E",
    "vLLM": "#FDB515",
    "LangGraph": "#4B9C8E",
    "LlamaIndex": "#4A90E2",
    "Copilot Studio": "#0F6CBD",
    "KNIME": "#D4A20B",
    "Python": "#3776AB",
    "TypeScript": "#3178C6",
    "Java": "#E76F00",
    "Scala": "#DC322F",
    "SQL": "#336791",
    "R": "#276DC3",
    "FastAPI": "#009688",
    "React": "#61DAFB",
    "Next.js": "#737373",
    "Docker": "#2496ED",
    "Google Cloud": "#4285F4",
    "Firebase": "#FFA000",
    "Playwright": "#2EAD33",
  };

  return colorMap[tech] || "#6B7280"; // Default neutral gray
};

// --------- COMPONENT PROPS ---------
interface TechBadgeProps {
  tech: string;
}

// --------- COMPONENT ---------
export function TechBadge({ tech }: TechBadgeProps) {
  return (
    <Badge
      variant="outline"
      className="gap-1.5 rounded-full border-zinc-300 font-medium dark:border-zinc-700"
    >
      <span
        aria-hidden="true"
        className="size-2 rounded-full"
        style={{ backgroundColor: getTechColor(tech) }}
      />
      {tech}
    </Badge>
  );
}
