import type { Metadata } from "next"
import Link from "next/link"
import { JsonLd } from "@/components/json-ld"
import { PostList } from "@/components/post-list"
import { education } from "@/content/experience"
import { posts } from "@/content/posts"
import { principlesIntro } from "@/content/principles"
import { contacts, profile, siteUrl } from "@/content/profile"

export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: profile.name,
  url: siteUrl,
  image: `${siteUrl}/images/profile.webp`,
  description: profile.tagline,
  jobTitle: "Executive Director, Sr Principal Software Engineer",
  worksFor: [
    { "@type": "Organization", name: "JPMorgan Chase & Co." },
    { "@type": "Organization", name: "Obtainable LLC", url: "https://obtainable.ai" },
  ],
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  sameAs: contacts.filter((contact) => contact.href.startsWith("https")).map((contact) => contact.href),
}

export default function Home() {
  return (
    <>
      <section className="bg-muted py-12 md:py-16">
        <div className="container grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <h1 className="text-4xl tracking-tight md:text-6xl">
              Hi, I’m <span className="text-primary">Ayan Sen</span>
            </h1>
            <p className="text-xl text-muted-foreground">{profile.headline}</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/principles/" className="btn-primary">
                My Principles
              </Link>
              <a href="#about" className="btn-outline">
                About Me
              </a>
            </div>
          </div>
          <img
            src="/images/profile.webp"
            alt="Ayan Sen"
            width={400}
            height={400}
            fetchPriority="high"
            className="mx-auto h-64 w-64 rounded-full border-4 border-primary object-cover md:h-80 md:w-80"
          />
        </div>
      </section>

      <section id="about" className="scroll-mt-16 py-12">
        <div className="container">
          <h2 className="mb-12 text-center">About Me</h2>
          <div className="grid items-center gap-12 md:grid-cols-2 md:px-16">
            <div className="space-y-8">
              {profile.about.map((paragraph) => (
                <p key={paragraph} className="panel">
                  {paragraph}
                </p>
              ))}
              <Link href="/experience/" className="btn-outline">
                My Experience
              </Link>
            </div>
            <img
              src="/images/introduction.webp"
              alt="Photos of Ayan outdoors and at a stadium, and a beagle looking at a laptop"
              width={1200}
              height={1200}
              loading="lazy"
              className="w-full rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="bg-muted py-12">
        <div className="container">
          <h2 className="mb-4 text-center">What I Believe In</h2>
          <p className="panel mb-4">{principlesIntro}</p>
          <p className="text-center">
            <Link href="/principles/" className="btn-primary">
              View All Principles
            </Link>
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container">
          <h2 className="mb-8 text-center">My Writing</h2>
          <PostList posts={posts} />
          <p className="mt-8 text-center">
            <a href="https://obtainable.ai/blog" className="btn-outline">
              Visit the Blog
            </a>
          </p>
        </div>
      </section>
      <JsonLd data={jsonLd} />
    </>
  )
}
