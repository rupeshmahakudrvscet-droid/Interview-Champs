import { Logo } from "@/components/ui/Logo";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

const FOOTER_LINKS = {
  "Quick Links": [
    { label: "Services", href: "#services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Our Approach", href: "#approach" },
    { label: "FAQ", href: "#faq" },
  ],
  "Organization": [
    { label: "About Us", href: "#founder" },
    { label: "Our Programs", href: "#programs" },
    { label: "Meet Our Founder", href: "#founder" },
    { label: "Contact Us", href: "#cta" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 inline-block rounded-xl bg-white p-2.5">
              <Logo size="md" />
            </div>
            <p className="text-sm font-semibold text-white">
              {SITE_CONFIG.slogan}
            </p>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              {SITE_CONFIG.description}
            </p>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, items]) => (
            <div key={title}>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-300">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {items.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-slate-300 hover:text-white transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-300">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail size={16} className="mt-0.5 shrink-0 text-slate-400" />
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="break-all hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-slate-400" />
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-slate-400" />
                <span>{SITE_CONFIG.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-slate-400">
          {SITE_CONFIG.copyright}
        </div>
      </div>
    </footer>
  );
}
