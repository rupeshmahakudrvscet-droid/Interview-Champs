"use client";

import { CheckCircle2 } from "lucide-react";
import { STATS, FEATURES } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyUs() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Why Us"
            title="Why Choose Interview Champs"
            subtitle="Proven results backed by mentors from top tech and consulting firms."
          />
        </FadeIn>
        <div className="mb-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.08}>
              <div className="rounded-2xl gradient-bg p-6 text-center text-white glow-purple">
                <p className="text-3xl font-bold md:text-4xl">{s.value}</p>
                <p className="mt-1 text-sm text-white/80">{s.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn>
          <div className="glass mx-auto max-w-3xl rounded-2xl p-8">
            <ul className="grid gap-4 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-3 text-brand-navy">
                  <CheckCircle2 className="shrink-0 text-brand-purple-light" size={20} />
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
