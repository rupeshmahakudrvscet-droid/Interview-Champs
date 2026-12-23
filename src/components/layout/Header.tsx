"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-brand-purple/10 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo size="sm" />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-purple-light"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button href="#cta">Book Free Mock</Button>
        </div>
        <button
          type="button"
          className="md:hidden rounded-lg p-2 text-brand-navy"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <div
        className={cn(
          "md:hidden overflow-hidden border-t border-brand-purple/10 bg-white transition-all",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        <nav className="flex flex-col gap-4 p-4" aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <Button href="#cta" className="w-full">
            Book Free Mock
          </Button>
        </nav>
      </div>
    </header>
  );
}
