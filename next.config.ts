import path from "node:path";
import type { NextConfig } from "next";
import { withContentlayer } from "next-contentlayer2";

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

export default withContentlayer(nextConfig);
