/** The buyer the review pages pretend to be signed in as. */
const DEMO_BUYER = { name: "Aisha Khan" }

/** Demo products that buyer has bought. */
const boughtProductIds = ["p-002", "p-004", "p-001", "p-005", "p-006"]

// Demo reviews for the buyer My Reviews page and the admin Review Management page. DESIGN ONLY.

export type DemoReview = {
  id: string
  reviewer: string
  productId: string
  rating: number
  comment: string
  /** ISO date and time. */
  createdAt: string
  /** Set when an admin removed the review. */
  removed?: { reason: string; at: string }
}

/** The latest reviews (page 1), newest first. */
export const demoReviews: DemoReview[] = [
  {
    id: "r-1",
    reviewer: "Imran Ali",
    productId: "p-002",
    rating: 2,
    comment: "Message me for a discount on my design course!",
    createdAt: "2026-12-21T14:05:00+06:00",
  },
  {
    id: "r-3",
    reviewer: "Tanvir Hasan",
    productId: "p-003",
    rating: 4,
    comment: "Easy to customize. More layouts would help.",
    createdAt: "2026-12-20T17:30:00+06:00",
  },
  {
    id: "r-2",
    reviewer: DEMO_BUYER.name,
    productId: "p-001",
    rating: 5,
    comment:
      "I had my portfolio online in an afternoon. The project pages were easy to customize.",
    createdAt: "2026-12-19T16:20:00+06:00",
  },
  {
    id: "r-4",
    reviewer: "Sadia Karim",
    productId: "p-006",
    rating: 5,
    comment: "Used it for our seed-round pitch. Every chart is fully editable.",
    createdAt: "2026-12-19T11:10:00+06:00",
  },
  {
    id: "r-6",
    reviewer: DEMO_BUYER.name,
    productId: "p-006",
    rating: 2,
    comment: "The slides are fine. Better ones at deck-store.example",
    createdAt: "2026-12-13T10:15:00+06:00",
    removed: {
      reason: "Contains a link to an unrelated website.",
      at: "2026-12-14T09:40:00+06:00",
    },
  },
  {
    id: "r-5",
    reviewer: DEMO_BUYER.name,
    productId: "p-005",
    rating: 4,
    comment:
      "The pairing examples helped me choose fonts for a client project.",
    createdAt: "2026-12-12T13:45:00+06:00",
  },
]

/** Counts for all reviews (not only the rows on this page). */
export const reviewCounts = { published: 118, removed: 6 }

/** The signed-in buyer's own reviews, newest first (buyer pages only). */
export const buyerReviews = demoReviews.filter(
  (review) => review.reviewer === DEMO_BUYER.name
)

/**
 * Products the buyer paid for and has not reviewed yet. A removed review still counts as a review,
 * because a buyer can review a product only once.
 */
export const reviewableProductIds = boughtProductIds.filter(
  (productId) => !buyerReviews.some((review) => review.productId === productId)
)
