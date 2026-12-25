import Image from "next/image"
import Link from "next/link"

import { StatusPill } from "../../../_components/status-pill"
import { PixelBan, PixelDelete } from "@/components/icons/pixel-icons"
import { Checkbox } from "@/components/ui/checkbox"
import { formatBdt } from "@/lib/format"
import { skipImageOptimizer } from "@/lib/image"
import type { CartItem } from "@/lib/types/cartTypes"
import { cn } from "@/lib/utils"

/** One product in the cart: tick box, picture, name, price and a remove button. */
export function CartRow({
  item,
  chosen,
  removing,
  onToggle,
  onRemove,
}: {
  item: CartItem
  chosen: boolean
  removing: boolean
  onToggle: () => void
  onRemove: () => void
}) {
  const faded = !chosen && "opacity-55"

  return (
    <li className="flex items-center gap-3 px-4 py-4 sm:gap-4.5 sm:px-5">
      <Checkbox
        checked={chosen}
        disabled={!item.available}
        onCheckedChange={onToggle}
        aria-label={`Choose ${item.name}`}
        className="size-6 rounded-[7px] border-2 [&_svg]:size-4!"
      />

      <span
        className={cn(
          "relative h-[58px] w-[76px] shrink-0 overflow-hidden rounded-xl bg-accent transition-opacity sm:h-[84px] sm:w-[116px]",
          faded,
          !item.available && "grayscale"
        )}
      >
        <Image
          src={item.thumbnailUrl}
          alt=""
          fill
          sizes="116px"
          unoptimized={skipImageOptimizer(item.thumbnailUrl)}
          className="object-cover"
        />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <div className={cn("min-w-0 flex-1 transition-opacity", faded)}>
          {item.available ? (
            <Link
              href={`/products/${item.id}`}
              className="rounded-sm text-base leading-snug font-bold text-foreground outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring sm:text-[17px]"
            >
              {item.name}
            </Link>
          ) : (
            <p className="text-base leading-snug font-bold text-foreground sm:text-[17px]">
              {item.name}
            </p>
          )}
          <p className="text-[15px] text-muted-foreground">
            by {item.seller.name}
          </p>
          <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-xs font-bold tracking-wide">
              {item.fileType.toUpperCase()}
            </span>
            {item.category.name}
          </p>
        </div>

        {item.available ? (
          <p className="flex items-baseline gap-2 tabular-nums sm:flex-col sm:items-end sm:gap-0">
            <span className="font-display text-xl font-extrabold text-foreground">
              {formatBdt(item.discountPricePaisa ?? item.pricePaisa)}
            </span>
            {item.discountPricePaisa !== null && (
              <s className="text-[15px] text-muted-foreground">
                {formatBdt(item.pricePaisa)}
              </s>
            )}
          </p>
        ) : (
          <span className="shrink-0">
            <StatusPill tone="slate">
              <PixelBan aria-hidden="true" className="size-4" />
              Not on sale now
            </StatusPill>
          </span>
        )}
      </div>

      <button
        type="button"
        disabled={removing}
        onClick={onRemove}
        title="Remove"
        aria-label={`Remove ${item.name} from your cart`}
        className="group/icon inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-destructive transition-colors outline-none hover:bg-destructive-surface focus-visible:ring-2 focus-visible:ring-destructive disabled:opacity-40"
      >
        <PixelDelete aria-hidden="true" className="size-5.5" />
      </button>
    </li>
  )
}
