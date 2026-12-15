import { ArrowLeft, BookOpen, Download, FileText } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { researchPapers } from "@/lib/university-data";

export const Route = createFileRoute("/research/$paperId")({
  head: ({ params }) => {
    const paper = researchPapers.find((item) => item.id === params.paperId);
    const title = paper ? `${paper.title} | PUIS PSDKU` : "Research publication | PUIS PSDKU";
    const description = paper
      ? `${paper.author}. Research publication, ${paper.year}. ${paper.abstract}`
      : "Research publication details from PUIS PSDKU Pekanbaru.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: ResearchDetailPage,
});

function ResearchDetailPage() {
  const { paperId } = Route.useParams();
  const paper = researchPapers.find((item) => item.id === paperId);

  if (!paper) {
    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link to="/research"><ArrowLeft aria-hidden="true" /> Back to research</Link>
        </Button>
        <h1 className="mt-8 font-display text-3xl font-semibold text-brand-navy">Publication not found</h1>
        <p className="mt-2 text-muted-foreground">This record may have been removed.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link to="/research"><ArrowLeft aria-hidden="true" /> Back to research</Link>
      </Button>

      <article className="mt-6 border-t-4 border-brand-navy bg-card px-5 py-7 sm:px-8 sm:py-9">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
          <BookOpen aria-hidden="true" className="size-4" /> Research publication
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
          {paper.title}
        </h1>

        <dl className="mt-7 grid gap-5 border-y border-border py-5 sm:grid-cols-[1fr_auto]">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">Author(s)</dt>
            <dd className="mt-2 text-base font-semibold text-foreground">{paper.author}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">Publication year</dt>
            <dd className="mt-2 text-base font-semibold text-foreground">{paper.year}</dd>
          </div>
        </dl>

        <section className="mt-7" aria-labelledby="paper-abstract">
          <h2 id="paper-abstract" className="font-display text-xl font-semibold text-brand-navy">Abstract</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">{paper.abstract}</p>
        </section>

        <section className="mt-6" aria-labelledby="paper-keywords">
          <h2 id="paper-keywords" className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">
            Keywords
          </h2>
          <ul className="mt-2 flex flex-wrap gap-2" id="paper-keywords">
            {paper.keywords.map((keyword) => (
              <li key={keyword} className="rounded-sm bg-secondary px-2.5 py-1.5 text-xs font-medium text-secondary-foreground">
                {keyword}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
          <Button asChild>
            <a href={paper.file} download aria-label={`Download PDF: ${paper.title}`}>
              <Download aria-hidden="true" /> Download paper PDF
            </a>
          </Button>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <FileText aria-hidden="true" className="size-4" /> PDF document
          </span>
        </div>
        <p className="mt-6 text-xs leading-5 text-muted-foreground">
          Demonstration paper for the PUIS PSDKU prototype; publication details are illustrative.
        </p>
      </article>
    </main>
  );
}