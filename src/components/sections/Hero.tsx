"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { HERO_HIGHLIGHTS } from "@/lib/data";
import { SITE_CONFIG } from "@/lib/config";

const slowEase = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 to-white pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: slowEase }}
            className="mb-5 flex justify-center lg:justify-start"
          >
            <span className="inline-flex items-center rounded-full border border-brand-purple/20 bg-brand-purple/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-purple sm:text-sm">
              {SITE_CONFIG.slogan}
            </span>
          </motion.div>

          <div className="space-y-4 text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.15, ease: slowEase }}
              className="text-2xl font-bold leading-snug tracking-tight text-brand-navy sm:text-3xl lg:text-[2.15rem] lg:leading-[1.28]"
            >
              You would have heard AI would take away your jobs in the coming
              time,{" "}
              <span className="text-brand-purple">
                but what if we say we can take a job with the help of AI itself?
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.55, ease: slowEase }}
              className="text-lg font-semibold italic text-slate-700 sm:text-xl"
            >
              Interesting, na?
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.9, ease: slowEase }}
              className="text-lg font-bold tracking-tight text-brand-purple sm:text-xl"
            >
              Do join Interview Champs today!
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 1.15, ease: slowEase }}
            className="mx-auto mt-5 max-w-xl text-center text-base leading-relaxed text-slate-600 lg:mx-0 lg:text-left"
          >
            Prepare for your next career opportunity with structured interview
            practice, technical preparation, resume guidance and focused career
            development.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.35, ease: slowEase }}
            className="mt-8 flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Button href={SITE_CONFIG.mockInterviewFormUrl} className="w-full sm:w-auto">
              Book a Free Mock Interview <ArrowRight size={17} />
            </Button>
            <Button href="#programs" variant="secondary" className="w-full sm:w-auto">
              Explore Programs
            </Button>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-xs"
              >
                <div className="rounded-lg bg-brand-purple/10 p-2 text-brand-purple shrink-0">
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-navy">{item.title}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <FadeIn delay={0.2} className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src="/images/hero-mentorship.jpg"
                  alt="Mentor guiding a candidate during a structured mock interview session"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
