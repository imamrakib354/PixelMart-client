"use client"

import { useState } from "react"

/** The open row (or side card) of a list, and its details once they have loaded. */
export function useDetails<T>(load: (id: string) => Promise<T>) {
  const [opened, setOpened] = useState<{ id: string; result?: T } | null>(null)

  /** Opens at once, then loads the details. Choosing the open one closes it. */
  async function toggle(id: string) {
    if (opened?.id === id) {
      setOpened(null)
      return
    }
    setOpened({ id })
    const result = await load(id)
    // Ignore the answer when another one was opened meanwhile.
    setOpened((current) => (current?.id === id ? { id, result } : current))
  }

  return { opened, toggle, setOpened }
}
