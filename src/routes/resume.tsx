import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";

const RESUME_DOCUMENT_URL =
  "https://docs.google.com/document/d/1XDvuvVRIdY_wI0nTs_5brTyFTBd8Sv3DKiMGOkQB3OI";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      {
        name: "description",
        content: "Resume of Reuben Alabi, Software and Applied AI Engineer.",
      },
      { property: "og:title", content: "/resume — Reuben Alabi" },
      {
        property: "og:description",
        content: "Resume of Reuben Alabi, Software and Applied AI Engineer.",
      },
    ],
  }),
  component: Resume,
});

function Resume() {
  return (
    <PageLayout>
      <div className="flex items-baseline justify-between gap-4 flex-wrap">
        <h2 className="font-serif text-3xl text-foreground">/resume</h2>
        <a
          href={`${RESUME_DOCUMENT_URL}/export?format=pdf`}
          className="font-mono text-sm text-[color:var(--accent)] underline underline-offset-4"
        >
          <span aria-hidden="true">↓ </span>Download resume PDF
        </a>
      </div>
      <div className="border border-border bg-muted h-[80vh] mt-4">
        <iframe
          src={`${RESUME_DOCUMENT_URL}/preview`}
          className="w-full h-full"
          title="Reuben Alabi résumé preview"
        />
      </div>
    </PageLayout>
  );
}
