"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300",
        (scrolled || open) && "bg-ink/95 backdrop-blur"
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="display text-3xl" aria-label="Om Bansal, back to top">
          <span className="text-flame">O</span>m.B
        </a>

        <nav className="hidden gap-9 text-xs font-semibold uppercase tracking-wide md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-flame">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="group hidden items-center border border-white/15 text-xs font-semibold uppercase md:flex"
        >
          <span className="bg-flame p-3">
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="px-5">Let&apos;s talk</span>
        </a>

        <button
          type="button"
          className="p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-white/10 px-5 pb-6 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="display border-b border-white/10 py-4 text-3xl"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
