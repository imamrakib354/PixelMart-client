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
      <AvatarFallback className="bg-brand-teal font-semibold text-white">
        {name.charAt(0).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  )
}
