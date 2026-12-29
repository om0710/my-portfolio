import type { Project } from "@/lib/data";

/** Draws a project's pipeline: left to right on wide screens, top to bottom on phones. */
export function FlowGraph({ flow, label }: { flow: NonNullable<Project["flow"]>; label: string }) {
  return (
    <figure className="bg-ink p-5 text-white md:col-span-2 md:p-7" aria-label={`${label} pipeline`}>
      <div className="flex flex-col items-stretch md:flex-row md:items-center">
        {flow.steps.map((column, i) => (
          <div key={column.join()} className="contents">
            {i > 0 && <span aria-hidden className="wire" />}
            <ul className="flex gap-2 md:flex-col">
              {column.map((node) => (
                <li
                  key={node}
                  className="node flex flex-1 items-center justify-center border border-white/20 px-3 py-2.5 text-center font-mono text-[11px] md:text-xs"
                  style={{ animationDelay: `${i * 0.6}s` }}
                >
                  {node}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {flow.note && <figcaption className="mt-4 text-center font-mono text-[11px] text-flame">↺ {flow.note}</figcaption>}
    </figure>
  );
}
