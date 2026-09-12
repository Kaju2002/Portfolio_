export type ExperienceItem = {
  id: string;
  type: "work" | "education";
  company: string;
  role: string;
  location: string;
  period: string;
  gpa?: string;
  summary?: string;
  highlights: string[];
  productUrl?: string;
  productName?: string;
};

export const experience: ExperienceItem[] = [
  {
    id: "ilabs",
    type: "work",
    company: "iLabs Tech Solutions",
    role: "Frontend Developer Intern",
    location: "Koswatta, Colombo, Sri Lanka",
    period: "06/2025 – 12/2025",
    productName: "Cloud of Goods",
    productUrl: "https://www.cloudofgoods.com/",
    summary:
      "Rebuilt frontend modules for a US rental marketplace from legacy Laravel into a Next.js micro-frontend architecture.",
    highlights: [
      "Shipped Home, Product, City, Hotels, Attractions, and Partner pages.",
      "Built reusable UI in Storybook with Vitest coverage across micro-frontends.",
      "Integrated REST APIs; validated flows with Swagger and Postman.",
      "Worked in Agile with Jira, GitLab MRs, Confluence, and Slack.",
    ],
  },
  {
    id: "sliit",
    type: "education",
    company: "Sri Lanka Institute of Information Technology (SLIIT)",
    role: "B.Sc. (Hons) IT — Software Engineering",
    location: "Malabe, Sri Lanka",
    period: "2023 – Present",
    gpa: "3.32",
    highlights: [
      "Current Cumulative GPA: 3.32 / 4.0",
      "Focus on full-stack, mobile, and AI/ML systems.",
    ],
  },
];
