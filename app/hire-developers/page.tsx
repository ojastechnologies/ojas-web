import type { Metadata } from "next";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/mainLayout/footer";
import { HireContent } from "./HireContent";

export const metadata: Metadata = {
  title: "Hire .NET, React & AI Developers in Nepal",
  description:
    "Hire dedicated .NET, Blazor, .NET MAUI, React and AI developers from Kathmandu, Nepal. Engineers join your team, tools and working hours.",
  alternates: {
    canonical: "https://ojastech.io/hire-developers",
  },
  keywords: [
    "hire .NET developers",
    "hire dotnet developers",
    "best Microsoft .NET team",
    "hire Blazor developers",
    "hire .NET MAUI multi-platform developers",
    "hire React Native developers",
    "hire React and Next.js developers",
    "hire web designers and frontend developers Nepal",
    "hire AI agent developers",
    "hire RAG pipeline engineers",
    "Microsoft Semantic Kernel developers",
    "dedicated development team Nepal",
    "IT staff augmentation Nepal",
    "Azure cloud developers",
  ],
  openGraph: {
    title: "Hire .NET (dotnet), Multi-Platform, Web & Agentic AI Developers | Ojas Technologies",
    description:
      "Scale faster with dedicated .NET (dotnet), Blazor, .NET MAUI, React Native, Next.js/UI-UX, and RAG & agentic AI engineers from Kathmandu, Nepal.",
    url: "https://ojastech.io/hire-developers",
    siteName: "Ojas Technologies",
    type: "website",
    images: [{ url: "/img/og-ojas.png", width: 1200, height: 630, alt: "Hire .NET, Multi-Platform & AI Developers — Ojas Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire .NET (dotnet), Multi-Platform, Web & Agentic AI Developers | Ojas Technologies",
    description:
      "Dedicated .NET (dotnet), Blazor, .NET MAUI, React Native, Next.js web design, and agentic AI squads from Nepal.",
    images: ["/img/og-ojas.png"],
  },
};

export default function HirePage() {
  return (
    <>
      <main className="min-h-screen bg-pearl text-ink-950">
        <Navbar />
        <HireContent />
      </main>
      <Footer />
    </>
  );
}
