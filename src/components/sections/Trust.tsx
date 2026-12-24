"use client";

import { AUDIENCE_SEGMENTS } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Trust() {
  return (
    <section className="border-y border-slate-200/80 bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Who It Is For"
            title="Designed for Every Stage of Your Career Journey"
            subtitle="Practical interview preparation and career guidance tailored for learners across India."
          />
        </FadeIn>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE_SEGMENTS.map((segment, i) => (
            <FadeIn key={segment.title} delay={i * 0.05}>
              <div className="h-full rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-brand-purple/30">
                <h3 className="text-base font-bold text-brand-navy">
                  {segment.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {segment.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
