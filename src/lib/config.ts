export const SITE_CONFIG = {
  name: "Interview Champs",
  slogan: "Sankalp Humara — Har Bhartiya Ko Naukri",
  description:
    "Structured interview preparation, mock interview practice, and career guidance for students and job seekers across India.",
  contact: {
    email: "manishkumarkanjilal@gmail.com",
    phone: "+91 7564967361",
    phoneHref: "tel:+917564967361",
    emailHref: "mailto:manishkumarkanjilal@gmail.com",
    location: "Dhanbad, Jharkhand, India",
  },
  mockInterviewFormUrl: "https://forms.gle/ZdkkpK8561BHwUEd8",
  copyright: "© 2026 Interview Champs. All Rights Reserved.",
} as const;

export const FOUNDER_CONFIG = {
  name: "MANISH KUMAR KANJILAL",
  role: "Founder, Interview Champs",
  highlight:
    "Selected at world's top unicorns — Physics Wallah and BYJU'S — at the very first chance.",
  imageSrc: "/founder.jpg" as string | null,
  imageAlt: "Manish Kumar Kanjilal, Founder of Interview Champs",
  paragraphs: [
    "Interview Champs is built around a simple belief: every aspiring professional deserves the opportunity to prepare, practice and present their abilities with confidence.",
    "Our focus is on making structured interview preparation and career guidance more accessible to students and job seekers.",
    "Through a practical and focused learning approach, Interview Champs aims to help individuals become better prepared for their professional journeys.",
  ],
} as const;

/**
 * Editable course pricing configuration.
 * First program displays "₹3,XXX" and other programs display "₹X,XXX".
 * To publish exact fees later, update `displayPrice` for each program below.
 */
export const PRICING_CONFIG = {
  programs: {
    placementPrep: { displayPrice: "₹3,XXX" },
    takingJobWithAi: { displayPrice: "₹X,XXX" },
    dsaCoding: { displayPrice: "₹X,XXX" },
    hrMastery: { displayPrice: "₹X,XXX" },
    campusTraining: { displayPrice: "₹X,XXX" },
    resumeCareer: { displayPrice: "₹X,XXX" },
  },
} as const;
