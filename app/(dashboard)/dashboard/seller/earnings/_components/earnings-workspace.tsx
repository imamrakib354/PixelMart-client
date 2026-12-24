import { StatementDetail } from "./statement-detail"
import { StatementsList } from "./statements-list"
import { cardClass } from "../../../_components/dashboard-styles"
import type { SellerEarningsResult } from "@/lib/types/orderTypes"
import { cn } from "@/lib/utils"

/** Statements on the left, the chosen month on the right. The URL holds the chosen month. */
export function EarningsWorkspace({
  earnings,
}: {
  earnings: SellerEarningsResult
}) {
  const selected = earnings.statements.find(
    (statement) => statement.month === earnings.selected
  )

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
      <StatementsList earnings={earnings} />
      {selected ? (
        <StatementDetail
          statement={selected}
          history={earnings.history}
          pagination={earnings.pagination}
        />
      ) : (
        <p className={cn(cardClass, "px-6 py-12 text-center text-muted-foreground")}>
          No verified sales in {earnings.year}.
        </p>
      )}
    </div>
  )
}
