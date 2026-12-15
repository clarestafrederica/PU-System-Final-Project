import { ArrowLeft, Award, CalendarDays } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { achievements, formatDisplayDate } from "@/lib/university-data";

export const Route = createFileRoute("/achievements/$achievementId")({
  head: ({ params }) => {
    const achievement = achievements.find((item) => item.id === params.achievementId);
    const title = achievement ? `${achievement.title} | PUIS PSDKU` : "Achievement details | PUIS PSDKU";
    const description = achievement
      ? `${achievement.student} — ${achievement.category} achievement, ${formatDisplayDate(achievement.date)}.`
      : "Student achievement details from PUIS PSDKU Pekanbaru.";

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
  component: AchievementDetailPage,
});

function AchievementDetailPage() {
  const { achievementId } = Route.useParams();
  const achievement = achievements.find((item) => item.id === achievementId);

  if (!achievement) {
    return (
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link to="/achievements"><ArrowLeft aria-hidden="true" /> Back to achievements</Link>
        </Button>
        <h1 className="mt-8 font-display text-3xl font-semibold text-brand-navy">Achievement not found</h1>
        <p className="mt-2 text-muted-foreground">This record may have been removed.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link to="/achievements"><ArrowLeft aria-hidden="true" /> Back to achievements</Link>
      </Button>

      <article className="mt-6 border-t-4 border-primary bg-card px-5 py-7 sm:px-8 sm:py-9">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-sm bg-accent px-3 py-1.5 text-sm font-semibold text-accent-foreground">
            <Award aria-hidden="true" className="size-4" /> {achievement.category}
          </span>
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays aria-hidden="true" className="size-4" />
            {formatDisplayDate(achievement.date)}
          </span>
        </div>

        <h1 className="mt-5 font-display text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
          {achievement.title}
        </h1>

        <dl className="mt-8 grid gap-6 border-y border-border py-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">Student</dt>
            <dd className="mt-2 text-base font-semibold text-foreground">{achievement.student}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">Category</dt>
            <dd className="mt-2 text-base font-semibold text-foreground">{achievement.category}</dd>
          </div>
        </dl>

        <section className="mt-7" aria-labelledby="achievement-description">
          <h2 id="achievement-description" className="font-display text-xl font-semibold text-brand-navy">
            About this achievement
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
            {achievement.description}
          </p>
        </section>
        <p className="mt-8 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">
          Sample record shown for demonstration; student and achievement details are illustrative.
        </p>
      </article>
    </main>
  );
}