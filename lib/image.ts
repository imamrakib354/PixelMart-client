// next/image helpers.

/**
 * True when next/image should load the URL as-is: SVGs, and remote hosts that are not in
 * `images.remotePatterns` (next.config.ts). Only local images and ImgBB images are resized.
 */
export function skipImageOptimizer(url: string) {
  if (url.endsWith(".svg")) return true
  return !url.startsWith("/") && !url.startsWith("https://i.ibb.co/")
}
