import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

// --------- SECTION COMPONENT ---------
type SectionProps = ComponentProps<"section">;

function Section({ children, ...props }: SectionProps) {
  return (
    <section {...props} className="space-y-8 tracking-tight">
      {children}
    </section>
  );
}

// --------- SECTION TITLE COMPONENT ---------
interface SectionTitleProps extends ComponentProps<"h2"> {
  text: string;
  as?: "h1" | "h2"; // use "h1" for the title of a page
}

function SectionTitle({
  text,
  as: Heading = "h2",
  className,
  ...props
}: SectionTitleProps) {
  return (
    <Heading
      {...props}
      className={cn(
        "font-display font-bold tracking-tight",
        Heading === "h1" ? "text-3xl md:text-4xl" : "text-xl md:text-2xl",
        className
      )}
    >
      {text}
    </Heading>
  );
}

// --------- EXPORTS ---------
export { Section, SectionTitle };
