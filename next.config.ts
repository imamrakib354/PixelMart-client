import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Product images uploaded through ImgBB can be resized by next/image. Other hosts load as-is
    // (see lib/image.ts).
    remotePatterns: [new URL("https://i.ibb.co/**")],
  },
  experimental: {
    // Product images (up to 2MB each) go through a server action; leave room for multipart overhead.
    serverActions: { bodySizeLimit: "3mb" },
  },
}

export default nextConfig
