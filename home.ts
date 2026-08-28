import type { LucideIcon } from "lucide-react";
import { FileCheck2, ScanLine, ShieldCheck, Wallet } from "lucide-react";

export type InfoCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  points: string[];
  path: "initiatives" | "how-it-works" | "benefits" | "digital-safety";
};

export const HOME_INFO_CARDS: InfoCard[] = [
  {
    title: "Digital Services",
    description:
      "Government services that can be reached from a phone or computer, with or without assistance.",
    icon: ScanLine,
    accent: "from-brand-600 to-brand-800",
    points: ["DigiLocker documents", "UMANG services", "Common Service Centres"],
    path: "initiatives",
  },
  {
    title: "Digital Payments",
    description:
      "Instant, bank-to-bank transfers that work through UPI IDs and QR codes instead of cash.",
    icon: Wallet,
    accent: "from-indiagreen-600 to-indiagreen-700",
    points: ["UPI payments", "BHIM application", "Safe payment habits"],
    path: "how-it-works",
  },
  {
    title: "Paperless Services",
    description:
      "Digitally issued documents that can be stored and shared without printing or photocopying.",
    icon: FileCheck2,
    accent: "from-saffron-500 to-saffron-600",
    points: ["Digital documents", "e-KYC verification", "Secure sharing"],
    path: "benefits",
  },
  {
    title: "Digital Empowerment",
    description:
      "Awareness that helps every citizen use technology confidently and stay protected online.",
    icon: ShieldCheck,
    accent: "from-brand-500 to-saffron-500",
    points: ["Digital literacy", "Cyber safety", "Informed choices"],
    path: "digital-safety",
  },
];

export const PORTAL_SECTIONS = [
  {
    title: "Initiatives",
    description:
      "Nine key Digital India initiatives explained with purpose, benefits and safety tips.",
    path: "initiatives" as const,
    icon: "Sparkles",
  },
  {
    title: "How It Works",
    description:
      "Step-by-step interactive guides for DigiLocker, UMANG and UPI.",
    path: "how-it-works" as const,
    icon: "Workflow",
  },
  {
    title: "Digital Safety",
    description:
      "A clear do-and-do-not list, common online scams and how to report them.",
    path: "digital-safety" as const,
    icon: "ShieldCheck",
  },
  {
    title: "Quiz & Survey",
    description:
      "Test your awareness with a 10-question quiz and share your feedback through the survey.",
    path: "quiz" as const,
    icon: "Lightbulb",
  },
];
