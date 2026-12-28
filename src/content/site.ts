// All copy for the site lives here. Edit this file to change text; the components only lay it out.

export const profile = {
  name: "Rachit Singh",
  role: "Senior Software Engineer at Bloomberg",
  headline: "Senior backend engineer at Bloomberg, moving into AI engineering.",
  intro:
    "I've spent five years building distributed systems in Python and Node.js, most recently the services behind risk and Value at Risk reporting for 500+ institutional clients. Now I'm taking that work into AI: the retrieval, evaluation and serving layers that make language models dependable in production.",
  location: "India (South Asia)",
  email: "rachitthakur01@gmail.com",
  resume: "/Resume.pdf",
  github: "https://github.com/Rachit-Etherion",
  linkedin: "https://www.linkedin.com/in/etherion/",
};

// Career rendered as trace spans in the hero. `end: null` means the span is still open.
export type Span = {
  label: string;
  detail: string;
  start: number; // decimal year, e.g. 2021.42 = June 2021
  end: number | null;
  kind: "past" | "current" | "next";
};

export const careerTrace: Span[] = [
  { label: "B.Tech, Computer Science", detail: "AKTU, Lucknow", start: 2017.5, end: 2021.42, kind: "past" },
  { label: "FactSet", detail: "Software Engineer III", start: 2021.42, end: 2026.25, kind: "past" },
  { label: "Bloomberg", detail: "Senior Software Engineer", start: 2026.25, end: null, kind: "current" },
  { label: "AI engineering", detail: "In progress", start: 2026.5, end: null, kind: "next" },
];

export const experience = [
  {
    company: "Bloomberg",
    role: "Senior Software Engineer",
    location: "Pune",
    period: "Apr 2026 to present",
    website: "https://www.bloomberg.com",
    summary:
      "Backend for a portfolio analytics and report platform that computes risk and Value at Risk for 500+ institutional clients and generates 10K+ client reports a day.",
    highlights: [
      "Built Python microservices that fetch templates, portfolios, positions and pricing from 6+ internal services in parallel, cutting calculation prep time by 40%.",
      "Built the entitlement service that decides who can see which report data. Four teams reuse it, and it answers 1M+ access checks a day.",
      "Reduced p95 API latency by 25% across Python and TypeScript services, and resolved 30+ production issues within SLA.",
      "Designed calculation payloads in JSON, CSV and internal formats with schema validation and portfolio reconstruction, reducing failed runs by 30%.",
      "Process position-level results for portfolios of 50K+ positions and map them back to individual securities for portfolio and trading teams.",
    ],
    stack: ["Python", "TypeScript", "Microservices", "REST APIs", "SQL"],
  },
  {
    company: "FactSet",
    role: "Software Engineer III",
    location: "Hyderabad",
    period: "Jun 2021 to Apr 2026",
    website: "https://www.factset.com",
    summary:
      "Performance and reliability work on a SaaS platform with 8M+ users, from API tuning to ETL pipelines to on-call.",
    highlights: [
      "Improved backend performance by 25% by optimizing Node.js APIs and Python data workflows.",
      "Defined SLOs and alerting that held 99.9% availability and reduced downtime incidents by 20%.",
      "Resolved 150+ production issues through root-cause analysis, cutting resolution time by 60% and removing 40% of recurring incidents.",
      "Built and optimized ingestion and ETL pipelines in TCL, SQL and Python, improving processing efficiency by 36% and cutting error rates by 55%.",
      "Added Redis caching, pagination and async processing to Node.js and Python services, reducing response time under peak load by 35%.",
      "Mentored 3 junior engineers and reviewed 200+ pull requests.",
    ],
    stack: ["Node.js", "Python", "SQL", "Redis", "TCL", "Grafana", "Splunk"],
  },
];

export const projects = [
  {
    name: "DigiPay",
    description: "Payment wallet with peer-to-peer transfers, balances and transaction history.",
    stack: ["TypeScript", "Node.js", "PostgreSQL"],
    href: "https://github.com/Rachit-Etherion/DigiPay",
  },
  {
    name: "draw_app",
    description: "Collaborative drawing canvas with real-time updates over WebSockets.",
    stack: ["TypeScript", "Canvas API", "WebSocket"],
    href: "https://github.com/Rachit-Etherion/draw_app",
  },
  {
    name: "SecondBrain",
    description: "Personal knowledge base for organizing notes and ideas.",
    stack: ["TypeScript", "React"],
    href: "https://github.com/Rachit-Etherion/SecondBrain",
  },
];

// The AI pivot. Edit these to match what you are actually learning and building.
export const now = {
  intro:
    "Running model-backed systems in production is mostly a backend problem: latency, cost, failure handling and knowing when output is wrong. That's where I'm focusing.",
  items: [
    { title: "LLM applications", text: "Retrieval, tool calling and structured output, built as services with the same testing and observability as any other." },
    { title: "Evaluation", text: "Measuring output quality with test sets and regression checks before a prompt or model change ships." },
    { title: "Serving and cost", text: "Caching, batching and tracing for model calls, so latency and spend show up on a dashboard." },
  ],
};

export const skills = [
  { group: "Languages", items: "Python, TypeScript, JavaScript, SQL, TCL, Shell" },
  { group: "Backend", items: "Microservices, REST API design, Kafka, OAuth2, JWT, system design" },
  { group: "Frameworks", items: "FastAPI, Django, Node.js, Express" },
  { group: "Data", items: "PostgreSQL, MySQL, MongoDB, Redis, ETL pipelines" },
  { group: "Infrastructure", items: "AWS, Docker, GitHub Actions, CI/CD, Linux" },
  { group: "Operations", items: "Grafana, Splunk, SLOs and alerting, performance tuning" },
];
