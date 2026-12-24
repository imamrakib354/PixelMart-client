import type { Transition, Variants } from "motion/react"

// Central motion tokens and variants for PixelMart (docs/design/MOTION_AND_INTERACTION.md).
// Rules: transform + opacity only, entrance 350–500 ms, hover 150–250 ms, stagger 50–70 ms,
// viewport animations run once, nothing loops. Components import from here, never hard-code values.

/** Ease-out used for every entrance and hover. */
export const ease = [0.22, 1, 0.36, 1] as const

/** Durations in seconds. */
export const duration = {
  enter: 0.42,
  hero: 0.5,
  hover: 0.2,
  press: 0.12,
} as const

/** Delay between siblings in seconds. */
export const stagger = {
  grid: 0.06,
  hero: 0.07,
} as const

/** Entrance rise in px. */
export const rise = 16

export const hoverTransition: Transition = { duration: duration.hover, ease }
export const pressTransition: Transition = { duration: duration.press, ease }

/** Fire viewport animations once, slightly before the element is fully in view. */
export const viewportOnce = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -40px 0px",
} as const

/** Fade + 16px rise. `custom` is an optional delay in seconds (used to stagger grid items). */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: rise },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.enter, ease, delay },
  }),
}

/** Same as `fadeUp` with the slightly longer hero duration. */
export const heroFade: Variants = {
  hidden: { opacity: 0, y: rise },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.hero, ease, delay },
  }),
}

/** Parent of the hero text stack: staggers `heroItem` children. */
export const heroGroup: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger.hero, delayChildren: 0.04 },
  },
}

/** Child of `heroGroup`. No own delay, so the parent's stagger applies. */
export const heroItem: Variants = {
  hidden: { opacity: 0, y: rise },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.hero, ease },
  },
}

/** Banner product cards: they slide in from their own side of the screen. */
export const heroCard: Variants = {
  hidden: ({ fromLeft }: { fromLeft: boolean }) => ({
    opacity: 0,
    x: fromLeft ? -60 : 60,
  }),
  visible: ({ index }: { index: number }) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.hero,
      ease,
      delay: 0.15 + index * stagger.hero,
    },
  }),
}

/** Card elevation on hover (`px` upward). Used with `whileHover="hover"` on the card. */
export const liftVariants = (px: number): Variants => ({
  hover: { y: -px, transition: hoverTransition },
})

/** Inner image/avatar zoom, driven by the parent card's hover state. */
export const zoomVariants = (scale: number): Variants => ({
  hover: { scale, transition: hoverTransition },
})

/** Arrow nudge, driven by the parent link or card's hover state. */
export const arrowVariants: Variants = {
  hover: { x: 3, transition: hoverTransition },
}
