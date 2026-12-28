import { ArrowUpRight } from "lucide-react";
import Section from "@/components/layout/Section";
import { projects } from "@/content/site";
import type { GitHubData } from "@/lib/github";
import { GITHUB_USERNAME } from "@/lib/github";
import { GitHubActivity } from "./GithubActivities";

export const Project = ({ github }: { github: GitHubData | null }) => (
  <Section id="projects" title="Projects">
    <ul className="divide-y border-y">
      {projects.map((p) => (
        <li key={p.name}>
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:gap-x-8"
          >
            <span className="inline-flex items-center gap-1 font-semibold transition-colors group-hover:text-primary">
              {p.name}
              <ArrowUpRight
                aria-hidden
                className="size-4 -translate-x-1 translate-y-0.5 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
              />
            </span>
            <span className="row-start-3 text-sm text-muted-foreground sm:row-start-1 sm:col-start-2 sm:self-baseline">
              {p.stack.join(", ")}
            </span>
            <span className="text-[0.9375rem] text-muted-foreground">{p.description}</span>
          </a>
        </li>
      ))}
    </ul>

    <div className="mt-12">
      <GitHubActivity data={github} />
    </div>

    <p className="mt-6 text-[0.9375rem]">
      <a
        href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
        target="_blank"
        rel="noopener noreferrer"
        className="link"
      >
        All repositories on GitHub
      </a>
    </p>
  </Section>
);
