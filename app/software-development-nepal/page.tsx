import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/mainLayout/footer";
import { COMPANY_STATS } from "../constants";
import { CountUp } from "@/app/components/motion";

export const metadata: Metadata = {
    title: "Best .NET, Web Design, Multi-Platform App & AI Company in Nepal",
    description:
        "Ojas Technologies is Kathmandu's premier .NET (dotnet) & Microsoft technology team, website design & UI/UX studio, multi-platform mobile/desktop app builder (.NET MAUI, React Native), and applied AI company engineering RAG pipelines, AI assistants & agentic workflows in Nepal.",
    alternates: {
        canonical: "https://ojastech.io/software-development-nepal",
    },
    keywords: [
        "best software company in Nepal",
        "best website design company in Nepal",
        "best web design team Nepal",
        "UI/UX and web design agency Kathmandu",
        "Next.js website design Nepal",
        "best .NET company in Nepal",
        "best dotnet developers Nepal",
        "Microsoft technology partner Nepal",
        "multi-platform app development Nepal",
        ".NET MAUI mobile and desktop apps Nepal",
        "React Native app development Nepal",
        "AI assistants development Nepal",
        "RAG pipeline company Nepal",
        "agentic AI workflows Nepal",
        "IT outsourcing Nepal",
        "IT outstaffing Kathmandu",
        "offshore software development Nepal",
        "hire developers Nepal",
    ],
    openGraph: {
        title: "Best .NET, Web Design, Multi-Platform App & AI Company in Nepal | Ojas Technologies",
        description:
            "Senior .NET (dotnet) & Microsoft squads, custom website design & UI/UX, multi-platform mobile/desktop apps (.NET MAUI, React Native), and AI assistants, RAG pipelines & agentic workflows from Kathmandu, Nepal.",
        url: "https://ojastech.io/software-development-nepal",
        siteName: "Ojas Technologies",
        type: "website",
        images: [{ url: "/img/og-ojas.png", width: 1200, height: 630, alt: "Ojas Technologies — Web Design, .NET, Multi-Platform & AI Studio in Nepal" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Best .NET, Web Design, Multi-Platform App & AI Company in Nepal | Ojas Technologies",
        description:
            "Kathmandu's premier .NET (dotnet) & Microsoft team, website design studio, multi-platform app builder, and RAG & agentic AI partner.",
        images: ["/img/og-ojas.png"],
    },
};

const reasons = [
    { title: "Timezone Advantage", num: "01", body: "Nepal Standard Time (UTC+5:45) offers 5+ hours of overlap with US East Coast business hours and strong overlap with Europe. Your team collaborates during your workday — no overnight shifts required." },
    { title: "Senior Microsoft & Web Craft", num: "02", body: "Deep specialization in .NET (dotnet), Blazor, .NET MAUI, Azure, React, and Next.js — combining enterprise architecture with high-craft website design and Core Web Vitals performance." },
    { title: "English & Product Ownership", num: "03", body: "English is the primary language of technical education in Nepal. Because we also design and operate our own SaaS (easyShram), our engineers think like product owners during standups, PR reviews, and demos." },
];

const services = [
    { title: ".NET (dotnet) & Microsoft Teams", body: "Enterprise APIs, microservices, and web platforms built with .NET 8/9 (dotnet), ASP.NET Core, C#, Blazor, SignalR, OpenIdDict, and Azure.", href: "/hire-developers", cta: "Hire .NET Teams" },
    { title: "Website Design & Modern Web Apps", body: "Custom UI/UX website design in Nepal, high-converting corporate & SaaS sites, and SEO-first full-stack web apps built with Next.js, React, and TypeScript.", href: "/portfolio", cta: "View Design & Web Work" },
    { title: "Multi-Platform Mobile & Desktop Apps", body: "Single-codebase native iOS, Android, Windows, and macOS apps using .NET MAUI alongside cross-platform React Native mobile apps.", href: "/portfolio", cta: "See Multi-Platform Apps" },
    { title: "AI Assistants, RAG & Agentic Workflows", body: "Custom AI assistants, cited enterprise RAG pipelines, and tool-calling agentic workflows powered by Semantic Kernel, LangChain, Azure OpenAI & Claude.", href: "/#rag", cta: "Explore RAG & Agents" },
    { title: "IT Outstaffing & Dedicated Squads", body: "Scale your roadmap with dedicated .NET (dotnet), React, multi-platform mobile, and DevOps engineers embedded directly into your Slack and GitHub.", href: "/hire-developers", cta: "Configure a Squad" },
    { title: "Azure Cloud, DevOps & Modernization", body: "Azure cloud architecture, AKS Kubernetes, CI/CD automation, and zero-downtime modernization of legacy .NET and web systems.", href: "/contact", cta: "Discuss Architecture" },
];

const faqs = [
    {
        q: "Why choose Ojas Technologies for .NET (dotnet) and Microsoft stack development?",
        a: "Microsoft technologies are our core DNA. Our Kathmandu teams ship production systems in .NET 8/9 (dotnet), ASP.NET Core, C#, Blazor, .NET MAUI, Azure, and Semantic Kernel — powering HIPAA-compliant US healthcare platforms (SearchMED) and $2B+/year legal billing microservices (LeanLaw).",
    },
    {
        q: "Do you build multi-platform mobile, desktop, and web applications?",
        a: "Yes. We engineer native multi-platform mobile and desktop apps across iOS, Android, Windows, and macOS using .NET MAUI and React Native — published on Google Play, the Apple App Store, and the Microsoft Store — paired with Next.js, React, and Blazor web applications.",
    },
    {
        q: "What AI assistants, RAG pipelines, and agentic workflows do you deliver?",
        a: "We build permission-aware RAG pipelines (document ingestion, hybrid vector + keyword retrieval, reranking, source citations, and faithfulness evaluation), custom domain AI assistants, and multi-step tool-calling agentic workflows using Microsoft Semantic Kernel, LangChain, Azure OpenAI, and Claude.",
    },
    {
        q: "Do you provide custom website design and UI/UX engineering in Nepal?",
        a: "Yes. Alongside complex software engineering, our Kathmandu design and frontend team crafts modern, responsive corporate websites, SaaS interfaces, and SEO-engineered Next.js digital experiences optimized for Core Web Vitals and conversion.",
    },
];

const nepalPageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://ojastech.io" },
                { "@type": "ListItem", position: 2, name: "Software Development & Web Design Nepal", item: "https://ojastech.io/software-development-nepal" },
            ],
        },
        {
            "@type": "FAQPage",
            "@id": "https://ojastech.io/software-development-nepal#faq",
            mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: f.a,
                },
            })),
        },
    ],
};

