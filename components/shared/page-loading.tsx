import Image from "next/image"

/** The loading screen of the public pages: the PixelMart mark above three moving pixels. */
export function PageLoading() {
  return (
    <div
      role="status"
      className="flex min-h-[70vh] flex-col items-center justify-center gap-5"
    >
      <Image
        src="/assets/pixelmart-footer-mark.svg"
        alt=""
        width={56}
        height={58}
        unoptimized
        priority
      />
      <span aria-hidden="true" className="flex gap-2">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            style={{ animationDelay: `${delay}ms` }}
            className="size-3 rounded-[3px] bg-primary motion-safe:animate-bounce"
          />
        ))}
      </span>
      <p className="font-semibold text-muted-foreground">Loading…</p>
    </div>
  )
}
