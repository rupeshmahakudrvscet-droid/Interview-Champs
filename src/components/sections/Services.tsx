"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="What We Offer"
            title="Everything You Need to Ace Interviews"
            subtitle="Comprehensive preparation across technical, HR, and career readiness."
          />
        </FadeIn>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.05}>
              <motion.article
                whileHover={{ y: -6 }}
                className="group flex h-full flex-col rounded-2xl border border-brand-purple/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl hover:border-brand-purple-light/30"
              >
                <div className="mb-4 inline-flex rounded-xl gradient-bg p-3 text-white">
                  <s.icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-brand-navy">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-600 leading-relaxed">{s.description}</p>
                <a
                  href="#cta"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-purple-light transition group-hover:gap-2"
                >
                  Learn more <ArrowRight size={16} />
                </a>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
