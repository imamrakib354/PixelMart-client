import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

/** Round avatar: the profile picture when there is one, otherwise the first letter of the name. */
export function AdminAvatar({
  name,
  image,
  className = "size-11 text-lg",
}: {
  name: string
  image?: string | null
  className?: string
}) {
  return (
    <Avatar className={className}>
      {image && <AvatarImage src={image} alt="" />}
      <AvatarFallback className="bg-primary font-semibold text-primary-foreground dark:bg-accent-hover dark:text-accent-foreground">
        {name.charAt(0).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  )
}
