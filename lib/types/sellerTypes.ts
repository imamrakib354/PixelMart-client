// Seller application types shared by the Become a Seller page and lib/actions/seller.ts.

/** Values the applicant types into the form. Identity, role and status are never sent. */
export type SellerApplicationInput = {
  storeName: string
  storeDescription: string
  contactEmail: string
  contactPhone: string
  portfolioUrl?: string
}

/** Application as returned by the API (dates arrive as ISO strings). */
export type SellerApplication = SellerApplicationInput & {
  userId: string
  applicantName: string
  applicantEmail: string
  status: "pending" | "approved" | "rejected"
  // Written by the admin when the application is rejected.
  rejectionReason?: string
  createdAt: string
  updatedAt: string
}

/** Result of submitting an application: the saved application, or an error message. */
export type CreateSellerApplicationResult =
  | { application: SellerApplication; error?: undefined }
  | { application?: undefined; error: string }
