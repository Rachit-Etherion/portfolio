export const GITHUB_USERNAME = "Rachit-Etherion";

export type ContributionDay = { date: string; count: number; level: number };

export type GitHubData = {
  totalContributions: number;
  publicRepos: number;
  contributions: ContributionDay[];
};

const REVALIDATE_SECONDS = 60 * 60 * 6;

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error(`${url} responded ${res.status}`);
  return res.json() as Promise<T>;
}

/** Real GitHub stats + last-year contribution calendar. Returns null if either source is unavailable. */
export async function getGitHubData(): Promise<GitHubData | null> {
  try {
    const [calendar, user] = await Promise.all([
      fetchJson<{ total: { lastYear: number }; contributions: ContributionDay[] }>(
        `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`
      ),
      fetchJson<{ public_repos: number }>(
        `https://api.github.com/users/${GITHUB_USERNAME}`
      ),
    ]);

    return {
      totalContributions: calendar.total.lastYear,
      publicRepos: user.public_repos,
      contributions: calendar.contributions,
    };
  } catch (error) {
    console.error("Failed to load GitHub data", error);
    return null;
  }
}
