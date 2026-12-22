import type { FeaturedSellerData } from "@/lib/types/product"

// Demo fixtures only. Replaced by API data (listFeaturedSellers) later.

export const demoCreators: FeaturedSellerData[] = [
  {
    sellerId: "s-001",
    storeName: "Studio Nexus",
    storeSlug: "studio-nexus",
    displayName: "Studio Nexus",
    image: "/demo/avatars/studio-nexus.svg",
    publicProductCount: 12,
    unitsSold: 1480,
    coverImage: "/demo/covers/teal-waves.svg",
  },
  {
    sellerId: "s-004",
    storeName: "Mina Rahman",
    storeSlug: "mina-rahman",
    displayName: "Mina Rahman",
    image: "/demo/avatars/mina-rahman.svg",
    publicProductCount: 9,
    unitsSold: 960,
    coverImage: "/demo/covers/mint-leaves.svg",
  },
  {
    sellerId: "s-003",
    storeName: "CodeCraft",
    storeSlug: "codecraft",
    displayName: "CodeCraft",
    image: "/demo/avatars/codecraft.svg",
    publicProductCount: 15,
    unitsSold: 2105,
    coverImage: "/demo/covers/teal-geometry.svg",
  },
  {
    sellerId: "s-005",
    storeName: "DesignNotes",
    storeSlug: "designnotes",
    displayName: "DesignNotes",
    image: "/demo/avatars/designnotes.svg",
    publicProductCount: 8,
    unitsSold: 540,
    coverImage: "/demo/covers/lavender-waves.svg",
  },
]
