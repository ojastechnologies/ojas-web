import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiExternalLink } from "react-icons/hi";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/mainLayout/footer";
import {
    COMPANY_LEGAL,
    COMPANY_STATS,
    CONTACT_INFO,
    EASYSHRAM_URL,
    SEARCHMED_ANDROID_APP_URL,
    SEARCHMED_DESKTOP_APP_URL,
    SEARCHMED_PATIENT_APP_URL,
} from "../constants";

const URL = "https://ojastech.io/software-development-nepal";
const DESCRIPTION =
    "Software company in Tokha, Kathmandu. We build business software, mobile apps, websites and AI tools. See our work, prices in NPR and how a project runs.";

export const metadata: Metadata = {
    title: "Software Company in Kathmandu, Nepal",
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
        title: "Software Company in Kathmandu, Nepal | Ojas Technologies",
        description: DESCRIPTION,
        url: URL,
        siteName: "Ojas Technologies",
        type: "website",
        images: [{ url: "/img/og-ojas.png", width: 1200, height: 630, alt: "Ojas Technologies, a software company in Kathmandu, Nepal" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Software Company in Kathmandu, Nepal | Ojas Technologies",
        description: DESCRIPTION,
        images: ["/img/og-ojas.png"],
    },
};

// Written out, not counted up: a counter reads "0+" to search engines and to anyone without JavaScript.
const stats = [
    { value: COMPANY_STATS.yearsExperience, label: "Years of experience" },
    { value: COMPANY_STATS.teamSize, label: "Engineers and designers" },
    { value: COMPANY_STATS.projectsDelivered, label: "Projects delivered" },
    { value: COMPANY_STATS.countries, label: "Countries served" },
];

const services = [
    { title: "Business software", body: "Systems made for the way your office works: customers, stock, bookings, billing, staff and reports in one place, in English and Nepali.", href: "/portfolio", cta: "See what we have built" },
    { title: "Websites and online shops", body: "Company websites, online shops and customer portals that open fast on a phone. Payments with eSewa, Khalti, ConnectIPS or Stripe.", href: "/website-designs", cta: "Try 20 website designs" },
    { title: "Mobile and desktop apps", body: "One app for Android and iPhone, and for Windows or Mac when you need it. We put it in the app stores for you.", href: "/portfolio", cta: "See our apps" },
    { title: "AI assistants", body: "An assistant that answers from your own documents and shows where each answer came from. Also AI that does repeated office tasks.", href: "/#rag", cta: "How our AI answers" },
    { title: "Cloud and old systems", body: "We move software to the cloud, make slow systems faster, and rebuild old .NET and web systems step by step while you keep working.", href: "/contact", cta: "Ask about your system" },
    { title: "Developers for your team", body: ".NET, React, mobile and DevOps engineers who join your team by the month and work in your own tools.", href: "/hire-developers", cta: "Hire developers" },
];

type Work = { name: string; what: string; body: string; links: { label: string; href: string }[] };
const work: Work[] = [
    {
        name: "easyShram",
        what: "Our own product, for manpower agencies in Nepal",
        body: "Candidates, demands, documents, visas, flights and receipts for licensed foreign employment agencies. In English and Nepali, with BS and AD dates. We designed it, built it and run it every day.",
        links: [{ label: "easyshram.com", href: EASYSHRAM_URL }],
    },
    {
        name: "SearchMED",
        what: "Healthcare platform, USA",
        body: "Patients search more than 4 million US healthcare providers and book a time. We built the web platform, the desktop scheduler and the patient apps.",
        links: [
            { label: "Google Play", href: SEARCHMED_ANDROID_APP_URL },
            { label: "App Store", href: SEARCHMED_PATIENT_APP_URL },
            { label: "Microsoft Store", href: SEARCHMED_DESKTOP_APP_URL },
        ],
    },
    {
        name: "LeanLaw",
        what: "Billing software for law firms, USA",
        body: "Time tracking, invoices and trust accounts for law firms, connected to QuickBooks Online, on the web and as mobile apps.",
        links: [{ label: "leanlaw.co", href: "https://leanlaw.co" }],
    },
    {
        name: "Vision Sign Advertising",
        what: "Company website, Lalitpur",
        body: "A website for a printing, advertising and event company, with its services and a gallery of its work.",
        links: [],
    },
];

const steps = [
    { title: "Talk", time: "Free", body: "Tell us the problem, in Nepali or English. We ask how the work is done today and who will use the software." },
    { title: "Plan", time: "About 2 weeks", body: "You get a list of what will be built, a first version to click through, a price and a timeline. The scope is fixed before you go on." },
    { title: "Build", time: "In small parts", body: "You see working software regularly and can change your mind early, when a change is still cheap. We test each part." },
    { title: "Launch and look after", time: "Ongoing", body: "We put it live, show your team how to use it, and hand over the documents. Then we fix, improve and keep it safe." },
];

const prices = [
    { what: "Company website", example: "6 to 12 pages, blog, contact forms", cost: "NPR 1,20,000 to 3,50,000", time: "2 to 4 weeks" },
    { what: "Online shop or portal", example: "Customer login, payments, admin panel", cost: "NPR 4,00,000 to 12,00,000", time: "5 to 10 weeks" },
    { what: "Full business system", example: "Many users and roles, reports, mobile app", cost: "From NPR 12,00,000", time: "10 to 20 weeks or more" },
];

const faqs = [
    {
        q: "How much does custom software cost in Nepal?",
        a: "With us, a company website usually costs NPR 1,20,000 to 3,50,000, an online shop or portal NPR 4,00,000 to 12,00,000, and a full business system starts at about NPR 12,00,000. The number of screens, users and connections to other systems changes the price most. You get a written price before any building starts.",
    },
    {
        q: "Do you work with small businesses in Nepal?",
        a: "Yes. Many projects start small: one website, or one part of the office work that takes too much time in Excel. You can add more later.",
    },
    {
        q: "Can we meet you in person?",
        a: "Our office is in Tokha, Kathmandu. Call or write first and we agree on a time. We also work with clients outside the valley and abroad by phone and video.",
    },
    {
        q: "Who owns the software and the data?",
        a: "Ask this before you sign with any company, and have the answer in the contract: who owns the code, where the data is kept, and what you receive if you stop working together. Ask us too.",
    },
    {
        q: "Do you look after the software after it is live?",
        a: "Yes. Software needs updates, backups and small changes. Plan about 15 to 20 percent of the building cost a year for this. We can do it for you, or hand everything over to your own team.",
    },
    {
        q: "Is Ojas Technologies a registered company?",
        a: `Yes. ${COMPANY_LEGAL.name} is registered in Nepal, with registration number ${COMPANY_LEGAL.regNo} and PAN ${COMPANY_LEGAL.pan}.`,
    },
];

const pageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebPage",
            "@id": `${URL}#webpage`,
            url: URL,
            name: "Software Company in Kathmandu, Nepal",
            description: DESCRIPTION,
            inLanguage: "en",
            isPartOf: { "@id": "https://ojastech.io/#website" },
            about: { "@id": "https://ojastech.io/#organization" },
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://ojastech.io" },
                { "@type": "ListItem", position: 2, name: "Software company in Nepal", item: URL },
            ],
        },
        {
            "@type": "FAQPage",
            "@id": `${URL}#faq`,
            mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
        },
    ],
};

