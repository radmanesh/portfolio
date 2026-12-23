import { compareDesc } from "date-fns";

import { allPosts } from "contentlayer/generated";
import { PostCard } from "@/components/shared/post-card";
import { AnimatedLink } from "@/components/shared/animated-link";
import { Section, SectionTitle } from "@/components/shared/section";

export function BlogPosts() {
  return (
    <Section>
      <SectionTitle text="Writing" />
      <div className="grid grid-cols-1 gap-4">
        {allPosts
          .sort((a, b) =>
            compareDesc(new Date(a.publishedAt), new Date(b.publishedAt))
          )
          .map((post) => (
            <PostCard post={post} key={post._id} />
          )).slice(0, 3)}
      </div>
      <AnimatedLink href="/blog">All posts</AnimatedLink>
    </Section>
  );
}
