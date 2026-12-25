import { cn } from "@/lib/utils"

/** An icon from pixel-icons.tsx. It takes the same props as a Lucide icon. */
export type PixelIcon = (
  props: React.SVGProps<SVGSVGElement>
) => React.ReactNode

/**
 * Makes a PixelMart icon: a solid shape in the text colour plus one bright "pixel", like the logo.
 * The pixel's colour comes from the `pixel-part` class in globals.css. `hoverClass` moves the
 * pixel when the button around it (class `group/icon`) is hovered.
 */
export function pixelIcon(
  shape: React.ReactNode,
  pixel: React.ReactNode,
  hoverClass?: string
): PixelIcon {
  return function Icon(props) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        fill="currentColor"
        {...props}
      >
        {shape}
        <g className={cn("pixel-part", hoverClass)}>{pixel}</g>
      </svg>
    )
  }
}
