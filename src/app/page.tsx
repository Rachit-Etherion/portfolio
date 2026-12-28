import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ContactSection from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Now from "@/components/sections/Now";
import { Project } from "@/components/sections/Project";
import Skill from "@/components/sections/Skill";
import { getGitHubData } from "@/lib/github";

export default async function Home() {
  const githubData = await getGitHubData();

  return (
    <>
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Now />
        <Project github={githubData} />
        <Skill />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
