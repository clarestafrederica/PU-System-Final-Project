import { useState } from "react";
import { ArrowUpRight, BookOpen, Download, FileSearch, Search } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { researchPapers, searchResearch } from "@/lib/university-data";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research Publications | PUIS PSDKU" },
      {
        name: "description",
        content: "Search student and faculty research by publication title, author, or keyword.",
      },
      { property: "og:title", content: "Research Publications | PUIS PSDKU" },
      {
        property: "og:description",
        content: "Explore research publications and download available sample papers from PUIS PSDKU.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  const [query, setQuery] = useState("");
  const visiblePapers = searchResearch(query);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-primary">Research library</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-brand-navy sm:text-4xl">
          Research publications
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Discover research by title, author, abstract, or keyword.
        </p>
      </div>

      <div className="max-w-2xl">
        <label htmlFor="research-search" className="mb-2 block text-sm font-semibold text-foreground">
          Search publications
        </label>
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="research-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try a title, author, or keyword"
            className="h-11 bg-card pl-10"
            aria-describedby="research-search-help"
          />
        </div>
        <p id="research-search-help" className="mt-2 text-xs text-muted-foreground">
          Search titles, author names, abstracts, and keywords.
        </p>
      </div>

      <section className="mt-7" aria-label="Research results">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            <span className="font-semibold text-foreground">{visiblePapers.length}</span>{" "}
            {visiblePapers.length === 1 ? "publication" : "publications"}
            {query.trim() ? ` matching “${query.trim()}”` : " available"}
          </p>
        </div>

        {visiblePapers.length ? (
          <div className="grid gap-3">
            {visiblePapers.map((paper) => (
              <article
                key={paper.id}
                className="grid gap-4 border border-border bg-card p-4 transition-colors hover:border-primary/40 sm:grid-cols-[1fr_auto] sm:items-center sm:p-5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-brand-navy">
                      <BookOpen aria-hidden="true" className="size-3.5 text-primary" /> Research publication
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{paper.year}</span>
                  </div>
                  <h2 className="mt-2 text-base font-semibold leading-6 text-foreground sm:text-lg">
                    <Link
                      to="/research/$paperId"
                      params={{ paperId: paper.id }}
                      className="hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {paper.title}
                    </Link>
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{paper.author}</p>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{paper.abstract}</p>
                </div>
                <div className="flex flex-wrap gap-2 sm:justify-end">
                  <Button asChild variant="outline" size="sm">
                    <Link to="/research/$paperId" params={{ paperId: paper.id }}>
                      View details <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="secondary" size="sm">
                    <a href={paper.file} download aria-label={`Download PDF: ${paper.title}`}>
                      <Download aria-hidden="true" /> PDF
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-border bg-card px-5 py-12 text-center">
            <FileSearch aria-hidden="true" className="mx-auto size-8 text-muted-foreground" />
            <h2 className="mt-3 font-semibold text-foreground">No publications found</h2>
            <p className="mt-1 text-sm text-muted-foreground">Try another title, author, or keyword.</p>
            <Button className="mt-4" variant="outline" size="sm" onClick={() => setQuery("")}>
              Clear search
            </Button>
          </div>
        )}
      </section>

      <p className="mt-6 text-xs leading-5 text-muted-foreground">
        Sample research records and PDF files shown for demonstration; publication details are illustrative.
      </p>
      <span className="sr-only">Total sample research publications: {researchPapers.length}</span>
    </main>
  );
}