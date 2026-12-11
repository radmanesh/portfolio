"use client";

import { Experiment } from "portfolioManager";
import { ComponentProps } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import posthog from "posthog-js";

// --------- COMPONENT PROPS ---------
interface ExperimentCardProps extends ComponentProps<"a"> {
  experiment: Experiment;
}

// --------- COMPONENT LAYOUT ---------
export function ExperimentCard({ experiment, ...props }: Readonly<ExperimentCardProps>) {
  const isExternal = Boolean(experiment.url);
  const href = experiment.url ?? `/lab/${experiment.slug}`;

  return (
    <a
      href={href}
      onClick={() =>
        posthog.capture("experiment_opened", {
          experiment_id: experiment.id,
          experiment_slug: experiment.slug,
          is_external: isExternal,
        })
      }
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      <div className="rounded-lg border text-card-foreground relative overflow-hidden transition-all duration-300 bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 hover:border-zinc-500 dark:hover:border-zinc-400">
        <div className="flex items-center p-4">
          <div className="shrink-0 mr-4">{experiment.logo}</div>
          <div className="grow min-w-0 tracking-tight font-normal">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-semibold truncate flex items-center gap-1">
                {experiment.title}
                {isExternal && (
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted-foreground"
                    aria-label="Opens in a new tab"
                  />
                )}
              </h2>
              {experiment.githubUrl && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    posthog.capture("experiment_github_clicked", {
                      experiment_id: experiment.id,
                      experiment_slug: experiment.slug,
                    });
                    window.open(experiment.githubUrl, "_blank", "noopener,noreferrer");
                  }}
                  className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="View on GitHub"
                >
                  <SiGithub className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="text-sm text-muted-foreground truncate">
              {experiment.description}
            </p>
          </div>
        </div>
      </div>
    </a>
  );
}
