import type { LucideIcon } from "lucide-react";
import {
  Accessibility,
  BadgeCheck,
  Clock4,
  Eye,
  FileCheck2,
  Handshake,
  Route,
  ScanLine,
  Users,
} from "lucide-react";

export type Benefit = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
};

export const BENEFITS: Benefit[] = [
  {
    title: "Easy access to services",
    description:
      "Government services can be reached from a phone or computer instead of travelling to an office for every form.",
    icon: Route,
    accent: "from-brand-500 to-brand-700",
  },
  {
    title: "Time saving",
    description:
      "Applications, payments and verifications happen online, which reduces queues and repeated follow-up visits.",
    icon: Clock4,
    accent: "from-saffron-500 to-saffron-600",
  },
  {
    title: "Paperless documentation",
    description:
      "Digitally issued documents can be stored and shared, reducing printing, photocopying and physical storage.",
    icon: FileCheck2,
    accent: "from-indiagreen-600 to-indiagreen-700",
  },
  {
    title: "Digital payments",
    description:
      "Instant transfers through UPI and QR codes make everyday payments simpler for citizens and small shops.",
    icon: ScanLine,
    accent: "from-brand-600 to-indiagreen-600",
  },
  {
    title: "Transparency",
    description:
      "Applications and requests leave a digital record, so the status of a service can be tracked by the citizen.",
    icon: Eye,
    accent: "from-brand-500 to-brand-800",
  },
  {
    title: "Convenience",
    description:
      "Services can be used at any hour of the day, from home, a workplace or an assisted service centre.",
    icon: BadgeCheck,
    accent: "from-saffron-500 to-brand-600",
  },
  {
    title: "Digital inclusion",
    description:
      "Assisted centres and multilingual platforms help citizens who do not own a smartphone or a computer.",
    icon: Users,
    accent: "from-indiagreen-500 to-brand-700",
  },
  {
    title: "Improved accessibility",
    description:
      "Digital channels reduce the distance between a citizen and a service, which is especially valuable in remote areas.",
    icon: Accessibility,
    accent: "from-brand-400 to-brand-700",
  },
  {
    title: "Citizen empowerment",
    description:
      "Awareness of digital services helps people make informed choices and access their entitlements with confidence.",
    icon: Handshake,
    accent: "from-saffron-500 to-indiagreen-600",
  },
];
