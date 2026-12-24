import {
  Mic,
  Code2,
  Users,
  FileText,
  Calculator,
  MessageCircle,
  Briefcase,
  GraduationCap,
  Target,
  Compass,
  ClipboardCheck,
  UserCheck,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import { PRICING_CONFIG } from "./config";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Approach", href: "#approach" },
  { label: "Programs", href: "#programs" },
  { label: "Founder", href: "#founder" },
  { label: "FAQ", href: "#faq" },
];

export const AUDIENCE_SEGMENTS = [
  {
    title: "College Students",
    description: "Build core technical, aptitude, and communication readiness ahead of campus drives.",
  },
  {
    title: "Fresh Graduates",
    description: "Bridge the gap between academic knowledge and real-world interview expectations.",
  },
  {
    title: "Job Seekers",
    description: "Strengthen your resume, interview structure, and confidence for upcoming opportunities.",
  },
  {
    title: "Working Professionals",
    description: "Prepare methodically for role transitions, technical evaluations, and HR discussions.",
  },
];

export const HERO_HIGHLIGHTS = [
  { icon: Target, title: "Structured Preparation", subtitle: "Clear, step-by-step roadmaps" },
  { icon: Mic, title: "Mock Interview Practice", subtitle: "Realistic 1-on-1 simulations" },
  { icon: Compass, title: "Career Guidance", subtitle: "Practical, focused support" },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const SERVICES: Service[] = [
  {
    icon: Mic,
    title: "Mock Interviews",
    description:
      "Practice in realistic interview environments tailored to your target role, followed by constructive feedback.",
  },
  {
    icon: Cpu,
    title: "Take Job with AI",
    description:
      "Learn how to use modern AI tools to tailor your resume, practice smart interview workflows, and accelerate your job readiness.",
  },
  {
    icon: Code2,
    title: "Technical Interview Prep",
    description:
      "Strengthen data structures, algorithms, problem-solving, and core technical concepts through structured practice.",
  },
  {
    icon: Users,
    title: "HR Interview Training",
    description:
      "Prepare clear, authentic responses for behavioral questions, situational scenarios, and HR discussions.",
  },
  {
    icon: FileText,
    title: "Resume Building",
    description:
      "Structure your resume clearly so your projects, skills, and academic or work background stand out.",
  },
  {
    icon: Calculator,
    title: "Aptitude Preparation",
    description:
      "Sharpen quantitative, logical reasoning, and verbal ability for campus and off-campus assessments.",
  },
  {
    icon: MessageCircle,
    title: "Communication Skills",
    description:
      "Develop clarity, structure, and composure so you can articulate your thoughts effectively.",
  },
  {
    icon: Briefcase,
    title: "Career Readiness",
    description:
      "Understand hiring expectations, application strategies, and how to approach each stage of selection.",
  },
  {
    icon: GraduationCap,
    title: "Personalized Guidance",
    description:
      "Receive practical learning roadmaps aligned with your current skill level and career goals.",
  },
];

export const STEPS = [
  {
    step: 1,
    title: "Choose Your Preparation Track",
    description:
      "Select the focus area that matches your goals — campus placements, technical coding, HR rounds, or resume readiness.",
  },
  {
    step: 2,
    title: "Practice Through Mock Sessions",
    description:
      "Participate in structured mock interviews and guided preparation sessions designed to mirror real interview formats.",
  },
  {
    step: 3,
    title: "Refine With Actionable Feedback",
    description:
      "Review specific strengths and improvement areas with clear next steps to build steady confidence.",
  },
];

export const PILLARS = [
  {
    title: "Structured Career Preparation",
    description: "Organized learning paths instead of scattered, last-minute guesswork.",
  },
  {
    title: "Practice. Prepare. Perform.",
    description: "Consistent mock practice that turns hesitation into composed delivery.",
  },
  {
    title: "Realistic Interview Simulation",
    description: "Sessions modeled after actual technical and HR evaluation rounds.",
  },
  {
    title: "Focused Personal Guidance",
    description: "Constructive feedback tailored to your individual pace and target role.",
  },
];

export const FEATURES = [
  "Real interview simulation",
  "Structured preparation framework",
  "Personalized, actionable feedback",
  "Accessible program structure",
  "Support from fundamentals to advanced rounds",
  "Practical resume & communication focus",
];

export const APPROACH_PILLARS: Service[] = [
  {
    icon: Target,
    title: "Structured Interview Preparation",
    description:
      "A clear, step-by-step preparation framework covering every stage from initial screening to final interviews.",
  },
  {
    icon: Code2,
    title: "Technical Skill Development",
    description:
      "Focused practice on problem-solving, core CS fundamentals, and explaining your thought process clearly.",
  },
  {
    icon: Mic,
    title: "Mock Interview Practice",
    description:
      "Simulated interview sessions that help you manage time, handle follow-up questions, and stay calm under pressure.",
  },
  {
    icon: FileText,
    title: "Resume Improvement",
    description:
      "Detailed guidance to present your skills, projects, and experience in a clean, recruiter-friendly format.",
  },
  {
    icon: UserCheck,
    title: "HR Interview Preparation",
    description:
      "Practical training on self-introduction, behavioral questions, strengths, and professional communication.",
  },
  {
    icon: ClipboardCheck,
    title: "Personalized Learning Guidance",
    description:
      "Individualized feedback and study direction so you know exactly what to improve before your next interview.",
  },
];

export type Program = {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  popular: boolean;
  addOn?: boolean;
  highlights: string[];
};

export const PROGRAMS: Program[] = [
  {
    id: "placement-prep",
    title: "Placement Preparation Program",
    description:
      "Comprehensive preparation covering aptitude, technical fundamentals, mock interviews, and HR readiness for campus and off-campus opportunities.",
    price: PRICING_CONFIG.programs.placementPrep.displayPrice,
    duration: "8 Weeks",
    popular: true,
    highlights: [
      "Structured end-to-end curriculum",
      "Technical & HR mock interviews",
      "Resume review & feedback",
    ],
  },
  {
    id: "taking-job-with-ai",
    title: "Taking Job with AI",
    description:
      "Add-on program teaching you how to leverage modern AI tools for smarter interview preparation, resume tailoring, and faster job readiness.",
    price: PRICING_CONFIG.programs.takingJobWithAi.displayPrice,
    duration: "4 Weeks • Add-On",
    popular: false,
    addOn: true,
    highlights: [
      "AI-assisted resume & profile tailoring",
      "Smart interview practice workflows",
      "Practical AI productivity for job seekers",
    ],
  },
  {
    id: "dsa-coding",
    title: "DSA & Coding Interview Program",
    description:
      "Focused data structures, algorithms, and problem-solving practice designed to help you approach technical coding rounds with clarity.",
    price: PRICING_CONFIG.programs.dsaCoding.displayPrice,
    duration: "10 Weeks",
    popular: false,
    highlights: [
      "Pattern-based DSA practice",
      "Timed coding mock sessions",
      "Code & approach review",
    ],
  },
  {
    id: "hr-mastery",
    title: "HR Interview Mastery",
    description:
      "Practical training for behavioral rounds, structured storytelling, communication clarity, and confident self-presentation.",
    price: PRICING_CONFIG.programs.hrMastery.displayPrice,
    duration: "4 Weeks",
    popular: false,
    highlights: [
      "Behavioral & STAR framework",
      "1-on-1 HR mock practice",
      "Communication feedback",
    ],
  },
  {
    id: "campus-training",
    title: "Campus Placement Training",
    description:
      "Targeted preparation for college placement seasons including aptitude, group discussion readiness, and personal interviews.",
    price: PRICING_CONFIG.programs.campusTraining.displayPrice,
    duration: "6 Weeks",
    popular: false,
    highlights: [
      "Aptitude & reasoning drills",
      "GD & interview readiness",
      "Personalized improvement plan",
    ],
  },
  {
    id: "resume-career",
    title: "Resume & Career Preparation",
    description:
      "Dedicated guidance to refine your resume, align your profile with target roles, and build a structured job-search plan.",
    price: PRICING_CONFIG.programs.resumeCareer.displayPrice,
    duration: "2 Weeks",
    popular: false,
    highlights: [
      "ATS-friendly resume structuring",
      "Profile & project presentation",
      "Career roadmap session",
    ],
  },
];

export const FAQS = [
  {
    q: "Who is Interview Champs designed for?",
    a: "Interview Champs is built for college students, fresh graduates, job seekers, and working professionals preparing for campus placements, technical rounds, HR interviews, or career transitions.",
  },
  {
    q: "How do mock interviews work?",
    a: "You share your target role and background, attend a structured mock interview session, and receive clear, actionable feedback on your technical clarity, communication, and areas for improvement.",
  },
  {
    q: "Are sessions conducted online?",
    a: "Yes. All preparation programs and mock interview sessions are conducted online, making them accessible to learners across India.",
  },
  {
    q: "Can I book an introductory mock interview before enrolling?",
    a: "Yes. You can reach out to book an introductory mock interview session to experience our structured approach before selecting a full program.",
  },
  {
    q: "What is covered in the programs?",
    a: "Depending on the track you choose, programs cover technical and DSA preparation, HR interview training, aptitude practice, resume improvement, and personalized career guidance.",
  },
  {
    q: "How can I enroll or get fee details?",
    a: "Please contact us via email at manishkumarkanjilal@gmail.com or call +91 7564967361 to discuss your goals and receive enrollment and fee details.",
  },
];
