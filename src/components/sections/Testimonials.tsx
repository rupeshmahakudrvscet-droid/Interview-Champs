"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const t = TESTIMONIALS[idx];
  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="bg-brand-navy py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Testimonials"
            title="Stories from Our Champions"
            subtitle="Real feedback from students who transformed their interview game."
            className="[&_h2]:text-white [&_p]:text-slate-300"
          />
        </FadeIn>
        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="glass rounded-2xl border-white/10 bg-white/5 p-8 md:p-12 text-center"
            >
              <div className="mb-4 flex justify-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-lg md:text-xl leading-relaxed text-slate-100">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-6">
                <p className="font-bold">{t.name}</p>
                <p className="text-sm text-brand-violet">{t.role}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
          <div className="mt-6 flex justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="rounded-full border border-white/20 p-3 hover:bg-white/10 transition"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={next}
              className="rounded-full border border-white/20 p-3 hover:bg-white/10 transition"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
