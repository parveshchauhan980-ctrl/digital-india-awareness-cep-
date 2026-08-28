export type SurveyChoice = "Yes" | "No" | "Sometimes";

export type SurveyQuestion = {
  id: string;
  label: string;
  type: "choice" | "scale" | "text";
  required: boolean;
  options?: string[];
};

export const AGE_GROUPS = [
  "Below 18 years",
  "18 – 24 years",
  "25 – 34 years",
  "35 – 50 years",
  "Above 50 years",
];

export const OCCUPATIONS = [
  "Student",
  "Teaching / Faculty",
  "Government Employee",
  "Private Sector Employee",
  "Self-employed / Business",
  "Homemaker",
  "Farmer",
  "Retired",
  "Other",
];

export const YES_NO_SOMETIMES: string[] = ["Yes", "No", "Sometimes"];

export const MOST_USED_SERVICES = [
  "UPI / digital payments",
  "DigiLocker",
  "UMANG",
  "Aadhaar services",
  "Online education platforms (e.g. DIKSHA)",
  "Digital health services",
  "Common Service Centre (CSC) assistance",
  "I do not use any digital service yet",
];

export const CONFIDENCE_LEVELS = [
  "Not confident at all",
  "Slightly confident",
  "Moderately confident",
  "Confident",
  "Very confident",
];

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  {
    id: "heardDigitalIndia",
    label: "1. Have you heard about Digital India?",
    type: "choice",
    required: true,
    options: ["Yes", "No"],
  },
  {
    id: "usesDigitalPayments",
    label: "2. Do you use digital payment services?",
    type: "choice",
    required: true,
    options: YES_NO_SOMETIMES,
  },
  {
    id: "knowsDigiLocker",
    label: "3. Do you know about DigiLocker?",
    type: "choice",
    required: true,
    options: ["Yes", "No"],
  },
  {
    id: "usesUPI",
    label: "4. Do you use UPI?",
    type: "choice",
    required: true,
    options: YES_NO_SOMETIMES,
  },
  {
    id: "usedUMANG",
    label: "5. Have you used UMANG?",
    type: "choice",
    required: true,
    options: ["Yes", "No"],
  },
  {
    id: "knowsPhishing",
    label: "6. Do you know how to identify phishing?",
    type: "choice",
    required: true,
    options: YES_NO_SOMETIMES,
  },
  {
    id: "knowsOTP",
    label: "7. Do you know that an OTP should never be shared?",
    type: "choice",
    required: true,
    options: ["Yes", "No"],
  },
  {
    id: "confidence",
    label: "8. How confident are you while using digital government services?",
    type: "choice",
    required: true,
    options: CONFIDENCE_LEVELS,
  },
  {
    id: "mostUsed",
    label: "9. Which Digital India service do you use the most?",
    type: "choice",
    required: true,
    options: MOST_USED_SERVICES,
  },
  {
    id: "feedback",
    label:
      "10. Suggestions / feedback — what would help people in your area use digital services better?",
    type: "text",
    required: false,
  },
];

export type SurveySubmission = {
  id: string;
  submittedAt: string;
  fullName: string;
  ageGroup: string;
  occupation: string;
  email: string;
  answers: Record<string, string>;
};
