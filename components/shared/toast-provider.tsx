"use client"

import { ToastContainer } from "react-toastify"

/** Mounts the app-wide react-toastify container. Call `toast.success(...)` / `toast.error(...)` anywhere. */
export function ToastProvider() {
  return (
    <ToastContainer
      position="top-right"
      autoClose={4000}
      closeOnClick
      pauseOnHover
      theme="light"
    />
  )
}
