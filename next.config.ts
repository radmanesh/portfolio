import path from "node:path";
import type { NextConfig } from "next";
import { withContentlayer } from "next-contentlayer2";
import { withPostHogConfig } from "@posthog/nextjs-config";

// Pin the root to this project so a stray lockfile in a parent dir isn't picked up.
// Next.js requires turbopack.root and outputFileTracingRoot to match.
const projectRoot = path.resolve(__dirname);

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
};

// Source map upload only runs when the upload credentials are set, so builds
// without them (teammates, PR previews) still pass.
const posthogPersonalApiKey = process.env.POSTHOG_PERSONAL_API_KEY;
const posthogProjectId = process.env.POSTHOG_PROJECT_ID;

// withPostHogConfig must stay the outermost wrapper so its build hooks run.
export default withPostHogConfig(withContentlayer(nextConfig), {
  personalApiKey: posthogPersonalApiKey ?? "", // Personal API key (error tracking write)
  projectId: posthogProjectId,
  host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
  sourcemaps: {
    enabled: Boolean(posthogPersonalApiKey && posthogProjectId),
    releaseName: "portfolio",
    // releaseVersion defaults to the git commit (VERCEL_GIT_COMMIT_SHA on Vercel)
    deleteAfterUpload: true, // never serve .map files publicly
  },
});
