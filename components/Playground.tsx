"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { chunks, search, tokenize } from "@/lib/retrieval";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const questions = [
  "Is Om open to internships?",
  "What is his best project?",
  "How does he stop hallucinations?",
  "Can he build multi-agent systems?",
  "What is his tech stack?",
  "Why should we hire him?",
];
const nodes = ["tokenize", "BM25 retrieve", "rank", "answer"];
/** Marks the words of a chunk that matched the question. */
function Highlight({ text, terms }: { text: string; terms: string[] }) {
  return text.split(/([A-Za-z0-9+]+)/).map((part, i) =>
    i % 2 && terms.includes(tokenize(part)[0]) ? (
      <mark key={i} className="bg-flame/25 text-white">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

/** Lets the panel's glow follow the mouse. */
function spotlight(e: React.PointerEvent<HTMLDivElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

const fallback = "I don't have that in my notes. Ask Om directly at ombansal221@gmail.com.";

export function Playground() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ReturnType<typeof search>>([]);
  const [step, setStep] = useState(-1);
  const [typed, setTyped] = useState("");
  const [took, setTook] = useState(0);
  const timers = useRef<number[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const asked = useRef(false);

  const answer = results[0]?.chunk.text ?? fallback;
  const done = step >= nodes.length - 1;

  const stop = () => {
    timers.current.forEach((t) => {
      clearTimeout(t);
      clearInterval(t);
    });
    timers.current = [];
  };

  const ask = (q: string) => {
    if (!q.trim()) return;
    stop();
    asked.current = true;
    const start = performance.now();
    const found = search(q);
    setTook(performance.now() - start);
    const text = found[0]?.chunk.text ?? fallback;
    setQuery(q);
    setResults(found);
    setTyped("");
    setStep(0);

    // Walk the pipeline, then type the answer out
    const pace = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 380;
    for (let i = 1; i < nodes.length; i++) {
      timers.current.push(window.setTimeout(() => setStep(i), i * pace));
    }
    timers.current.push(
      window.setTimeout(() => {
        if (!pace) return setTyped(text);
        let n = 0;
        const typing = window.setInterval(() => {
          n += 3;
          setTyped(text.slice(0, n));
          if (n >= text.length) clearInterval(typing);
        }, 20);
        timers.current.push(typing);
      }, (nodes.length - 1) * pace)
    );
  };

  // Show the pipeline working once, unprompted, when the panel first appears
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (!asked.current) ask(questions[0]);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      stop();
    };
    // Runs once: ask only uses state setters and refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finished = done && typed.length >= answer.length;
  const terms = tokenize(query);
  const action = results[0]?.chunk.action;

  return (
    <section id="ask" className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
      <div aria-hidden className="blueprint absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="display text-[clamp(3.25rem,10vw,8rem)]">
            Don&apos;t read. <span className="text-flame">Ask.</span>
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-white/60">
            Ask anything about my work. A retrieval pipeline searches my resume right in your browser
            and shows every match with its score.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div
            ref={panel}
            onPointerMove={spotlight}
            className="spotlight flex min-w-0 flex-col border border-white/10 bg-black/30 p-5 md:p-7"
          >
            <p className="mb-5 flex items-center gap-2 font-mono text-xs text-white/45">
              <span className="size-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
              ask-om · runs in your browser
            </p>
            <div className="flex flex-wrap gap-2">
              {questions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="cursor-pointer border border-white/15 px-3 py-2 text-left text-xs transition-colors hover:border-flame hover:bg-flame"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="min-h-52 flex-1 py-7" aria-live="polite">
              {query ? (
                <>
                  <p className="font-mono text-xs text-white/45">&gt; {query}</p>
                  <p className="mt-4 text-lg leading-relaxed md:text-xl">
                    {typed}
                    {done && typed.length < answer.length && <span className="caret" />}
                  </p>
                  {finished && results[0] && (
                    <div className="intro-rise mt-5 flex flex-wrap items-center gap-4">
                      {action && (
                        <a
                          href={action.href}
                          target={action.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="bg-flame px-4 py-2.5 text-xs font-bold uppercase transition-transform hover:-translate-y-0.5"
                        >
                          {action.label} →
                        </a>
                      )}
                      <span className="font-mono text-xs text-flame">source: {results[0].chunk.source}</span>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-lg text-white/40">Pick a question, or type your own.</p>
              )}
            </div>

            <form
              className="flex border border-white/15 focus-within:border-flame"
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
                setInput("");
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="Ask about Om"
                placeholder="Ask about skills, projects, availability…"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base outline-none placeholder:text-white/30"
              />
              <button type="submit" aria-label="Ask" className="cursor-pointer bg-flame px-4">
                <ArrowUp size={18} />
              </button>
            </form>
          </div>

          <div
            onPointerMove={spotlight}
            className="spotlight min-w-0 border border-white/10 bg-black/30 p-5 font-mono text-xs md:p-7"
          >
            <p className="mb-4 text-white/45">pipeline</p>
            <ol className="flex flex-wrap gap-2">
              {nodes.map((n, i) => (
                <li
                  key={n}
                  className={cn(
                    "border px-3 py-2 transition-colors duration-300",
                    step >= i ? "border-flame bg-flame/15 text-white" : "border-white/10 text-white/35"
                  )}
                >
                  {n}
                </li>
              ))}
            </ol>

            {terms.length > 0 && (
              <p className="mt-4 flex flex-wrap gap-1.5">
                {terms.map((t, i) => (
                  <span key={`${query}-${i}`} className="intro-rise bg-white/10 px-2 py-1" style={{ animationDelay: `${i * 60}ms` }}>
                    {t}
                  </span>
                ))}
              </p>
            )}

            <p className="mb-3 mt-8 flex justify-between gap-3 text-white/45">
              <span>retrieved chunks</span>
              {step >= 2 && (
                <span>
                  {chunks.length} docs · {took < 1 ? "<1" : took.toFixed(0)} ms
                </span>
              )}
            </p>
            {step >= 2 && results.length > 0 ? (
              <ul className="space-y-4">
                {results.map((r) => (
                  <li key={r.chunk.source}>
                    <div className="flex justify-between gap-3">
                      <span>{r.chunk.source}</span>
                      <span className="text-flame">{r.score.toFixed(2)}</span>
                    </div>
                    <span
                      className="grow-bar mt-1.5 block h-1 bg-flame"
                      style={{ width: `${(r.score / results[0].score) * 100}%` }}
                    />
                    <p className="mt-2 line-clamp-2 leading-relaxed text-white/45">
                      <Highlight text={r.chunk.text} terms={terms} />
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-white/30">{step >= 2 ? "no match above zero" : "waiting for a query"}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
