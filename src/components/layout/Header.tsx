"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS } from "@/lib/data";
import { SITE_CONFIG } from "@/lib/config";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo size="sm" showText />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-purple"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button href={SITE_CONFIG.mockInterviewFormUrl} className="px-5 py-2.5">
            Book Free Mock
          </Button>
        </div>
        <button
          type="button"
          className="lg:hidden rounded-lg p-2 text-brand-navy hover:bg-slate-100 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div
        className={cn(
          "lg:hidden overflow-hidden border-t border-slate-200 bg-white transition-all duration-200",
          open ? "max-h-96" : "max-h-0 border-t-0"
        )}
      >
        <nav className="flex flex-col gap-3 p-4" aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-purple"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <Button
            href={SITE_CONFIG.mockInterviewFormUrl}
            className="mt-2 w-full"
            onClick={() => setOpen(false)}
          >
            Book Free Mock
          </Button>
        </nav>
      </div>
    </header>
  );
}
