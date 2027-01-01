import type { Metadata } from "next"
import { Icon } from "@/components/icon"
import { type Company, type Role, companies, education, projects } from "@/content/experience"

export const metadata: Metadata = {
  title: "Experience",
  alternates: { canonical: "/experience/", types: { "text/markdown": "/experience.md" } },
  description: "Ayan Sen's roles at JPMorgan Chase, Obtainable, Expedia Group and Hewlett Packard Enterprise.",
}

function RoleDetails({ role }: { role: Role }) {
  return (
    <div className="space-y-2">
      {role.summary && <p>{role.summary}</p>}
      {role.points && (
        <ul className="list-disc space-y-1 pl-5">
          {role.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      {role.links && (
        <div className="flex flex-wrap gap-2 pt-2">
          {role.links.map((link) => (
            <a key={link.href} href={link.href} className="btn-outline h-auto min-h-9 whitespace-normal">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

type CardHeaderProps = { title: string; subtitle?: string; dates?: string }

function CardHeader({ title, subtitle, dates }: CardHeaderProps) {
  return (
    <div className="mb-4 flex flex-col justify-between gap-2 last:mb-0 md:flex-row md:items-center">
      <div>
        <h3>{title}</h3>
        {subtitle && (
          <p className="mt-1 flex items-center gap-2 text-muted-foreground">
            <Icon name="building" className="h-4 w-4 shrink-0" />
            {subtitle}
          </p>
        )}
      </div>
      {dates && (
        <p className={dates.endsWith("Present") ? "date-current" : "date"}>
          <Icon name="calendar" className="h-4 w-4 shrink-0" />
          {dates}
        </p>
      )}
    </div>
  )
}

function CompanyCard({ company }: { company: Company }) {
  const [first] = company.roles
  const single = company.roles.length === 1

  return (
    <div className="card">
      <CardHeader
        title={company.name}
        subtitle={single ? [first.title, first.place].filter(Boolean).join(" | ") : "Multiple Roles"}
        dates={company.dates ?? first.dates}
      />
      {single ? (
        <RoleDetails role={first} />
      ) : (
        <div className="timeline">
          {company.roles.map((role) => (
            <div key={role.dates}>
              <h4>{role.title}</h4>
              <p className="mb-2 text-muted-foreground">{[role.place, role.dates].filter(Boolean).join(" | ")}</p>
              <RoleDetails role={role} />
            </div>
          ))}
        </div>
      )}
      {company.tags && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {company.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Experience() {
  return (
    <>
      <div className="border-b bg-muted px-8 py-12 text-center md:py-16">
        <h1>
          Professional <span className="text-primary">Experience</span>
        </h1>
        <p className="mt-4 text-muted-foreground">
          My full profile is on{" "}
          <a href="https://www.linkedin.com/in/ayansen89/" className="link">
            LinkedIn
          </a>
          .
        </p>
      </div>

      <div className="container max-w-5xl space-y-12 py-12">
        <section aria-label="Roles" className="space-y-8">
          {companies.map((company) => (
            <CompanyCard key={company.name} company={company} />
          ))}
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl md:text-2xl">Projects</h2>
          {projects.map((project) => (
            <div key={project.title} className="card">
              <CardHeader title={project.title} dates={project.dates} />
              <RoleDetails role={project} />
            </div>
          ))}
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl md:text-2xl">Education</h2>
          <div className="card">
            <CardHeader title={education.school} subtitle={education.degree} />
          </div>
        </section>
      </div>
    </>
  )
}
