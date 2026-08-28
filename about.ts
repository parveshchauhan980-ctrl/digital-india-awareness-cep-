export type TimelineItem = {
  period: string;
  title: string;
  description: string;
};

/**
 * Compiled from publicly available information on official
 * Government of India portals (digitalindia.gov.in, mygov.in, npci.org.in,
 * uidai.gov.in, MeitY / Ministry of Education / MoHFW portals).
 */
export const TIMELINE: TimelineItem[] = [
  {
    period: "2014",
    title: "MyGov platform introduced",
    description:
      "The Government of India launched MyGov as a citizen engagement platform so that people could take part in discussions, polls and contests on governance topics.",
  },
  {
    period: "1 July 2015",
    title: "Digital India programme launched",
    description:
      "The Digital India programme was launched with three vision areas — digital infrastructure as a utility to every citizen, governance and services on demand, and digital empowerment of citizens.",
  },
  {
    period: "2015",
    title: "DigiLocker introduced",
    description:
      "DigiLocker was introduced as a secure cloud-based platform for the issuance, storage and verification of digital documents.",
  },
  {
    period: "2016",
    title: "UPI goes live",
    description:
      "The Unified Payments Interface developed by the National Payments Corporation of India (NPCI) was launched, enabling instant bank-to-bank transfers from a mobile phone.",
  },
  {
    period: "2017",
    title: "UMANG and DIKSHA launched",
    description:
      "UMANG brought many central and state government services into one mobile application, while DIKSHA was launched as a national digital platform for school education.",
  },
  {
    period: "2021",
    title: "Ayushman Bharat Digital Mission",
    description:
      "The Ayushman Bharat Digital Mission was announced, allowing citizens to voluntarily create an ABHA health identifier and access their health records with consent.",
  },
  {
    period: "Today",
    title: "Growing digital public infrastructure",
    description:
      "Digital identity, payments, documents, education and health services now work together as part of India's expanding digital public infrastructure.",
  },
];

export const ABOUT_CARDS = [
  {
    id: "what",
    title: "What is Digital India?",
    body: "Digital India is a programme of the Government of India that works to transform India into a digitally empowered society and a knowledge economy. It focuses on using technology to improve how citizens access information, documents, payments and public services.",
  },
  {
    id: "why",
    title: "Why is Digital India important?",
    body: "Many citizens earlier had to travel long distances, wait in queues and submit repeated photocopies for routine work. Digital delivery reduces that effort, brings services closer to people and makes the process easier to follow.",
  },
  {
    id: "objectives",
    title: "Main objectives",
    body: "The programme works around three vision areas — digital infrastructure as a core utility to every citizen, governance and services on demand, and digital empowerment of citizens. Key pillars include broadband highways, universal access to mobile connectivity, public internet access, e-governance, e-Kranti, electronics manufacturing, IT for jobs and early harvest programmes.",
  },
  {
    id: "transformation",
    title: "Digital transformation",
    body: "Digital transformation here is not only about new apps. It is about redesigning processes so that identity, documents, payments and service delivery work together — which is why initiatives such as DigiLocker, Aadhaar, UPI and UMANG are described as building blocks.",
  },
  {
    id: "benefits",
    title: "Benefits for citizens",
    body: "Citizens benefit through easier access to services, savings in time and cost, paperless documentation, instant digital payments, better transparency through trackable applications and assisted access points such as Common Service Centres.",
  },
  {
    id: "role",
    title: "Role of technology in government services",
    body: "Technology supports identity verification, electronic storage of documents, online submission of applications, digital payments, tele-consultation and online learning. It also helps departments maintain records and respond to requests in a more organised manner.",
  },
];

export const OBJECTIVE_PILLARS = [
  {
    title: "Digital infrastructure as a utility",
    body: "High-speed internet, a digital identity, a mobile and bank account linkage, and a shareable private space on a public cloud.",
  },
  {
    title: "Governance & services on demand",
    body: "Seamless integration of services across departments, online and mobile platforms, and digitally transformed services.",
  },
  {
    title: "Digital empowerment of citizens",
    body: "Digital literacy, universally accessible resources, and availability of services and content in Indian languages.",
  },
];
