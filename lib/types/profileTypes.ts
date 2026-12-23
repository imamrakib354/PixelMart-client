// The signed-in user's own profile (lib/actions/profile.ts).

/** What GET /users/me returns and the profile pages use. */
export type UserProfile = {
  phone: string
  bio: string
}

/** What the update form sends. Email, role and status can never be sent. */
export type ProfileInput = {
  name: string
  /** Only when the photo changed. */
  image?: string
  // Buyers and admins
  phone?: string
  bio?: string
  // Sellers
  storeDescription?: string
  contactEmail?: string
  contactPhone?: string
  portfolioUrl?: string
}
