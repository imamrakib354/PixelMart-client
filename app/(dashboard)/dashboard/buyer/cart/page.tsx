import type { Metadata } from "next"

import { CartWorkspace } from "./_components/cart-workspace"
import { EmptyCart } from "./_components/empty-cart"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import { getCart } from "@/lib/actions/cart"

export const metadata: Metadata = { title: "My Cart" }

/** Products the buyer saved to buy later. Prices are always the current ones. */
export default async function BuyerCartPage() {
  const cart = await getCart()

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="My Cart"
        description="Products you saved to buy later."
      />
      {cart.error !== undefined ? (
        <LoadError message={cart.error} />
      ) : cart.items.length === 0 ? (
        <EmptyCart />
      ) : (
        <CartWorkspace items={cart.items} />
      )}
    </div>
  )
}
