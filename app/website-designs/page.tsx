import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/mainLayout/footer";
import { DESIGNS, DESIGNS_PATH, GROUPS, demoPath, designPath, heading, photo } from "./designs";
import { KINDS, TIERS } from "./search";
import { BuildSection } from "./components/build-section";
import { Gallery } from "./components/gallery";
import { TryIt } from "./components/try-it";

const URL = `https://ojastech.io${DESIGNS_PATH}`;
const TITLE = "Website Design in Nepal: 20 Live Templates | Ojas";
const DESCRIPTION = "Website design company in Kathmandu, Nepal. Try 20 live website templates for restaurants, hotels, shops and schools with your own name, and see prices.";
const SHARE = { url: `${DESIGNS_PATH}/share.jpg`, width: 1200, height: 630, alt: "Twenty website designs by Ojas Technologies" };

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    keywords: [
        "website design Nepal",
        "website designing company in Nepal",
        "website development Nepal",
        "website design company in Nepal",
        "website design company in Kathmandu",
        "website design in Nepal price",
        "website price in Nepal",
        "website designer near me",
        "website templates Nepal",
        "website design ideas",
        "website design examples",
        "travel website design in Nepal",
        "trekking website design in Nepal",
        "business website design Kathmandu",
        "e-commerce website design Nepal",
        "restaurant website design",
        "hotel website design",
        "school website design",
        "manpower agency website design",
    ],
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "Ojas Technologies", type: "website", images: [SHARE] },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE.url] },
};

const FAQS = [
    {
        q: "How much does a website cost in Nepal?",
        a: "It depends on what the website has to do. A company website with several pages usually costs NPR 1,20,000 to 3,50,000, and an online shop with payments NPR 4,00,000 to 12,00,000. Our cost guide explains what makes the difference.",
        link: { href: "/blog/website-design-company-nepal-cost-seo-guide", text: "Read the cost guide" },
    },
    {
        q: "How long does it take to build one?",
        a: "A company website usually takes 2 to 4 weeks, and an online shop 5 to 10 weeks. It goes faster when your photos, prices and texts are ready.",
    },
    {
        q: "Are these free website templates?",
        a: "You can look at every template and try your name on it for free. They are not files to download. When you choose one, we build it for you, change what does not fit, and put it on your own address.",
    },
    {
        q: "Can the design be changed?",
        a: "Yes. The designs are a place to start. Colours, letters, photos, sections and words can all be changed, or parts of two designs can be put together. We can also draw something new.",
    },
    {
        q: "Are the businesses in the samples real?",
        a: "No. We invented the names, people, prices and licence numbers so you can see how a finished website feels. Your website has only your own details.",
    },
    {
        q: "Will people find my website on Google?",
        a: "We build every page so that search engines and AI assistants can read it: clear titles, fast loading, a sitemap and the right business details. No honest company can promise the first place, but this is how you get a fair chance at it.",
    },
    {
        q: "Do you work with businesses outside Kathmandu?",
        a: "Yes. Our office is in Tokha, Kathmandu, and you are welcome to visit. Everything can also be done by phone, WhatsApp and email, so it makes no difference if you are in Pokhara, Biratnagar or abroad.",
    },
    {
        q: "Can the website be in English and Nepali?",
        a: "Yes. We build websites in English, in Nepali or in both with a button to switch.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "CollectionPage",
            "@id": `${URL}#collection`,
            url: URL,
            name: TITLE,
            description: DESCRIPTION,
            isPartOf: { "@id": "https://ojastech.io/#website" },
            about: { "@id": `${URL}#service` },
            mainEntity: {
                "@type": "ItemList",
                numberOfItems: DESIGNS.length,
                itemListElement: DESIGNS.map((d, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: `${heading(d)}: ${d.name}`,
                    url: `https://ojastech.io${designPath(d.slug)}`,
                    image: `https://ojastech.io${photo(d.slug, "home")}`,
                })),
            },
        },
        {
            "@type": "Service",
            "@id": `${URL}#service`,
            name: "Website design and development",
            serviceType: "Website design",
            provider: { "@id": "https://ojastech.io/#organization" },
            areaServed: { "@type": "Country", name: "Nepal" },
            url: URL,
            offers: [
                { "@type": "Offer", name: "Company website", url: URL, priceSpecification: { "@type": "PriceSpecification", priceCurrency: "NPR", minPrice: TIERS.site.min, maxPrice: TIERS.site.max } },
                { "@type": "Offer", name: "Online shop or portal", url: URL, priceSpecification: { "@type": "PriceSpecification", priceCurrency: "NPR", minPrice: TIERS.shop.min, maxPrice: TIERS.shop.max } },
            ],
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://ojastech.io" },
                { "@type": "ListItem", position: 2, name: "Website designs", item: URL },
            ],
        },
        {
            "@type": "FAQPage",
            "@id": `${URL}#faq`,
            mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
    ],
};

