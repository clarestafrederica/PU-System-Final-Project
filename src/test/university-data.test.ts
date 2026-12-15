import { describe, expect, it } from "vitest";

import { filterAchievements, searchResearch, type AchievementCategory } from "@/lib/university-data";

describe("university information sample data", () => {
  it.each([
    ["Academic", 2],
    ["Competition", 1],
    ["Sports", 1],
    ["Arts", 1],
    ["Technology", 2],
    ["Entrepreneurship", 1],
  ] as const)("filters achievements by the %s category", (category, expectedCount) => {
    const results = filterAchievements(category as AchievementCategory);

    expect(results).toHaveLength(expectedCount);
    expect(results.every((achievement) => achievement.category === category)).toBe(true);
  });

  it("searches research titles without regard to case", () => {
    expect(searchResearch("LOW-COST SENSOR NETWORKS").map((paper) => paper.id)).toEqual([
      "flood-sensor-networks",
    ]);
  });

  it("searches research authors", () => {
    expect(searchResearch("dewi anggraini").map((paper) => paper.id)).toEqual([
      "digital-payments-smes",
    ]);
  });

  it("searches research keywords", () => {
    expect(searchResearch("early warning").map((paper) => paper.id)).toEqual([
      "flood-sensor-networks",
    ]);
  });

  it("returns the full research list for a blank search", () => {
    expect(searchResearch("  ")).toHaveLength(5);
  });
});