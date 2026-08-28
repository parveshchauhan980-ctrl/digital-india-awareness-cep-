import type { LucideIcon } from "lucide-react";
import {
  BookOpenCheck,
  HandCoins,
  Home,
  Lightbulb,
  MessageSquareHeart,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

export type RoutePath =
  | "home"
  | "about"
  | "project"
  | "initiatives"
  | "benefits"
  | "how-it-works"
  | "digital-safety"
  | "quiz"
  | "survey"
  | "contact";

export type NavItem = {
  label: string;
  path: RoutePath;
  icon: LucideIcon;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "home", icon: Home },
  { label: "About", path: "about", icon: ScrollText },
  { label: "Initiatives", path: "initiatives", icon: Sparkles },
  { label: "Benefits", path: "benefits", icon: HandCoins },
  { label: "How It Works", path: "how-it-works", icon: Workflow },
  { label: "Digital Safety", path: "digital-safety", icon: ShieldCheck },
  { label: "Quiz", path: "quiz", icon: Lightbulb },
  { label: "Survey", path: "survey", icon: MessageSquareHeart },
  { label: "Contact", path: "contact", icon: BookOpenCheck },
];

/** Sections used by the safety guide / footer resource list */
export const FOOTER_LINKS: { label: string; path: RoutePath }[] = [
  { label: "Home", path: "home" },
  { label: "About", path: "about" },
  { label: "Initiatives", path: "initiatives" },
  { label: "Quiz", path: "quiz" },
  { label: "Survey", path: "survey" },
  { label: "Contact", path: "contact" },
];

/** Routes that are part of the portal but not shown in the main navbar. */
export const SECONDARY_ROUTES: { label: string; path: RoutePath }[] = [
  { label: "Project Details", path: "project" },
];
