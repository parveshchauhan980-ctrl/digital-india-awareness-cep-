/**
 * Editable project information.
 * Every personal field is intentionally blank — fill it in from the UI
 * (Project Details section) or directly in this file.
 * Nothing here is invented; placeholders say exactly what to type.
 */

export type TeamMember = {
  name: string;
  rollNumber: string;
};

export type ProjectDetails = {
  projectTitle: string;
  projectType: string;
  course: string;
  college: string;
  /** Team of 3 students who prepared this project. */
  team: [TeamMember, TeamMember, TeamMember];
  facultyGuide: string;
  academicYear: string;
  contactEmail: string;
};

export const PROJECT_DETAILS: ProjectDetails = {
  projectTitle: "Awareness Program on Digital India Initiatives",
  projectType: "Community Engagement Project (CEP)",
  course: "B.Sc. Computer Science",
  college: "Rajiv Gandhi College of Arts, Commerce & Science, Vashi, Navi Mumbai",
  team: [
    { name: "Chauhan Kashish", rollNumber: "404" },
    { name: "Chauhan Maya", rollNumber: "405" },
    { name: "Chauhan Parvesh", rollNumber: "406" },
  ],
  facultyGuide: "Asst. Prof. Zainab Shaikh",
  academicYear: "2026 – 2027",
  contactEmail: "Parveshchauhan980@gmail.com",
};

export const PROJECT_TAGLINE =
  "Digital Awareness • Digital Empowerment • Digital India";

export const PROJECT_DESCRIPTION =
  "Learn about India's digital initiatives, access important digital services, understand their benefits and stay safe while using online platforms.";

/**
 * Optional: paste your Google Form link here.
 * When it is filled, the Survey page shows a prominent button that opens it.
 * Leave it as "" to use the built-in survey form.
 */
export const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe8TikTFAiGYzKEQsiSmmWOhF_Q3PI9fPXlLzn4q7sHtIJ5iA/viewform?usp=dialog";

/** Reliable official Government of India / statutory-body portals. */
export type OfficialSource = {
  name: string;
  url: string;
  purpose: string;
};

export const OFFICIAL_SOURCES: OfficialSource[] = [
  {
    name: "Digital India",
    url: "https://www.digitalindia.gov.in/",
    purpose: "Official programme portal",
  },
  {
    name: "DigiLocker",
    url: "https://www.digilocker.gov.in/",
    purpose: "Digital document wallet",
  },
  {
    name: "UMANG",
    url: "https://web.umang.gov.in/",
    purpose: "Unified government services app",
  },
  {
    name: "MyGov",
    url: "https://www.mygov.in/",
    purpose: "Citizen engagement platform",
  },
  {
    name: "UIDAI (Aadhaar)",
    url: "https://uidai.gov.in/",
    purpose: "Aadhaar authority",
  },
  {
    name: "NPCI",
    url: "https://www.npci.org.in/",
    purpose: "UPI / BHIM payment rails",
  },
  {
    name: "BHIM UPI",
    url: "https://www.bhimupi.org.in/",
    purpose: "BHIM app information",
  },
  {
    name: "DIKSHA",
    url: "https://diksha.gov.in/",
    purpose: "School education platform",
  },
  {
    name: "CSC e-Governance",
    url: "https://www.csc.gov.in/",
    purpose: "Common Service Centres",
  },
  {
    name: "ABDM",
    url: "https://abdm.gov.in/",
    purpose: "Ayushman Bharat Digital Mission",
  },
  {
    name: "Cyber Crime Portal",
    url: "https://www.cybercrime.gov.in/",
    purpose: "Report cybercrime",
  },
  {
    name: "Sanchar Saathi",
    url: "https://sancharsaathi.gov.in/",
    purpose: "Report lost phones / suspected calls",
  },
];

export const STORAGE_KEYS = {
  theme: "diap.theme",
  quizScore: "diap.quiz.latest",
  surveyResponses: "diap.survey.submissions",
  feedback: "diap.feedback.submissions",
  // The `.v3` suffix invalidates any older cached details so the seeded
  // team, faculty guide, academic year and contact email are shown.
  project: "diap.project.details.v3",
} as const;
