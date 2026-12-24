"use client";

import { APPROACH_PILLARS } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Approach() {
  return (
    <section id="approach" className="bg-brand-navy py-20 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Methodology"
            title="Our Approach to Career Preparation"
            subtitle="We focus on consistent practice, honest feedback, and structured skill development rather than shortcuts."
            className="[&_p]:text-slate-300 [&_h2]:text-white [&>p:first-child]:text-brand-violet"
          />
        </FadeIn>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {APPROACH_PILLARS.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.05}>
              <div className="h-full rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-white/25">
                <div className="mb-4 inline-flex rounded-lg bg-white/10 p-2.5 text-white">
                  <item.icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
