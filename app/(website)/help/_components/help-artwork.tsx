import Image from "next/image"

/** PixelMart headphones around a question bubble: someone is listening. */
export function HelpArtwork() {
  return (
    <Image
      src="/assets/help-headphones.webp"
      alt=""
      width={860}
      height={740}
      priority
      sizes="(min-width: 1024px) 480px, 260px"
      className="mx-auto h-auto w-[230px] drop-shadow-[0_26px_30px_rgb(0_0_0/0.45)] sm:w-[300px] lg:w-full lg:max-w-[500px]"
    />
  )
}
