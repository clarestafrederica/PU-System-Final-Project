export const ACHIEVEMENT_CATEGORIES = [
  "Academic",
  "Competition",
  "Sports",
  "Arts",
  "Technology",
  "Entrepreneurship",
] as const;

export type AchievementCategory = (typeof ACHIEVEMENT_CATEGORIES)[number];

export type Achievement = {
  id: string;
  student: string;
  title: string;
  description: string;
  category: AchievementCategory;
  date: string;
};

export const achievements: Achievement[] = [
  {
    id: "academic-research-award",
    student: "Nadia Putri Ramadhani",
    title: "Outstanding Undergraduate Research Award",
    description:
      "Recognized for an applied research project exploring community-led flood monitoring across the Riau region.",
    category: "Academic",
    date: "2025-11-18",
  },
  {
    id: "business-plan-finalist",
    student: "Adrian Pratama",
    title: "First Place, National Student Business Plan Competition",
    description:
      "Earned first place with a practical digital marketplace concept connecting local producers with regional buyers.",
    category: "Competition",
    date: "2025-10-12",
  },
  {
    id: "pencak-silat-gold",
    student: "Muhammad Farhan Akbar",
    title: "Gold Medal, University Pencak Silat Championship",
    description:
      "Won the men's 60 kg division after advancing through the regional university championship bracket.",
    category: "Sports",
    date: "2025-09-06",
  },
  {
    id: "digital-art-finalist",
    student: "Salsabila Putri Anjani",
    title: "National Student Digital Art Showcase Finalist",
    description:
      "Selected for a digital illustration series celebrating the culture and everyday life of Riau communities.",
    category: "Arts",
    date: "2025-08-21",
  },
  {
    id: "iot-innovation-award",
    student: "Rizky Maulana and team",
    title: "Best Innovation, National IoT Student Challenge",
    description:
      "Built a low-cost water-level alert prototype designed to support faster neighborhood flood response.",
    category: "Technology",
    date: "2025-07-14",
  },
  {
    id: "student-venture-grant",
    student: "Dewi Anggraini",
    title: "Student Venture Development Grant Recipient",
    description:
      "Received a development grant for a student-led initiative that helps small food businesses improve product packaging.",
    category: "Entrepreneurship",
    date: "2025-05-30",
  },
  {
    id: "data-science-olympiad",
    student: "Kevin Wijaya",
    title: "Bronze Medal, Indonesia University Data Science Olympiad",
    description:
      "Placed among the top teams nationally by applying data analysis and statistical modeling to a public dataset.",
    category: "Academic",
    date: "2025-04-19",
  },
  {
    id: "robotics-innovation-prize",
    student: "Putri Lestari and team",
    title: "Regional Robotics Innovation Prize",
    description:
      "Designed a small autonomous sorting robot for a regional student technology exhibition.",
    category: "Technology",
    date: "2024-12-03",
  },
];

export type ResearchPaper = {
  id: string;
  title: string;
  author: string;
  year: number;
  abstract: string;
  keywords: string[];
  file: string;
};

export const researchPapers: ResearchPaper[] = [
  {
    id: "flood-sensor-networks",
    title: "Improving Flood Forecasting with Low-Cost Sensor Networks",
    author: "Nadia Putri Ramadhani, Budi Santoso",
    year: 2025,
    abstract:
      "This study examines a low-cost network of water-level sensors as a practical supplement to neighborhood flood monitoring in Riau. A prototype and sample dataset are used to explore reporting intervals, data reliability, and ways to present rising-water alerts clearly to local responders. The findings outline implementation considerations for a community-scale early-warning approach.",
    keywords: ["flood monitoring", "sensor networks", "Riau", "early warning"],
    file: "/downloads/puis-flood-sensor-networks.pdf",
  },
  {
    id: "digital-payments-smes",
    title: "Financial Literacy and Digital Payment Adoption among SMEs in Riau",
    author: "Dewi Anggraini, R. Hidayat",
    year: 2024,
    abstract:
      "This paper explores how financial literacy relates to the adoption of digital payments among small businesses in Riau. A survey framework is used to consider business confidence, transaction visibility, and perceived ease of use. The discussion highlights practical opportunities for financial education and future regional research.",
    keywords: ["financial literacy", "digital payments", "SMEs", "Riau"],
    file: "/downloads/puis-digital-payments-smes.pdf",
  },
  {
    id: "edge-machine-learning-palm",
    title: "Applied Edge Machine Learning for Palm Oil Leaf Disease Detection",
    author: "Rizky Maulana, Fitri Handayani",
    year: 2025,
    abstract:
      "This applied computing study considers the use of compact image-classification models on edge devices to support early identification of visible palm oil leaf conditions. A prototype workflow covers image capture, model evaluation, and practical constraints such as connectivity and field lighting, with attention to the needs of smallholder growers.",
    keywords: ["edge computing", "machine learning", "palm oil", "image classification"],
    file: "/downloads/puis-edge-machine-learning.pdf",
  },
  {
    id: "community-tourism",
    title: "Community-Based Tourism and Sustainable Village Development",
    author: "Salsabila Putri Anjani, M. Yusuf",
    year: 2024,
    abstract:
      "This research brief reviews how community participation can shape locally grounded tourism initiatives. It considers cultural stewardship, small-enterprise opportunities, and the role of collaborative planning in balancing visitor access with village priorities. The paper proposes themes for future field research in Riau.",
    keywords: ["community tourism", "sustainable development", "local enterprise", "Riau"],
    file: "/downloads/puis-community-tourism.pdf",
  },
  {
    id: "microgrids-island-communities",
    title: "Networked Microgrids for Reliable Energy in Island Communities",
    author: "Kevin Wijaya, Ahmad Fauzi",
    year: 2023,
    abstract:
      "This paper surveys design considerations for coordinating small renewable-energy microgrids in remote communities. It outlines a conceptual approach to sharing local generation, managing demand, and maintaining service continuity, and identifies operational questions for a future field study.",
    keywords: ["microgrids", "renewable energy", "energy access", "island communities"],
    file: "/downloads/puis-networked-microgrids.pdf",
  },
];

export function filterAchievements(category: AchievementCategory | "All") {
  if (category === "All") return achievements;
  return achievements.filter((achievement) => achievement.category === category);
}

export function searchResearch(query: string) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return researchPapers;

  return researchPapers.filter((paper) => {
    const searchableText = [paper.title, paper.author, paper.abstract, ...paper.keywords]
      .join(" ")
      .toLocaleLowerCase();
    return searchableText.includes(normalizedQuery);
  });
}

export function formatDisplayDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}