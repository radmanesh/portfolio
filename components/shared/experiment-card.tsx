import { Experiment } from "portfolioManager";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";

// --------- COMPONENT PROPS ---------
interface ExperimentCardProps {
  experiment: Experiment;
  headingAs?: "h2" | "h3";
}

// --------- COMPONENT LAYOUT ---------
export function ExperimentCard({
  experiment,
  headingAs: Heading = "h3",
}: Readonly<ExperimentCardProps>) {
  const isExternal = Boolean(experiment.url);
  const href = experiment.url ?? `/lab/${experiment.slug}`;

  return (
    <div className="relative flex items-start gap-4 rounded-lg border p-4 text-card-foreground transition-colors duration-300 bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 hover:border-zinc-500 dark:hover:border-zinc-400">
      <div className="mt-0.5 shrink-0">{experiment.logo}</div>
      <div className="grow min-w-0 tracking-tight">
        <Heading className="font-semibold">
          {/* The ::after covers the card, so the whole card is clickable */}
          <a
            href={href}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="after:absolute after:inset-0 after:rounded-lg"
          >
            {experiment.title}
            {isExternal && (
              <>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-1 inline h-4 w-4 text-muted-foreground"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </>
            )}
          </a>
        </Heading>
        <p className="mt-1 text-sm text-muted-foreground">
          {experiment.description}
        </p>
      </div>
      {experiment.githubUrl && (
        <a
          href={experiment.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${experiment.title} on GitHub`}
          className="relative z-10 -m-2 shrink-0 p-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          <SiGithub className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}
