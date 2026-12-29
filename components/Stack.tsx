import { skillGroups } from "@/lib/data";
import { Reveal } from "./Reveal";

const ticker = ["LangGraph", "LangChain", "RAG", "AI Agents", "Tool Calling", "ChromaDB", "Groq", "Gemini"];
const tools = ["Python", "FastAPI", "Streamlit", "LangSmith", "Hugging Face", "SQLite", "C++", "Git"];

export function Stack() {
  return (
    <section id="stack" className="pb-24 md:pb-32">
      <div aria-hidden className="overflow-hidden bg-flame py-4 text-white">
        <div className="marquee flex w-max">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span key={i} className="display whitespace-nowrap px-6 text-3xl">
              {t} <span className="pl-10">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div aria-hidden className="overflow-hidden bg-ink py-3 text-white/35">
        <div className="marquee-reverse flex w-max">
          {[...tools, ...tools, ...tools, ...tools].map((t, i) => (
            <span key={i} className="display whitespace-nowrap px-6 text-2xl">
              {t} <span className="pl-10 text-flame">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-24 md:pt-32">
        <Reveal>
          <h2 className="display text-[clamp(3.5rem,10vw,8rem)]">The stack</h2>
        </Reveal>
        <dl className="mt-12 border-t border-black/15">
          {skillGroups.map((g) => (
            <Reveal key={g.category} className="grid gap-3 border-b border-black/15 py-7 md:grid-cols-[16rem_1fr]">
              <dt className="text-xs font-semibold uppercase text-mute">{g.category}</dt>
              <dd className="stagger flex flex-wrap gap-2">
                {g.skills.map((s, i) => (
                  <span
                    key={s.name}
                    style={{ "--i": i } as React.CSSProperties}
                    className="display border border-black/15 px-3 py-1.5 text-xl hover:-translate-y-1 hover:bg-flame hover:text-white md:text-2xl"
                  >
                    {s.name}
                  </span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
