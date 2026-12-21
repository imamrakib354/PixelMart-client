import { MyReviewItem } from "./my-review-item"
import { SelectBox } from "../../../_components/filter-fields"
import { cardClass } from "../../../_components/dashboard-styles"
import { TablePagination } from "../../../_components/table-pagination"
import { buyerReviews, type DemoReview } from "../../../_lib/demo-reviews"
import { ArrowDownUpIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/** The buyer's published reviews with Edit and Delete on each one. */
export function MyReviewsList({
  editingId,
  onEdit,
  onDelete,
}: {
  editingId: string | null
  onEdit: (review: DemoReview) => void
  onDelete: (review: DemoReview) => void
}) {
  return (
    <section
      aria-labelledby="published-heading"
      className={cn(cardClass, "flex flex-col overflow-hidden")}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 pb-4">
        <h2
          id="published-heading"
          className="font-display text-2xl font-extrabold text-brand-midnight"
        >
          Published reviews
        </h2>
        <SelectBox
          label="Sort reviews"
          icon={ArrowDownUpIcon}
          options={[
            { value: "", label: "Newest first" },
            { value: "oldest", label: "Oldest first" },
            { value: "highest", label: "Highest rating" },
            { value: "lowest", label: "Lowest rating" },
          ]}
        />
      </div>
      <div className="divide-y divide-brand-border border-t border-brand-border">
        {buyerReviews.map((review) => (
          <MyReviewItem
            key={review.id}
            review={review}
            editing={review.id === editingId}
            onEdit={() => onEdit(review)}
            onDelete={() => onDelete(review)}
          />
        ))}
      </div>
      <TablePagination
        pagination={{
          page: 1,
          limit: buyerReviews.length,
          total: buyerReviews.length,
          totalPages: 1,
        }}
        label="reviews"
      />
    </section>
  )
}
