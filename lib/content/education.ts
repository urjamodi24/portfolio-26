import type { Accent } from "./profile";

export type Education = {
  id: string;
  school: string;
  logo: string;
  place?: string;
  qualification: string;
  period: string;
  color: Accent;
  badge?: string;
  /** Headline results, shown large. */
  scores: { label: string; value: string }[];
  points: string[];
};

export const education: Education[] = [
  {
    id: "pes",
    school: "PES University",
    logo: "P",
    place: "Bengaluru",
    qualification: "B.Tech, Computer Science & Engineering",
    period: "2021 — 2025",
    color: "pink",
    badge: "Published · ENASE",
    scores: [{ label: "CGPA", value: "7.82 / 10" }],
    points: [
      "Research: real-time anomaly detection in road-accident footage (YOLOv8 + CNN), with licence-plate OCR and automated alerts. Published at ENASE.",
      "Distinction award for academic excellence (7.75+ SGPA) · AWS Educate.",
    ],
  },
  {
    id: "dps",
    school: "Delhi Public School",
    logo: "D",
    place: "Surat",
    qualification: "Class 10 & Class 12",
    period: "2016 — 2021",
    color: "cyan",
    scores: [
      { label: "Class 12", value: "88%" },
      { label: "Class 10", value: "89%" },
    ],
    points: [],
  },
  {
    id: "fountainhead",
    school: "Fountainhead School",
    logo: "F",
    qualification: "Class 2 – Class 7",
    period: "2010 — 2016",
    color: "neutral",
    scores: [],
    points: [
      "A school where I learned by seeing and doing, not only from books.",
      "In Class 6, I researched a case study on discrimination based on race, colour and religion, and presented it to my class.",
    ],
  },
];
