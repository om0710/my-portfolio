"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { personalInfo } from "@/lib/data";
import { Magnetic } from "./Magnetic";
import { NeuralField } from "./NeuralField";

const trace = ["route(query)", "retrieve(docs)", "call_tool()", "answer()"];
const headline = ["Agents", "that", "retrieve,", "reason", "and", "act"];
const name = "Om Bansal";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Layers move at different speeds while the hero scrolls away
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const textFade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);
  const figureY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 110]);
  const nameX = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-9%"]);

  // ...and lean toward the mouse, the disc further than the portrait
  const pointer = useMotionValue(0);
  const lean = useSpring(pointer, { stiffness: 60, damping: 18 });
  const discX = useTransform(lean, [-0.5, 0.5], [34, -34]);
  const figureX = useTransform(lean, [-0.5, 0.5], [-12, 12]);

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={(e) => {
        if (!reduce && e.pointerType === "mouse") pointer.set(e.clientX / window.innerWidth - 0.5);
      }}
      className="relative flex min-h-[max(100svh,600px)] flex-col overflow-hidden bg-ink text-white md:h-svh"
    >
      <NeuralField />

      <motion.div style={{ y: textY, opacity: textFade }} className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-24 md:pt-36 short:pt-20">
        <p className="intro-rise mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide" style={delay(0.1)}>
          <span className="size-2 bg-flame" />
          AI/ML &amp; Generative AI engineer
        </p>
        <h1 className="display max-w-xl text-[clamp(2.5rem,min(6vw,10svh),5.25rem)]">
          {headline.map((word, i) => (
            <span key={word}>
              <span className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className={`intro-word inline-block ${i ? "text-white/25" : ""}`} style={delay(0.2 + i * 0.09)}>
                  {word}
                </span>
              </span>{" "}
            </span>
          ))}
        </h1>
        <p className="intro-rise mt-5 flex items-center gap-2 text-sm text-white/70" style={delay(0.8)}>
          <span className="relative flex size-2">
            <span className="absolute inset-0 rounded-full bg-emerald-400 motion-safe:animate-ping" />
            <span className="relative size-2 rounded-full bg-emerald-400" />
          </span>
          Open to remote Gen AI internships
        </p>
        <a
          href="#ask"
          className="intro-rise mt-6 inline-flex items-center gap-3 border border-flame px-5 py-3 text-xs font-bold uppercase transition-colors hover:bg-flame short:mt-3 short:py-2"
          style={delay(0.95)}
        >
          Ask my AI about me <span aria-hidden>↓</span>
        </a>
      </motion.div>

      {/* Portrait and disc */}
      <motion.div style={{ y: figureY }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] md:h-[74%]">
        <div className="absolute bottom-0 left-1/2 h-full -translate-x-1/2 md:left-[62%]">
          <motion.div style={{ x: discX }} className="absolute inset-x-0 top-0 h-[80%]">
            <div className="intro-pop absolute left-1/2 top-0 aspect-square h-full -translate-x-1/2" style={delay(0.15)}>
              <div className="size-full rounded-full bg-linear-to-br from-flame via-flame/50 to-transparent" />
              <div className="orbit absolute -inset-6 rounded-full border border-dashed border-flame/35">
                <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-flame" />
              </div>
            </div>
          </motion.div>
          <motion.div style={{ x: figureX }} className="relative h-full">
            <Image
              src="/om-portrait-blend.png"
              alt="Portrait of Om Bansal"
              width={1228}
              height={1176}
              preload
              sizes="(min-width: 768px) 700px, 440px"
              className="intro-rise h-full w-auto max-w-none"
              style={delay(0.35)}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Example agent run */}
      <div
        aria-hidden
        className="intro-rise absolute right-[max(1.25rem,calc(50%-36rem))] top-1/3 z-10 hidden w-48 font-mono text-xs lg:block"
        style={delay(1.1)}
      >
        <p className="mb-3 text-white/45">agent.graph</p>
        <ol className="space-y-1">
          {trace.map((t, i) => (
            <li key={t} className="trace-step border-l-2 border-transparent py-1 pl-3" style={delay(i * 1.5)}>
              {t}
            </li>
          ))}
        </ol>
      </div>

      {/* Giant name, sliced by the next section */}
      <div className="relative z-20 mt-auto">
        <motion.p
          aria-hidden
          style={{ x: nameX }}
          className="display pointer-events-none -mb-[0.13em] whitespace-nowrap text-center text-[min(21vw,34svh)] leading-[0.8]"
        >
          {name.split("").map((letter, i) => (
            <span key={i} className="intro-letter inline-block whitespace-pre" style={delay(0.45 + i * 0.05)}>
              {letter}
            </span>
          ))}
        </motion.p>
        <div className="intro-pop absolute bottom-[68%] left-[8%] sm:left-[18%] md:left-[40%]" style={delay(1)}>
          <Magnetic>
            <a
              href={personalInfo.socials.email}
              className="grid size-20 place-items-center rounded-full bg-flame text-center text-[11px] font-bold uppercase transition-transform hover:scale-110 md:size-28 md:text-xs"
            >
              Hire me now
            </a>
          </Magnetic>
        </div>
      </div>

      <span aria-hidden className="scroll-cue absolute bottom-4 right-5 z-30 hidden h-12 w-px bg-ink/60 md:block" />
    </section>
  );
}
