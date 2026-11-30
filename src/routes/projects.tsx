import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      {
        name: "description",
        content:
          "Projects by Reuben Alabi include Drifto, an event ticketing platform, and Role AI, an AI agent for software teams.",
      },
      { property: "og:title", content: "/projects — Reuben Alabi" },
      { property: "og:description", content: "Things I've built." },
    ],
  }),
  component: Projects,
});

type ProjectLink = {
  label: string;
  href: string;
};

type Project = {
  name: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
};

const projects: Project[] = [
  {
    name: "Drifto",
    description:
      "An event management and ticketing platform for web, iOS, and Android. I co-founded Drifto and built the backend that supported events with over 500 attendees while keeping API latency below 800 ms.",
    tags: ["Spring Boot", "AWS", "Next.js", "React", "Paystack", "PostgreSQL"],
    links: [{ label: "drifto.app", href: "https://www.drifto.app" }],
  },
  {
    name: "Role AI",
    description:
      "An AI agent that tailors its answers to project managers, developers, and security engineers. It uses context from project files and conversations to help teams visualize designs, log decisions, and track approvals.",
    tags: ["FastAPI", "PostgreSQL", "pgvector", "Next.js", "TypeScript", "Mermaid"],
    links: [{ label: "Role AI demo", href: "https://role-ai-frontend.vercel.app" }],
  },
];

// IDE control dots
function ControlDots() {
  return (
    <div className="flex gap-1.5">
      <span className="ide-dot" style={{ background: "rgba(255,96,96,0.5)", border: "1px solid rgba(255,96,96,0.3)" }} />
      <span className="ide-dot" style={{ background: "rgba(255,189,68,0.5)", border: "1px solid rgba(255,189,68,0.3)" }} />
      <span className="ide-dot" style={{ background: "rgba(0,255,136,0.5)", border: "1px solid rgba(0,255,136,0.3)" }} />
    </div>
  );
}

function Projects() {
  return (
    <>
      <PageLayout>
        <h2 className="font-serif text-3xl text-foreground">/projects</h2>
        <p className="text-muted-foreground text-sm">
          Things I've built. For where I've worked, see{" "}
          <Link to="/experience" className="accent-link">
            /experience
          </Link>
          .
        </p>
        <ul className="space-y-6 pt-4">
          {projects.map((p, idx) => {
            const delay = idx * 80;
            return (
              <li
                key={p.name}
                className="ide-card page-enter"
                style={{ animationDelay: `${delay}ms` }}
              >
                {/* IDE title bar */}
                <div className="ide-card-header">
                  <ControlDots />
                  <span className="font-mono text-xs text-muted-foreground ml-1">
                    {p.name.toLowerCase().replace(/\s/g, "_")}.md
                  </span>
                  <span className="ml-auto flex gap-3 text-xs font-mono">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="accent-link"
                      >
                        {l.label} ↗
                      </a>
                    ))}
                  </span>
                </div>

                {/* Card body */}
                <div className="ide-card-body space-y-3">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h3 className="font-mono text-[color:var(--accent)] text-base">{p.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{p.description}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {p.tags.map((t) => (
                      <span key={t} className="tag-chip font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </PageLayout>
    </>
  );
}
