"use client";

import { CheckCircle2 } from "lucide-react";
import { PILLARS, FEATURES } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyUs() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Why Interview Champs"
            title="Built Around Practical Readiness"
            subtitle="Focused preparation that prioritizes clarity, consistency, and real interview practice."
          />
        </FadeIn>
        <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, i) => (
            <FadeIn key={pillar.title} delay={i * 0.06}>
              <div className="h-full rounded-xl bg-brand-navy p-6 text-white shadow-sm">
                <p className="text-base font-bold leading-snug">{pillar.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {pillar.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn>
          <div className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-brand-navy">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-brand-purple" size={18} />
                  <span className="font-medium">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
