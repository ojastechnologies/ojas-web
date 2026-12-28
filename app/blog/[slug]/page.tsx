import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "../../components/navbar";
import { Footer } from "../../components/mainLayout/footer";
import { getPostBySlug, getAllSlugs, getAllPosts } from "../lib";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";
import { HiArrowRight, HiBookOpen, HiCheckCircle, HiExternalLink } from "react-icons/hi";
import { EASYSHRAM_URL } from "@/app/constants";

interface Props {
    params: Promise<{ slug: string }>;
}

interface TocItem {
    id: string;
    text: string;
}

export async function generateStaticParams() {
    const slugs = getAllSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return { title: "Post Not Found" };

    return {
        // Absolute: the site name suffix would push most titles past what search results show.
        title: { absolute: post.seoTitle },
        description: post.description,
        alternates: {
            canonical: `https://ojastech.io/blog/${post.slug}`,
        },
        keywords: [
            ...post.tags,
            "Ojas Technologies",
            "offshore software development",
            ".NET development",
            "dotnet",
            ...(post.tags.some((t) => t.toLowerCase().includes("ai") || t.toLowerCase().includes("rag") || t.toLowerCase().includes("agent"))
                ? ["AI assistants", "RAG pipelines", "agentic AI workflows"]
                : []),
            ...(post.tags.some((t) => t.toLowerCase().includes("web") || t.toLowerCase().includes("nepal") || t.toLowerCase().includes("design"))
                ? ["website design Nepal", "software company Kathmandu"]
                : []),
            ...(post.tags.some((t) => t.toLowerCase().includes("react") || t.toLowerCase().includes("blazor") || t.toLowerCase().includes(".net") || t.toLowerCase().includes("maui"))
                ? ["hire developers Nepal", "multi-platform app development"]
                : []),
        ],
        openGraph: {
            title: `${post.title} | Ojas Technologies`,
            description: post.description,
            url: `https://ojastech.io/blog/${post.slug}`,
            siteName: "Ojas Technologies",
            type: "article",
            publishedTime: post.date,
            modifiedTime: post.updated,
            authors: [post.author || "Ojas Technologies"],
            images: [{ url: post.image || "/img/og-ojas.png", width: 1200, height: 630, alt: post.title }],
        },
        twitter: {
            card: "summary_large_image",
            title: `${post.title} | Ojas Technologies`,
            description: post.description,
            images: [post.image || "/img/og-ojas.png"],
        },
    };
}

