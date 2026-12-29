import type { Accent } from "./profile";

export type Experience = {
  id: string;
  company: string;
  logo: string;
  role: string;
  period: string;
  location: string;
  badge: string;
  badgeColor: Accent;
  color: Accent;
  current?: boolean;
  impacts?: { label: string; title: string; sub: string }[];
  points: string[];
  tech: string[];
  caseStudy?: string;
};

export const experiences: Experience[] = [
  {
    id: "perisync",
    company: "Perisync",
    logo: "P",
    role: "Junior Software Developer",
    period: "Aug 2025 — Now",
    location: "Bengaluru, Karnataka",
    badge: "Current role",
    badgeColor: "cyan",
    color: "pink",
    current: true,
    impacts: [
      { label: "Zunoy Forms", title: "Form builder", sub: "No-code builder, logic, versioning, embeds" },
      { label: "Zunoy Bug Tracker", title: "Bug workflows", sub: "CRUD across table, Kanban and card views" },
      { label: "Zunoy Uptime", title: "Monitoring", sub: "Monitor CRUD, escalations, custom widgets" },
    ],
    points: [
      "Zunoy Forms — redesigned the platform while keeping the developer-facing form API stable; built a no-code form builder with templates, version control, conditional logic, calculated and hidden fields.",
      "Added partial-response capture, visitor tracking, drop-off insights, API key management and access controls (submission limits, scheduling, password protection); built Notion and website embeds.",
      "Zunoy Bug Tracker — joined early and built bug CRUD with table, Kanban and card views, bidirectional pagination with gap loading, sorting, filtering, custom fields, activity timelines and a dashboard.",
      "Zunoy Uptime — learned the existing architecture, then enhanced dependent monitors, custom widgets and escalation policies; integrated APIs, documented API requirements and fixed defects.",
      "The Water Firm — built a customer-facing landing page with responsive bento layouts, form workflows with progress feedback, API integration and SEO metadata.",
    ],
    tech: ["React", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "REST APIs"],
    caseStudy: "zunoy-bug-tracker",
  },
  {
    id: "kaha",
    company: "Kaha Technologies",
    logo: "K",
    role: "Full Stack Developer Intern",
    period: "Feb — Jun 2025",
    location: "Hybrid",
    badge: "Acquired by boAt",
    badgeColor: "neutral",
    color: "neutral",
    points: [
      "Built an internal application for tracking customer data and product inventory with Angular 15 and Spring Boot.",
      "Implemented CRUD for product and customer management, including tracking which customer owns which product.",
      "Worked on MySQL database design for an IoT smartwatch product-tracking system.",
      "Built responsive Angular Material components and took part in GitLab code reviews.",
    ],
    tech: ["Angular 15", "Spring Boot", "MySQL", "Angular Material", "GitLab"],
  },
  {
    id: "pes",
    company: "PES University",
    logo: "U",
    role: "B.Tech Computer Science · 7.82 / 10",
    period: "2021 — 2025",
    location: "Bengaluru",
    badge: "Published · ENASE",
    badgeColor: "cyan",
    color: "neutral",
    points: [
      "Research: real-time anomaly detection in road-accident footage (YOLOv8 + CNN), with licence-plate OCR and automated alerts.",
      "Distinction award for academic excellence (7.75+ SGPA) · AWS Educate.",
    ],
    tech: ["Python", "PyTorch", "YOLOv8", "OpenCV"],
  },
];