export default function SoftwareDevelopmentNepalPage() {
    const stats = [
        { value: COMPANY_STATS.yearsExperience, label: "Years of Experience" },
        { value: COMPANY_STATS.teamSize, label: "Skilled Engineers & Designers" },
        { value: COMPANY_STATS.clients, label: "Global & Nepali Clients" },
        { value: COMPANY_STATS.countries, label: "Countries Served" },
    ];

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(nepalPageJsonLd) }}
            />
            <main className="min-h-screen bg-pearl text-ink-950 overflow-x-hidden">
                <Navbar />

                <section className="pt-[116px] md:pt-[130px] pb-12">
                    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
                        <div className="grid lg:grid-cols-12 gap-8 items-center mb-8">
                            <div className="lg:col-span-7">
                                <span className="chip-apricot mb-4">27.77° N · 85.33° E · Kathmandu, Nepal</span>
                                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.03em] leading-[1.02] text-ink-950 mb-5">
                                    .NET Teams, Multi-Platform Apps, Web Design &amp; Agentic AI{" "}
                                    <span className="text-navy-900">in Nepal</span>
                                </h1>
                                <p className="text-[16px] text-ink-500 leading-relaxed max-w-2xl mb-7">
                                    From Kathmandu, Ojas Technologies combines senior .NET (dotnet) and Microsoft ecosystem squads, custom UI/UX website design, multi-platform mobile &amp; desktop apps (.NET MAUI &amp; React Native), and production AI assistants, RAG pipelines &amp; agentic workflows.
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    <Link href="/contact" className="btn-apricot">Start Your Project <HiArrowRight className="w-4 h-4" /></Link>
                                    <Link href="/hire-developers" className="btn-navy">Hire Dedicated Teams</Link>
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden bg-white border border-ink-950/[0.09] shadow-[0_28px_60px_-24px_rgba(17,24,39,0.2)]">
                                    <Image src="/img/art/engineering-prism-3d.jpg" alt="Ojas Technologies Nepal .NET, web design, multi-platform app & AI studio" fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {stats.map((stat) => (
                                <div key={stat.label} className="rounded-[22px] bg-peach border border-apricot-500/20 px-5 py-7 text-center">
                                    <p className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
                                        <CountUp value={stat.value} />
                                    </p>
                                    <p className="text-xs sm:text-sm text-ink-500 mt-1.5">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bleed-band-white">
                    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
                        <div className="max-w-2xl mb-12">
                            <span className="bleed-eyebrow mb-2.5">Why Ojas in Nepal</span>
                            <h2 className="bleed-title text-3xl sm:text-5xl mb-3">Why partner with our Kathmandu studio?</h2>
                            <p className="text-ink-500 leading-relaxed">Microsoft ecosystem depth, high-craft web design, and US/EU timezone overlap from South Asia.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-5">
                            {reasons.map((r) => (
                                <div key={r.title} className="bleed-card !bg-pearl p-7">
                                    <span className="font-mono text-xs text-apricot-500 font-semibold block mb-4">{r.num}</span>
                                    <h3 className="font-display text-xl font-extrabold text-ink-950 mb-2.5">{r.title}</h3>
                                    <p className="text-sm text-ink-500 leading-relaxed">{r.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bleed-section">
                    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
                        <div className="mb-12">
                            <span className="bleed-eyebrow mb-2.5">Core Capabilities</span>
                            <h2 className="bleed-title text-3xl sm:text-5xl">.NET, multi-platform apps, web design &amp; applied AI.</h2>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {services.map((svc, i) => (
                                <div key={svc.title} className="bleed-card p-7 flex flex-col">
                                    <span className="font-mono text-[11px] text-navy-900 font-semibold mb-3">{String(i + 1).padStart(2, "0")}</span>
                                    <h3 className="font-display text-xl font-extrabold text-ink-950 mb-2">{svc.title}</h3>
                                    <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-5">{svc.body}</p>
                                    <Link href={svc.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-apricot-600 hover:text-navy-900 transition-colors">
                                        {svc.cta} <HiArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bleed-band-peach">
                    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
                        <div className="max-w-2xl mb-10">
                            <span className="bleed-eyebrow mb-2.5">Frequently Asked Questions</span>
                            <h2 className="bleed-title text-3xl sm:text-5xl">Questions teams ask us.</h2>
                        </div>
                        <div className="grid md:grid-cols-2 gap-5">
                            {faqs.map((f) => (
                                <div key={f.q} className="bleed-panel p-7">
                                    <h3 className="font-display text-lg font-extrabold text-ink-950 mb-2.5 leading-snug">{f.q}</h3>
                                    <p className="text-sm text-ink-500 leading-relaxed">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bleed-section">
                    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
                        <div className="navy-surface rounded-[28px] px-6 py-14 md:py-16 text-center">
                            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-4 max-w-2xl mx-auto">Ready to work with our Kathmandu engineering &amp; design team?</h2>
                            <p className="text-white/80 max-w-xl mx-auto mb-8">Whether you need a dedicated .NET squad, a multi-platform app, a modern website redesign, or an agentic AI assistant, we&apos;re ready to help.</p>
                            <Link href="/contact" className="btn-apricot !px-7 !py-3.5">Get in Touch <HiArrowRight className="w-4 h-4" /></Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