function decodeBasicEntities(str: string): string {
    return str
        .replace(/<[^>]+>/g, "")
        // remark-html emits numeric entities such as &#x26;
        .replace(/&#x([0-9a-f]+);/gi, (_m, hex) => String.fromCodePoint(parseInt(hex, 16)))
        .replace(/&#(\d+);/g, (_m, dec) => String.fromCodePoint(parseInt(dec, 10)))
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&")
        .trim();
}

function slugifyHeading(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\u0900-\u097f\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-") || "section";
}

async function renderMarkdownWithToc(markdown: string): Promise<{ contentHtml: string; toc: TocItem[] }> {
    const result = await remark().use(gfm).use(html).process(markdown);
    const rawHtml = result.toString();
    const toc: TocItem[] = [];
    const seen = new Map<string, number>();

    const contentHtml = rawHtml.replace(/<h2>([\s\S]*?)<\/h2>/g, (_match, inner) => {
        const cleanText = decodeBasicEntities(inner);
        const base = slugifyHeading(cleanText);
        const count = seen.get(base) ?? 0;
        seen.set(base, count + 1);
        const id = count === 0 ? base : `${base}-${count + 1}`;
        if (cleanText) {
            toc.push({ id, text: cleanText });
        }
        return `<h2 id="${id}">${inner}</h2>`;
    });

    return { contentHtml, toc };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const { contentHtml, toc } = await renderMarkdownWithToc(post.content);

    const allPosts = getAllPosts();
    const sharedTags = (p: { tags: string[] }) => p.tags.filter((t) => post.tags.includes(t)).length;
    // The next older post always gets a slot, so every article is linked from
    // another one; the rest are the closest matches by tag.
    const nextPost = allPosts[(allPosts.findIndex((p) => p.slug === slug) + 1) % allPosts.length];
    const relatedPosts = [
        ...allPosts
            .filter((p) => p.slug !== slug && p.slug !== nextPost.slug && sharedTags(p) > 0)
            .sort((a, b) => sharedTags(b) - sharedTags(a))
            .slice(0, 2),
        nextPost,
    ];

    const articleJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Article",
                "@id": `https://ojastech.io/blog/${post.slug}#article`,
                headline: post.title,
                description: post.description,
                inLanguage: post.lang || "en",
                datePublished: post.date,
                dateModified: post.updated,
                author: {
                    "@type": "Organization",
                    "@id": "https://ojastech.io/#organization",
                    name: post.author || "Ojas Technologies",
                },
                publisher: {
                    "@type": "Organization",
                    "@id": "https://ojastech.io/#organization",
                    name: "Ojas Technologies Pvt. Ltd.",
                    logo: {
                        "@type": "ImageObject",
                        url: "https://ojastech.io/img/logo.png",
                    },
                },
                image: {
                    "@type": "ImageObject",
                    url: `https://ojastech.io${post.image || "/img/og-ojas.png"}`,
                },
                mainEntityOfPage: {
                    "@type": "WebPage",
                    "@id": `https://ojastech.io/blog/${post.slug}`,
                },
            },
            {
                "@type": "BreadcrumbList",
                "@id": `https://ojastech.io/blog/${post.slug}#breadcrumb`,
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://ojastech.io" },
                    { "@type": "ListItem", position: 2, name: "Blog", item: "https://ojastech.io/blog" },
                    { "@type": "ListItem", position: 3, name: post.title, item: `https://ojastech.io/blog/${post.slug}` },
                ],
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
            />
            <main className="min-h-screen bg-pearl text-ink-950 overflow-x-hidden">
                <Navbar />

                {/* Wide Desktop & Mobile-Responsive Article Hero */}
                <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-[114px] md:pt-[132px] pb-8 md:pb-10">
                    <div className="bleed-panel p-6 sm:p-9 lg:p-12 bg-gradient-to-br from-white via-white to-peach/70">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                            <Link
                                href="/blog"
                                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-apricot-600 transition-colors"
                            >
                                <span className="inline-block transition-transform group-hover:-translate-x-1">←</span> Back to All Articles
                            </Link>
                            <span className="font-mono text-xs text-ink-400">
                                Ojas Engineering &amp; Product Journal
                            </span>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-5">
                            {post.tags.map((tag: string) => (
                                <span key={tag} className="chip-apricot">{tag}</span>
                            ))}
                        </div>

                        <h1 lang={post.lang} className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-ink-950 tracking-[-0.028em] mb-5 leading-[1.08] max-w-5xl break-words">
                            {post.title}
                        </h1>

                        <p lang={post.lang} className="text-base sm:text-lg text-ink-500 leading-relaxed max-w-4xl mb-6">
                            {post.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 border-t border-ink-950/[0.08] text-xs sm:text-sm text-ink-500">
                            <span className="font-semibold text-ink-950">{post.author}</span>
                            <span>·</span>
                            <span className="font-mono">{post.date}</span>
                            {post.updated !== post.date && (
                                <span className="font-mono">Updated {post.updated}</span>
                            )}
                            <span>·</span>
                            <span className="inline-flex items-center gap-1.5 font-mono text-apricot-600 font-semibold">
                                <HiBookOpen className="w-4 h-4" /> {post.readingTime}
                            </span>
                        </div>
                    </div>
                </section>

                {/* Wide 2-Column Reading Grid on Desktop, Clean Single Column on Mobile */}
                <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pb-20">
                    {/* Mobile / Tablet Collapsible Table of Contents */}
                    {toc.length > 1 && (
                        <details className="lg:hidden bleed-panel p-5 mb-6 group">
                            <summary className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink-950 cursor-pointer list-none flex items-center justify-between">
                                <span>On this page ({toc.length} sections)</span>
                                <span className="text-apricot-600 group-open:rotate-180 transition-transform">▾</span>
                            </summary>
                            <nav aria-label="Mobile table of contents" className="mt-3.5 pt-3.5 border-t border-ink-950/[0.08] space-y-2">
                                {toc.map((item) => (
                                    <a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        className="block text-sm text-ink-700 hover:text-apricot-600 leading-snug py-0.5"
                                    >
                                        {item.text}
                                    </a>
                                ))}
                            </nav>
                        </details>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px] gap-7 lg:gap-10 items-start">
                        {/* Wide Main Article Surface */}
                        <article lang={post.lang} className="min-w-0 bleed-panel p-5 sm:p-9 lg:p-12 xl:p-14">
                            <div
                                className="prose-bleed prose-base sm:prose-lg max-w-none
                                    prose-h2:scroll-mt-28 prose-h2:mt-11 prose-h2:mb-4 prose-h2:text-2xl sm:prose-h2:text-[28px]
                                    prose-h3:scroll-mt-28 prose-h3:mt-8 prose-h3:mb-2.5 prose-h3:text-xl
                                    prose-p:text-ink-700 prose-p:leading-[1.8]
                                    prose-li:text-ink-700 prose-li:leading-[1.75] prose-li:marker:text-apricot-500
                                    prose-blockquote:border-l-apricot-500 prose-blockquote:bg-peach prose-blockquote:py-3 prose-blockquote:px-5 prose-blockquote:rounded-r-2xl prose-blockquote:text-ink-700 prose-blockquote:not-italic
                                    prose-code:text-[13px] prose-code:bg-peach prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
                                    prose-pre:bg-[#0B162C] prose-pre:text-slate-100 prose-pre:rounded-2xl prose-pre:p-4 sm:prose-pre:p-6 prose-pre:overflow-x-auto prose-pre:max-w-full [&_pre_code]:!bg-transparent [&_pre_code]:!p-0 [&_pre_code]:!text-slate-100 [&_pre_code]:!text-[13px] [&_pre_code]:leading-relaxed
                                    prose-hr:border-ink-950/10
                                    prose-table:block prose-table:overflow-x-auto prose-table:w-full prose-table:border-collapse prose-th:text-left prose-th:text-ink-950 prose-th:bg-peach/70 prose-th:font-bold prose-th:py-2.5 prose-th:px-3.5 prose-th:border-b prose-th:border-ink-950/15 prose-td:py-2.5 prose-td:px-3.5 prose-td:border-b prose-td:border-ink-950/[0.08] prose-td:text-ink-700
                                    prose-img:rounded-2xl break-words"
                                dangerouslySetInnerHTML={{ __html: contentHtml }}
                            />
                        </article>

                        {/* Sticky Desktop Sidebar (Stacks cleanly below article on mobile) */}
                        <aside className="min-w-0 lg:sticky lg:top-28 space-y-5">
                            {toc.length > 1 && (
                                <div className="hidden lg:block bleed-panel p-6">
                                    <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-apricot-600 mb-3.5">
                                        On This Page
                                    </h2>
                                    <nav aria-label="Desktop table of contents" className="space-y-2 max-h-[42vh] overflow-y-auto pr-1">
                                        {toc.map((item) => (
                                            <a
                                                key={item.id}
                                                href={`#${item.id}`}
                                                className="block text-[13px] font-medium text-ink-700 hover:text-apricot-600 leading-snug py-1 pl-3 border-l-2 border-ink-950/10 hover:border-apricot-500 transition-colors"
                                            >
                                                {item.text}
                                            </a>
                                        ))}
                                    </nav>
                                </div>
                            )}

                            {/* Studio Capabilities & Lead Conversion Card */}
                            <div className="navy-surface rounded-[24px] p-6">
                                <span className="inline-block font-mono text-[10.5px] uppercase tracking-[0.14em] text-apricot-200 mb-2">
                                    Kathmandu → Global
                                </span>
                                <h3 className="font-display text-xl font-extrabold text-white leading-snug mb-2.5">
                                    Build with our .NET, Multi-Platform &amp; AI team.
                                </h3>
                                <p className="text-xs text-white/80 leading-relaxed mb-4">
                                    We partner with US, European, Australian, and Nepali teams to design and ship production software.
                                </p>
                                <ul className="space-y-2 text-xs text-white/90 mb-5">
                                    {[
                                        "Dedicated .NET (dotnet), Blazor & React squads",
                                        ".NET MAUI (Mobile & Desktop) & React Native",
                                        "Modern website design & SEO-first Next.js",
                                        "AI assistants, RAG pipelines & agentic workflows",
                                    ].map((pt) => (
                                        <li key={pt} className="flex items-start gap-2">
                                            <HiCheckCircle className="w-4 h-4 text-apricot-200 shrink-0 mt-0.5" />
                                            <span>{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="flex flex-col gap-2">
                                    <Link href="/contact" className="btn-apricot w-full !py-2.5 !text-xs">
                                        Start a Project <HiArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                    <Link href="/hire-developers" className="btn-white-pill w-full !py-2.5 !text-xs">
                                        Hire Dedicated Engineers
                                    </Link>
                                </div>
                            </div>

                            {/* Owned Product Proof Card */}
                            <div className="bleed-panel p-5 bg-peach/60">
                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-apricot-600 block mb-1">
                                    Our Owned SaaS Product
                                </span>
                                <div className="font-display text-base font-extrabold text-ink-950 mb-1">
                                    easyShram
                                </div>
                                <p className="text-xs text-ink-500 leading-relaxed mb-3">
                                    Compliance-first SaaS built &amp; operated by Ojas Technologies in Nepal (EN / नेपाली · Dual BS / AD).
                                </p>
                                <a
                                    href={EASYSHRAM_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-bold text-navy-900 hover:text-apricot-600 transition-colors"
                                >
                                    Visit easyshram.com <HiExternalLink className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </aside>
                    </div>

                    {/* Wide Related Articles Grid */}
                    {relatedPosts.length > 0 && (
                        <div className="mt-16">
                            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                                <div>
                                    <span className="bleed-eyebrow mb-1.5">Keep Reading</span>
                                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink-950">
                                        Related engineering guides
                                    </h3>
                                </div>
                                <Link href="/blog" className="text-sm font-semibold text-apricot-600 hover:text-navy-900 transition-colors">
                                    View all {allPosts.length} articles →
                                </Link>
                            </div>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {relatedPosts.map((rp) => (
                                    <Link
                                        key={rp.slug}
                                        href={`/blog/${rp.slug}`}
                                        className="group bleed-card p-6 flex flex-col"
                                    >
                                        <div className="flex flex-wrap gap-1.5 mb-3.5">
                                            {rp.tags.slice(0, 2).map((tag) => (
                                                <span key={tag} className="chip-navy !text-[10px] !px-2.5 !py-0.5">{tag}</span>
                                            ))}
                                        </div>
                                        <h4 lang={rp.lang} className="font-display text-lg font-extrabold text-ink-950 group-hover:text-apricot-600 transition-colors mb-2.5 leading-snug">
                                            {rp.title}
                                        </h4>
                                        <p className="text-sm text-ink-500 line-clamp-2 flex-1 leading-relaxed">{rp.description}</p>
                                        <div className="mt-4 pt-3.5 border-t border-ink-950/[0.08] flex items-center justify-between text-xs font-mono text-ink-500">
                                            <span>{rp.readingTime}</span>
                                            <HiArrowRight className="w-4 h-4 text-apricot-500 transition-transform group-hover:translate-x-1" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Wide Bottom CTA Band */}
                    <div className="mt-14 navy-surface rounded-[28px] p-7 sm:p-10 lg:p-12 text-center">
                        <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white mb-3">
                            Ready to turn your roadmap into production software?
                        </h3>
                        <p className="text-white/80 max-w-2xl mx-auto mb-7 text-sm sm:text-base">
                            Whether you&apos;re hiring a dedicated .NET or React squad, launching a multi-platform app, redesigning your website in Nepal, or shipping an agentic AI assistant, we reply within 24 hours.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <Link href="/contact" className="btn-apricot">
                                Start a Conversation <HiArrowRight className="w-4 h-4" />
                            </Link>
                            <Link href="/portfolio" className="btn-white-pill">
                                Explore Case Studies
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
