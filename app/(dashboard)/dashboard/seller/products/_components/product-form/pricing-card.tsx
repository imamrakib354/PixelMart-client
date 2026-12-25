import { controlClass, labelClass } from "./form-styles"
import { FormCard } from "./form-card"
import { RequiredMark } from "./required-mark"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { SellerProduct } from "@/lib/types/productTypes"

function PriceInput({
  id,
  name,
  placeholder,
  defaultPaisa,
}: {
  id: string
  name: string
  placeholder: string
  defaultPaisa?: number | null
}) {
  return (
    <div className="flex">
      <span className="inline-flex h-12 shrink-0 items-center rounded-l-lg border border-r-0 border-border bg-surface px-3.5 text-[15px] font-semibold whitespace-nowrap text-foreground">
        ৳ BDT
      </span>
      <Input
        id={id}
        name={name}
        type="number"
        inputMode="decimal"
        min={0}
        placeholder={placeholder}
        defaultValue={defaultPaisa ? defaultPaisa / 100 : undefined}
        className={`${controlClass} rounded-l-none`}
      />
    </div>
  )
}

/** Regular and optional discount price in BDT. */
export function PricingCard({ product }: { product?: SellerProduct }) {
  return (
    <FormCard title="Pricing">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="product-price" className={labelClass}>
            Regular price <RequiredMark />
          </Label>
          <PriceInput
            id="product-price"
            name="price"
            placeholder="1,500"
            defaultPaisa={product?.pricePaisa}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="product-discount-price" className={labelClass}>
            Discount price{" "}
            <span className="font-normal text-muted-foreground">
              (optional)
            </span>
          </Label>
          <PriceInput
            id="product-discount-price"
            name="discountPrice"
            placeholder="1,200"
            defaultPaisa={product?.discountPricePaisa}
          />
        </div>
      </div>
    </FormCard>
  )
}
