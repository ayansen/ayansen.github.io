import type { ReactNode } from "react"
import Link from "next/link"
import { Icon, type IconName } from "@/components/icon"
import { MobileMenu } from "@/components/mobile-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import { pages } from "@/content/nav"
import { contacts } from "@/content/profile"

const iconFor: Record<string, IconName> = { Email: "mail", LinkedIn: "linkedin", GitHub: "github" }
const quietLink = "text-muted-foreground transition-colors hover:text-foreground"

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 w-full border-b bg-background">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            Ayan Sen
          </Link>
          <nav aria-label="Main" className="hidden gap-6 md:flex">
            {pages.map((page) => (
              <Link key={page.href} href={page.href} className={quietLink}>
                {page.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {contacts
              .filter((contact) => contact.label !== "Email")
              .map((contact) => (
                <a key={contact.href} href={contact.href} aria-label={contact.label} className="btn-icon">
                  <Icon name={iconFor[contact.label]} />
                </a>
              ))}
            <MobileMenu />
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t py-4 text-xs text-muted-foreground">
        <div className="container">
          <div className="mb-4 grid gap-4 md:grid-cols-3">
            <div>
              <p className="mb-2 text-sm font-semibold text-foreground">About</p>
              <p>The principles I live and work by, my writing, and my work as a principal engineer.</p>
            </div>
            <nav aria-label="Footer" className="flex flex-col items-start gap-1">
              <p className="mb-1 text-sm font-semibold text-foreground">Navigation</p>
              {pages.map((page) => (
                <Link key={page.href} href={page.href} className={quietLink}>
                  {page.label}
                </Link>
              ))}
              <a href="https://obtainable.ai/blog" className={quietLink}>
                Blog
              </a>
              <a href="/llms.txt" className={quietLink}>
                For AI agents (llms.txt)
              </a>
            </nav>
            <div className="flex flex-col items-start gap-1">
              <p className="mb-1 text-sm font-semibold text-foreground">Contact</p>
              {contacts.map((contact) => (
                <a key={contact.href} href={contact.href} className={`flex items-center gap-1 ${quietLink}`}>
                  <Icon name={iconFor[contact.label]} className="h-3 w-3" />
                  {contact.text}
                </a>
              ))}
            </div>
          </div>
          <p className="border-t pt-3">© {new Date().getFullYear()} Ayan Sen. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
