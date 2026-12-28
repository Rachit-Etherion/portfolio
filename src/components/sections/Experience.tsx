"use client";
import { useState } from "react";
import Section from "@/components/layout/Section";
import { experience } from "@/content/site";

const VISIBLE = 3;

function Role({ job }: { job: (typeof experience)[number] }) {
  const [open, setOpen] = useState(false);
  const hidden = job.highlights.length - VISIBLE;
  const listId = `${job.company.toLowerCase()}-highlights`;

  return (
    <article>
      <header className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="text-lg font-semibold">
          {job.role},{" "}
          <a href={job.website} target="_blank" rel="noopener noreferrer" className="link">
            {job.company}
          </a>
        </h3>
        <p className="shrink-0 text-[0.9375rem] text-muted-foreground tabular-nums">{job.period}</p>
      </header>

      <p className="mt-3">{job.summary}</p>

      <ul id={listId} className="mt-4 space-y-2.5 text-[0.9375rem] text-muted-foreground">
        {job.highlights.map((h, i) => (
          <li
            key={h}
            hidden={!open && i >= VISIBLE}
            className={`relative pl-4 ${i >= VISIBLE ? "expand-in" : ""}`}
            style={{ "--d": i - VISIBLE } as React.CSSProperties}
          >
            <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2 bg-muted-foreground/60" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="text-sm text-muted-foreground">{job.stack.join(", ")}</p>
        {hidden > 0 && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((o) => !o)}
            className="link text-sm text-foreground"
          >
            {open ? "Show less" : `Show ${hidden} more`}
          </button>
        )}
      </div>
    </article>
  );
}

export const Experience = () => (
  <Section id="experience" title="Experience">
    <div className="space-y-14">
      {experience.map((job) => (
        <Role key={job.company} job={job} />
      ))}
    </div>
  </Section>
);
