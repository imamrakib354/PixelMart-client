import { controlClass, labelClass } from "./add-product-styles"
import { FormCard } from "./form-card"
import { RequiredMark } from "./required-mark"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

function PriceInput({
  id,
  name,
  placeholder,
}: {
  id: string
  name: string
  placeholder: string
}) {
  return (
    <div className="flex">
      <span className="inline-flex h-12 shrink-0 items-center rounded-l-lg border border-r-0 border-brand-border bg-brand-porcelain px-3.5 text-[15px] font-semibold whitespace-nowrap text-brand-midnight">
        ৳ BDT
      </span>
      <Input
        id={id}
        name={name}
        type="number"
        inputMode="decimal"
        min={0}
        placeholder={placeholder}
        className={`${controlClass} rounded-l-none`}
      />
    </div>
  )
}

/** Regular and optional discount price (design only). */
export function PricingCard() {
  return (
    <FormCard title="Pricing">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="product-price" className={labelClass}>
            Regular price <RequiredMark />
          </Label>
          <PriceInput id="product-price" name="price" placeholder="1,500" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="product-discount-price" className={labelClass}>
            Discount price{" "}
            <span className="font-normal text-brand-steel">(optional)</span>
          </Label>
          <PriceInput
            id="product-discount-price"
            name="discountPrice"
            placeholder="1,200"
          />
        </div>
      </div>
    </FormCard>
  )
}
