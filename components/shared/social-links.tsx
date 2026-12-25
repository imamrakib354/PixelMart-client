import {
  GitHubIcon,
  LinkedInIcon,
  XLogoIcon,
} from "@/components/shared/social-icons"
import { socialLinks } from "@/lib/data/navigation"
import { cn } from "@/lib/utils"

const socialIcons = {
  x: XLogoIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
} as const

/** The X, LinkedIn and GitHub links of the footer and the Contact page. */
export function SocialLinks({
  className,
  linkClassName,
}: {
  className?: string
  /** Colours of one link: the footer is dark, the page is not. */
  linkClassName: string
}) {
  return (
    <ul
      className={cn("flex items-center gap-2", className)}
      aria-label="Social media"
    >
      {socialLinks.map((social) => {
        const Icon = socialIcons[social.id]
        return (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-lg transition-colors duration-150",
                linkClassName
              )}
            >
              <Icon className="size-7" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
