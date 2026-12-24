"use client";

import { STEPS } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-slate-200/80 bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="How It Works"
            title="A Simple, Structured Learning Process"
            subtitle="Three clear steps from initial assessment to confident interview performance."
          />
        </FadeIn>
        <div className="grid gap-6 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <FadeIn key={step.step} delay={i * 0.08}>
              <div className="h-full rounded-xl border border-slate-200 bg-white p-8 shadow-xs">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-brand-purple text-base font-bold text-white">
                  0{step.step}
                </div>
                <h3 className="text-xl font-bold text-brand-navy">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
