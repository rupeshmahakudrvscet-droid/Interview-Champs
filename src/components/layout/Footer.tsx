import { Logo } from "@/components/ui/Logo";
import { Globe, Mail, Phone, Share2 } from "lucide-react";

const links = {
  Quick: [
    { label: "Services", href: "#services" },
    { label: "Programs", href: "#programs" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#cta" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-brand-purple/10 bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 rounded-xl bg-white p-2 inline-block">
              <Logo size="md" />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Sankalp Humara — Har Bhartiya Ko Naukri. India&apos;s trusted interview preparation partner.
            </p>
            <div className="mt-4 flex gap-3">
              {[Globe, Share2, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="rounded-full bg-white/10 p-2 transition hover:bg-brand-purple-light"
                  aria-label="Social link"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">{title} Links</h3>
              <ul className="space-y-2">
                {items.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-slate-300 hover:text-white transition">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:manishkumarkanjilal@gmail.com" className="hover:text-white transition">
                  manishkumarkanjilal@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+917564967361" className="hover:text-white transition">
                  +91 7564967361
                </a>
              </li>
              <li>Dhanbad, Jharkhand, India</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Interview Champs. All rights reserved. Demo website for client presentation.
        </div>
      </div>
    </footer>
  );
}
