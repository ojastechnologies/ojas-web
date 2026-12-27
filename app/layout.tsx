import type { Metadata, Viewport } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { MotionProvider } from "./components/motion";

const inter = Inter({
  subsets: ["latin"],
});

const display = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const viewport: Viewport = {
  themeColor: "#1669B2",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ojastech.io"),
  alternates: {
    canonical: "https://ojastech.io",
  },
  title: {
    default:
      "Ojas Technologies | .NET (dotnet) & Microsoft Teams, Multi-Platform Apps, Web Design & Agentic AI",
    template: "%s | Ojas Technologies",
  },
  description:
    "Ojas Technologies is a premier .NET (dotnet) and Microsoft ecosystem engineering studio in Kathmandu, Nepal — building multi-platform mobile & desktop apps (.NET MAUI, React Native), modern web platforms & custom website design (Next.js, React, Blazor), owned SaaS like easyShram, and production AI assistants, RAG pipelines & agentic workflows.",
  keywords: [
    "Ojas Technologies",
    "easyShram",
    "best .NET development company",
    "best dotnet developers",
    "dotnet development company Nepal",
    "Microsoft technology team Nepal",
    ".NET Core development",
    "ASP.NET Core developers",
    "Blazor development company",
    ".NET MAUI multi-platform app development",
    ".NET MAUI mobile and desktop apps",
    "multi-platform app development company",
    "React Native mobile app development",
    "custom web application development",
    "best website design company in Nepal",
    "best web design team Nepal",
    "UI/UX and website design Kathmandu",
    "Next.js web design agency Nepal",
    "React and Next.js developers",
    "AI assistants development",
    "agentic AI workflows",
    "autonomous AI agents development",
    "RAG pipeline implementation",
    "RAG development company",
    "Microsoft Semantic Kernel developers",
    "Azure OpenAI integration",
    "LLM integration services",
    "Azure cloud experts",
    "dedicated development team Nepal",
    "hire .NET developers Nepal",
    "best software company in Nepal",
    "offshore software development Nepal",
    "IT outsourcing Kathmandu",
  ],
  authors: [{ name: "Ojas Technologies" }],
  icons: {
    icon: "/favicon.ico",
    apple: "/img/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ojastech.io",
    siteName: "Ojas Technologies",
    title:
      "Ojas Technologies | .NET (dotnet) Microsoft Teams, Multi-Platform Apps, Web Design & Agentic AI",
    description:
      "Dedicated .NET (dotnet), Blazor, .NET MAUI, React & Azure teams, multi-platform mobile/desktop/web apps, custom website design in Nepal, easyShram SaaS, and production AI assistants, RAG pipelines & agentic workflows.",
    images: [
      {
        url: "/img/og-ojas.png",
        width: 1200,
        height: 630,
        alt: "Ojas Technologies — .NET Microsoft Teams, Multi-Platform Apps, Web Design & Agentic AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Ojas Technologies | .NET (dotnet) Teams, Multi-Platform Apps, Web Design & Agentic AI",
    description:
      "Dedicated .NET (dotnet) & Microsoft squads, multi-platform mobile/desktop/web apps, website design in Nepal, easyShram SaaS, and AI assistants, RAG & agentic workflows.",
    images: ["/img/og-ojas.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const KNOWS_ABOUT = [
  ".NET (dotnet) & C# Software Engineering",
  "Microsoft Technology Stack (ASP.NET Core, Blazor, .NET MAUI, Azure, Semantic Kernel)",
  "Multi-Platform Mobile & Desktop App Development (.NET MAUI & React Native)",
  "Full-Stack Web Application Development (Next.js, React, Blazor, .NET Core)",
  "Custom Website Design & UI/UX Engineering in Nepal",
  "RAG Pipelines & Enterprise Knowledge Retrieval",
  "Agentic AI Workflows, Autonomous AI Agents & Custom AI Assistants",
  "Azure Cloud Architecture, Kubernetes & DevOps",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ojastech.io/#organization",
      name: "Ojas Technologies Pvt. Ltd.",
      legalName: "Ojas Technologies Pvt. Ltd.",
      alternateName: ["Ojas Technologies", "Ojas Tech"],
      url: "https://ojastech.io",
      foundingDate: "2022-03-07",
      areaServed: ["US", "EU", "AU", "NP"],
      knowsAbout: KNOWS_ABOUT,
      logo: {
        "@type": "ImageObject",
        url: "https://ojastech.io/img/logo.png",
      },
      taxID: "610234394",
      identifier: "285810/078/079",
      description:
        "Premier .NET (dotnet) and Microsoft ecosystem engineering team, multi-platform mobile/desktop/web development studio, custom website design agency, owned SaaS operator (easyShram), and applied AI (RAG pipelines, agentic workflows & AI assistants) company in Kathmandu, Nepal.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Tokha - 03",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+977-9841185541",
        email: "contact@ojastech.io",
        contactType: "sales",
        availableLanguage: ["English", "Nepali"],
      },
      sameAs: [
        "https://linkedin.com/company/ojastech",
        "https://github.com/ojastechnologies",
        "https://facebook.com/ojastech",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://ojastech.io/#website",
      url: "https://ojastech.io",
      name: "Ojas Technologies",
      publisher: { "@id": "https://ojastech.io/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://easyshram.com/#software",
      name: "easyShram",
      url: "https://easyshram.com",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: ["en", "ne"],
      creator: { "@id": "https://ojastech.io/#organization" },
      description:
        "Independent compliance-first cloud platform for licensed foreign-employment agencies in Nepal.",
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": "https://ojastech.io/#localbusiness",
      name: "Ojas Technologies Pvt. Ltd.",
      image: "https://ojastech.io/img/og-ojas.png",
      telephone: "+977-9841185541",
      email: "contact@ojastech.io",
      priceRange: "$$",
      knowsAbout: KNOWS_ABOUT,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Tokha - 03",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      sameAs: [
        "https://linkedin.com/company/ojastech",
        "https://github.com/ojastechnologies",
        "https://facebook.com/ojastech",
      ],
    },
    {
      "@type": "ItemList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Service",
            name: ".NET (dotnet) & Microsoft Ecosystem Engineering",
            serviceType: ".NET Software Development",
            description:
              "Dedicated .NET 8/9 (dotnet), ASP.NET Core, C#, Blazor, .NET MAUI, Azure, and Semantic Kernel engineering teams for enterprise platforms and microservices.",
            provider: { "@id": "https://ojastech.io/#organization" },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Service",
            name: "Multi-Platform Mobile & Desktop App Development",
            serviceType: "Multi-Platform Application Development",
            description:
              "Native multi-platform iOS, Android, Windows, and macOS applications built with .NET MAUI and React Native.",
            provider: { "@id": "https://ojastech.io/#organization" },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Service",
            name: "Website Design, UI/UX & Full-Stack Web Development",
            serviceType: "Web Design & Web Development",
            description:
              "Custom UI/UX design, Core Web Vitals & SEO-engineered websites in Nepal, and scalable full-stack web apps using Next.js, React, Blazor, and .NET Core.",
            provider: { "@id": "https://ojastech.io/#organization" },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "Service",
            name: "IT Outstaffing & Dedicated Engineering Teams",
            serviceType: "IT Staff Augmentation",
            description:
              "Timezone-aligned dedicated .NET (dotnet), React, mobile, and cloud engineering squads from Kathmandu, Nepal.",
            provider: { "@id": "https://ojastech.io/#organization" },
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "Service",
            name: "RAG Pipelines & Enterprise Knowledge Search",
            serviceType: "Retrieval-Augmented Generation",
            description:
              "Production RAG pipelines over enterprise documents and databases: ingestion, embeddings, hybrid vector + keyword search, reranking, cited answers, and evaluation.",
            provider: { "@id": "https://ojastech.io/#organization" },
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "Service",
            name: "Agentic AI Workflows & Custom AI Assistants",
            serviceType: "Agentic AI & AI Assistant Engineering",
            description:
              "Custom AI assistants, domain copilots, and multi-step tool-calling agentic AI workflows powered by Microsoft Semantic Kernel, LangChain/LangGraph, Azure OpenAI, and Claude.",
            provider: { "@id": "https://ojastech.io/#organization" },
          },
        },
        {
          "@type": "ListItem",
          position: 7,
          item: {
            "@type": "Service",
            name: "Azure Cloud Architecture & DevOps",
            serviceType: "Cloud & DevOps Engineering",
            description:
              "Azure cloud architecture, AKS Kubernetes orchestration, Docker, CI/CD pipelines, and 99.9% SLA production infrastructure.",
            provider: { "@id": "https://ojastech.io/#organization" },
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} ${display.variable} ${mono.variable} antialiased bg-pearl text-ink-950`}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-S8CHW8DB9E"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-S8CHW8DB9E');
          `}
        </Script>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
