import Image from "next/image";
import { personalInfo } from "@/lib/data";

const trace = ["route(query)", "retrieve(docs)", "call_tool()", "answer()"];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[max(100svh,680px)] flex-col overflow-hidden bg-ink text-white md:h-svh"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-28 md:pt-36">
        <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide">
          <span className="size-2 bg-flame" />
          AI/ML &amp; Generative AI engineer
        </p>
        <h1 className="display max-w-xl text-[clamp(2.75rem,6vw,5.25rem)]">
          Agents <span className="text-white/25">that retrieve, reason and act</span>
        </h1>
        <p className="mt-5 flex items-center gap-2 text-sm text-white/70">
          <span className="size-2 rounded-full bg-emerald-400" />
          Open to internships
        </p>
      </div>

      {/* Portrait and disc */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[48%] -translate-x-1/2 md:left-[62%] md:h-[74%]">
        <div className="absolute left-1/2 top-0 aspect-square h-[80%] -translate-x-1/2 rounded-full bg-linear-to-br from-flame via-flame/50 to-transparent" />
        <Image
          src="/om-portrait.png"
          alt="Portrait of Om Bansal"
          width={1228}
          height={1176}
          preload
          sizes="(min-width: 768px) 700px, 440px"
          className="relative h-full w-auto max-w-none drop-shadow-2xl"
        />
      </div>

      {/* Example agent run */}
      <div
        aria-hidden
        className="absolute right-[max(1.25rem,calc(50%-36rem))] top-1/3 z-10 hidden w-48 font-mono text-xs lg:block"
      >
        <p className="mb-3 text-white/45">agent.graph</p>
        <ol className="space-y-1">
          {trace.map((t, i) => (
            <li
              key={t}
              className="trace-step border-l-2 border-transparent py-1 pl-3"
              style={{ animationDelay: `${i * 1.5}s` }}
            >
              {t}
            </li>
          ))}
        </ol>
      </div>

      {/* Giant name, sliced by the next section */}
      <div className="relative z-20 mt-auto">
        <p
          aria-hidden
          className="display pointer-events-none -mb-[0.13em] whitespace-nowrap text-center text-[21vw] leading-[0.8]"
        >
          Om Bansal
        </p>
        <a
          href={personalInfo.socials.email}
          className="absolute bottom-[68%] left-[18%] grid size-20 place-items-center rounded-full bg-flame text-center text-[11px] font-bold uppercase transition-transform hover:scale-110 md:left-[42%] md:size-28 md:text-xs"
        >
          Hire me now
        </a>
      </div>
    </section>
  );
}
