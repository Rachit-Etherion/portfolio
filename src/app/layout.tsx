import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/app/providers";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const description =
  "Senior Software Engineer at Bloomberg building Python and Node.js microservices for portfolio analytics, risk & VaR reporting, and data entitlements. 5+ years building scalable backend and distributed systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rachitt.in"),
  title: "Rachit Singh | Senior Software Engineer | Backend & Distributed Systems",
  description,
  keywords: [
    "Rachit Singh",
    "Senior Software Engineer",
    "Bloomberg",
    "Backend Engineer",
    "Distributed Systems",
    "Microservices",
    "Python",
    "Node.js",
    "TypeScript",
    "FastAPI",
    "Kafka",
    "System Design",
    "AWS",
  ],
  authors: [{ name: "Rachit Singh", url: "https://rachitt.in" }],
  creator: "Rachit Singh",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Rachit Singh | Senior Software Engineer",
    description,
    url: "https://rachitt.in",
    siteName: "Rachit Singh",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rachit Singh | Senior Software Engineer",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0f141c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Providers>{children}</Providers>
        <SpeedInsights />
      </body>
    </html>
  );
}
