"use client";

import { TRUST_COMPANIES } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Trust() {
  return (
    <section className="border-y border-brand-purple/10 bg-slate-50/80 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Social Proof"
            title="Trusted by Aspiring Professionals"
            subtitle="Our students aim for and secure roles at India's top companies."
          />
        </FadeIn>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {TRUST_COMPANIES.map((name, i) => (
            <FadeIn key={name} delay={i * 0.05}>
              <div className="flex h-14 min-w-[120px] items-center justify-center rounded-xl border border-brand-purple/10 bg-white px-6 shadow-sm transition hover:border-brand-purple-light hover:shadow-md">
                <span className="text-lg font-bold text-slate-400">{name}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
