declare module "portfolioManager" {
  export type ProjectGroup = "Research" | "Tools" | "Platforms";

  export type Project = {
    id: string;
    title: string;
    group: ProjectGroup;
    logo: LucideIcon;
    featured: boolean;
    period: string;
    question?: string; // the question the project tries to answer
    description: string;
    metrics?: Metric[];
    links?: ProjectLink[];
    status?: string; // caveats a reader should know, e.g. "Manuscript submitted"
    tags?: string[];
  };

  export type NavigationItem = { name: string; href: string };

  export type Education = {
    id: string;
    period: Period;
    degree: string;
    institute: string;
  };

  export type Experience = {
    id: string;
    role: Role;
    period: Period;
    company: Company;
  };

  export type Certification = {
    id: string;
    title: string;
    issuer: string;
    issued: string;
  };

  export type Social = {
    href: string;
    title: string;
  };

  // --------- LAB EXPERIMENTS ---------
  export type Experiment = {
    id: string;
    slug: string; // /lab/[slug]
    title: string;
    description: string;
    logo: JSX.Element; // icon element, same pattern as Project.logo usage
    mode?: "page" | "modal";
    url?: string; // external app; the card links here instead of /lab/[slug]
    githubUrl?: string;
  };

  // un-exported
  type Period = { from: string; to: string };
  type Company = { name: string; url?: string };
  type Metric = { value: string; label: string };
  type ProjectLink = { label: string; href: string };
  type Role = { title: string; description: string };
}
