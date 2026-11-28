"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react";

const experiences = [
  {
    company: "Bloomberg",
    role: "Senior Software Engineer",
    location: "Pune, India",
    period: "Apr 2026 – Present",
    current: true,
    website: "https://www.bloomberg.com",
    highlights: [
      "Own backend development for a portfolio analytics and report-generation platform powering risk and **Value at Risk (VaR)** calculations for **500+ institutional clients**, generating **10K+ client-facing reports daily**",
      "Built Python microservices that resolve templates, portfolios, positions, configurations, and pricing data from **6+ internal services in parallel**, cutting calculation-request preparation time by **40%**",
      "Designed calculation payloads across JSON, CSV, and internal formats with schema validation, portfolio reconstruction, and configuration overrides, reducing failed calculation runs by **30%**",
      "Process position-level calculation vectors for portfolios of **50K+ positions** and map results back to individual securities for portfolio management and trading teams",
      "Built a subscription- and permission-based **entitlement service** governing report data access, reused by **4+ internal teams** and handling **1M+ access checks per day**",
      "Drive production debugging and performance tuning across Python and TypeScript services, reducing **p95 API latency by 25%** and resolving **30+ production issues** within SLA",
    ],
    technologies: ["Python", "TypeScript", "Microservices", "Distributed Systems", "REST APIs", "SQL"],
  },
  {
    company: "FactSet",
    role: "Software Engineer III",
    location: "Hyderabad, India",
    period: "Jun 2021 – Apr 2026",
    current: false,
    website: "https://www.factset.com",
    highlights: [
      "Improved backend performance by **25%** for a SaaS platform serving **8M+ users** by optimizing Node.js APIs and Python-based data workflows",
      "Built and optimized data ingestion and ETL pipelines using TCL, SQL, and Python, improving processing efficiency by **36%** and reducing error rates by **55%**",
      "Resolved **150+ production issues** through root-cause analysis, cutting average resolution time by **60%** and eliminating **40% of recurring incidents**",
      "Defined SLA/SLO standards and alerting that sustained **99.9% platform availability** and reduced downtime incidents by **20%**",
      "Led cross-functional initiatives across planning, design reviews, and delivery; mentored **3 junior engineers** and reviewed **200+ pull requests**",
      "Developed backend modules in Node.js and Python with Redis caching, pagination, and async processing, reducing average API response time by **35%** under peak load",
    ],
    technologies: ["Node.js", "Python", "TCL", "SQL", "Redis", "ETL Pipelines", "Grafana", "Splunk"],
  },
];

export const Experience = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="experience" className="py-24">
        <div className="section-container" ref={ref}>
            <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
            >
            <span className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block">
                Career Journey
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Work Experience</h2>
            </motion.div>

            <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />

            {experiences.map((exp, index) => (
                <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pl-8 md:pl-14 pb-10 last:pb-0"
                >
                {/* Timeline dot */}
                <div
                    className={`absolute left-0 md:left-3 top-6 w-5 h-5 rounded-full border-4 border-background -translate-x-1/2 ${
                    exp.current ? "bg-primary glow-effect" : "bg-muted-foreground/50"
                    }`}
                />

                <div className="glass-card rounded-xl p-6 md:p-8 animated-border">
                    <div className="flex items-start justify-between mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                        {exp.current && (
                            <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
                            Current
                            </span>
                        )}
                        </div>
                        <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary font-medium flex items-center gap-1 hover:underline"
                        >
                        {exp.company}
                        <ExternalLink className="w-3 h-3" />
                        </a>
                    </div>
                    <Briefcase className="w-8 h-8 text-muted-foreground/30 shrink-0" />
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                    </span>
                    </div>

                    <ul className="grid gap-3 mb-6">
                    {exp.highlights.map((highlight, i) => {
                      const parts = highlight.split(/(\*\*.*?\*\*)/g);
                      return (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-2 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          <span>
                            {parts.map((part, index) => {
                              if (part.startsWith("**") && part.endsWith("**")) {
                                return (
                                  <strong key={index} className="text-foreground font-semibold">
                                    {part.slice(2, -2)}
                                  </strong>
                                );
                              }
                              return part;
                            })}
                          </span>
                        </li>
                      );
                    })}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                        <span key={tech} className="tech-badge text-xs">
                        {tech}
                        </span>
                    ))}
                    </div>
                </div>
                </motion.div>
            ))}
            </div>
        </div>
        </section>
    );
    };