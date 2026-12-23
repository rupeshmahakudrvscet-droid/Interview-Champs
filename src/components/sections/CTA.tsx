"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

export function CTA() {
  return (
    <section id="cta" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl gradient-bg px-8 py-16 text-center text-white md:px-16 glow-purple">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
            <Image
              src="/logo.png"
              alt=""
              width={80}
              height={80}
              className="mx-auto mb-6 h-16 w-16 rounded-xl bg-white p-1 object-contain"
              aria-hidden
            />
            <h2 className="text-3xl font-bold md:text-5xl">Your Dream Job Starts Here</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              Join thousands of aspirants who turned interview anxiety into offer letters.
            </p>
            <Button
              href="#"
              variant="secondary"
              className="mt-8 !bg-white !text-brand-navy hover:!scale-105"
            >
              Start Preparing Today
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
