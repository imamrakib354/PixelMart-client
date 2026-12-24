import { cn } from "@/lib/utils"

import type { ResultState, Tone } from "../_lib/result-states"

const tones: Record<
  Tone,
  { glow: string; halo: string; orb: string; pixel: string }
> = {
  success: {
    glow: "bg-emerald-300/30",
    halo: "bg-emerald-400/15",
    orb: "from-emerald-400 to-emerald-600 shadow-emerald-600/40",
    pixel: "bg-brand-turquoise",
  },
  danger: {
    glow: "bg-red-300/30",
    halo: "bg-red-400/15",
    orb: "from-red-400 to-red-600 shadow-red-600/40",
    pixel: "bg-red-400",
  },
  warning: {
    glow: "bg-amber-300/30",
    halo: "bg-amber-400/15",
    orb: "from-amber-400 to-amber-600 shadow-amber-600/40",
    pixel: "bg-amber-400",
  },
  info: {
    glow: "bg-teal-300/30",
    halo: "bg-brand-teal/10",
    orb: "from-teal-500 to-brand-teal shadow-brand-teal/40",
    pixel: "bg-brand-turquoise",
  },
  neutral: {
    glow: "bg-slate-300/40",
    halo: "bg-slate-400/15",
    orb: "from-slate-400 to-slate-600 shadow-slate-600/30",
    pixel: "bg-slate-400",
  },
}

// Scattered squares from the PixelMart logo. Success gets the full burst, others a few.
const pixels = [
  "top-4 left-7 size-2.5",
  "top-24 right-3 size-2.5",
  "top-2 right-8 size-3",
  "top-28 left-4 size-3.5",
  "top-16 left-0 size-1.5",
  "top-10 right-0 size-1.5",
]

function Sparkle({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("absolute fill-current", className)}>
      <path d="M12 0c1 7.5 4.500 11 12 12-7.500 1-11 4.500-12 12-1-7.500-4.500-11-12-12C7.500 11 11 7.500 12 0Z" />
    </svg>
  )
}

/** The big status badge, title and one-line explanation. */
export function StatusHero({
  state,
  celebrate,
  waiting,
}: {
  state: ResultState
  celebrate: boolean
  waiting: boolean
}) {
  const tone = tones[state.tone]
  const Icon = state.icon

  return (
    <header className="relative text-center">
      <div aria-hidden="true" className="relative mx-auto size-40">
        <span
          className={cn("absolute -inset-6 rounded-full blur-3xl", tone.glow)}
        />
        <span
          className={cn(
            "absolute inset-2 rounded-full motion-safe:animate-in motion-safe:duration-700 motion-safe:zoom-in-50",
            tone.halo
          )}
        />
        {waiting && (
          <span className="absolute inset-4 rounded-full border-2 border-dashed border-primary/50 motion-safe:animate-[spin_9s_linear_infinite]" />
        )}
        <span
          className={cn(
            "absolute inset-6 flex items-center justify-center rounded-full bg-linear-to-br text-white shadow-[0_18px_30px_-12px] ring-4 ring-white/70 dark:ring-white/15 motion-safe:animate-in motion-safe:duration-500 motion-safe:zoom-in-50",
            tone.orb
          )}
        >
          <Icon className="size-14" strokeWidth={3} />
        </span>

        {pixels.slice(0, celebrate ? pixels.length : 2).map((position) => (
          <span
            key={position}
            className={cn(
              "absolute rounded-[2px] motion-safe:animate-in motion-safe:delay-200 motion-safe:duration-700 motion-safe:fade-in motion-safe:zoom-in-0",
              position,
              tone.pixel
            )}
          />
        ))}
        {celebrate && (
          <>
            <Sparkle className="top-10 -left-6 size-5 text-warning motion-safe:animate-pulse" />
            <Sparkle className="top-20 -right-7 size-5 text-warning motion-safe:animate-pulse" />
          </>
        )}
      </div>

      <h1 className="relative mt-2 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
        {state.title}
      </h1>
      <p className="relative mx-auto mt-2 max-w-xl text-lg text-muted-foreground">
        {state.message}
      </p>
    </header>
  )
}
