import type { Metadata } from "next";

import { compareDesc } from "date-fns";

import { PostCard } from "@/components/shared/post-card";
import { allPosts, type Post } from "contentlayer/generated";
import { Section, SectionTitle } from "@/components/shared/section";

// --------- METADATA ---------
export const metadata: Metadata = {
  title: "Blog",
  description: "Posts by Arman Radmanesh on AI agents, evaluation and software.",
};

// --------- PAGE LAYOUT ---------
export default function BlogPage() {
  const posts: Post[] = allPosts.sort((a, b) =>
    compareDesc(new Date(a.publishedAt), new Date(b.publishedAt))
  );
  return (
    <Section>
      <SectionTitle as="h1" text="Blog" />
      <div className="grid grid-cols-1 gap-4">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} headingAs="h2" />
        ))}
      </div>
    </Section>
  );
}
