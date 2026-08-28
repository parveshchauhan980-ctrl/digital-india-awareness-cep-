import type { LucideIcon } from "lucide-react";
import {
  GraduationCap,
  HeartPulse,
  IdCard,
  Landmark,
  MonitorSmartphone,
  MessagesSquare,
  ScanLine,
  Store,
  Wallet,
} from "lucide-react";

export type Initiative = {
  id: string;
  name: string;
  tagline: string;
  category: string;
  icon: LucideIcon;
  accent: string; // tailwind gradient classes
  description: string;
  purpose: string;
  keyBenefit: string;
  what: string;
  features: string[];
  benefits: string[];
  how: string[];
  safety: string[];
  website: string;
  websiteLabel: string;
};

export const INITIATIVES: Initiative[] = [
  {
    id: "digilocker",
    name: "DigiLocker",
    tagline: "Your digital document wallet",
    category: "Documents",
    icon: MonitorSmartphone,
    accent: "from-brand-600 to-brand-800",
    description:
      "A secure Government of India platform where citizens can store, access and share digital documents and certificates.",
    purpose:
      "To reduce paperwork by making authentic documents available to citizens digitally, anytime and anywhere.",
    keyBenefit:
      "Officially issued documents can be accessed and shared without carrying physical copies.",
    what:
      "DigiLocker is a Government of India platform under the Ministry of Electronics and Information Technology (MeitY). It gives every citizen a personal digital space where documents issued by registered government bodies — such as driving licences, vehicle registration certificates and academic documents — can be fetched, stored and shared. Documents pulled directly from registered issuers carry a digital signature and are meant to be accepted in place of physical copies.",
    features: [
      "Documents can be fetched directly from registered government issuers",
      "Personal cloud space to upload and organise your own files",
      "Sharing through a secure link or a QR code",
      "Available as a web portal as well as mobile apps",
      "Supports e-signing of documents inside the platform",
    ],
    benefits: [
      "Removes the need to carry and safeguard physical documents",
      "Digitally signed documents from registered issuers are verifiable",
      "Round-the-clock access from a phone or a computer",
      "Useful for admissions, travel, banking and verification work",
      "Directly supports the paperless governance objective of Digital India",
    ],
    how: [
      "Open the DigiLocker website or install the official mobile app",
      "Sign up using your mobile number and verify the OTP",
      "Complete authentication and set your security PIN",
      "Select the issuer and fetch documents such as a licence or marksheets",
      "Generate a secure link or QR code whenever a document must be shared",
    ],
    safety: [
      "Use only digilocker.gov.in or the official app",
      "Never share your DigiLocker OTP or security PIN with anyone",
      "Log out completely on shared or public computers",
      "Check the issuer name before trusting a fetched document",
    ],
    website: "https://www.digilocker.gov.in/",
    websiteLabel: "digilocker.gov.in",
  },
  {
    id: "umang",
    name: "UMANG",
    tagline: "One app for many government services",
    category: "Governance",
    icon: Landmark,
    accent: "from-saffron-500 to-saffron-600",
    description:
      "Unified Mobile Application for New-age Governance — a single Government of India app that brings together services from the Centre, states and other agencies.",
    purpose:
      "To provide one common platform where citizens can discover and use a wide range of government services without installing a separate app for each department.",
    keyBenefit:
      "A single application through which many central and state government services can be searched and used.",
    what:
      "UMANG stands for Unified Mobile Application for New-age Governance. It is a Government of India application that acts as a single point of access for services offered by central ministries, state departments and other agencies. Citizens can search for a service, submit the required details and follow the request from one place instead of moving between different portals.",
    features: [
      "One application for many central and state government services",
      "Search services by name, department or category",
      "Interface available in multiple Indian languages",
      "Service history and notifications maintained inside the app",
      "Accessible through mobile apps as well as a web portal",
    ],
    benefits: [
      "Saves the effort of finding and installing many separate apps",
      "A single registered profile works across services",
      "Requests and their status can be tracked in one place",
      "Helpful for both first-time and regular users of e-governance",
      "Reflects the Digital India goal of governance and services on demand",
    ],
    how: [
      "Open the UMANG app or the official web portal",
      "Register with your mobile number and verify the OTP",
      "Complete your profile and choose a preferred language",
      "Search for the department or service you need",
      "Select the service, provide the requested details and finish the process",
    ],
    safety: [
      "Install only from official app stores or web.umang.gov.in",
      "Never share login OTPs received on your mobile",
      "Enter personal details only over a secure internet connection",
      "Review permissions requested by any government service app",
    ],
    website: "https://web.umang.gov.in/",
    websiteLabel: "web.umang.gov.in",
  },
  {
    id: "upi",
    name: "UPI",
    tagline: "Instant bank-to-bank payments",
    category: "Payments",
    icon: ScanLine,
    accent: "from-indiagreen-600 to-indiagreen-700",
    description:
      "Unified Payments Interface (UPI) is an instant, real-time payment system that moves money directly between bank accounts using a mobile phone.",
    purpose:
      "To make digital payments simple, instant and interoperable across banks, applications and merchants.",
    keyBenefit:
      "Pay or receive money instantly with a UPI ID or QR code, without sharing bank account details.",
    what:
      "UPI is developed by the National Payments Corporation of India (NPCI). Instead of sharing account numbers and IFSC codes, a user creates a virtual payment address (UPI ID) linked to a bank account. Payments are then approved using a UPI PIN, and the money moves directly from one bank account to another.",
    features: [
      "Instant money transfer between participating bank accounts",
      "Payment using a UPI ID, registered mobile number or QR code",
      "More than one bank account can be linked in a single app",
      "Collect request facility to receive money from another user",
      "Interoperable — works across participating banks and apps",
    ],
    benefits: [
      "Removes the dependence on exact cash for everyday payments",
      "Available at any time, including outside banking hours",
      "Complete transaction history stays inside the application",
      "Small shopkeepers can accept payments using a simple QR code",
      "Reduces the risk of carrying large amounts of cash",
    ],
    how: [
      "Install a trusted UPI application from the official app store",
      "Register with the mobile number that is linked to your bank account",
      "Select your bank and link the account securely",
      "Set your UPI PIN using your debit card details and the OTP",
      "Enter the recipient's UPI ID or scan their QR and confirm the name before paying",
    ],
    safety: [
      "Never share your UPI PIN, OTP or card details with anyone",
      "Always verify the payee name and amount before approving a payment",
      "Do not approve a collect request for money you are not expecting",
      "Avoid making financial transactions on public Wi-Fi networks",
      "Inform your bank immediately and report fraud on cybercrime.gov.in",
    ],
    website: "https://www.npci.org.in/what-we-do/upi",
    websiteLabel: "npci.org.in — UPI",
  },
  {
    id: "bhim",
    name: "BHIM",
    tagline: "Bharat Interface for Money",
    category: "Payments",
    icon: Wallet,
    accent: "from-brand-500 to-indiagreen-600",
    description:
      "BHIM is a UPI-based mobile payment application built on the UPI platform developed by the National Payments Corporation of India (NPCI).",
    purpose:
      "To give citizens a simple, straightforward application for making and accepting UPI payments.",
    keyBenefit:
      "A clean, focused UPI app for sending money, requesting money and accepting payments through QR codes.",
    what:
      "BHIM (Bharat Interface for Money) is a mobile payment application that follows the UPI framework developed by NPCI. Users link their bank account, set a UPI PIN, and can then send money, request money, scan merchant QR codes and generate their own QR code for receiving payments.",
    features: [
      "Send and receive money using a UPI ID or QR code",
      "Bank accounts that participate in UPI can be linked",
      "Request money from another UPI user",
      "Generate a personal QR code to receive payments",
      "In-app transaction history for every payment",
    ],
    benefits: [
      "Simple interface that is easy for new users to understand",
      "Encourages cashless transactions at the local level",
      "Merchants can accept digital payments with a printed QR code",
      "Works with participating banks across the UPI network",
    ],
    how: [
      "Download BHIM from the official app store",
      "Register using the mobile number linked to your bank account",
      "Verify your mobile number and select your bank",
      "Set your UPI PIN using your debit card details and the OTP",
      "Pay by entering a UPI ID or scanning the merchant's QR code",
    ],
    safety: [
      "Install only from official app stores or bhimupi.org.in",
      "Never disclose your UPI PIN or OTP to any caller or agent",
      "Check the amount and the payee name before confirming",
      "Contact your bank and report fraud on cybercrime.gov.in if it happens",
    ],
    website: "https://www.bhimupi.org.in/",
    websiteLabel: "bhimupi.org.in",
  },
  {
    id: "aadhaar",
    name: "Aadhaar",
    tagline: "Verifiable digital identity",
    category: "Identity",
    icon: IdCard,
    accent: "from-saffron-500 to-brand-700",
    description:
      "A 12-digit unique identity number issued by the Unique Identification Authority of India (UIDAI) to residents of India.",
    purpose:
      "To provide a single, verifiable identity that can be used for authentication and e-KYC across government and private services.",
    keyBenefit:
      "Enables quick identity verification and e-KYC, so citizens do not have to submit repeated photocopies.",
    what:
      "Aadhaar is a 12-digit individual identification number issued by UIDAI, a statutory authority under the Government of India. With the resident's consent it can be used for identity verification and electronic KYC. UIDAI also provides services such as e-Aadhaar download, the mAadhaar mobile application, biometric locking, Virtual ID and an authentication history facility.",
    features: [
      "12-digit unique identity number for residents",
      "e-Aadhaar can be downloaded from the UIDAI portal",
      "mAadhaar app to carry Aadhaar details on a phone",
      "Biometric lock/unlock and Virtual ID for better privacy",
      "Aadhaar-based e-KYC only with the resident's consent",
    ],
    benefits: [
      "Faster identity verification for many services",
      "Reduces repeated document submission through e-KYC",
      "Widely accepted for identity and authentication with consent",
      "Privacy tools such as Virtual ID and biometric locking",
    ],
    how: [
      "Enrol at an authorised Aadhaar Enrolment Centre with valid documents",
      "Track enrolment or update status on the UIDAI portal",
      "Download e-Aadhaar or use the mAadhaar application",
      "Use Aadhaar for verification or e-KYC only where you consent",
      "Keep details such as address and mobile number updated",
    ],
    safety: [
      "Never publish or share your Aadhaar number or OTP publicly",
      "Use the Virtual ID and biometric lock features offered by UIDAI",
      "Ask why Aadhaar is needed before sharing it with any agency",
      "Review your authentication history on the UIDAI portal",
      "Report suspected misuse to UIDAI through official channels",
    ],
    website: "https://uidai.gov.in/",
    websiteLabel: "uidai.gov.in",
  },
  {
    id: "mygov",
    name: "MyGov",
    tagline: "Participatory governance platform",
    category: "Governance",
    icon: MessagesSquare,
    accent: "from-brand-600 to-saffron-500",
    description:
      "The citizen engagement platform of the Government of India, where people take part in discussions, polls, surveys and contests on governance topics.",
    purpose:
      "To enable participatory governance by giving citizens a direct channel to share ideas and opinions with the government.",
    keyBenefit:
      "Citizens can contribute suggestions, participate in polls and read official government communication in one place.",
    what:
      "MyGov is the Government of India's citizen engagement platform. Registered users can join discussion boards created by ministries and departments, respond to surveys and polls, take part in quizzes and contests, and read official blogs and updates.",
    features: [
      "Discussion forums organised by ministry and theme",
      "Polls, surveys, quizzes and contests for citizens",
      "Blogs and official updates from government departments",
      "Groups focused on specific subjects or campaigns",
      "Available as a website and as a mobile app",
    ],
    benefits: [
      "Direct channel for citizens to express considered views",
      "Encourages transparency and participatory governance",
      "Builds awareness about ongoing government activities",
      "Gives students and professionals a space for policy feedback",
    ],
    how: [
      "Visit mygov.in or install the official MyGov app",
      "Register using your e-mail address or mobile number",
      "Choose the groups and themes that interest you",
      "Take part in discussions, polls or contests",
      "Share your ideas and follow the responses you receive",
    ],
    safety: [
      "Register only on the official portal or app",
      "Do not post personal information in public discussion threads",
      "Keep comments respectful and based on verified facts",
      "Avoid clicking links shared by unverified users",
    ],
    website: "https://www.mygov.in/",
    websiteLabel: "mygov.in",
  },
  {
    id: "diksha",
    name: "DIKSHA",
    tagline: "National digital education platform",
    category: "Education",
    icon: GraduationCap,
    accent: "from-indiagreen-500 to-brand-700",
    description:
      "A national platform for school education offering digital learning resources for students and training material for teachers.",
    purpose:
      "To make quality, curriculum-aligned educational content accessible to students and teachers across the country.",
    keyBenefit:
      "Free access to curriculum-linked learning material, interactive content and teacher development courses.",
    what:
      "DIKSHA (Digital Infrastructure for Knowledge Sharing) is a national platform for school education developed by the Ministry of Education. It hosts digital learning resources linked to the school curriculum, teacher training courses and QR-coded textbook content that can be opened through the web portal or the DIKSHA mobile application.",
    features: [
      "Curriculum-linked e-content for students",
      "Teacher training and professional development courses",
      "QR codes printed in textbooks that open related digital content",
      "Content available in multiple Indian languages",
      "Web portal as well as mobile application access",
    ],
    benefits: [
      "Learning can continue outside classroom hours",
      "Teachers receive structured training material",
      "Supports many languages and locally relevant content",
      "Reduces dependence on physical learning material alone",
    ],
    how: [
      "Open the DIKSHA portal or install the DIKSHA app",
      "Select your preferred language and education board",
      "Browse or search for a class, subject, topic or course",
      "Scan a textbook QR code to reach the linked digital content",
      "Complete courses and save material for offline use where supported",
    ],
    safety: [
      "Use only the official portal or application",
      "Younger students should create accounts with a guardian's supervision",
      "Avoid sharing personal details in public discussion spaces",
      "Report any inappropriate content through the platform",
    ],
    website: "https://diksha.gov.in/",
    websiteLabel: "diksha.gov.in",
  },
  {
    id: "csc",
    name: "Common Service Centres",
    tagline: "Assisted digital services near you",
    category: "Access",
    icon: Store,
    accent: "from-saffron-500 to-indiagreen-600",
    description:
      "Local access points that help citizens — especially in rural and semi-urban areas — use digital government and other services with assistance.",
    purpose:
      "To bring digital services physically closer to citizens who may not have a device, internet access or digital literacy.",
    keyBenefit:
      "A nearby assisted point where citizens can submit applications, make online payments and use e-governance services.",
    what:
      "Common Service Centres (CSCs) are access points for the delivery of various e-governance and other services to citizens. They are operated by trained village level entrepreneurs (VLEs) under CSC e-Governance Services India Limited and provide hands-on help to citizens who need assistance with online applications and payments.",
    features: [
      "Assisted access to e-governance services",
      "Operated by trained village level entrepreneurs (VLEs)",
      "Coverage across rural and semi-urban locations",
      "Support for printing, scanning and completing applications",
      "Official portal for locating centres and services",
    ],
    benefits: [
      "Digital inclusion for citizens without personal devices",
      "In-person guidance in the local language",
      "Saves travel to distant offices for routine applications",
      "Supports the Digital India goal of digital access for all",
    ],
    how: [
      "Locate your nearest centre using the official CSC portal",
      "Carry the documents required for the service you need",
      "Explain the service to the VLE at the centre",
      "The VLE completes the online application with your details",
      "Collect the acknowledgement and track the application status",
    ],
    safety: [
      "Confirm that the centre is a genuine registered CSC",
      "Ask for a receipt for every transaction you make",
      "Never hand over OTPs — enter them yourself wherever possible",
      "Keep copies of every document you submit",
    ],
    website: "https://www.csc.gov.in/",
    websiteLabel: "csc.gov.in",
  },
  {
    id: "digital-health",
    name: "Digital Health Services",
    tagline: "Teleconsultation & health records",
    category: "Health",
    icon: HeartPulse,
    accent: "from-brand-500 to-brand-800",
    description:
      "Digital health initiatives such as eSanjeevani teleconsultation and the voluntary ABHA health identifier under the Ayushman Bharat Digital Mission.",
    purpose:
      "To make healthcare consultation and the maintenance of health records easier to access and manage digitally.",
    keyBenefit:
      "Consult a doctor without travelling, and keep health records organised with a voluntary ABHA identifier.",
    what:
      "Under the Ayushman Bharat Digital Mission (ABDM), citizens can voluntarily create an ABHA (health ID) to link and access their health records with their consent. eSanjeevani is the telemedicine service of the Ministry of Health and Family Welfare through which patients can consult doctors remotely.",
    features: [
      "eSanjeevani teleconsultation for remote doctor access",
      "Voluntary creation of an ABHA health identifier",
      "Consent-based access to digital health records",
      "Availability through web portals and mobile applications",
      "Support for patients in remote and underserved locations",
    ],
    benefits: [
      "Cuts travel and waiting time for routine consultations",
      "Health records can be stored and shared with consent",
      "Improves access for citizens living far from hospitals",
      "Supports continuity of care through organised records",
    ],
    how: [
      "Open the official portal or app for the service you need",
      "Register with your mobile number and create an ABHA (voluntary)",
      "Choose the service — teleconsultation or health record linkage",
      "Provide the basic details and health information requested",
      "Attend the consultation and store or share records with consent",
    ],
    safety: [
      "Use official government portals and apps only",
      "Share health information only with verified medical personnel",
      "Never share OTPs or health ID credentials with anyone",
      "Confirm prescriptions and medical advice through official channels",
    ],
    website: "https://abdm.gov.in/",
    websiteLabel: "abdm.gov.in",
  },
];

export const INITIATIVE_CATEGORIES: string[] = [
  "All",
  ...Array.from(new Set(INITIATIVES.map((i) => i.category))),
];
