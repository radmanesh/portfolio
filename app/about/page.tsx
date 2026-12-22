import type { Metadata } from "next";

import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineLink,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline";
import { Section, SectionTitle } from "@/components/shared/section";
import { TechStack } from "@/components/sections/tech-stack";

import ABOUT from "@/content/about";

// --------- METADATA ---------
export const metadata: Metadata = {
  title: "About",
  description:
    "Arman Radmanesh studies how to build and evaluate AI agents at the University of Oklahoma, after more than ten years as a software engineer.",
};

// --------- PAGE LAYOUT ---------
export default function AboutPage() {
  return (
    <div className="space-y-16">
      <Section>
        <SectionTitle as="h1" text="About me" />
        <div className="space-y-4 text-muted-foreground">
          <p>
            I study how to build AI agents and how to tell whether they work. My
            main research project, ResponsiveBench, gives vision-language models
            two hand-drawn sketches and measures whether the web page they write
            holds up on a phone, a tablet and a desktop. Much of that work was
            on the measurement itself, including checking an LLM judge against
            human annotators.
          </p>
          <p>
            I am now a Graduate Assistant at the University of Oklahoma&apos;s
            Price College of Business, where I build agents for teaching. They
            draft emails and suggest course updates, and an instructor approves
            the result. I am also finishing a master&apos;s degree in Data
            Science and Analytics, expected in May 2027.
          </p>
          <p>
            Before graduate school I worked as a software engineer for more than
            ten years, on firewall interfaces, real estate and games. I also
            co-founded a small startup. That background is why I care about
            tests, logs and what happens when a model gives a bad answer.
          </p>
        </div>
      </Section>
      <Section>
        <SectionTitle text="Experience" />
        <Timeline>
          {ABOUT.experience.map((item) => (
            <TimelineItem key={item.id}>
              <TimelineConnector />
              <TimelineTime>
                {`${item.period.from} to ${item.period.to}`}
              </TimelineTime>
              <TimelineContent>
                <TimelineTitle>{item.role.title}</TimelineTitle>
                {item.company.url ? (
                  <TimelineLink href={item.company.url}>
                    {item.company.name}
                  </TimelineLink>
                ) : (
                  <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
                    {item.company.name}
                  </p>
                )}
              </TimelineContent>
              <TimelineDescription>{item.role.description}</TimelineDescription>
            </TimelineItem>
          ))}
        </Timeline>
      </Section>
      <Section>
        <SectionTitle text="Education" />
        <Timeline>
          {ABOUT.education.map((item) => (
            <TimelineItem key={item.id}>
              <TimelineConnector />
              <TimelineTime>
                {`${item.period.from} to ${item.period.to}`}
              </TimelineTime>
              <TimelineContent>
                <TimelineTitle>{item.degree}</TimelineTitle>
                <p className="text-sm md:text-base text-muted-foreground">
                  {item.institute}
                </p>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Section>
      <Section>
        <SectionTitle text="Certifications" />
        <Timeline>
          {ABOUT.certifications.map((item) => (
            <TimelineItem key={item.id}>
              <TimelineConnector />
              <TimelineTime>{item.issued}</TimelineTime>
              <TimelineContent>
                <TimelineTitle>{item.title}</TimelineTitle>
                <p className="text-sm md:text-base text-muted-foreground">
                  {item.issuer}
                </p>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Section>
      <TechStack />
    </div>
  );
}
