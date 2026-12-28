import type { CSSProperties } from "react";
import Image from "next/image";
import { profile } from "@/content/site";
import CareerTrace from "./CareerTrace";

const step = (d: number) => ({ "--d": d }) as CSSProperties;

export default function Hero() {
  return (
    <section id="top" className="pb-16 pt-28 sm:pb-24 sm:pt-36">
      <div className="container-page">
        <div className="rise flex items-center gap-3" style={step(0)}>
          <Image
            src="/Profile_Pic.JPG"
            alt="Portrait of Rachit Singh"
            width={48}
            height={48}
            priority
            className="size-12 rounded-full object-cover"
          />
          <div className="leading-tight">
            <p className="font-medium">{profile.name}</p>
            <p className="text-[0.9375rem] text-muted-foreground">{profile.location}</p>
          </div>
        </div>

        <h1 style={step(1)} className="rise mt-10 max-w-[20ch] text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.025em] text-balance sm:text-[3.5rem] lg:text-[4rem]">
          {profile.headline}
        </h1>

        <p style={step(2)} className="rise mt-6 max-w-[36rem] text-lg text-muted-foreground">{profile.intro}</p>

        <div style={step(3)} className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md bg-foreground px-4 py-2.5 text-[0.9375rem] font-medium text-background transition-opacity hover:opacity-85"
          >
            Email me
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link text-[0.9375rem]">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link text-[0.9375rem]">
            LinkedIn
          </a>
        </div>

        <div className="mt-16 sm:mt-20">
          <CareerTrace />
        </div>
      </div>
    </section>
  );
}
