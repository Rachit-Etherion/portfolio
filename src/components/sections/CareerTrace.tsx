import type { CSSProperties } from "react";
import { careerTrace, type Span } from "@/content/site";

// Time window drawn by the chart, in decimal years.
const FROM = 2016.6;
const TO = 2028;
const TICKS = [2017, 2019, 2021, 2023, 2025];

const pct = (year: number) => ((year - FROM) / (TO - FROM)) * 100;

function nowAsYear() {
  const d = new Date();
  return d.getUTCFullYear() + d.getUTCMonth() / 12;
}

function duration(span: Span, now: number) {
  const months = Math.round(((span.end ?? now) - span.start) * 12);
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (span.kind === "next") return "open";
  return [y && `${y}y`, m && `${m}mo`].filter(Boolean).join(" ") || "<1mo";
}

/**
 * The hero's one visual moment: career drawn as spans in a distributed trace.
 * Finished spans are solid, the current one is in the signal colour, and the
 * next one is dashed and runs past "now" because it hasn't closed yet.
 */
export default function CareerTrace() {
  const now = nowAsYear();

  return (
    <figure className="font-mono text-[0.8125rem] leading-none">
      <figcaption className="sr-only">
        Career timeline: B.Tech 2017 to 2021, FactSet 2021 to 2026, Bloomberg since April 2026, and AI engineering in
        progress.
      </figcaption>

      <div className="mb-3 flex items-baseline justify-between text-muted-foreground">
        <span>trace / career</span>
        <span>{careerTrace.length} spans</span>
      </div>

      <div className="rounded-lg border">
        {/* Axis */}
        <div className="grid grid-cols-1 border-b sm:grid-cols-[13rem_1fr_5.5rem]">
          <div className="hidden px-4 py-2.5 text-muted-foreground sm:block">span</div>
          <div className="relative mx-4 h-9 sm:mx-0 sm:mr-4">
            {TICKS.map((t) => (
              <span
                key={t}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-muted-foreground"
                style={{ left: `${pct(t)}%` }}
              >
                {t}
              </span>
            ))}
            <span
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-primary"
              style={{ left: `${pct(now)}%` }}
            >
              now
            </span>
          </div>
          <div className="hidden px-4 py-2.5 text-right text-muted-foreground sm:block">duration</div>
        </div>

        <ol>
          {careerTrace.map((span, i) => {
            const end = span.kind === "next" ? TO : (span.end ?? now);
            const left = pct(span.start);
            const width = pct(end) - left;
            const style = { "--i": i } as CSSProperties;

            return (
              <li
                key={span.label}
                className="grid grid-cols-1 gap-2 border-b px-4 py-3 last:border-b-0 sm:grid-cols-[13rem_1fr_5.5rem] sm:items-center sm:gap-0 sm:px-0 sm:py-0"
              >
                <div className="trace-label sm:px-4 sm:py-3" style={style}>
                  <div className={`leading-snug ${span.kind === "past" ? "text-foreground" : "text-primary"}`}>{span.label}</div>
                  <div className="mt-1.5 font-sans text-muted-foreground">{span.detail}</div>
                </div>

                <div className="relative h-6 sm:mr-4">
                  {/* faint guide lines at each tick */}
                  {TICKS.map((t) => (
                    <span
                      key={t}
                      aria-hidden
                      className="absolute inset-y-0 w-px sm:inset-y-[-0.75rem] bg-border/60"
                      style={{ left: `${pct(t)}%` }}
                    />
                  ))}
                  <span
                    aria-hidden
                    className="absolute inset-y-0 w-px sm:inset-y-[-0.75rem] bg-primary/50"
                    style={{ left: `${pct(now)}%` }}
                  />
                  <div
                    className={`trace-bar absolute top-1/2 h-2.5 -translate-y-1/2 rounded-[2px] ${
                      span.kind === "past"
                        ? "bg-foreground/80"
                        : span.kind === "current"
                          ? "bg-primary"
                          : "border border-dashed border-primary bg-primary/10"
                    }`}
                    style={{ ...style, left: `${left}%`, width: `${width}%` }}
                  />
                </div>

                <div
                  className={`trace-label hidden pr-4 text-right sm:block ${span.kind === "past" ? "text-muted-foreground" : "text-primary"}`}
                  style={style}
                >
                  {duration(span, now)}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

    </figure>
  );
}
