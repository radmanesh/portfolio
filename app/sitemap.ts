import { MetadataRoute } from "next";

import { allPosts } from "contentlayer/generated";
import LABS from "@/content/labs";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["", "/about", "/blog", "/projects", "/lab"].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date().toISOString(),
  }));

  const blogPostRoutes = allPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post._raw.flattenedPath}`,
    lastModified: new Date(post.publishedAt).toISOString(),
  }));

  // Labs with a url live on their own site and have no /lab page here.
  const labExperimentRoutes = LABS.filter((exp) => !exp.url).map((exp) => ({
    url: `${SITE_URL}/lab/${exp.slug}`,
    lastModified: new Date().toISOString(),
  }));

  return [...staticRoutes, ...blogPostRoutes, ...labExperimentRoutes];
}
