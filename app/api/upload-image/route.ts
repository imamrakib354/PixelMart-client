import { NextResponse } from "next/server"

// Server-side ImgBB upload used by the register form. IMGBB_API_KEY never leaves the server.
// It is called during sign-up (before a session exists), so it is not session-protected; it only
// accepts one small JPG/PNG/WebP file per request.

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"]
const MAX_BYTES = 5 * 1024 * 1024

export async function POST(request: Request) {
  const apiKey = process.env.IMGBB_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: "Image upload is not configured." },
      { status: 500 }
    )
  }

  const formData = await request.formData()
  const file = formData.get("image")

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "No image was provided." },
      { status: 400 }
    )
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json(
      { error: "Only JPG, PNG or WebP images are allowed." },
      { status: 400 }
    )
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Image must be 5MB or smaller." },
      { status: 400 }
    )
  }

  const body = new FormData()
  body.append("image", file)

  try {
    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      { method: "POST", body }
    )
    const result = await response.json().catch(() => null)
    const url: string | undefined = result?.data?.url

    if (!response.ok || !url) {
      return NextResponse.json(
        { error: "Image upload failed. Please try again." },
        { status: 502 }
      )
    }
    return NextResponse.json({ url })
  } catch {
    return NextResponse.json(
      { error: "Image upload failed. Please try again." },
      { status: 502 }
    )
  }
}
