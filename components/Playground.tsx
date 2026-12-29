"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { search } from "@/lib/retrieval";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const questions = [
  "Is Om open to internships?",
  "What is his best project?",
  "How does he stop hallucinations?",
  "Can he build multi-agent systems?",
];
const nodes = ["tokenize", "BM25 retrieve", "rank", "answer"];
const fallback = "I don't have that in my notes. Ask Om directly at ombansal221@gmail.com.";

export function Playground() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ReturnType<typeof search>>([]);
  const [step, setStep] = useState(-1);
  const [typed, setTyped] = useState("");
  const timers = useRef<number[]>([]);

  const answer = results[0]?.chunk.text ?? fallback;
  const done = step >= nodes.length - 1;

  const stop = () => {
    timers.current.forEach((t) => {
      clearTimeout(t);
      clearInterval(t);
    });
    timers.current = [];
  };

  useEffect(() => stop, []);

  const ask = (q: string) => {
    if (!q.trim()) return;
    stop();
    const found = search(q);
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

  return (
    <section id="ask" className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
      <div aria-hidden className="blueprint absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="display text-[clamp(3.25rem,10vw,8rem)]">
            Don&apos;t read. <span className="text-flame">Ask.</span>
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-white/60">
            A small retrieval pipeline over my resume, running in your browser. You can see what it
            retrieved and how it scored, and it says so when it doesn&apos;t know.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div className="flex min-w-0 flex-col border border-white/10 bg-black/30 p-5 md:p-7">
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
                  {done && results[0] && typed.length >= answer.length && (
                    <p className="mt-4 font-mono text-xs text-flame">source: {results[0].chunk.source}</p>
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

          <div className="min-w-0 border border-white/10 bg-black/30 p-5 font-mono text-xs md:p-7">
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

            <p className="mb-3 mt-8 text-white/45">retrieved chunks</p>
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
