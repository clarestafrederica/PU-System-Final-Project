import { ArrowUpRight, Award, BookOpen, FileText, Info } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import {
  achievements,
  formatDisplayDate,
  researchPapers,
} from "@/lib/university-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PUIS PSDKU | President University Information System" },
      {
        name: "description",
        content:
          "Browse student achievements and research publications from President University PSDKU Pekanbaru.",
      },
      { property: "og:title", content: "PUIS PSDKU | President University Information System" },
      {
        property: "og:description",
        content: "Student achievements and research publications from President University PSDKU Pekanbaru.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const recentAchievements = achievements.slice(0, 3);
  const recentPapers = researchPapers.slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <section className="grid items-center gap-8 md:grid-cols-[1.02fr_0.98fr] md:gap-12">
        <div className="py-2">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-primary">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            PSDKU Pekanbaru
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-brand-navy sm:text-5xl">
            PUIS PSDKU
          </h1>
          <p className="mt-3 max-w-xl text-lg font-medium text-foreground">
            President University Information System
          </p>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
            A central place to explore student achievements and research publications from the
            Pekanbaru campus.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/achievements"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Explore achievements <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              to="/research"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Browse research <BookOpen aria-hidden="true" className="size-4 text-primary" />
            </Link>
          </div>
        </div>

        <figure className="overflow-hidden rounded-sm border border-border bg-muted">
          <img
            src="/images/puis-campus.jpg"
            alt="Modern academic building and tropical landscaping"
            className="aspect-[4/3] w-full object-cover"
            width={1792}
            height={1008}
            fetchPriority="high"
          />
          <figcaption className="border-t border-border bg-card px-4 py-3 text-xs text-muted-foreground">
            PUIS PSDKU · Pekanbaru
          </figcaption>
        </figure>
      </section>

      <section className="mt-10 border-y border-border py-5" aria-label="Portal overview">
        <div className="grid gap-5 sm:grid-cols-3 sm:gap-0">
          <div className="flex items-center gap-4 sm:border-r sm:border-border sm:px-5 sm:first:pl-0">
            <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-accent text-primary">
              <Award aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block text-2xl font-semibold text-brand-navy">{achievements.length}</span>
              <span className="text-sm text-muted-foreground">Student achievements</span>
            </span>
          </div>
          <div className="flex items-center gap-4 sm:border-r sm:border-border sm:px-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-secondary text-brand-navy">
              <FileText aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block text-2xl font-semibold text-brand-navy">{researchPapers.length}</span>
              <span className="text-sm text-muted-foreground">Research publications</span>
            </span>
          </div>
          <div className="flex items-center gap-4 sm:px-5 sm:last:pr-0">
            <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-muted text-foreground">
              <BookOpen aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block text-2xl font-semibold text-brand-navy">6</span>
              <span className="text-sm text-muted-foreground">Achievement categories</span>
            </span>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-primary">Recognizing potential</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-brand-navy">Recent achievements</h2>
            </div>
            <Link
              to="/achievements"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              View all <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {recentAchievements.map((achievement) => (
              <Link
                key={achievement.id}
                to="/achievements/$achievementId"
                params={{ achievementId: achievement.id }}
                className="group flex items-start justify-between gap-4 py-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="min-w-0">
                  <span className="block text-xs text-muted-foreground">
                    {achievement.category} · {formatDisplayDate(achievement.date)}
                  </span>
                  <span className="mt-1 block font-semibold text-foreground group-hover:text-primary">
                    {achievement.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">{achievement.student}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                />
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-primary">Ideas into impact</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-brand-navy">Latest research</h2>
            </div>
            <Link
              to="/research"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              View all <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {recentPapers.map((paper) => (
              <Link
                key={paper.id}
                to="/research/$paperId"
                params={{ paperId: paper.id }}
                className="group flex items-start justify-between gap-4 py-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="min-w-0">
                  <span className="block text-xs text-muted-foreground">Research publication · {paper.year}</span>
                  <span className="mt-1 block font-semibold text-foreground group-hover:text-primary">
                    {paper.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">{paper.author}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <p className="mt-8 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        Sample records shown for demonstration. Student and publication details are illustrative.
      </p>
    </main>
  );
}