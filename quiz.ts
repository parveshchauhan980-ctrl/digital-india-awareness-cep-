export type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Which platform is primarily used for accessing digital documents?",
    options: ["DigiLocker", "Instagram", "YouTube", "WhatsApp"],
    answerIndex: 0,
    explanation:
      "DigiLocker is the Government of India platform for storing, accessing and sharing digital documents.",
  },
  {
    id: 2,
    question: "UPI (Unified Payments Interface) is developed by which organisation?",
    options: [
      "National Payments Corporation of India (NPCI)",
      "Reserve Bank of India (RBI)",
      "Unique Identification Authority of India (UIDAI)",
      "Ministry of Education",
    ],
    answerIndex: 0,
    explanation:
      "UPI is a payment system developed by NPCI, the umbrella organisation for retail payments in India.",
  },
  {
    id: 3,
    question: "UMANG stands for —",
    options: [
      "Unified Mobile Application for New-age Governance",
      "Universal Mobile Access for National Growth",
      "Unified Management of All Government Networks",
      "Urban Mobile Application for New Governance",
    ],
    answerIndex: 0,
    explanation:
      "UMANG is the Unified Mobile Application for New-age Governance, a single app for many government services.",
  },
  {
    id: 4,
    question: "Aadhaar is issued by which authority?",
    options: [
      "UIDAI — Unique Identification Authority of India",
      "NPCI",
      "CERT-In",
      "Ministry of External Affairs",
    ],
    answerIndex: 0,
    explanation:
      "Aadhaar is a 12-digit identity number issued by UIDAI to residents of India.",
  },
  {
    id: 5,
    question: "Which platform is the Government of India's citizen engagement platform?",
    options: ["MyGov", "DigiLocker", "BHIM", "DIKSHA"],
    answerIndex: 0,
    explanation:
      "MyGov lets citizens take part in discussions, polls, surveys and contests on governance topics.",
  },
  {
    id: 6,
    question:
      "You receive a call saying you have won a prize and the caller asks for the OTP sent to your phone. What should you do?",
    options: [
      "Refuse to share it and end the call",
      "Share the OTP to claim the prize quickly",
      "Share only the first two digits of the OTP",
      "Share the OTP along with your UPI PIN",
    ],
    answerIndex: 0,
    explanation:
      "Banks, government offices and genuine companies never ask for OTPs. An OTP is a one-time password — sharing it can allow unauthorised access to your account.",
  },
  {
    id: 7,
    question: "DIKSHA is mainly used for —",
    options: [
      "Digital learning resources for school education",
      "Booking railway tickets",
      "Filing income tax returns",
      "Applying for a driving licence",
    ],
    answerIndex: 0,
    explanation:
      "DIKSHA is the national platform for school education, with content for students and training courses for teachers.",
  },
  {
    id: 8,
    question: "Which of these is the strongest password habit?",
    options: [
      "Use a long, unique password with letters, numbers and symbols for each account",
      "Use your name and date of birth for every account",
      "Write the password on a sticky note on your screen",
      "Use the same short password everywhere so it is easy to remember",
    ],
    answerIndex: 0,
    explanation:
      "Long, unique and complex passwords — combined with two-factor authentication — protect accounts far better than reused personal passwords.",
  },
  {
    id: 9,
    question: "The Digital India programme was launched by the Government of India in —",
    options: ["2015", "2010", "2018", "2020"],
    answerIndex: 0,
    explanation:
      "The Digital India programme was launched on 1 July 2015 with the vision of a digitally empowered society and knowledge economy.",
  },
  {
    id: 10,
    question:
      "Where can cybercrime — such as online fraud or identity theft — be reported in India?",
    options: [
      "National Cyber Crime Reporting Portal (cybercrime.gov.in)",
      "On social media by posting publicly",
      "By ignoring it, since it cannot be reported",
      "Only by visiting a police station in another city",
    ],
    answerIndex: 0,
    explanation:
      "The National Cyber Crime Reporting Portal at cybercrime.gov.in is the official portal for reporting cybercrime. Urgent banking fraud can also be reported to your bank immediately.",
  },
];

export type QuizResult = {
  score: number;
  total: number;
  percentage: number;
  date: string;
};

export function getPerformanceMessage(percentage: number): {
  title: string;
  message: string;
  tone: "excellent" | "good" | "average" | "low";
} {
  if (percentage >= 90)
    return {
      title: "Outstanding — Digital Champion!",
      message:
        "You have a strong understanding of Digital India initiatives and online safety. Share this knowledge with your family and community.",
      tone: "excellent",
    };
  if (percentage >= 70)
    return {
      title: "Very Good — Well Informed!",
      message:
        "You understand most Digital India concepts well. Review the ones you missed to become fully confident.",
      tone: "good",
    };
  if (percentage >= 50)
    return {
      title: "Good Effort — Keep Learning",
      message:
        "You know the basics. Revisit the Initiatives and Digital Safety sections to strengthen your awareness.",
      tone: "average",
    };
  return {
    title: "Keep Exploring — Awareness Starts Here",
    message:
      "Go through the Initiatives, How It Works and Digital Safety sections of this portal, then try the quiz again.",
    tone: "low",
  };
}
