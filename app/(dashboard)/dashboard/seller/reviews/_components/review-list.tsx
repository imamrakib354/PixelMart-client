import { cardClass } from "../../../_components/dashboard-styles"
import { TablePagination } from "../../../_components/table-pagination"
import { ProductThumb } from "../../../_components/product-thumb"
import { VerifiedPurchase } from "@/components/product/verified-purchase"
import { findProduct, sellerReviews } from "../../_lib/seller-demo"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { Stars } from "@/components/product/stars"
import { formatDate } from "@/lib/format"
import { cn } from "@/lib/utils"

/** Reviews of the seller's products. On large screens a click shows the review on the right. */
export function ReviewList({
  selectedId,
  onSelect,
}: {
  selectedId: string
  onSelect: (id: string) => void
}) {
  return (
    <section
      aria-label="Reviews"
      className={cn(cardClass, "flex flex-col overflow-hidden")}
    >
      <ul className="divide-y divide-brand-border">
        {sellerReviews.map((review) => {
          const product = findProduct(review.productId)
          const active = review.id === selectedId
          return (
            <li key={review.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(review.id)}
                className={cn(
                  "block w-full border-l-4 px-4 py-4 text-left transition-colors outline-none focus-visible:bg-brand-porcelain sm:px-5",
                  active
                    ? "border-brand-teal bg-brand-tint/60"
                    : "border-transparent hover:bg-brand-porcelain/70"
                )}
              >
                <span className="flex items-start gap-3.5">
                  <SellerAvatar name={review.reviewer} size={44} />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-bold text-brand-midnight">
                        {review.reviewer}
                      </span>
                      <VerifiedPurchase />
                      <span className="ml-auto text-sm text-brand-steel">
                        {formatDate(review.createdAt)}
                      </span>
                    </span>
                    <span className="mt-1 flex items-center gap-2">
                      <Stars value={review.rating} />
                      <span className="text-sm font-semibold text-brand-midnight">
                        {review.rating}.0
                      </span>
                    </span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-brand-midnight xl:line-clamp-2">
                      {review.comment}
                    </span>
                    <span className="mt-3 flex items-center gap-2.5">
                      <ProductThumb
                        src={product.image}
                        className="h-8 w-11 rounded-md"
                      />
                      <span className="min-w-0 text-sm">
                        <span className="font-semibold text-brand-midnight">
                          {product.name}
                        </span>
                        <span className="text-brand-steel">
                          {" "}
                          · {product.category}
                        </span>
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <TablePagination
        pagination={{
          page: 1,
          limit: sellerReviews.length,
          total: 31,
          totalPages: Math.ceil(31 / sellerReviews.length),
        }}
        label="reviews"
      />
    </section>
  )
}
