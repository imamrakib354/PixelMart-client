/** Product states shown by the admin Product Management page. */
export type ProductStatus = "pending" | "approved" | "rejected" | "archived"

export const statusLabels: Record<ProductStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  archived: "Archived",
}

/** StatusPill tone for each status. */
export const statusTones = {
  pending: "amber",
  approved: "green",
  rejected: "red",
  archived: "slate",
} as const
