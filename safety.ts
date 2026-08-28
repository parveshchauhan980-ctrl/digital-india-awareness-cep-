export type SafetyPoint = { text: string; detail: string };

export const SAFETY_DO: SafetyPoint[] = [
  {
    text: "Use strong passwords",
    detail:
      "Long passwords with a mix of capital letters, small letters, numbers and symbols — and a different one for each account.",
  },
  {
    text: "Enable two-factor authentication",
    detail:
      "A second verification step protects your account even if the password is leaked.",
  },
  {
    text: "Keep applications updated",
    detail:
      "Updates fix security weaknesses. Update the operating system and apps regularly from official stores.",
  },
  {
    text: "Verify website addresses",
    detail:
      "Check the spelling of the domain and look for the correct official address before entering any details.",
  },
  {
    text: "Check payment details",
    detail:
      "Always confirm the payee name, UPI ID or QR code owner and the amount before approving a payment.",
  },
  {
    text: "Download apps only from trusted sources",
    detail:
      "Install apps from the official Google Play Store or Apple App Store — never from random links or APK files.",
  },
];

export const SAFETY_DONT: SafetyPoint[] = [
  {
    text: "Never share OTP",
    detail:
      "An OTP is a one-time password. No bank, government office or genuine company will ever ask for it.",
  },
  {
    text: "Never share UPI PIN",
    detail:
      "The UPI PIN approves money going out of your account. Sharing it can lead to instant loss of money.",
  },
  {
    text: "Do not click suspicious links",
    detail:
      "Links in SMS, e-mail or WhatsApp that create urgency usually lead to fake pages that steal data.",
  },
  {
    text: "Do not install unknown APK files",
    detail:
      "APK files shared through chat apps bypass store security checks and are a common source of malware.",
  },
  {
    text: "Do not share passwords",
    detail:
      "Never disclose passwords with friends, relatives, callers, agents or 'support' staff.",
  },
  {
    text: "Do not trust unknown callers claiming to be bank or government officials",
    detail:
      "Hang up, find the official number yourself from the official website and call back if needed.",
  },
];

export type Scam = {
  name: string;
  icon: string;
  howItWorks: string;
  warningSign: string;
};

export const COMMON_SCAMS: Scam[] = [
  {
    name: "Phishing",
    icon: "Mail",
    howItWorks:
      "A fake e-mail, SMS or message pretends to be from a bank or government office and asks you to open a link and enter your details.",
    warningSign:
      "Urgent language, spelling mistakes and a web address that does not match the official one.",
  },
  {
    name: "Fake websites",
    icon: "Globe",
    howItWorks:
      "A copy of a real website is created to collect login details, card numbers or OTPs from visitors.",
    warningSign:
      "Slightly changed spellings in the domain name, missing official information and poor page quality.",
  },
  {
    name: "OTP fraud",
    icon: "MessageSquareWarning",
    howItWorks:
      "A caller asks for the OTP sent to your phone, claiming it is needed for verification, refund or KYC update.",
    warningSign:
      "Any request for an OTP is fraud. Genuine institutions never ask for it.",
  },
  {
    name: "UPI fraud",
    icon: "Smartphone",
    howItWorks:
      "Fraudsters send a collect request or ask you to scan a QR code 'to receive money' — but the request actually takes money out.",
    warningSign:
      "Receiving money never requires you to enter a UPI PIN or approve a request.",
  },
  {
    name: "Fake customer-care numbers",
    icon: "PhoneOff",
    howItWorks:
      "Search results or posts show a fake helpline number. The 'agent' asks for card details, OTP or remote access.",
    warningSign:
      "Helpline numbers must be taken only from the official website or the official app.",
  },
  {
    name: "Identity theft",
    icon: "Fingerprint",
    howItWorks:
      "Someone uses your personal documents or details to open accounts or apply for services in your name.",
    warningSign:
      "Unexpected messages, OTPs or account activity that you did not initiate.",
  },
  {
    name: "Social engineering",
    icon: "Users",
    howItWorks:
      "The fraudster builds trust by pretending to be a relative, an official or a company employee, then pressures you to act quickly.",
    warningSign:
      "Pressure, secrecy and urgency. Always stop, verify independently and then decide.",
  },
];

export const REPORTING_STEPS: string[] = [
  "Stop all contact with the caller, message or website immediately.",
  "Inform your bank or the payment app's official support without delay and ask them to block the transaction.",
  "Report the incident on the National Cyber Crime Reporting Portal (cybercrime.gov.in).",
  "Keep screenshots, transaction references, phone numbers and messages as evidence.",
  "Use the helpline number provided by your bank for reporting financial fraud, and inform your local police station if required.",
];
