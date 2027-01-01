export type Role = {
  title: string
  dates: string
  place?: string
  summary?: string
  points?: string[]
  links?: { label: string; href: string }[]
}

export type Company = { name: string; dates?: string; roles: Role[]; tags?: string[] }

// Keep in step with https://www.linkedin.com/in/ayansen89/
export const companies: Company[] = [
  {
    name: "JPMorgan Chase & Co.",
    tags: ["Enterprise Architecture", "Platform as a Service (PaaS)"],
    roles: [
      {
        title: "Executive Director, Sr Principal Software Engineer",
        dates: "Aug 2023 – Present",
        place: "Seattle, USA",
        summary: "Senior individual contributor building technology platforms.",
      },
    ],
  },
  {
    name: "Obtainable LLC",
    roles: [
      {
        title: "Co-Founder",
        dates: "2025 – Present",
        summary: "We build tools for learning.",
        links: [{ label: "Obtainable", href: "https://obtainable.ai" }],
      },
    ],
  },
  {
    name: "Expedia Group",
    dates: "Dec 2012 – Aug 2023",
    tags: [
      "Enterprise Architecture",
      "Platform as a Service (PaaS)",
      "API Development",
      "Distributed Systems",
      "Data Streaming",
      "Event-Driven Architecture",
      "Open Source",
      "Coaching & Mentoring",
      "Configuration Management",
    ],
    roles: [
      {
        title: "Principal Software Engineer",
        dates: "Jul 2020 – Aug 2023",
        place: "Seattle, USA",
        summary:
          "Platform architect designing the control plane and identity domains. Led the Platform-as-a-Product vision with product and engineering teams.",
        points: [
          "Open World Platform: built a platform that lets partners of any size configure and use the products and services they need to succeed in travel.",
          "Configuration Management: developed a system for modeling partner-specific behavior as configurations.",
        ],
        links: [
          { label: "Open World portal", href: "https://partner.expediagroup.com/en-us/partnership" },
          {
            label: "Article: Configuration Management at Expedia Group",
            href: "https://medium.com/expedia-group-tech/configuration-management-at-expedia-group-a23a7563a348",
          },
        ],
      },
      {
        title: "Senior Software Development Engineer",
        dates: "Sep 2019 – Jul 2020",
        place: "Seattle, USA",
        points: [
          "Designed and developed the trips domain, which groups separately booked travel items into one trip.",
          "Led initiatives to build event-driven platforms that proactively assist customers during their trips.",
          "Led the design of a brand-agnostic trips API.",
          "Helped the team go live with 100% of customer traffic for expedia.com.",
        ],
      },
      {
        title: "Senior Software Development Engineer",
        dates: "Sep 2017 – Sep 2019",
        place: "Gurgaon, India",
        points: [
          "Led the observability platform, including Haystack, an open-source distributed tracing system.",
          "Mentored junior developers, and ran code academy sessions on Expedia’s architecture and reactive systems.",
          "Helped hire and onboard engineers while setting up the Expedia office in Jordan.",
        ],
        links: [{ label: "Haystack", href: "https://expediadotcom.github.io/haystack/" }],
      },
      {
        title: "Software Development Engineer II",
        dates: "Mar 2015 – Aug 2017",
        place: "Gurgaon, India",
        points: [
          "Built open, auto-scalable, resilient real-time platforms for analytics and system monitoring, using Akka.",
        ],
      },
      {
        title: "Software Development Engineer",
        dates: "Dec 2012 – Mar 2015",
        place: "Gurgaon, India",
        points: ["Built provider adapters for global distribution systems (GDS) in C#/.NET and Java."],
      },
    ],
  },
  {
    name: "Hewlett Packard Enterprise",
    tags: ["C#", "C++", ".NET"],
    roles: [
      {
        title: "Systems Software Engineer",
        dates: "Aug 2011 – Dec 2012",
        place: "Bangalore, India",
        points: ["Worked on mobile printing solutions for the Enterprise ePrint team in C#/.NET and C++."],
      },
    ],
  },
]

export const projects: Role[] = [
  {
    title: "Lifelyk",
    dates: "Jun 2012 – Jul 2014",
    summary:
      "A social commerce site (now sunset) where photographers and artists could sell their work and build a following.",
  },
]

export const education = {
  school: "National Institute of Technology Durgapur",
  degree: "Bachelor of Technology, Computer Engineering",
}
