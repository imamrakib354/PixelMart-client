"use client"

import { useTheme } from "next-themes"
import { ToastContainer } from "react-toastify"

/** Mounts the app-wide react-toastify container. Call `toast.success(...)` / `toast.error(...)` anywhere. */
export function ToastProvider() {
  const { resolvedTheme } = useTheme()

  return (
    <ToastContainer
      position="top-right"
      autoClose={4000}
      closeOnClick
      pauseOnHover
      theme={resolvedTheme === "dark" ? "dark" : "light"}
    />
  )
}
