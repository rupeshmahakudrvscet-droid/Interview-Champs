"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Users, Mic2, Award } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

const badges = [
  { icon: Users, value: "10,000+", label: "Students Trained" },
  { icon: Mic2, value: "5,000+", label: "Interviews Conducted" },
  { icon: Award, value: "500+", label: "Placement Support" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-brand-purple-light/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-brand-violet/15 blur-3xl" />
      </div>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <FadeIn>
          <div className="mb-6 flex justify-center lg:justify-start">
            <Image
              src="/logo.png"
              alt="Interview Champs"
              width={220}
              height={220}
              className="h-auto w-44 sm:w-52 md:w-56 object-contain"
              priority
            />
          </div>
          <p className="mb-3 text-center text-sm font-semibold text-brand-purple-light lg:text-left">
            Sankalp Humara — Har Bhartiya Ko Naukri
          </p>
          <h1 className="text-center text-4xl font-bold leading-tight tracking-tight text-brand-navy sm:text-5xl lg:text-left lg:text-6xl">
            Crack Your Dream Job with{" "}
            <span className="gradient-text">Confidence</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-center text-lg text-slate-600 lg:mx-0 lg:text-left">
            Master interviews with mock sessions, expert guidance, and real-world preparation.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <Button href="#cta">
              Book Free Mock Interview <ArrowRight size={18} />
            </Button>
            <Button href="#programs" variant="secondary">
              Explore Programs
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {badges.map((b) => (
              <div key={b.label} className="glass rounded-2xl p-3 text-center">
                <b.icon className="mx-auto mb-1 text-brand-purple-light" size={20} />
                <p className="text-lg font-bold text-brand-navy">{b.value}</p>
                <p className="text-[10px] sm:text-xs text-slate-500">{b.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto max-w-lg"
          >
            <div className="gradient-bg absolute -inset-4 rounded-3xl opacity-20 blur-2xl" />
            <div className="glass relative rounded-3xl p-8 glow-purple">
              <svg viewBox="0 0 400 320" className="w-full" aria-hidden>
                <defs>
                  <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#482880" />
                    <stop offset="100%" stopColor="#7b2cbf" />
                  </linearGradient>
                </defs>
                <rect x="40" y="60" width="320" height="200" rx="16" fill="url(#g)" opacity="0.15" />
                <circle cx="200" cy="100" r="36" fill="url(#g)" />
                <rect x="120" y="150" width="160" height="12" rx="6" fill="#1a1a40" opacity="0.3" />
                <rect x="100" y="175" width="200" height="8" rx="4" fill="#1a1a40" opacity="0.2" />
                <rect x="80" y="210" width="120" height="40" rx="8" fill="url(#g)" opacity="0.4" />
                <rect x="220" y="210" width="100" height="40" rx="8" fill="#7b2cbf" opacity="0.3" />
                <text x="200" y="280" textAnchor="middle" fill="#482880" fontSize="14" fontWeight="600">
                  Interview Preparation
                </text>
              </svg>
              <div className="absolute -right-2 top-8 glass rounded-xl px-3 py-2 text-xs font-semibold text-brand-navy shadow-lg">
                Live Mock ✓
              </div>
              <div className="absolute -left-2 bottom-16 glass rounded-xl px-3 py-2 text-xs font-semibold text-brand-navy shadow-lg">
                Expert Feedback
              </div>
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
