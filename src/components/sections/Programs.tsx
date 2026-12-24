"use client";

import { Check } from "lucide-react";
import { PROGRAMS } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function Programs() {
  return (
    <section id="programs" className="py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Programs"
            title="Training Programs"
            subtitle="Structured career preparation programs designed for students and job seekers. Contact us for exact enrollment details and batch schedules."
          />
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p, i) => (
            <FadeIn key={p.id} delay={i * 0.05}>
              <article
                className={`relative flex h-full flex-col rounded-xl border p-7 transition-shadow hover:shadow-md ${
                  p.popular
                    ? "border-brand-purple bg-slate-50/70 shadow-sm ring-1 ring-brand-purple/20"
                    : "border-slate-200 bg-white"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 right-5 rounded-full bg-brand-purple px-3 py-1 text-xs font-semibold text-white">
                    Featured Program
                  </span>
                )}
                {p.addOn && (
                  <span className="absolute -top-3 right-5 rounded-full bg-brand-navy px-3 py-1 text-xs font-semibold text-white">
                    Add-On Program
                  </span>
                )}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {p.duration}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-brand-navy">
                  {p.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {p.description}
                </p>

                <div className="mt-6 border-t border-slate-200/80 pt-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Program Fee
                  </p>
                  <p className="mt-1 text-3xl font-bold tracking-tight text-brand-purple tabular-nums">
                    {p.price}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {p.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={16} className="mt-0.5 shrink-0 text-brand-purple" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  href="#cta"
                  className="mt-7 w-full"
                  variant={p.popular ? "primary" : "secondary"}
                >
                  Enroll Now
                </Button>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
