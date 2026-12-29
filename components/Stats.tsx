"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { stats } from "@/lib/data";

function Count({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  // The real number is in the HTML; counting up is only decoration
  useEffect(() => {
    const el = ref.current;
    if (!seen || !el || reduce) return;
    const run = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => (el.textContent = `${Math.round(v)}${suffix}`),
    });
    return () => run.stop();
  }, [seen, value, suffix, reduce]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <dl className="grid grid-cols-2 bg-flame text-white md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse border-white/20 px-5 py-8 text-center odd:border-r md:border-r md:py-10 md:last:border-r-0">
          <dt className="mt-2 text-xs font-semibold uppercase tracking-wide">{s.label}</dt>
          <dd className="display text-6xl tabular-nums md:text-8xl">
            <Count value={s.value} suffix={s.suffix} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
