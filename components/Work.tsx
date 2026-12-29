import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";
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
              <Reveal className="grid gap-6 py-10 md:grid-cols-[1.1fr_1fr] md:gap-12">
                <div>
                  <h3 className="display text-4xl md:text-5xl">{p.title}</h3>
                  <p className="mt-4 text-xs font-medium text-mute">{p.tech.join(" / ")}</p>
                </div>
                <div>
                  <p className="mb-6 leading-relaxed text-mute">{p.description}</p>
                  <Links project={p} />
                </div>
                {p.image && (
                  <Image
                    src={p.image}
                    alt={`${p.title} sign-in screen`}
                    width={1600}
                    height={959}
                    sizes="(min-width: 1152px) 1112px, 100vw"
                    className="h-auto w-full md:col-span-2"
                  />
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
