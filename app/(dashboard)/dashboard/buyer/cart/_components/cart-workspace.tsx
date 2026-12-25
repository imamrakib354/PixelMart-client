"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

import { CartRow } from "./cart-row"
import { CartSummary } from "./cart-summary"
import { cardClass } from "../../../_components/dashboard-styles"
import { Checkbox } from "@/components/ui/checkbox"
import { removeFromCart } from "@/lib/actions/cart"
import type { CartItem } from "@/lib/types/cartTypes"
import { cn } from "@/lib/utils"

/** The cart list with tick boxes, and the order summary of the ticked products. */
export function CartWorkspace({ items }: { items: CartItem[] }) {
  const router = useRouter()
  // Everything is chosen at first, so only the products the buyer unticks are remembered.
  const [unticked, setUnticked] = useState<string[]>([])
  const [removingId, setRemovingId] = useState<string | null>(null)

  const available = items.filter((item) => item.available)
  const chosen = available.filter((item) => !unticked.includes(item.id))
  const allChosen = available.length > 0 && chosen.length === available.length

  function toggle(id: string) {
    setUnticked(
      unticked.includes(id)
        ? unticked.filter((other) => other !== id)
        : [...unticked, id]
    )
  }

  async function handleRemove(item: CartItem) {
    setRemovingId(item.id)
    const { error } = await removeFromCart(item.id)
    setRemovingId(null)
    if (error) return toast.error(error)
    toast.success(`"${item.name}" was removed from your cart.`)
    router.refresh()
  }

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_350px]">
      <section
        aria-label="Products in your cart"
        className={cn(cardClass, "overflow-hidden")}
      >
        <label className="flex items-center gap-4 border-b border-border px-4 py-4 font-semibold text-foreground sm:px-5">
          <Checkbox
            checked={allChosen}
            disabled={available.length === 0}
            onCheckedChange={() =>
              setUnticked(allChosen ? available.map((item) => item.id) : [])
            }
            aria-label="Choose all products"
            className="size-6 rounded-[7px] border-2 [&_svg]:size-4!"
          />
          {chosen.length} of {items.length} chosen
        </label>

        <ul className="divide-y divide-border">
          {items.map((item) => (
            <CartRow
              key={item.id}
              item={item}
              chosen={chosen.includes(item)}
              removing={removingId === item.id}
              onToggle={() => toggle(item.id)}
              onRemove={() => handleRemove(item)}
            />
          ))}
        </ul>
      </section>

      <CartSummary items={chosen} />
    </div>
  )
}
