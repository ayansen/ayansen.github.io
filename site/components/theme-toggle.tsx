"use client"

import { Icon } from "@/components/icon"

export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark")
    try {
      localStorage.setItem("theme", dark ? "dark" : "light")
    } catch {
      // Storage can be blocked; the toggle still works for this page view.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="btn-icon border bg-background"
    >
      <Icon name="sun" className="h-5 w-5 dark:hidden" />
      <Icon name="moon" className="hidden h-5 w-5 dark:block" />
    </button>
  )
}
