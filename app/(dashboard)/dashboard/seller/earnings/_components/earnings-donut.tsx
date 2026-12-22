/** PixelMart's share of every sale, in percent. */
const PLATFORM_PERCENT = 10

/** Ring that splits a month's gross sales into the seller's 90% and the platform's 10%. */
export function EarningsDonut({ netLabel }: { netLabel: string }) {
  const sellerPercent = 100 - PLATFORM_PERCENT
  const platformPercent = PLATFORM_PERCENT

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        role="img"
        aria-label={`${sellerPercent}% of gross sales is yours, ${platformPercent}% is platform commission`}
        className="relative size-44 shrink-0 rounded-full"
        style={{
          background: `conic-gradient(var(--color-brand-teal) 0 ${sellerPercent}%, #f59e0b ${sellerPercent}% 100%)`,
        }}
      >
        <div className="absolute inset-[18px] flex flex-col items-center justify-center rounded-full bg-white shadow-[inset_0_2px_8px_rgb(16_37_53/0.08)]">
          <span className="font-display text-3xl leading-none font-extrabold text-brand-midnight">
            {sellerPercent}%
          </span>
          <span className="mt-1 text-sm text-brand-steel">is yours</span>
          <span className="sr-only">{netLabel}</span>
        </div>
      </div>
      <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-[15px] text-brand-midnight">
        <li className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-3 rounded-full bg-brand-teal"
          />
          You {sellerPercent}%
        </li>
        <li className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-3 rounded-full bg-amber-500"
          />
          Platform {platformPercent}%
        </li>
      </ul>
    </div>
  )
}
