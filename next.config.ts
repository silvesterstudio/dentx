import type { NextConfig } from "next";

// CF_BUILD=1 (npm run build:cf) makes the static build that Cloudflare serves.
// Without it the build is the normal one, for Vercel and local use.
const isCloudflare = process.env.CF_BUILD === "1";

const nextConfig: NextConfig = {
  ...(isCloudflare && { output: "export" }),
  pageExtensions: isCloudflare ? ["tsx", "ts"] : ["tsx", "ts", "server.ts"],
  images: {
    ...(isCloudflare && { loader: "custom", loaderFile: "./cloudflare/image-loader.ts" }),
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
