"use client"

import { useState } from "react"
import Link from "next/link"
import { Icon } from "@/components/icon"
import { pages } from "@/content/nav"

export function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="btn-icon"
      >
        <Icon name="menu" />
      </button>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b bg-background px-8 py-4 shadow-lg"
      >
        {pages.map((page) => (
          <Link key={page.href} href={page.href} onClick={() => setOpen(false)} className="block py-2 hover:text-primary">
            {page.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