/** "a restaurant", "an online shop"… for the sentence at the top. */
const LABELS: Record<string, string> = {
    restaurant: "a restaurant",
    ecommerce: "an online shop",
    hotel: "a hotel",
    school: "a school",
    "trekking-agency": "a trekking agency",
    "clinic-hospital": "a clinic",
    "real-estate": "a property company",
    "beauty-salon": "a beauty salon",
    "manpower-open-world": "a manpower agency",
    "software-startup": "a startup",
    "gym-fitness": "a gym",
    "grocery-delivery": "a grocery shop",
    "law-firm": "a law firm",
    "interior-design": "an interior designer",
    "education-consultancy": "a consultancy",
    ngo: "an NGO",
    "handicraft-export": "a handicraft maker",
    "news-portal": "a newspaper",
};

export default function WebsiteDesignsPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <div className="min-h-screen bg-pearl text-ink-950">
                <Navbar />
                <main>
                    <section className="pb-16 pt-[116px] md:pb-20 md:pt-[130px]">
                        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
                            <h1 className="max-w-[16ch] font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.032em] sm:text-[56px] lg:max-w-none lg:text-[64px]">Website designs you can try on</h1>
                            <p className="mb-6 mt-4 max-w-[64ch] text-[18px] leading-relaxed text-ink-700">Twenty website templates for businesses in Nepal, each one a working website and no two alike. We design and build them in Kathmandu.</p>
                            <TryIt items={DESIGNS.filter((d) => LABELS[d.slug]).map((d) => ({ slug: d.slug, demo: demoPath(d), label: LABELS[d.slug], heading: heading(d), colour: d.colour, manpower: d.group === "manpower" }))} />
                        </div>
                    </section>

                    <section aria-labelledby="all-designs" className="bleed-band-white">
                        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
                            <h2 id="all-designs" className="bleed-title mb-7 text-4xl sm:text-5xl">
                                All twenty designs
                            </h2>
                            <Gallery
                                groups={GROUPS.map((g) => ({ ...g }))}
                                items={DESIGNS.map((d) => ({ slug: d.slug, demo: demoPath(d), name: d.name, heading: heading(d), line: d.line, colour: d.colour, group: d.group }))}
                            />
                        </div>
                    </section>

                    <section aria-labelledby="kinds" className="bleed-band-peach">
                        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
                            <h2 id="kinds" className="bleed-title text-4xl sm:text-5xl">
                                Website design for your kind of business
                            </h2>
                            <p className="mb-8 mt-4 max-w-[62ch] text-[18px] leading-relaxed text-ink-700">Find what you do. Each name leads to the design that fits it best.</p>
                            <ul className="columns-2 gap-x-8 sm:columns-3 lg:columns-5">
                                {KINDS.map(([name, slug]) => (
                                    <li key={name} className="break-inside-avoid border-b border-ink-950/10">
                                        <Link href={designPath(slug)} className="flex min-h-11 items-center py-1.5 text-[17px] font-semibold leading-snug text-ink-950 underline-offset-4 hover:text-apricot-600 hover:underline">
                                            {name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    <section aria-labelledby="questions" className="bleed-section">
                        <div className="mx-auto grid max-w-[1360px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:px-10">
                            <h2 id="questions" className="bleed-title text-4xl sm:text-5xl">
                                Before you ask us
                            </h2>
                            <dl className="divide-y divide-ink-950/10 border-y border-ink-950/10">
                                {FAQS.map((f) => (
                                    <div key={f.q} className="py-6">
                                        <dt className="font-display text-[20px] font-extrabold leading-snug tracking-[-0.01em]">{f.q}</dt>
                                        <dd className="mt-2 max-w-[68ch] text-[17px] leading-relaxed text-ink-700">
                                            {f.a}
                                            {f.link && (
                                                <Link href={f.link.href} className="mt-1 flex min-h-11 w-fit items-center font-semibold text-apricot-600 underline-offset-4 hover:underline">
                                                    {f.link.text}
                                                </Link>
                                            )}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </section>
                    <BuildSection />
                </main>
                <Footer />
            </div>
        </>
    );
}
