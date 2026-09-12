export type TechItem = {
  id: string;
  name: string;
  bg: string;
  color: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

/** Post-hero marquee ticker */
export const techTicker = [
  "MongoDB",
  "Docker",
  "React Native",
  "RabbitMQ",
  "AWS",
  "Vitest",
  "Storybook",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "FastAPI",
  "Express.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Python",
] as const;

/** Short core stack — icons for primary tools */
export const coreStack: TechItem[] = [
  { id: "react", name: "React", bg: "#0B1220", color: "#61DAFB" },
  { id: "next", name: "Next.js", bg: "#0B1220", color: "#FFFFFF" },
  { id: "ts", name: "TypeScript", bg: "#3178C6", color: "#FFFFFF" },
  { id: "node", name: "Node.js", bg: "#0B1220", color: "#5FA04E" },
  { id: "fastapi", name: "FastAPI", bg: "#0B1220", color: "#009688" },
  { id: "docker", name: "Docker", bg: "#0B1220", color: "#2496ED" },
  { id: "mongodb", name: "MongoDB", bg: "#0B1220", color: "#47A248" },
  { id: "reactnative", name: "React Native", bg: "#0B1220", color: "#61DAFB" },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    items: [
      "JavaScript",
      "TypeScript",
      "Python",
      "Java",
      "HTML",
      "CSS",
      "SQL",
      "PHP",
      "Kotlin",
      "C",
      "C++",
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Tools",
    items: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "React Native",
      "RabbitMQ",
      "Socket.io",
      "AWS",
      "Docker",
      "Vitest",
      "Storybook",
      "Tailwind CSS",
      "Shadcn UI",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    items: ["MongoDB", "MySQL", "PostgreSQL"],
  },
];
