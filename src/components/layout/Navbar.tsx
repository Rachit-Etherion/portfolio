"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, FileText, FolderGit2, House, Mail, Moon, Sparkles, Sun, type LucideIcon } from "lucide-react";
import { profile } from "@/content/site";

type Item = { id: string; label: string; icon: LucideIcon };

const sections: Item[] = [
  { id: "top", label: "Home", icon: House },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "now", label: "Now", icon: Sparkles },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "contact", label: "Contact", icon: Mail },
];

const knobSpring = { type: "spring", stiffness: 420, damping: 34, mass: 0.8 } as const;

/** Label that appears under an icon on hover or keyboard focus. */
function Tip({ children }: { children: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-full mt-2.5 -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded-md border bg-background px-2 py-1 text-xs text-muted-foreground opacity-0 shadow-sm transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  );
}

const itemClass =
  "group relative grid size-10 place-items-center rounded-full text-muted-foreground transition-colors duration-200 hover:text-foreground sm:size-11";

function ThemeToggle() {
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const apply = () => {
      const next = !root.classList.contains("dark");
      root.classList.toggle("dark", next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {}
    };

    // The new theme spreads out in a circle from the button. Browsers without
    // view transitions, or visitors who prefer less motion, get an instant switch.
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  return (
    <button type="button" onClick={toggle} aria-label="Toggle dark theme" className={itemClass}>
      {/* Both icons are rendered; CSS swaps them with a turn, so the first paint always matches the theme. */}
      <Sun className="absolute size-[19px] rotate-0 scale-100 opacity-100 transition-all duration-500 dark:-rotate-90 dark:scale-50 dark:opacity-0" />
      <Moon className="absolute size-[18px] rotate-90 scale-50 opacity-0 transition-all duration-500 dark:rotate-0 dark:scale-100 dark:opacity-100" />
      <Tip>Theme</Tip>
    </button>
  );
}

export default function Navbar() {
  const [active, setActive] = useState("top");
  const reduceMotion = useReducedMotion();
  // While a click-triggered smooth scroll runs, ignore the scroll spy so the
  // knob goes straight to the clicked item instead of visiting each section on the way.
  const lockUntil = useRef(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntil.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    // The first and last sections can be too short to reach the observer's band,
    // so the very top and very bottom of the page pick them directly.
    const onScroll = () => {
      if (Date.now() < lockUntil.current) return;
      const doc = document.documentElement;
      if (window.scrollY < 40) setActive("top");
      else if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) setActive("contact");
    };
    const unlock = () => {
      lockUntil.current = 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", unlock);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", unlock);
    };
  }, []);

  const go = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setActive(id);
    lockUntil.current = Date.now() + 1200;
    if (id === "top") window.scrollTo({ top: 0 });
    else el.scrollIntoView();
    history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 sm:pt-5">
      <nav aria-label="Sections" className="glass-dock pointer-events-auto rounded-full p-1">
        <ul className="flex items-center">
          {sections.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <li key={id} className="relative">
                {isActive && (
                  <motion.span
                    layoutId="dock-knob"
                    aria-hidden
                    className="dock-knob absolute inset-0 rounded-full"
                    transition={reduceMotion ? { duration: 0 } : knobSpring}
                  />
                )}
                <a
                  href={`#${id}`}
                  onClick={(e) => go(e, id)}
                  aria-label={label}
                  aria-current={isActive ? "location" : undefined}
                  className={`${itemClass} ${isActive ? "text-foreground" : ""}`}
                >
                  <Icon className="relative size-[19px]" strokeWidth={isActive ? 2 : 1.75} />
                  <Tip>{label}</Tip>
                </a>
              </li>
            );
          })}

          <li aria-hidden className="mx-1.5 h-5 w-px bg-foreground/15" />

          <li>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume (PDF)"
              className={itemClass}
            >
              <FileText className="size-[19px]" strokeWidth={1.75} />
              <Tip>Resume</Tip>
            </a>
          </li>
          <li>
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
