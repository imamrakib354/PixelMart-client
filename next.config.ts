import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  experimental: {
    // Product images (up to 2MB each) go through a server action; leave room for multipart overhead.
    serverActions: { bodySizeLimit: "3mb" },
  },
}

export default nextConfig
