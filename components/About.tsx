import { ArrowRight } from "lucide-react";
import { education, leadership, personalInfo } from "@/lib/data";
import { Reveal } from "./Reveal";

const rows = [
  { place: education[0].institution, role: "B.Tech CSE, AI & ML", note: education[0].duration },
  ...leadership.map((l) => ({
    place: l.organization.replace(", Bennett University", ""),
    role: l.role,
    note: "Bennett",
  })),
  { place: education[1].institution, role: "Class XII 80%, Class X 90.6%", note: "School" },
];

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-7 inline-block border border-black/10 px-3 py-1 text-[11px] font-semibold uppercase">
      {children}
    </h3>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="display max-w-4xl text-[clamp(2.25rem,5.5vw,4.5rem)] text-ghost">
            <span className="mr-3 inline-block size-4 rounded-full border-[3px] border-flame align-middle" />
            <span className="text-ink">Building</span> LLM agents, RAG pipelines and multi-agent
            workflows that ship as working applications.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 md:grid-cols-2">
          <Reveal>
            <Tag>Why work with me</Tag>
            <p className="display text-3xl normal-case leading-tight">
              I take an idea from a prompt to a deployed app, and I design the interface too.
            </p>
            <p className="mt-6 leading-relaxed text-mute">{personalInfo.bio}</p>
            <a
              href={personalInfo.resume}
              download
              className="group mt-8 inline-flex items-center border border-black/10 text-xs font-semibold uppercase"
            >
              <span className="px-6">Download CV</span>
              <span className="bg-flame p-3 text-white">
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          </Reveal>

          <Reveal>
            <Tag>Experience &amp; education</Tag>
            <ul>
              {rows.map((r) => (
                <li
                  key={r.place}
                  className="grid grid-cols-[1fr_auto] gap-x-4 border-b border-black/10 py-4 text-sm sm:grid-cols-[10rem_1fr_auto]"
                >
                  <span className="text-mute">{r.place}</span>
                  <span className="order-last font-medium sm:order-none">{r.role}</span>
                  <span className="text-right text-mute">{r.note}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