const WRAP = "max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10";
const LINK = "inline-flex items-center gap-1.5 text-sm font-semibold text-apricot-600 hover:text-navy-900 transition-colors";

export default function SoftwareDevelopmentNepalPage() {
    const map = CONTACT_INFO[0].href;

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
            <main className="min-h-screen bg-pearl text-ink-950 overflow-x-hidden">
                <Navbar />

                <section className="pt-[116px] md:pt-[130px] pb-12">
                    <div className={WRAP}>
                        <div className="grid lg:grid-cols-12 gap-8 items-center mb-8">
                            <div className="lg:col-span-7">
                                <span className="chip-apricot mb-4">Tokha, Kathmandu</span>
                                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.03em] leading-[1.02] text-ink-950 mb-5">
                                    A software company in Kathmandu, <span className="text-navy-900">Nepal</span>
                                </h1>
                                <p className="text-[16px] text-ink-500 leading-relaxed max-w-2xl mb-7">
                                    Ojas Technologies builds business software, mobile apps, websites and AI tools for companies in Nepal and abroad. We also run our own product, easyShram, so we know what it takes to keep software working every day.
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    <Link href="/contact" className="btn-apricot">Tell us what you need <HiArrowRight className="w-4 h-4" /></Link>
                                    <Link href="#prices" className="btn-navy">See prices</Link>
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden bg-white border border-ink-950/[0.09] shadow-[0_28px_60px_-24px_rgba(17,24,39,0.2)]">
                                    <Image src="/img/art/engineering-prism-3d.jpg" alt="" fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
                                </div>
                            </div>
                        </div>

                        <dl className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {stats.map((stat) => (
                                <div key={stat.label} className="flex flex-col-reverse rounded-[22px] bg-peach border border-apricot-500/20 px-5 py-7 text-center">
                                    <dt className="text-xs sm:text-sm text-ink-500 mt-1.5">{stat.label}</dt>
                                    <dd className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">{stat.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <section className="bleed-band-white">
                    <div className={WRAP}>
                        <div className="max-w-2xl mb-12">
                            <span className="bleed-eyebrow mb-2.5">What we build</span>
                            <h2 className="bleed-title text-3xl sm:text-5xl mb-3">Software development in Nepal, from one team</h2>
                            <p className="text-ink-500 leading-relaxed">Design, programming, testing and support under one roof. You talk to the people who do the work.</p>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {services.map((svc) => (
                                <div key={svc.title} className="bleed-card !bg-pearl p-7 flex flex-col">
                                    <h3 className="font-display text-xl font-extrabold text-ink-950 mb-2">{svc.title}</h3>
                                    <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-5">{svc.body}</p>
                                    <Link href={svc.href} className={LINK}>
                                        {svc.cta} <HiArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bleed-section">
                    <div className={WRAP}>
                        <div className="max-w-2xl mb-12">
                            <span className="bleed-eyebrow mb-2.5">Our work</span>
                            <h2 className="bleed-title text-3xl sm:text-5xl mb-3">Software you can open and try</h2>
                            <p className="text-ink-500 leading-relaxed">Any company can write a good page about itself. Look at what is running.</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-5">
                            {work.map((w) => (
                                <div key={w.name} className="bleed-panel p-7 flex flex-col">
                                    <h3 className="font-display text-2xl font-extrabold text-ink-950">{w.name}</h3>
                                    <p className="text-sm font-semibold text-navy-900 mt-1 mb-3">{w.what}</p>
                                    <p className="text-sm text-ink-500 leading-relaxed flex-1">{w.body}</p>
                                    {w.links.length > 0 && (
                                        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5">
                                            {w.links.map((l) => (
                                                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                                                    {l.label} <HiExternalLink className="w-4 h-4" />
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                        <Link href="/portfolio" className={`${LINK} mt-8`}>
                            See the full portfolio <HiArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </section>

                <section id="prices" className="bleed-band-peach scroll-mt-20">
                    <div className={WRAP}>
                        <div className="max-w-2xl mb-10">
                            <span className="bleed-eyebrow mb-2.5">Prices</span>
                            <h2 className="bleed-title text-3xl sm:text-5xl mb-3">What software costs in Nepal</h2>
                            <p className="text-ink-500 leading-relaxed">These are our usual ranges. Your price is written down before any building starts.</p>
                        </div>
                        <ul className="grid md:grid-cols-3 gap-5">
                            {prices.map((p) => (
                                <li key={p.what} className="bleed-panel p-7">
                                    <h3 className="font-display text-xl font-extrabold text-ink-950">{p.what}</h3>
                                    <p className="font-display text-2xl font-extrabold text-navy-900 mt-3">{p.cost}</p>
                                    <p className="text-sm font-semibold text-ink-950 mt-2">{p.time}</p>
                                    <p className="text-sm text-ink-500 leading-relaxed mt-3">{p.example}</p>
                                </li>
                            ))}
                        </ul>
                        <Link href="/blog/custom-software-development-cost" className={`${LINK} mt-6`}>
                            What makes software cost more or less <HiArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </section>

                <section className="bleed-section">
                    <div className={WRAP}>
                        <div className="max-w-2xl mb-12">
                            <span className="bleed-eyebrow mb-2.5">How we work</span>
                            <h2 className="bleed-title text-3xl sm:text-5xl">Four steps, and no surprises</h2>
                        </div>
                        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {steps.map((s, i) => (
                                <li key={s.title} className="bleed-card p-7">
                                    <span className="font-mono text-xs text-apricot-600 font-semibold block mb-4">{i + 1} · {s.time}</span>
                                    <h3 className="font-display text-xl font-extrabold text-ink-950 mb-2.5">{s.title}</h3>
                                    <p className="text-sm text-ink-500 leading-relaxed">{s.body}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section className="bleed-band-white">
                    <div className={`${WRAP} grid lg:grid-cols-12 gap-10`}>
                        <div className="lg:col-span-7">
                            <span className="bleed-eyebrow mb-2.5">Before you choose</span>
                            <h2 className="bleed-title text-3xl sm:text-4xl mb-5">What to ask any software company in Nepal</h2>
                            <ul className="list-disc ps-5 space-y-3 text-[15px] text-ink-500 leading-relaxed">
                                <li>Can I open something you built, today, on my own phone?</li>
                                <li>Who will write the software, and can I talk to them?</li>
                                <li>What exactly is in this price, and what costs extra?</li>
                                <li>Who owns the code and the data when we finish?</li>
                                <li>What happens when something breaks after the launch?</li>
                            </ul>
                            <Link href="/blog/top-software-companies-nepal" className={`${LINK} mt-6`}>
                                Compare software companies in Nepal <HiArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="lg:col-span-5">
                            <div className="bleed-panel !bg-pearl p-7">
                                <h2 className="font-display text-2xl font-extrabold text-ink-950 mb-5">Our office</h2>
                                <dl className="space-y-4 text-sm">
                                    <div>
                                        <dt className="font-semibold text-ink-950">Address</dt>
                                        <dd className="text-ink-500">
                                            {COMPANY_LEGAL.address}{" "}
                                            <a href={map} target="_blank" rel="noopener noreferrer" className="font-semibold text-apricot-600 hover:text-navy-900">Map</a>
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-ink-950">Hours</dt>
                                        <dd className="text-ink-500">Monday to Friday, 9:00 to 18:00</dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-ink-950">Phone and WhatsApp</dt>
                                        <dd>
                                            <a href="tel:+9779714681008" className="font-semibold text-apricot-600 hover:text-navy-900">+977 9714681008</a>
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-ink-950">Second phone</dt>
                                        <dd>
                                            <a href="tel:+9779714680443" className="font-semibold text-apricot-600 hover:text-navy-900">+977 9714680443</a>
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-ink-950">Languages</dt>
                                        <dd className="text-ink-500">Nepali and English</dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-ink-950">Registration</dt>
                                        <dd className="text-ink-500">Reg. No. {COMPANY_LEGAL.regNo}, PAN {COMPANY_LEGAL.pan}</dd>
                                    </div>
                                </dl>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bleed-band-peach !border-t-0">
                    <div className={WRAP}>
                        <div className="max-w-2xl mb-10">
                            <span className="bleed-eyebrow mb-2.5">Questions</span>
                            <h2 className="bleed-title text-3xl sm:text-5xl">What people ask us first</h2>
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
                    <div className={WRAP}>
                        <div className="navy-surface rounded-[28px] px-6 py-14 md:py-16 text-center">
                            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-4 max-w-2xl mx-auto">Tell us what takes too much time in your office</h2>
                            <p className="text-white/80 max-w-xl mx-auto mb-8">The first talk is free, in Nepali or English. We answer within 24 hours.</p>
                            <Link href="/contact" className="btn-apricot !px-7 !py-3.5">Contact us <HiArrowRight className="w-4 h-4" /></Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
