import { ProductThumb } from "./product-thumb"

/** Overlapping product pictures with the first product's name and "+N" for the rest. */
export function OrderProducts({
  products,
}: {
  products: { id: string; name: string; image: string }[]
}) {
  const [first, ...rest] = products

  return (
    <div className="flex items-center gap-3.5">
      <span aria-hidden="true" className="flex shrink-0 -space-x-6">
        {products.slice(0, 2).map((product, index) => (
          <ProductThumb
            key={product.id}
            src={product.image}
            className="h-12 w-16 rounded-lg shadow-sm ring-2 ring-white"
            style={{ zIndex: 2 - index }}
          />
        ))}
      </span>
      <span className="min-w-0 font-bold text-brand-midnight">
        {first.name}
        {rest.length > 0 && (
          <span className="ml-1.5 rounded-full bg-brand-tint px-2 py-0.5 text-sm font-bold text-brand-teal-hover">
            +{rest.length}
          </span>
        )}
      </span>
    </div>
  )
}
