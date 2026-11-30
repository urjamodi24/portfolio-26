export const profile = {
  name: "Urja Modi",
  firstName: "Urja",
  lastName: "Modi",
  role: "Full-Stack Developer",
  tagline: "I build fast, accessible web experiences",
  blurb:
    "Computer Science graduate from PES University (7.82 GPA) building full-stack products with React, Next.js, Angular and Spring Boot. Currently crafting the Zunoy bug-tracker at Perisync, with prior experience at Kaha Technologies (acquired by boAt).",
  location: "Bengaluru, India",
  email: "urja7112@gmail.com",
  phone: "+91 9638851999",
  resumeUrl: "/Urja-Modi-Resume.pdf",
  socials: {
    github: "https://github.com/urjamodi24",
    linkedin: "https://linkedin.com/in/urjamodi",
    portfolio: "https://urja-portfolio.netlify.app",
  },
};

export const stats = [
  { value: "7.82", label: "GPA / 10" },
  { value: "2+", label: "Years coding" },
  { value: "3", label: "Companies" },
  { value: "1", label: "Published paper" },
];

export const about = {
  summary:
    "I'm a Computer Science Engineering graduate who loves turning complex requirements into clean, performant interfaces. My day-to-day spans the full stack — React & Next.js on the front end, Spring Boot and REST APIs on the back end — with a soft spot for thoughtful UI, SEO and data visualization.",
  highlights: [
    "Shipping features on the Zunoy bug-tracker: pagination, infinite scroll, dark mode and analytics dashboards.",
    "Published research on real-time anomaly detection using YOLOv8 at the ENASE international conference.",
    "Comfortable across React, Next.js, Angular, Spring Boot and cloud-native tooling.",
  ],
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
  tech: string[];
  current?: boolean;
};

export const experiences: Experience[] = [
  {
    role: "Junior Software Developer",
    company: "Perisync",
    period: "Aug 2025 — Present",
    location: "Bengaluru · On-site",
    current: true,
    points: [
      "Contributing to the Zunoy bug-tracker — built pagination and infinite scroll for efficient data browsing and rolled out dark mode across the platform.",
      "Built interactive dashboards with React ApexCharts to visualize bug metrics and project analytics.",
      "Developed a water-firm landing page handling client-side routing, SEO optimization and responsive design for cross-device compatibility.",
      "Integrated RESTful APIs with full CRUD operations and used Zunoy's component library for a consistent experience.",
    ],
    tech: ["React", "Next.js", "TypeScript", "REST APIs", "ApexCharts", "SEO"],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Kaha Technologies (acquired by boAt)",
    period: "Feb 2025 — Jun 2025",
    location: "Hybrid",
    points: [
      "Built an internal application for tracking customer data and product inventory using Angular 15 and Spring Boot.",
      "Implemented CRUD operations for product and customer management, enabling efficient tracking of product ownership.",
      "Designed responsive UI components with Angular Material and optimized MySQL design for an IoT smartwatch tracking system.",
      "Collaborated with cross-functional teams on GitLab and conducted comprehensive code reviews.",
    ],
    tech: ["Angular 15", "Spring Boot", "MySQL", "Angular Material", "GitLab"],
  },
];

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  badge?: string;
  accent: "violet" | "cyan" | "fuchsia";
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Anomaly Detection in Road Accidents",
    tagline: "Published Research · ENASE",
    description:
      "Real-time anomaly detection for surveillance video using YOLOv8 and a CNN architecture, with license-plate recognition (PaddleOCR) and an automated Twilio alert system for rescue teams.",
    tech: ["Python", "PyTorch", "YOLOv8", "OpenCV", "PaddleOCR", "Twilio"],
    badge: "Published Paper",
    accent: "violet",
  },
  {
    title: "Job Portal Application",
    tagline: "Full-Stack Development",
    description:
      "A complete job portal with separate recruiter and job-seeker interfaces, full CRUD, Spring Boot REST APIs, and a responsive Angular frontend with seamless routing.",
    tech: ["Spring Boot", "Angular", "TypeScript", "MySQL", "MongoDB"],
    accent: "cyan",
  },
  {
    title: "Sensitive Data Detection Tool",
    tagline: "Security & Backend",
    description:
      "A PII/PCI scanning system with a Flask REST API and pattern recognition for PAN, SSN and credit cards, a secure file-upload pipeline, and a Docker-containerized deployment.",
    tech: ["Flask", "SQLAlchemy", "SQLite", "Docker", "Python"],
    accent: "fuchsia",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Java", "Python", "C++", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frameworks",
    items: ["React", "Next.js", "Angular", "Spring Boot", "Flask", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Databases",
    items: ["MySQL", "MongoDB", "SQLite"],
  },
  {
    title: "DevOps & Cloud",
    items: ["Docker", "Kubernetes", "Helm", "AWS", "Git", "GitHub", "GitLab"],
  },
  {
    title: "Tools",
    items: ["Postman", "React ApexCharts", "Jira", "SEO Optimization"],
  },
];

export const education = {
  degree: "B.Tech, Computer Science & Engineering",
  school: "PES University, Bangalore",
  period: "Sep 2021 — May 2025",
  gpa: "7.82 / 10",
};

export const certifications = [
  "Academic Excellence — Distinction Award (7.75+ SGPA), PES University",
  "AWS Educate — Compute, Databases, Storage, Networking, Serverless",
  "Problem Solving (Intermediate) — HackerRank",
  "Jira Work Management Fundamentals — Atlassian",
];
