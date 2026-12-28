import type { ContributionDay, GitHubData } from "@/lib/github";

const LEVEL_COLORS = ["bg-muted", "bg-primary/25", "bg-primary/50", "bg-primary/75", "bg-primary"];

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

/** Last year's contribution calendar. Renders nothing if GitHub data couldn't be fetched. */
export const GitHubActivity = ({ data }: { data: GitHubData | null }) => {
  if (!data) return null;
  const weeks = toWeeks(data.contributions);

  return (
    <figure>
      <figcaption className="mb-4 text-[0.9375rem] text-muted-foreground">
        {data.totalContributions.toLocaleString("en-US")} GitHub contributions in the last year, across{" "}
        {data.publicRepos} public repositories.
      </figcaption>

      <div className="overflow-x-auto pb-2">
        <div
          className="flex w-max gap-[3px]"
          role="img"
          aria-label={`${data.totalContributions} GitHub contributions in the last year`}
        >
          {weeks.map((week, w) => (
            <div key={w} className="flex flex-col gap-[3px]">
              {week.map((day, d) =>
                day ? (
                  <div
                    key={day.date}
                    title={describe(day)}
                    className={`size-[10px] rounded-[2px] ${LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0]}`}
                  />
                ) : (
                  <div key={`pad-${d}`} className="size-[10px]" />
                )
              )}
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
};
