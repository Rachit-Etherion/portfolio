"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import Section from "@/components/layout/Section";
import { profile } from "@/content/site";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the address is still visible to select by hand.
    }
  };

  return (
    <Section id="contact" title="Contact">
      <p className="text-lg">
        I&apos;m open to AI and backend engineering roles, and happy to talk about distributed systems or LLM
        infrastructure. Email is the fastest way to reach me.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="link break-all text-2xl font-semibold tracking-[-0.01em] sm:text-3xl"
        >
          {profile.email}
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>

      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">
            GitHub
          </a>
        </li>
        <li>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="link">
            Resume (PDF)
          </a>
        </li>
      </ul>
    </Section>
  );
}
