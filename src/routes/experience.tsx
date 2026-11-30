import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      {
        name: "description",
        content:
          "Reuben Alabi's software and applied AI engineering work across community finance, grant review, ticketing, and property verification.",
      },
      { property: "og:title", content: "/experience — Reuben Alabi" },
      {
        property: "og:description",
        content: "Work experience across backend, full-stack, and applied AI engineering.",
      },
    ],
  }),
  component: Experience,
});

type Role = {
  title: string;
  company: string;
  period: string;
  bullets: string[];
  tags: string[];
  isLive?: boolean;
};

const roles: Role[] = [
  {
    title: "Founding Engineer & Technical Lead",
    company: "Glass Finance (Remote)",
    period: "May 2026 — Present",
    isLive: true,
    bullets: [
      "Shipped a Java and Spring Boot backend spanning 20 domains, including an engine that calculates member dues and posts them to a double-entry ledger.",
      "Built an AI-powered spreadsheet import service and reduced token usage by 50% by separating parsing from processing and routing retries across models.",
    ],
    tags: ["Java", "Spring Boot", "Fintech", "Architecture"],
  },
  {
    title: "Backend Engineer (Part-time)",
    company: "Luxnet (Remote)",
    period: "May 2025 — Present",
    isLive: true,
    bullets: [
      "Architected and shipped the NestJS backend for Verrify, a property allocation & verification platform — 75 REST endpoints across 12 domains on PostgreSQL/TypeORM.",
      "Built PostGIS geospatial search — viewport, location and radius queries powering the platform's interactive property map.",
      "Automated reviewer assignment across a 3-stage verification workflow, enforcing RBAC roles with auditable status history.",
    ],
    tags: ["NestJS", "PostgreSQL", "TypeORM", "PostGIS"],
  },
  {
    title: "Software Engineer (Contract)",
    company: "CSG Development — Resov (Remote)",
    period: "Jan 2026 — Jun 2026",
    bullets: [
      "Built the Java 21 and Spring Boot backend with 161 endpoints across 10 domains and permission-based access.",
      "Built an asynchronous LLM workflow that uses multiple models to give donors advisory scores and rankings for grant proposals.",
    ],
    tags: ["Java 21", "Spring Boot", "RabbitMQ", "OAuth2"],
  },
  {
    title: "Founding Engineer & Co-founder",
    company: "Drifto",
    period: "Jul 2025 — Jun 2026",
    bullets: [
      "Built the Spring Boot backend on AWS for web, iOS, and Android. It supported events with over 500 attendees and kept API latency below 800 ms.",
      "Built a payment pipeline with idempotent webhooks and asynchronous processing to prevent duplicate charges.",
    ],
    tags: ["Spring Boot", "AWS", "Next.js", "Paystack", "PostgreSQL"],
  },
  {
    title: "Software Engineer",
    company: "Stalwart Crest (Remote)",
    period: "Jun 2023 — Jun 2026",
    bullets: [
      "Shipped full-stack features across 3 client projects using React, Next.js, Java, and Spring Boot.",
      "Integrated more than 10 third-party services and built access controls, audit trails, and data residency controls aligned with NDPR and GDPR.",
    ],
    tags: ["React", "Next.js", "Java", "Spring Boot", "Compliance"],
  },
  {
    title: "Backend Engineer",
    company: "CSDC Solutions (Hybrid)",
    period: "Jan 2025 — Jun 2025",
    bullets: [
      "Fixed more than 10 critical defects and reduced processing latency on key transactions in a government tax revenue system.",
      "Built Spring Boot modules for a Lagos State tourism platform that used live data feeds.",
    ],
    tags: ["Java", "Spring Boot", "Compliance", "Realtime"],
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

function Experience() {
  return (
    <>
      <PageLayout>
        <h2 className="font-serif text-3xl text-foreground">/experience</h2>
        <p className="text-muted-foreground text-sm">Where I've worked. Current roles first.</p>

        <ul className="timeline-list space-y-6 pt-4">
          {roles.map((r, idx) => {
            const delay = idx * 70;
            return (
              <li
                key={r.company}
                className={`timeline-item ide-card page-enter ${r.isLive ? "is-live" : ""}`}
                style={{ animationDelay: `${delay}ms` }}
              >
                {/* IDE title bar */}
                <div className="ide-card-header">
                  <ControlDots />
                  <span className="font-mono text-xs text-muted-foreground ml-1 truncate">
                    {r.company.toLowerCase().replace(/[\s()]/g, "_")}.log
                  </span>
                  <div className="ml-auto flex items-center gap-3">
                    <span className="text-xs text-muted-foreground font-mono hidden sm:block">
                      {r.period}
                    </span>
                    {r.isLive && (
                      <span className="live-badge">
                        <span className="live-dot" />
                        live
                      </span>
                    )}
                  </div>
                </div>

                {/* Card body */}
                <div className="ide-card-body space-y-3">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <h3 className="font-mono text-[color:var(--accent)] text-sm">{r.company}</h3>
                    <span className="text-xs text-muted-foreground font-mono sm:hidden">
                      {r.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{r.title}</p>
                  <ul className="list-disc pl-5 space-y-1 marker:text-muted-foreground text-foreground text-sm">
                    {r.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {r.tags.map((t) => (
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
