"use client";

import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="What We Offer"
            title="Focused Preparation Across Every Interview Stage"
            subtitle="Comprehensive support covering technical problem-solving, HR communication, and overall career readiness."
          />
        </FadeIn>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.04}>
              <article className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-brand-purple/30 hover:shadow-md">
                <div className="mb-4 inline-flex w-fit rounded-lg bg-brand-purple/10 p-2.5 text-brand-purple">
                  <s.icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-brand-navy">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-600 leading-relaxed">
                  {s.description}
                </p>
                <a
                  href="#cta"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-purple transition-colors hover:text-brand-navy"
                >
                  Get started <ArrowRight size={15} />
                </a>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
