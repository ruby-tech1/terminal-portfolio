import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        name: "description",
        content: "About Reuben Alabi, a Software and Applied AI Engineer based in Lagos, Nigeria.",
      },
      { property: "og:title", content: "/about — Reuben Alabi" },
      {
        property: "og:description",
        content: "Software and Applied AI Engineer based in Lagos, Nigeria.",
      },
    ],
  }),
  component: About,
});

const skillGroups: { label: string; items: string[] }[] = [
  {
    label: "languages",
    items: ["java", "typescript", "javascript", "python", "sql", "c", "c++", "bash"],
  },
  {
    label: "backend",
    items: [
      "spring boot", "spring security", "spring data/mvc/cloud", "hibernate/jpa",
      "nestjs", "node.js", "express", "fastapi", "rest", "graphql", "websockets",
      "microservices", "flyway", "jwt", "oauth 2.0", "oidc",
    ],
  },
  {
    label: "frontend",
    items: ["react", "next.js", "html", "css", "tailwind css", "responsive ui"],
  },
  {
    label: "data & messaging",
    items: ["postgresql", "mysql", "mongodb", "dynamodb", "redis", "elasticsearch", "kafka", "rabbitmq"],
  },
  {
    label: "infra & tooling",
    items: ["docker", "kubernetes", "aws", "azure", "gcp", "nginx", "jenkins", "ci/cd", "git", "linux", "maven", "gradle"],
  },
  {
    label: "ai",
    items: ["llm / ai feature integration", "claude code", "codex", "openai api", "gemini api", "pgvector"],
  },
  {
    label: "testing & practice",
    items: ["junit", "mockito", "selenium", "tdd", "agile/scrum", "jira"],
  },
];

function About() {
  return (
    <>
      <PageLayout>
        <h2 className="font-serif text-3xl text-foreground">/about</h2>

        <p className="page-enter stagger-1">
          I'm Reuben Alabi, a Software and Applied AI Engineer based in Lagos, Nigeria.
        </p>
        <p className="page-enter stagger-2">
          I build scalable backend systems and AI-powered applications in Java, TypeScript, and
          Python. My work spans APIs, databases, event-driven services, and agentic workflows. I
          also build React and Next.js frontends and deploy software on AWS and GCP.
        </p>
        <p className="page-enter stagger-3">
          At <span className="text-[color:var(--accent)] font-mono">Glass Finance</span>, I'm the
          Founding Engineer and Technical Lead. I built an AI-powered spreadsheet import service and
          cut its token usage by 50%. At Resov, I built an LLM workflow that gives donors advisory
          scores and rankings for grant proposals.
        </p>
        <p className="page-enter stagger-4">
          I co-founded <span className="text-[color:var(--accent)] font-mono">Drifto</span> and
          built the ticketing backend that supported events with over 500 attendees. I also built
          geospatial property search for Verrify at Luxnet, worked on government tax and tourism
          systems at CSDC Solutions, and shipped full-stack features and data compliance controls at
          Stalwart Crest.
        </p>
        <p className="page-enter stagger-5">
          What I care about: correctness, security, and keeping systems simple enough to reason about
          at 2am.
        </p>

        {/* Education */}
        <div className="pt-4 page-enter stagger-6">
          <h3 className="font-mono text-[color:var(--accent)] text-sm section-heading">// education</h3>
          <p className="mt-3">
            B.Sc. Computer Software Engineering — Babcock University, 2022 — Jul 2026. CGPA 4.34 / 5.
          </p>
        </div>

        {/* Skills */}
        <div className="pt-4 space-y-5 page-enter" style={{ animationDelay: "360ms" }}>
          <h3 className="font-mono text-[color:var(--accent)] text-sm section-heading">// skills</h3>
          {skillGroups.map((group) => (
            <div key={group.label}>
              <p className="font-mono text-xs text-muted-foreground mb-2">{group.label}</p>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-pill font-mono">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Volunteering */}
        <div className="pt-4 space-y-4 page-enter" style={{ animationDelay: "420ms" }}>
          <h3 className="font-mono text-[color:var(--accent)] text-sm section-heading">
            // volunteering &amp; leadership
          </h3>
          <div>
            <p className="text-foreground">
              Google Developer Group (GDG), Babcock Chapter — Software Development Track Lead
            </p>
            <p className="mt-1 text-muted-foreground text-sm">
              Designed the software curriculum across 5 tracks, mentored student developers through
              hands-on workshops, and recruited 5+ industry professionals for guest speaker sessions.
            </p>
          </div>
          <div>
            <p className="text-foreground">
              Babcock University Computer Club, Dev Team — Backend Developer
            </p>
            <p className="mt-1 text-muted-foreground text-sm">
              Built backend features for 3+ BUCC platforms supporting 1,000+ students across club,
              chaplaincy and team websites.
            </p>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
