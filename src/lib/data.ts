import {
  Mic,
  Code2,
  Users,
  FileText,
  Calculator,
  MessageCircle,
  Briefcase,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Programs", href: "#programs" },
  { label: "Success Stories", href: "#success" },
  { label: "FAQ", href: "#faq" },
];

export const TRUST_COMPANIES = [
  "Google",
  "Amazon",
  "Microsoft",
  "TCS",
  "Infosys",
  "Wipro",
  "Accenture",
  "Flipkart",
];

export const STATS = [
  { value: "10,000+", label: "Students Guided" },
  { value: "5,000+", label: "Mock Interviews" },
  { value: "90%", label: "Confidence Improvement" },
  { value: "24/7", label: "Placement Assistance" },
];

export const FEATURES = [
  "Real interview simulation",
  "Expert mentors",
  "Personalized feedback",
  "Affordable pricing",
  "Beginner to advanced support",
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
      "Practice with industry experts in realistic interview environments tailored to your role.",
  },
  {
    icon: Code2,
    title: "Technical Interview Prep",
    description:
      "Master DSA, system design, and coding rounds with structured practice sessions.",
  },
  {
    icon: Users,
    title: "HR Interview Training",
    description:
      "Build confidence for behavioral rounds, STAR answers, and company culture fit.",
  },
  {
    icon: FileText,
    title: "Resume Building",
    description:
      "Craft ATS-friendly resumes that highlight your strengths and land more callbacks.",
  },
  {
    icon: Calculator,
    title: "Aptitude Preparation",
    description:
      "Sharpen quantitative, logical, and verbal skills for campus and off-campus drives.",
  },
  {
    icon: MessageCircle,
    title: "Communication Skills",
    description:
      "Improve fluency, clarity, and professional presence for every interview stage.",
  },
  {
    icon: Briefcase,
    title: "Placement Guidance",
    description:
      "Navigate job applications, referrals, and offer negotiations with expert support.",
  },
  {
    icon: GraduationCap,
    title: "Career Mentorship",
    description:
      "Get long-term career roadmaps from mentors who have cracked top companies.",
  },
];

export const STEPS = [
  {
    step: 1,
    title: "Choose Your Interview Track",
    description:
      "Select technical, HR, campus, or full-stack prep based on your target role and timeline.",
  },
  {
    step: 2,
    title: "Practice with Experts",
    description:
      "Attend live mock interviews and workshops led by professionals from top companies.",
  },
  {
    step: 3,
    title: "Get Feedback & Improve",
    description:
      "Receive detailed scorecards and action plans to close gaps before your real interview.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "SDE at Amazon",
    quote:
      "Interview Champs mock sessions felt exactly like my real Amazon loop. The feedback was brutally honest and incredibly useful.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Campus Placed at TCS",
    quote:
      "From nervous fresher to confident candidate in 6 weeks. The HR training and aptitude prep made all the difference.",
    rating: 5,
  },
  {
    name: "Ananya Patel",
    role: "Product Analyst at Flipkart",
    quote:
      "Resume review plus mock interviews helped me pivot careers. Affordable, professional, and genuinely caring mentors.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Backend Engineer at Microsoft",
    quote:
      "DSA program structure is top-notch. I cleared 3 technical rounds because I had practiced the exact question patterns.",
    rating: 5,
  },
];

export const PROGRAMS = [
  {
    title: "Placement Preparation Program",
    description: "End-to-end campus & off-campus placement readiness.",
    price: "₹4,999",
    duration: "8 weeks",
    popular: true,
  },
  {
    title: "DSA + Coding Interview Program",
    description: "Intensive coding interview mastery with live mocks.",
    price: "₹6,999",
    duration: "10 weeks",
    popular: false,
  },
  {
    title: "HR Mastery",
    description: "Behavioral interviews, STAR method, and soft skills.",
    price: "₹2,499",
    duration: "4 weeks",
    popular: false,
  },
  {
    title: "Resume Booster",
    description: "Professional resume rewrite + LinkedIn optimization.",
    price: "₹1,499",
    duration: "1 week",
    popular: false,
  },
  {
    title: "Campus Placement Training",
    description: "Aptitude, GD, PI prep for college placement season.",
    price: "₹3,999",
    duration: "6 weeks",
    popular: false,
  },
];

export const SUCCESS_STORIES = [
  {
    name: "Amit Kumar",
    college: "NIT Patna",
    placed: "Google",
    package: "₹45 LPA",
    image: "AK",
  },
  {
    name: "Sneha Reddy",
    college: "VIT Vellore",
    placed: "Microsoft",
    package: "₹38 LPA",
    image: "SR",
  },
  {
    name: "Karan Mehta",
    college: "DTU Delhi",
    placed: "Amazon",
    package: "₹32 LPA",
    image: "KM",
  },
  {
    name: "Divya Nair",
    college: "SRM Chennai",
    placed: "Infosys",
    package: "₹9.5 LPA",
    image: "DN",
  },
];

export const FAQS = [
  {
    q: "Who is Interview Champs for?",
    a: "Students, freshers, and working professionals preparing for campus placements, job switches, or upskilling interviews at top companies.",
  },
  {
    q: "How do mock interviews work?",
    a: "Book a slot, share your resume and target role, and attend a live 45–60 minute session with an expert mentor followed by a detailed feedback report.",
  },
  {
    q: "Are sessions conducted online?",
    a: "Yes. All programs and mock interviews are conducted online via video call, making them accessible across India.",
  },
  {
    q: "Can I get a free trial session?",
    a: "Yes. Book a free introductory mock interview to experience our methodology before enrolling in a program.",
  },
  {
    q: "Do you help with placement referrals?",
    a: "We provide placement guidance, resume optimization, and interview readiness. Referral support varies by program tier.",
  },
  {
    q: "What is the refund policy?",
    a: "Demo policy: Full refund within 7 days of enrollment if you are unsatisfied with the first two sessions (terms apply).",
  },
];
