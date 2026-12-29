"use client";

import { useEffect, useRef } from "react";

/** Drifting nodes that wire themselves together and reach for the pointer. */
export function NeuralField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -999, y: -999 };
    let dots: { x: number; y: number; vx: number; vy: number }[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(80, Math.round((width * height) / 16000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
      draw();
    };

    const line = (ax: number, ay: number, bx: number, by: number, reach: number, color: string) => {
      const d = Math.hypot(ax - bx, ay - by);
      if (d > reach) return;
      ctx.strokeStyle = `rgba(${color}, ${(1 - d / reach) * 0.5})`;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      dots.forEach((a, i) => {
        for (const b of dots.slice(i + 1)) line(a.x, a.y, b.x, b.y, 120, "255,255,255");
        line(a.x, a.y, pointer.x, pointer.y, 190, "232,96,58");
        ctx.fillStyle = i % 5 ? "rgba(255,255,255,0.35)" : "#e8603a";
        ctx.fillRect(a.x - 1.5, a.y - 1.5, 3, 3);
      });
    };

    const tick = () => {
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > width) d.vx *= -1;
        if (d.y < 0 || d.y > height) d.vy *= -1;
      }
      draw();
      if (visible) frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };

    // Stop drawing while the hero is off screen
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      visible = entry.isIntersecting;
      if (visible && !still) frame = requestAnimationFrame(tick);
    });

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full opacity-60" />;
}
