import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiCheck } from "react-icons/hi";
import { Navbar } from "../../components/navbar";
import { Footer } from "../../components/mainLayout/footer";
import { SEARCH, TIERS } from "../search";
import { DESIGNS, DESIGNS_PATH, demoPath, designPath, getDesign, heading, nextDesigns, photo, sharePhoto } from "../designs";
import { BrowserFrame, panel } from "../components/browser-frame";
import { BuildSection } from "../components/build-section";
import { LivePreview } from "../components/live-preview";

const SITE = "https://ojastech.io";
interface Props {
    params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => DESIGNS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const design = getDesign((await params).slug);
    if (!design) return {};
    const url = `${SITE}${designPath(design.slug)}`;
    const image = { url: sharePhoto(design.slug), width: 1200, height: 630, alt: `${heading(design)}: ${design.name}` };
    const search = SEARCH[design.slug];
    const title = `${search.title} | Ojas`;
    return {
        title: { absolute: title },
        description: search.description,
        keywords: [...design.keywords, ...search.keywords],
        alternates: { canonical: url },
        openGraph: { title, description: search.description, url, siteName: "Ojas Technologies", type: "website", images: [image] },
        twitter: { card: "summary_large_image", title, description: search.description, images: [image.url] },
    };
}

const CRUMB = "inline-flex min-h-11 items-center underline-offset-4 hover:text-apricot-600 hover:underline";

