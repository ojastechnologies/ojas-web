import type { Metadata } from "next";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/mainLayout/footer";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us — .NET Microsoft Teams, Multi-Platform, Web Design & Agentic AI",
  description:
    "Discover Ojas Technologies in Kathmandu, Nepal — senior .NET (dotnet), Blazor, .NET MAUI & Azure specialists, custom website design & React/Next.js teams, creators of easyShram, and engineers of AI assistants, RAG pipelines & agentic workflows.",
  alternates: {
    canonical: "https://ojastech.io/about",
  },
  keywords: [
    "software company Kathmandu",
    "best .NET development Nepal",
    "dotnet Microsoft technology team",
    "best website design team Nepal",
    "multi-platform app developers Nepal",
    "AI assistants and RAG engineering",
    "agentic AI company Nepal",
    "Blazor and .NET MAUI developers",
    "offshore software development Nepal",
    "Azure cloud consultants",
  ],
  openGraph: {
    title: "About Us | Ojas Technologies — .NET, Web Design, Multi-Platform & AI Studio",
    description:
      "Senior .NET (dotnet) & Microsoft ecosystem teams, multi-platform mobile/desktop apps, website design in Nepal, easyShram SaaS, and RAG & agentic AI engineering since 2020.",
    url: "https://ojastech.io/about",
    siteName: "Ojas Technologies",
    type: "website",
    images: [{ url: "/img/og-ojas.png", width: 1200, height: 630, alt: "About Ojas Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Ojas Technologies",
    description:
      "Kathmandu's .NET (dotnet) & Microsoft engineering studio, website design team, multi-platform app builder, and RAG & agentic AI partner.",
    images: ["/img/og-ojas.png"],
  },
};

export default function AboutPage() {
  return (
    <>
      <main className="min-h-screen bg-pearl text-ink-950">
        <Navbar />
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}
