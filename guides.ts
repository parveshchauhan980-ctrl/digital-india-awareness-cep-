export type GuideStep = { title: string; detail: string };

export type Guide = {
  id: string;
  name: string;
  summary: string;
  icon: string;
  accent: string;
  steps: GuideStep[];
};

export const GUIDES: Guide[] = [
  {
    id: "digilocker",
    name: "DigiLocker",
    summary: "Create an account and access your official documents digitally.",
    icon: "MonitorSmartphone",
    accent: "from-brand-600 to-brand-800",
    steps: [
      {
        title: "Open DigiLocker",
        detail:
          "Go to the official website digilocker.gov.in or install the DigiLocker app from the official app store.",
      },
      {
        title: "Register / Login",
        detail:
          "Sign up using your mobile number, verify the OTP and create your account. Existing users can sign in directly.",
      },
      {
        title: "Verify identity",
        detail:
          "Complete the authentication process and set your security PIN so that only you can access the account.",
      },
      {
        title: "Access documents",
        detail:
          "Choose the issuing department, enter the required details and fetch documents that are issued to you digitally.",
      },
      {
        title: "Share / verify documents when required",
        detail:
          "Generate a secure link or QR code to share a document, so it can be verified by the person or office that asked for it.",
      },
    ],
  },
  {
    id: "umang",
    name: "UMANG",
    summary: "Use one application to reach many government services.",
    icon: "Landmark",
    accent: "from-saffron-500 to-saffron-600",
    steps: [
      {
        title: "Open UMANG",
        detail:
          "Install the UMANG app from the official app store or visit the official web portal.",
      },
      {
        title: "Login / Register",
        detail:
          "Register with your mobile number, verify the OTP and set up your profile.",
      },
      {
        title: "Search for service",
        detail:
          "Use the search bar or browse by category or department to find the service you need.",
      },
      {
        title: "Select service",
        detail:
          "Open the service and read the instructions, required documents and eligibility shown on the screen.",
      },
      {
        title: "Complete required process",
        detail:
          "Fill the form, upload the documents if asked, submit the request and save the acknowledgement for tracking.",
      },
    ],
  },
  {
    id: "upi",
    name: "UPI",
    summary: "Set up UPI safely and make an instant bank-to-bank payment.",
    icon: "ScanLine",
    accent: "from-indiagreen-600 to-indiagreen-700",
    steps: [
      {
        title: "Open trusted UPI application",
        detail:
          "Install a UPI app only from the official app store, or use your own bank's official application.",
      },
      {
        title: "Link bank account",
        detail:
          "Register with the mobile number linked to your bank account and select your bank to link it securely.",
      },
      {
        title: "Set UPI PIN",
        detail:
          "Create your UPI PIN using your debit card details and the OTP sent by your bank. This PIN approves payments.",
      },
      {
        title: "Enter UPI ID or scan QR",
        detail:
          "Type the recipient's UPI ID or scan their QR code to start the payment.",
      },
      {
        title: "Verify recipient",
        detail:
          "Check the name and UPI ID shown on the screen and confirm the amount carefully before proceeding.",
      },
      {
        title: "Complete payment",
        detail:
          "Enter your UPI PIN to approve the payment. The confirmation screen shows the transaction reference — save it.",
      },
    ],
  },
];

export const TRANSFORMATION_STEPS = [
  {
    title: "Citizen",
    detail: "A person needs a document, certificate, payment or information.",
    icon: "UserRound",
  },
  {
    title: "Digital Platform",
    detail:
      "A verified government platform or app such as DigiLocker, UMANG or a UPI application.",
    icon: "MonitorSmartphone",
  },
  {
    title: "Online Service",
    detail:
      "Identity is verified digitally and the request is submitted without paperwork.",
    icon: "FileCheck2",
  },
  {
    title: "Fast & Accessible Service",
    detail:
      "The service is delivered without repeated visits, queues or physical documents.",
    icon: "BadgeCheck",
  },
];