/** One design: try it, see what is special about it, read what such a website needs, ask for it. */
export default async function DesignPage({ params }: Props) {
    const design = getDesign((await params).slug);
    if (!design) notFound();
    const url = `${SITE}${designPath(design.slug)}`;
    const title = heading(design);
    const search = SEARCH[design.slug];
    const tier = TIERS[search.tier];
    const kind = `${design.sector.toLowerCase().replace("ngo", "NGO")} website`;
    const faqs = [
        ...search.faqs,
        {
            q: `What does ${/^[aeiou]|^NGO/.test(kind) ? "an" : "a"} ${kind} cost in Nepal?`,
            a: `Most cost ${tier.price} and take ${tier.time}. ${search.tier === "shop" ? "The price is higher than for a simple company website because people sign in, add things or pay on it." : "Online payment, sign-ins or a booking system make it a larger job, usually from NPR 4,00,000."} Tell us what you need and we will give you one clear price.`,
        },
    ];
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CreativeWork",
                "@id": `${url}#design`,
                name: `${design.name}: ${title}`,
                description: search.description,
                url,
                image: [`${SITE}${photo(design.slug, "home")}`, ...(["a", "b", "c"] as const).map((p) => `${SITE}${photo(design.slug, p)}`)],
                genre: title,
                keywords: [...design.keywords, ...search.keywords].join(", "),
                inLanguage: "en",
                creator: { "@id": `${SITE}/#organization` },
                isPartOf: { "@id": `${SITE}${DESIGNS_PATH}#collection` },
            },
            {
                "@type": "Service",
                name: `${title} and development`,
                serviceType: title,
                description: `Ojas Technologies designs and builds websites for ${design.plural}.`,
                provider: { "@id": `${SITE}/#organization` },
                areaServed: { "@type": "Country", name: "Nepal" },
                url,
                offers: { "@type": "Offer", url, priceSpecification: { "@type": "PriceSpecification", priceCurrency: "NPR", minPrice: tier.min, maxPrice: tier.max } },
            },
            {
                "@type": "FAQPage",
                "@id": `${url}#faq`,
                mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: SITE },
                    { "@type": "ListItem", position: 2, name: "Website designs", item: `${SITE}${DESIGNS_PATH}` },
                    { "@type": "ListItem", position: 3, name: `${title}: ${design.name}`, item: url },
                ],
            },
        ],
    };
    const [first, ...others] = design.looks;
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <div className="min-h-screen bg-white text-ink-950">
                <Navbar />
                <main>
                    <section className="pb-14 pt-[96px] md:pb-20 md:pt-[104px]">
                        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
                            <nav aria-label="You are here" className="text-[15px] text-ink-500">
                                <ol className="flex flex-wrap items-center gap-x-2">
                                    <li>
                                        <Link href="/" className={CRUMB}>
                                            Home
                                        </Link>
                                    </li>
                                    <li aria-hidden>/</li>
                                    <li>
                                        <Link href={DESIGNS_PATH} className={CRUMB}>
                                            Website designs
                                        </Link>
                                    </li>
                                    <li aria-hidden>/</li>
                                    <li aria-current="page" className="text-ink-950">
                                        {design.name}
                                    </li>
                                </ol>
                            </nav>
                            <div className="grid gap-x-14 gap-y-5 pb-9 pt-4 lg:grid-cols-[1.2fr_1fr] lg:items-end">
                                <h1 className="font-display text-[38px] font-extrabold leading-[1.03] tracking-[-0.032em] sm:text-[54px]">
                                    {title}
                                    <span className="mt-2 block text-[22px] font-bold tracking-[-0.015em] text-ink-500 sm:text-[26px]">{design.name}</span>
                                </h1>
                                <div>
                                    <p className="text-[19px] leading-relaxed text-ink-700">{design.line}</p>
                                    <a href="#build" className="btn-apricot mt-5 !px-6 !py-3.5 !text-base">
                                        Ask for this design
                                    </a>
                                </div>
                            </div>
                            <LivePreview slug={design.slug} demo={demoPath(design)} colour={design.colour} heading={title} manpower={design.group === "manpower"} />
                        </div>
                    </section>

                    <section aria-labelledby="idea" className="pb-16 md:pb-24">
                        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
                            <div className="mb-10 grid gap-x-14 gap-y-5 lg:grid-cols-[1fr_1.7fr]">
                                <h2 id="idea" className="bleed-title text-3xl sm:text-[42px]">
                                    The idea
                                </h2>
                                <div className="max-w-[66ch] space-y-4 text-[18px] leading-relaxed text-ink-700">
                                    {design.about.map((p) => (
                                        <p key={p}>{p}</p>
                                    ))}
                                </div>
                            </div>
                            <figure style={panel(design.colour)} className="grid items-center gap-x-10 gap-y-6 overflow-hidden rounded-[26px] p-5 sm:p-8 lg:grid-cols-[1fr_2.4fr] lg:p-10">
                                <figcaption>
                                    <h3 className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em]">{first.title}</h3>
                                    <p className="mt-2 max-w-[44ch] text-[17px] leading-relaxed text-ink-900">{first.text}</p>
                                </figcaption>
                                <BrowserFrame>
                                    <Image src={photo(design.slug, "a")} alt={`${title}, ${design.name}: ${first.title}`} width={1120} height={700} sizes="(min-width: 1024px) 820px, 90vw" className="w-full" />
                                </BrowserFrame>
                            </figure>
                            <div className="mt-7 grid gap-7 lg:grid-cols-[1fr_1fr_270px]">
                                {others.map((look, i) => (
                                    <figure key={look.title} style={panel(design.colour)} className="rounded-[26px] p-5 sm:p-7">
                                        <BrowserFrame>
                                            <Image src={photo(design.slug, i ? "c" : "b")} alt={`${title}, ${design.name}: ${look.title}`} width={1120} height={700} sizes="(min-width: 1024px) 460px, 90vw" className="w-full" />
                                        </BrowserFrame>
                                        <figcaption className="mt-5">
                                            <h3 className="font-display text-[22px] font-extrabold leading-tight tracking-[-0.02em]">{look.title}</h3>
                                            <p className="mt-1.5 text-[17px] leading-relaxed text-ink-900">{look.text}</p>
                                        </figcaption>
                                    </figure>
                                ))}
                                <div style={panel(design.colour)} className="flex justify-center overflow-hidden rounded-[26px] px-6 pt-7">
                                    <Image
                                        src={photo(design.slug, "phone")}
                                        alt={`${title}, ${design.name}, on a phone`}
                                        width={560}
                                        height={1212}
                                        sizes="230px"
                                        className="-mb-10 h-[440px] w-auto rounded-t-[24px] border-[5px] border-b-0 border-navy-900 object-cover object-top"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section aria-labelledby="needs" className="bleed-band-peach">
                        <div className="mx-auto grid max-w-[1360px] gap-x-14 gap-y-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.7fr] lg:px-10">
                            <h2 id="needs" className="bleed-title text-3xl sm:text-[42px]">
                                What websites for {design.plural} need
                            </h2>
                            <div>
                                <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                                    {design.needs.map((n) => (
                                        <li key={n} className="flex gap-3 text-[18px] leading-snug">
                                            <HiCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-apricot-500" />
                                            {n}
                                        </li>
                                    ))}
                                </ul>
                                <h3 className="mt-10 font-display text-[22px] font-extrabold tracking-[-0.015em]">Pages and features we can build in</h3>
                                <ul className="mt-4 grid gap-x-10 border-t border-ink-950/10 text-[17px] text-ink-900 sm:grid-cols-2">
                                    {search.pages.map((p) => (
                                        <li key={p} className="border-b border-ink-950/10 py-3">
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-8 max-w-[62ch] text-[16px] leading-relaxed text-ink-700">
                                    {design.name} is a sample. The business, its people and its prices are invented. See{" "}
                                    <Link href="/blog/website-design-company-nepal-cost-seo-guide" className="font-semibold text-apricot-600 underline underline-offset-4">
                                        what a website costs in Nepal
                                    </Link>
                                    .
                                </p>
                            </div>
                        </div>
                    </section>

                    <section aria-labelledby="questions" className="pt-16 md:pt-24">
                        <div className="mx-auto grid max-w-[1360px] gap-x-14 gap-y-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.7fr] lg:px-10">
                            <h2 id="questions" className="bleed-title text-3xl sm:text-[42px]">
                                Questions about {kind}s
                            </h2>
                            <dl className="divide-y divide-ink-950/10 border-y border-ink-950/10">
                                {faqs.map((f) => (
                                    <div key={f.q} className="py-6">
                                        <dt className="font-display text-[20px] font-extrabold leading-snug tracking-[-0.01em]">{f.q}</dt>
                                        <dd className="mt-2 max-w-[68ch] text-[17px] leading-relaxed text-ink-700">{f.a}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </section>

                    <section aria-labelledby="next" className="py-16 md:py-24">
                        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
                            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                                <h2 id="next" className="bleed-title text-3xl sm:text-[42px]">
                                    Try these too
                                </h2>
                                <Link href={DESIGNS_PATH} className="inline-flex min-h-11 items-center text-[17px] font-semibold text-apricot-600 underline-offset-4 hover:underline">
                                    All website designs
                                </Link>
                            </div>
                            <ul className="grid gap-x-7 gap-y-10 sm:grid-cols-3">
                                {nextDesigns(design.slug).map((d) => (
                                    <li key={d.slug} className="group relative">
                                        <div style={panel(d.colour)} className="overflow-hidden rounded-[22px] px-5 pt-5">
                                            <BrowserFrame className="rounded-b-none border-b-0">
                                                <Image src={photo(d.slug, "home")} alt="" width={1200} height={750} sizes="(min-width: 640px) 400px, 90vw" className="w-full" />
                                            </BrowserFrame>
                                        </div>
                                        <h3 className="mt-4 font-display text-[20px] font-extrabold leading-tight tracking-[-0.015em]">
                                            <Link href={designPath(d.slug)} className="outline-none after:absolute after:inset-0 after:rounded-[22px] group-hover:text-apricot-600 focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-apricot-500">
                                                {heading(d)}
                                            </Link>
                                        </h3>
                                        <p className="mt-1 text-[16px] leading-relaxed text-ink-500">
                                            <span className="font-semibold text-ink-700">{d.name}.</span> {d.line}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                    <BuildSection plural={design.plural} name={design.name} />
                </main>
                <Footer />
            </div>
        </>
    );
}
