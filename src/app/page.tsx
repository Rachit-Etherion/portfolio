import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import AboutSection from "@/components/sections/About";
import ContactSection from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { GitHubActivity } from "@/components/sections/GithubActivities";
import Hero from "@/components/sections/Hero";
import { Project } from "@/components/sections/Project";
import Skill from "@/components/sections/Skill";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { getGitHubData } from "@/lib/github";

export default async function Home() {
  const githubData = await getGitHubData();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <Experience />
        <Skill />
        <Project />
        <GitHubActivity data={githubData} />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

