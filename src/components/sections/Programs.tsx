"use client";

import { Check } from "lucide-react";
import { PROGRAMS } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function Programs() {
  return (
    <section id="programs" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Programs"
            title="Courses & Programs"
            subtitle="Structured learning paths with placeholder pricing for your demo presentation."
          />
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.06}>
              <article
                className={`relative flex h-full flex-col rounded-2xl border p-6 transition hover:shadow-xl ${
                  p.popular
                    ? "border-brand-purple-light bg-gradient-to-b from-brand-purple/5 to-white shadow-lg"
                    : "border-brand-purple/10 bg-white"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 right-4 rounded-full gradient-bg px-3 py-1 text-xs font-bold text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-bold text-brand-navy">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-600">{p.description}</p>
                <p className="mt-4 text-xs text-slate-500">{p.duration}</p>
                <p className="mt-1 text-3xl font-bold gradient-text">{p.price}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {["Live sessions", "Mock interviews", "Certificate"].map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check size={16} className="text-brand-purple-light" /> {f}
                    </li>
                  ))}
                </ul>
                <Button href="#cta" className="mt-6 w-full" variant={p.popular ? "primary" : "secondary"}>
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
