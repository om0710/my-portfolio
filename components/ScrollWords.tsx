"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const color = useTransform(progress, range, ["#d5d3d1", "#1e1e1e"]);
  return <motion.span style={{ color }} className="motion-reduce:!text-ink">{children} </motion.span>;
}

/** A statement whose words darken one by one as it scrolls into view. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.45"] });
  const words = text.split(" ");

  return (
    <h2 ref={ref} className={className}>
      <span className="mr-3 inline-block size-4 rounded-full border-[3px] border-flame align-middle" />
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </h2>
  );
}
