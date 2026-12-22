// Small values and checks shared by the review screens.

export const MAX_COMMENT = 1000
export const MAX_REASON = 300

/** "" is the default and is not written to the URL. */
export const reviewSortOptions = [
  { value: "", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "highest", label: "Highest rating" },
  { value: "lowest", label: "Lowest rating" },
]

export const ratingFilterOptions = [
  { value: "", label: "All ratings" },
  ...[5, 4, 3, 2, 1].map((stars) => ({
    value: String(stars),
    label: stars === 1 ? "1 star" : `${stars} stars`,
  })),
]

/** Platform rules an admin can give as the removal reason. */
export const reviewRules = [
  "Spam or advertising",
  "Abusive or offensive language",
  "Not about the product",
  "Contains personal details or links",
  "False or misleading claim",
]

/** What is wrong with a review form, or null when it can be sent. The API checks it again. */
export function reviewFormError(rating: number, comment: string) {
  if (rating === 0) return "Choose a rating from 1 to 5 stars."
  if (!comment.trim()) return "Write a comment about the product."
  return null
}
