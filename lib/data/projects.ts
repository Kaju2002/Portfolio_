export type ProjectCategory =
  | "university"
  | "business"
  | "personal"
  | "hackathon";

export type Project = {
  id: string;
  title: string;
  period: string;
  status?: string;
  description: string;
  tech: string[];
  github: string;
  image: string;
  category: ProjectCategory;
  /** YouTube / Loom / Drive demo link — omit until ready */
  demoUrl?: string;
  featured?: boolean;
};

export const projectFilters: { id: "all" | ProjectCategory; label: string }[] =
  [
    { id: "all", label: "All" },
    { id: "university", label: "University" },
    { id: "business", label: "Business" },
    { id: "personal", label: "Personal" },
    { id: "hackathon", label: "Hackathon" },
  ];

export const projects: Project[] = [
  {
    id: "job-scam",
    title: "AI-Powered Job Scam Detection System",
    period: "01/2026 – Present",
    status: "Final Year Project — Ongoing",
    description:
      "4-component AI ecosystem for recruitment fraud. Fine-tuned DistilBERT for multi-label tactic detection, plus OpenCV + Tesseract OCR for chat screenshot analysis.",
    tech: [
      "React Native",
      "FastAPI",
      "Python",
      "MongoDB",
      "Docker",
      "RabbitMQ",
      "DistilBERT",
      "OpenCV",
      "Tesseract",
    ],
    github: "https://github.com/Kaju2002/R26-SE-002",
    image: "/images/projects/job-scam.png",
    category: "university",
    featured: true,
  },
  {
    id: "event-management",
    title: "Event Management System",
    period: "01/2026 – 05/2026",
    description:
      "Microservices architecture with 6 independent services, API Gateway routing, async messaging via RabbitMQ, and GitHub Actions + SonarCloud CI/CD.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "RabbitMQ",
      "AWS",
      "Docker",
      "CI/CD",
    ],
    github: "https://github.com/Kaju2002/CTSE_MicroService",
    image: "/images/projects/event-management.jpg",
    category: "university",
  },
  {
    id: "food-delivery",
    title: "Online Food Delivery Application",
    period: "02/2025 – 06/2025",
    description:
      "Real-time driver tracking with Socket.io and async order queues via RabbitMQ, with PayHere payments.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "RabbitMQ",
      "Tailwind CSS",
      "PayHere",
      "Socket.io",
    ],
    github: "https://github.com/Kaju2002/Hotel_Reservation_System_MERN",
    image: "https://img.freepik.com/premium-photo/delivery-mobile-app-interface-screens-template-set-online-account-courier-shipping-parcel-calculate-tracking-order-map-payment-pack-ui-ux-gui-kit-application-web-layout_999327-86070.jpg?w=2000",
    category: "university",
  },
  {
    id: "greencard",
    title: "GreenCard Eco Marketplace",
    period: "07/2025 – 11/2025",
    description:
      "Mobile eco-friendly e-commerce with Vision API image search, PayHere checkout, and Clerk admin authentication.",
    tech: [
      "React Native",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Clerk",
      "PayHere",
      "Vision API",
    ],
    github: "https://github.com/it22113740/EcommerceMobileApp",
    image: "https://cdn.dribbble.com/userupload/9213901/file/original-336b35b284bc15ea5580929fda50de31.png?resize=1600x1200",
    category: "university",
  },
];
