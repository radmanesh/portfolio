import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";

// --------- LAYOUT ---------
export function Headline() {
  return (
    <div className="space-y-6 pt-4">
      <Image
        src="/avatar.webp"
        alt="Arman Radmanesh"
        width={96}
        height={96}
        loading="eager"
        className="rounded-full"
      />
      <h1 className="font-display font-bold text-3xl leading-tight tracking-tight text-balance text-foreground md:text-5xl md:leading-[1.1]">
        I build AI agents, and the benchmarks that test{" "}
        <span className="text-highlight">whether they work</span>.
      </h1>
      <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
        I&apos;m Arman Radmanesh, a graduate student in data science at the
        University of Oklahoma. I came to research after more than ten years as
        a software engineer.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <a href="/docs/Arman_Radmanesh_CV_2026_Nov.pdf">Resume (PDF)</a>
        </Button>
        <Button asChild variant="outline">
          <Link href="https://github.com/radmanesh">GitHub</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="https://linkedin.com/in/ArmanRadmanesh">LinkedIn</Link>
        </Button>
      </div>
    </div>
  );
}
