import { Now } from "@/components/sections/now";
import { Socials } from "@/components/sections/socials";
import { Headline } from "@/components/sections/headline";
import { BlogPosts } from "@/components/sections/blog-posts";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { LabExperiments } from "@/components/sections/lab-experiments";

// --------- PAGE ---------
export default function HomePage() {
  return (
    <div className="space-y-16">
      <Headline />
      <FeaturedProjects />
      <Now />
      <BlogPosts />
      <LabExperiments />
      <Socials />
    </div>
  );
}
