"use client";

import { SUCCESS_STORIES } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SuccessStories() {
  return (
    <section id="success" className="bg-slate-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Results"
            title="Success Stories"
            subtitle="Placeholder placement highlights — replace with real student data later."
          />
        </FadeIn>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SUCCESS_STORIES.map((s, i) => (
            <FadeIn key={s.name} delay={i * 0.08}>
              <article className="rounded-2xl bg-white p-6 shadow-sm border border-brand-purple/10 hover:shadow-lg transition">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full gradient-bg text-lg font-bold text-white">
                  {s.image}
                </div>
                <h3 className="font-bold text-brand-navy">{s.name}</h3>
                <p className="text-sm text-slate-500">{s.college}</p>
                <div className="mt-4 rounded-xl bg-brand-purple/5 p-3">
                  <p className="text-xs text-slate-500">Placed at</p>
                  <p className="font-bold text-brand-purple-light">{s.placed}</p>
                  <p className="mt-1 text-sm font-semibold text-brand-navy">{s.package}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
