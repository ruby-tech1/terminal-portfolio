import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { Typewriter } from "@/components/Typewriter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        name: "description",
        content:
          "Reuben Alabi is a Software and Applied AI Engineer focused on scalable systems and agentic workflows.",
      },
      { property: "og:title", content: "Reuben Alabi — Software and Applied AI Engineer" },
      {
        property: "og:description",
        content: "Scalable systems, applied AI, and agentic workflows by Reuben Alabi.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <PageLayout>
        {/* Availability badge */}
        <div className="page-enter">
          <span className="status-badge">
            <span className="status-dot" />
            available for work
          </span>
        </div>

        <p className="text-foreground text-lg page-enter stagger-1">
          <Typewriter text="Software and Applied AI Engineer" />
        </p>

        <p className="text-foreground page-enter stagger-2">
          I'm Reuben, Founding Engineer and Technical Lead at Glass Finance, a community finance
          platform. I work in Java, TypeScript, and Python.
        </p>

        <p className="text-foreground page-enter stagger-3">
          I take products from architecture to production, with a focus on scalable systems, applied
          AI, and agentic workflows.
        </p>

        <h2 className="pt-4 text-foreground page-enter stagger-4">Selected projects</h2>
        <ul className="list-disc pl-6 space-y-3 marker:text-muted-foreground page-enter stagger-5">
          <li>
            <h3 className="font-mono text-[color:var(--accent)]">Drifto</h3>
            <p>
              Drifto is an event management and ticketing platform. I built the backend that
              supported events with over 500 attendees and prevented duplicate payments.
            </p>
          </li>
          <li>
            <h3 className="font-mono text-[color:var(--accent)]">Role AI</h3>
            <p>
              An AI agent that tailors its answers to each role on a software team. It helps teams
              visualize designs and track decisions and approvals.
            </p>
          </li>
        </ul>

        <p className="pt-2 text-muted-foreground text-sm page-enter stagger-6">
          More on{" "}
          <Link to="/projects" className="accent-link">
            /projects
          </Link>{" "}
          — or see where I've worked on{" "}
          <Link to="/experience" className="accent-link">
            /experience
          </Link>
          .
        </p>
      </PageLayout>
    </>
  );
}
