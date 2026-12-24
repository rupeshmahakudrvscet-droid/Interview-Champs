"use client";

import Image from "next/image";
import { FOUNDER_CONFIG } from "@/lib/config";
import { FadeIn } from "@/components/ui/FadeIn";

export function Founder() {
  return (
    <section
      id="founder"
      className="gradient-bg py-20 text-white md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-8 backdrop-blur-sm sm:p-10 lg:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4 flex justify-center">
                {FOUNDER_CONFIG.imageSrc ? (
                  <div className="relative aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-xl border-2 border-white/25 shadow-lg">
                    <Image
                      src={FOUNDER_CONFIG.imageSrc}
                      alt={FOUNDER_CONFIG.imageAlt}
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className="flex aspect-[4/5] w-full max-w-[260px] flex-col items-center justify-center rounded-xl border border-white/25 bg-brand-navy/60 p-6 text-center shadow-inner"
                    aria-label="Founder portrait placeholder"
                  >
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/30 bg-white/10 text-2xl font-bold tracking-wider text-white">
                      MK
                    </div>
                    <p className="mt-5 text-sm font-bold tracking-wide text-white">
                      {FOUNDER_CONFIG.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      {FOUNDER_CONFIG.role}
                    </p>
                    <p className="mt-4 text-[11px] text-slate-300/80">
                      Founder Photograph Placeholder
                    </p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-200">
                  Leadership
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Meet Our Founder
                </h2>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-100">
                  {FOUNDER_CONFIG.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 border-t border-white/20 pt-6">
                  <p className="text-xl font-bold tracking-wide text-white">
                    {FOUNDER_CONFIG.name}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    {FOUNDER_CONFIG.role}
                  </p>
                  <p className="mt-3 inline-block rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium text-slate-100 sm:text-sm">
                    {FOUNDER_CONFIG.highlight}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
