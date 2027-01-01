import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Inter } from "next/font/google"
import "@/app/globals.css"
import { GoogleAnalytics } from "@/components/GoogleAnalytics"
import { SiteLayout } from "@/components/site-layout"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" })

export const metadata: Metadata = {
  metadataBase: new URL("https://ayansen.github.io"),
  title: { default: "Ayan Sen – Principles, writing and work", template: "%s – Ayan Sen" },
  description:
    "The principles Ayan Sen lives and works by, along with writing and experience as a principal engineer.",
  openGraph: {
    type: "website",
    siteName: "Ayan Sen",
    images: [{ url: "/images/preview.jpg", width: 1200, height: 630, alt: "Ayan Sen: Coder, Platform Architect, Principal Engineer" }],
  },
  twitter: { card: "summary_large_image" },
}

// Runs before first paint so the saved or system theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteLayout>{children}</SiteLayout>
        <GoogleAnalytics id={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
      </body>
    </html>
  )
}
