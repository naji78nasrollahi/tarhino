import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@tarhino/shared"],
  reactStrictMode: true,
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
