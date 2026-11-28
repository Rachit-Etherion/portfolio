"use client";
import { motion, useInView } from "framer-motion";
import { useMemo, useRef } from "react";
import { Github, GitCommit, GitFork } from "lucide-react";
import type { ContributionDay, GitHubData } from "@/lib/github";
import { GITHUB_USERNAME } from "@/lib/github";

const LEVEL_COLORS = [
  "bg-secondary",
  "bg-primary/25",
  "bg-primary/50",
  "bg-primary/75",
  "bg-primary",
];

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** Group days into Sunday-first week columns, padding the first week so rows line up with weekdays. */
function toWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];
  const padding = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells: (ContributionDay | null)[] = [...Array(padding).fill(null), ...days];
  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function describe(day: ContributionDay) {
  const date = dateFormatter.format(new Date(`${day.date}T00:00:00Z`));
  if (day.count === 0) return `No contributions on ${date}`;
  return `${day.count} contribution${day.count === 1 ? "" : "s"} on ${date}`;
}

export const GitHubActivity = ({ data }: { data: GitHubData | null }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const weeks = useMemo(() => toWeeks(data?.contributions ?? []), [data]);

  const stats = data
    ? [
        { icon: GitCommit, label: "Contributions (last year)", value: data.totalContributions.toLocaleString("en-US") },
        { icon: GitFork, label: "Public Repositories", value: String(data.publicRepos) },
      ]
    : [];

  return (
    <section id="github" className="py-24 bg-secondary/30">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block">
            Coding Activity
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">GitHub Contributions</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-xl p-6 lg:p-8"
        >
          {data && (
            <>
              <div className="flex flex-wrap justify-center gap-8 sm:gap-12 mb-8 text-foreground">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <stat.icon className="w-5 h-5 text-primary" />
                      <span className="text-2xl font-bold">{stat.value}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="overflow-x-auto pb-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="flex gap-[3px] min-w-max mx-auto w-fit"
                  role="img"
                  aria-label={`${data.totalContributions} GitHub contributions in the last year`}
                >
                  {weeks.map((week, weekIndex) => (
                    <div key={weekIndex} className="flex flex-col gap-[3px]">
                      {week.map((day, dayIndex) =>
                        day ? (
                          <div
                            key={day.date}
                            title={describe(day)}
                            className={`w-[11px] h-[11px] rounded-[2px] ${
                              LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0]
                            } hover:ring-2 hover:ring-primary/50`}
                          />
                        ) : (
                          <div key={`pad-${dayIndex}`} className="w-[11px] h-[11px]" />
                        )
                      )}
                    </div>
                  ))}
                </motion.div>
              </div>

              <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
                <span>Less</span>
                {LEVEL_COLORS.map((color) => (
                  <div key={color} className={`w-[11px] h-[11px] rounded-[2px] ${color}`} />
                ))}
                <span>More</span>
              </div>
            </>
          )}

          {!data && (
            <p className="text-center text-muted-foreground">
              See my open-source work and side projects on GitHub.
            </p>
          )}

          <div className="text-center mt-8 text-foreground">
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-secondary hover:bg-accent rounded-lg transition-colors"
            >
              <Github className="w-5 h-5" />
              <span className="font-medium">View GitHub Profile</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
