import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@remotion/renderer", "sharp", "esbuild"],
};

export default nextConfig;
