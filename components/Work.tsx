import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { FlowGraph } from "./FlowGraph";
import { Reveal } from "./Reveal";

function Links({ project }: { project: Project }) {
  const links = [
    { label: "Live demo", href: project.demo },
    { label: "Code", href: project.github },
  ];
  return (
    <div className="flex gap-6 text-xs font-bold uppercase">
      {links.map(
        (l) =>
          l.href && (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${l.label}: ${project.title}`}
              className="flex items-center gap-1 border-b-2 border-flame pb-1 transition-colors hover:text-flame"
            >
              {l.label}
              <ArrowUpRight size={14} />
            </a>
          )
      )}
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="bg-[#f4f2f0] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="display text-[clamp(3.5rem,10vw,8rem)]">Selected work</h2>
        </Reveal>

        <ul className="mt-12 border-t border-black/15">
          {projects.map((p) => (
            <li key={p.title} className="border-b border-black/15">
              <Reveal className="group relative grid gap-6 py-10 md:grid-cols-[1.1fr_1fr] md:gap-12">
                <span
                  aria-hidden
                  className="absolute -top-px left-0 h-0.5 w-0 bg-flame transition-[width] duration-500 group-hover:w-full"
                />
                <div>
                  {p.flagship && (
                    <p className="mb-3 inline-block bg-flame px-3 py-1 text-xs font-bold uppercase text-white">
                      Flagship project
                    </p>
                  )}
                  <h3 className="display text-4xl transition-[translate,color] duration-300 group-hover:translate-x-3 group-hover:text-flame md:text-5xl">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-xs font-medium text-mute">{p.tech.join(" / ")}</p>
                </div>
                <div>
                  <p className="mb-6 leading-relaxed text-mute">{p.description}</p>
                  <Links project={p} />
                </div>
                {p.flow && <FlowGraph flow={p.flow} label={p.title} />}
                {p.image && (
                  <div className="overflow-hidden md:col-span-2">
                    <Image
                      src={p.image}
                      alt={p.imageAlt ?? p.title}
                      width={p.imageSize?.[0] ?? 1600}
                      height={p.imageSize?.[1] ?? 959}
                      sizes="(min-width: 1152px) 1112px, 100vw"
                      className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
