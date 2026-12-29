import { processSteps } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Process() {
  return (
    <section id="process" className="bg-ink py-24 text-white md:py-32">
      <h2 className="display bg-linear-to-b from-white via-white/45 to-white/5 bg-clip-text px-5 text-center text-[clamp(4rem,14vw,11rem)] text-transparent">
        Working
        <br />
        process
      </h2>

      <ol className="relative mx-auto mt-16 max-w-6xl px-5">
        <span aria-hidden className="absolute inset-y-0 left-5 w-px bg-flame md:left-1/2" />
        {processSteps.map((s, i) => (
          <li
            key={s.title}
            className={cn("py-10 pl-8 md:w-1/2 md:pl-0 md:pr-16", i % 2 && "md:ml-auto md:pl-16 md:pr-0")}
          >
            <Reveal>
              <p className="text-sm font-semibold text-flame">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-4 text-4xl md:text-5xl">{s.title}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
