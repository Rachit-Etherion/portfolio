import "./globals.css";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Providers } from "@/app/providers";
import { SpeedInsights } from "@vercel/speed-insights/next";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const description =
  "Senior Software Engineer at Bloomberg moving into AI engineering. Five years building distributed systems in Python and Node.js, now focused on LLM applications, evaluation and serving.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rachitt.in"),
  title: "Rachit Singh | Software Engineer, Backend and AI",
  description,
  keywords: [
    "Rachit Singh",
    "AI Engineer",
    "Senior Software Engineer",
    "Bloomberg",
    "Backend Engineer",
    "Distributed Systems",
    "LLM",
    "Python",
    "Node.js",
    "TypeScript",
    "FastAPI",
  ],
  authors: [{ name: "Rachit Singh", url: "https://rachitt.in" }],
  creator: "Rachit Singh",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Rachit Singh | Software Engineer, Backend and AI",
    description,
    url: "https://rachitt.in",
    siteName: "Rachit Singh",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rachit Singh | Software Engineer, Backend and AI",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F7F9",
};

// Light is the default. Dark only applies after the visitor picks it with the toggle.
// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `(function(){try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
        <SpeedInsights />
      </body>
    </html>
  );
}
