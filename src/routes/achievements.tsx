import { useState } from "react";
import { ArrowUpRight, Award, ChevronRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import {
  ACHIEVEMENT_CATEGORIES,
  achievements,
  filterAchievements,
  formatDisplayDate,
  type AchievementCategory,
} from "@/lib/university-data";

const categoryOptions: Array<AchievementCategory | "All"> = ["All", ...ACHIEVEMENT_CATEGORIES];

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Student Achievements | PUIS PSDKU" },
      {
        name: "description",
        content: "Browse student achievements across academic, competition, sports, arts, technology, and entrepreneurship categories.",
      },
      { property: "og:title", content: "Student Achievements | PUIS PSDKU" },
      {
        property: "og:description",
        content: "Explore student achievements from the PUIS PSDKU Pekanbaru campus.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AchievementsPage,
});

function AchievementsPage() {
  const [category, setCategory] = useState<AchievementCategory | "All">("All");
  const visibleAchievements = filterAchievements(category);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-primary">Student life</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-brand-navy sm:text-4xl">
          Student achievements
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          A record of student accomplishments across learning, creativity, sport, and innovation.
        </p>
      </div>

      <section aria-label="Filter achievements by category">
        <div className="flex flex-wrap gap-2">
          {categoryOptions.map((option) => (
            <Button
              key={option}
              type="button"
              variant={category === option ? "default" : "outline"}
              size="sm"
              aria-pressed={category === option}
              onClick={() => setCategory(option)}
            >
              {option === "All" ? "All achievements" : option}
            </Button>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
          Showing <span className="font-semibold text-foreground">{visibleAchievements.length}</span>{" "}
          {visibleAchievements.length === 1 ? "achievement" : "achievements"}
          {category !== "All" ? ` in ${category}` : ""}
        </p>
      </section>

      <div className="mt-3 grid gap-3">
        {visibleAchievements.map((achievement) => (
          <article
            key={achievement.id}
            className="grid gap-4 border border-border bg-card p-4 transition-colors hover:border-primary/40 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-5 sm:p-5"
          >
            <span className="grid size-12 place-items-center rounded-sm bg-accent text-primary">
              <Award aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span className="font-semibold text-primary">{achievement.category}</span>
                <span>{formatDisplayDate(achievement.date)}</span>
              </div>
              <h2 className="mt-1 text-base font-semibold leading-6 text-foreground">
                {achievement.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{achievement.student}</p>
            </div>
            <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
              <Link to="/achievements/$achievementId" params={{ achievementId: achievement.id }}>
                View details <ChevronRight aria-hidden="true" />
              </Link>
            </Button>
          </article>
        ))}
      </div>

      <p className="mt-6 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
        <ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        Sample records shown for demonstration; student and achievement details are illustrative.
      </p>
      <span className="sr-only">Total sample achievements: {achievements.length}</span>
    </main>
  );
}