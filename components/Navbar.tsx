"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "Ask AI", href: "#ask" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    // Whichever section crosses the middle of the screen is the active one
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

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
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "true" : undefined}
              className="relative py-2 transition-colors hover:text-flame aria-[current]:text-flame"
            >
              {l.label}
              {active === l.href && (
                <motion.span layoutId="nav-line" className="absolute inset-x-0 bottom-0 h-0.5 bg-flame" />
              )}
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

      <motion.span
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-flame"
      />

      {open && (
        <nav className="flex max-h-[calc(100svh-4.5rem)] flex-col overflow-y-auto border-t border-white/10 px-5 pb-6 md:hidden">
          {links.map((l, i) => (
            <a
              style={{ animationDelay: `${i * 0.06}s` }}
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="intro-rise display border-b border-white/10 py-4 text-3xl"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
