"use client";

import { STEPS } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-gradient-to-b from-slate-50 to-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Process"
            title="How It Works"
            subtitle="Three simple steps from preparation to placement-ready confidence."
          />
        </FadeIn>
        <div className="relative">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-brand-purple via-brand-purple-light to-transparent lg:block" />
          <div className="grid gap-8 lg:grid-cols-3">
            {STEPS.map((step, i) => (
              <FadeIn key={step.step} delay={i * 0.1}>
                <div className="relative glass rounded-2xl p-8 text-center lg:text-left">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full gradient-bg text-xl font-bold text-white lg:mx-0">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy">{step.title}</h3>
                  <p className="mt-3 text-slate-600">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
