import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  turbopack: {
    root: "/home/element13/3dwebsite",
  },
};

export default nextConfig;
