"use client"

import { useEffect, useState } from "react"

type Item = { id: string; title: string }

// Looks like the tab list, but every principle stays on the page so people can
// scroll through them all and agents can read them without clicking.
export function PrincipleNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting)
        if (entry) setActive(entry.target.id)
      },
      { rootMargin: "-15% 0px -75% 0px" },
    )
    for (const { id } of items) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [items])

  function track(item: Item) {
    const { gtag } = window as { gtag?: (...args: unknown[]) => void }
    gtag?.("event", "principle_view", { principle_id: item.id, principle_title: item.title })
  }

  return (
    <nav
      aria-label="Principles"
      className="sticky top-24 hidden h-fit flex-col gap-2 rounded-md bg-muted p-1 text-muted-foreground md:flex"
    >
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          aria-current={active === item.id ? "true" : undefined}
          onClick={() => track(item)}
          className={`rounded-sm px-4 py-2.5 text-center text-base font-medium transition-colors hover:text-foreground ${
            active === item.id ? "bg-background text-foreground shadow-sm" : ""
          }`}
        >
          {item.title}
        </a>
      ))}
    </nav>
  )
}
