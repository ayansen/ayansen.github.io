import type { Metadata } from "next"
import { PrincipleNav } from "@/components/principle-nav"
import { principles, principlesIntro } from "@/content/principles"

export const metadata: Metadata = {
  title: "Principles",
  alternates: { canonical: "/principles/", types: { "text/markdown": "/principles.md" } },
  description: "The core principles that guide how Ayan Sen thinks and makes decisions.",
}

export default function Principles() {
  return (
    <div className="container py-6">
      <h1 className="mb-4 text-center">What I Believe In</h1>
      <p className="panel mb-8 md:mb-12">{principlesIntro}</p>
      <div className="grid gap-8 md:grid-cols-[300px_1fr]">
        <PrincipleNav items={principles.map(({ id, title }) => ({ id, title }))} />
        <div className="space-y-16">
          {principles.map((principle, index) => (
            <section key={principle.id} id={principle.id} className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl md:text-3xl">{principle.title}</h2>
              <img
                {...principle.image}
                alt=""
                loading={index === 0 ? "eager" : "lazy"}
                className="aspect-video w-full max-w-3xl rounded-lg object-cover"
              />
              <ul className="space-y-2">
                {principle.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
