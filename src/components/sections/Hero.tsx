"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { HERO_HIGHLIGHTS } from "@/lib/data";
import { SITE_CONFIG } from "@/lib/config";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 to-white pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <FadeIn className="lg:col-span-6">
          <div className="mb-5 flex justify-center lg:justify-start">
            <span className="inline-flex items-center rounded-full border border-brand-purple/20 bg-brand-purple/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-purple sm:text-sm">
              {SITE_CONFIG.slogan}
            </span>
          </div>

          <h1 className="text-center text-3xl font-bold leading-tight tracking-tight text-brand-navy sm:text-5xl lg:text-left lg:text-[3.25rem] lg:leading-[1.15]">
            Build Your Confidence.{" "}
            <span className="text-brand-purple">Master Your Interview.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-center text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0 lg:text-left">
            Prepare for your next career opportunity with structured interview
            practice, technical preparation, resume guidance and focused career
            development.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center lg:justify-start">
            <Button href={SITE_CONFIG.mockInterviewFormUrl} className="w-full sm:w-auto">
              Book a Free Mock Interview <ArrowRight size={17} />
            </Button>
            <Button href="#programs" variant="secondary" className="w-full sm:w-auto">
              Explore Programs
            </Button>
          </div>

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
        </FadeIn>

        <FadeIn delay={0.12} className="lg:col-span-6">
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
