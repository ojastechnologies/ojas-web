import { Metadata } from "next";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/mainLayout/footer";
import { getAllPosts } from "./lib";
import { BlogListClient } from "./BlogListClient";

export const metadata: Metadata = {
    title: "Blog — .NET (dotnet), Multi-Platform Apps, Web Design & Agentic AI Guides",
    description:
        "In-depth engineering guides from Ojas Technologies in Kathmandu, Nepal covering .NET (dotnet), Blazor, .NET MAUI & React Native multi-platform apps, Next.js website design, Azure cloud, RAG pipelines, AI assistants, and agentic workflows.",
    alternates: {
        canonical: "https://ojastech.io/blog",
    },
    keywords: [
        ".NET development blog",
        "dotnet engineering guides",
        ".NET MAUI vs React Native",
        "multi-platform desktop and mobile app blog",
        "RAG pipelines and agentic AI guides",
        "AI assistants for business",
        "website design and Next.js guides Nepal",
        "Blazor tutorials",
        "Azure cloud guides",
        "hire developers Nepal blog",
        "Ojas Technologies blog",
    ],
    openGraph: {
        title: "Engineering Blog | Ojas Technologies",
        description:
            "In-depth guides on .NET (dotnet), multi-platform mobile & desktop apps, website design in Nepal, IT outstaffing, RAG pipelines, AI assistants, and agentic workflows.",
        url: "https://ojastech.io/blog",
        siteName: "Ojas Technologies",
        type: "website",
        images: [{ url: "/img/og-ojas.png", width: 1200, height: 630, alt: "Ojas Technologies Blog" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Engineering Blog | Ojas Technologies",
        description:
            "In-depth guides on .NET (dotnet), multi-platform apps, website design in Nepal, RAG pipelines, AI assistants & agentic workflows.",
        images: ["/img/og-ojas.png"],
    },
};

export default function BlogPage() {
    const posts = getAllPosts().map(({ content: _omit, ...meta }) => meta);

    const blogJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://ojastech.io" },
                    { "@type": "ListItem", position: 2, name: "Blog", item: "https://ojastech.io/blog" },
                ],
            },
            {
                "@type": "Blog",
                "@id": "https://ojastech.io/blog#blog",
                url: "https://ojastech.io/blog",
                name: "Ojas Technologies Engineering Blog",
                publisher: { "@id": "https://ojastech.io/#organization" },
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
            />
            <main className="min-h-screen bg-pearl text-ink-950 overflow-x-hidden">
                <Navbar />

                <section className="pt-[114px] md:pt-[132px] pb-8 md:pb-10">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
                        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                            <div>
                                <span className="bleed-eyebrow mb-3">Our Blog · {posts.length} Dedicated Guides</span>
                                <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.02] text-ink-950 mb-4">
                                    Insights &amp; <span className="text-apricot-600">engineering guides.</span>
                                </h1>
                                <p className="bleed-sub max-w-3xl">
                                    {`All ${posts.length} in-depth articles from our Kathmandu studio — written for global CTOs, Nepali businesses, and product leaders building with .NET (dotnet), multi-platform mobile & desktop apps, modern website design, RAG pipelines, AI assistants, and agentic workflows.`}
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-2 shrink-0">
                                <Link href="/hire-developers" className="btn-outline-bleed !py-2.5 !px-4 !text-xs">
                                    Hire Dedicated Teams
                                </Link>
                                <Link href="/contact" className="btn-apricot !py-2.5 !px-4 !text-xs">
                                    Discuss a Project <HiArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-20">
                    <BlogListClient posts={posts} />
                </section>

                <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-20">
                    <div className="navy-surface rounded-[28px] px-6 py-14 text-center">
                        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
                            Have a software, web design, or AI project in mind?
                        </h2>
                        <p className="text-white/80 mb-7 max-w-xl mx-auto">
                            Tell us what you&apos;re building — from dedicated .NET &amp; React squads to multi-platform apps, Nepal web design, or agentic AI. We reply within 24 hours.
                        </p>
                        <Link href="/#contact" className="btn-apricot">
                            Get in Touch <HiArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
