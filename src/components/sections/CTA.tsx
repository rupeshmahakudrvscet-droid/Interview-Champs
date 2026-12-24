"use client";

import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SITE_CONFIG } from "@/lib/config";

export function CTA() {
  return (
    <section id="cta" className="py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-4 flex items-center gap-3">
                  <Image
                    src="/logo.png"
                    alt="Interview Champs"
                    width={48}
                    height={48}
                    className="h-11 w-11 rounded-lg object-contain"
                  />
                  <span className="text-xs font-semibold uppercase tracking-widest text-brand-purple">
                    Get Started
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
                  Ready to Begin Your Interview Preparation?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Reach out to book a free introductory mock interview or to
                  discuss which preparation program best fits your career goals.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-purple px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-navy"
                  >
                    <Mail size={16} />
                    Email Us to Enroll
                  </a>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-brand-navy shadow-sm transition-colors hover:border-brand-purple hover:text-brand-purple"
                  >
                    <Phone size={16} />
                    Call {SITE_CONFIG.contact.phone}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-brand-navy">
                    Direct Contact
                  </h3>
                  <ul className="mt-4 space-y-4 text-sm text-slate-600">
                    <li className="flex items-start gap-3">
                      <Mail size={18} className="mt-0.5 shrink-0 text-brand-purple" />
                      <div>
                        <p className="font-semibold text-brand-navy">Email</p>
                        <a
                          href={SITE_CONFIG.contact.emailHref}
                          className="break-all hover:text-brand-purple transition-colors"
                        >
                          {SITE_CONFIG.contact.email}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Phone size={18} className="mt-0.5 shrink-0 text-brand-purple" />
                      <div>
                        <p className="font-semibold text-brand-navy">Phone</p>
                        <a
                          href={SITE_CONFIG.contact.phoneHref}
                          className="hover:text-brand-purple transition-colors"
                        >
                          {SITE_CONFIG.contact.phone}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin size={18} className="mt-0.5 shrink-0 text-brand-purple" />
                      <div>
                        <p className="font-semibold text-brand-navy">Location</p>
                        <p>{SITE_CONFIG.contact.location}</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
