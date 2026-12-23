import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project } from "portfolioManager";

// --------- COMPONENT LAYOUT ---------
// Titles are h3: every place that lists projects has an h2 above them.
export function ProjectRow({ project }: Readonly<{ project: Project }>) {
  return (
    <article className="grid gap-x-6 gap-y-2 border-t py-6 md:grid-cols-[9rem_1fr]">
      <p className="font-mono text-xs leading-6 text-muted-foreground">
        {project.period}
      </p>
      <div className="min-w-0 space-y-3">
        <div className="flex items-center gap-2">
          <span aria-hidden="true">{project.logo}</span>
          <h3 className="font-display text-lg font-semibold leading-6">
            {project.title}
          </h3>
        </div>
        {project.question && (
          <p className="font-medium text-foreground">{project.question}</p>
        )}
        <p className="text-muted-foreground">{project.description}</p>
        {project.metrics && (
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {project.metrics.map(({ value, label }) => (
              <li key={label} className="max-w-52">
                <span className="block font-mono text-lg font-medium text-highlight">
                  {value}
                </span>{" "}
                <span className="block text-sm leading-snug text-muted-foreground">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        )}
        {project.status && (
          <p className="border-l-2 border-highlight pl-3 text-sm text-muted-foreground">
            {project.status}
          </p>
        )}
        {project.tags && (
          <p className="font-mono text-xs leading-relaxed text-muted-foreground">
            {project.tags.join(" · ")}
          </p>
        )}
        {project.links && (
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {project.links.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="inline-flex items-center gap-1 py-1 text-sm font-medium underline decoration-highlight underline-offset-4 hover:text-highlight"
                >
                  {label}
                  <span className="sr-only"> for {project.title}</span>
                  {!href.startsWith("/") && (
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
