"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HiArrowRight } from "react-icons/hi";

const KINDS = [
    { slug: "restaurant", word: "restaurants", colour: "#cfe3e0" },
    { slug: "hotel", word: "hotels", colour: "#cfe4ee" },
    { slug: "ecommerce", word: "online shops", colour: "#d3d8ec" },
    { slug: "school", word: "schools", colour: "#fdf0c4" },
    { slug: "clinic-hospital", word: "clinics", colour: "#d2dbf7" },
    { slug: "trekking-agency", word: "trekking agencies", colour: "#fcd9c8" },
    { slug: "beauty-salon", word: "salons", colour: "#f1c9d5" },
    { slug: "gym-fitness", word: "gyms", colour: "#edfac9" },
    { slug: "real-estate", word: "property companies", colour: "#cbe7dc" },
    { slug: "education-consultancy", word: "consultancies", colour: "#dcd2fa" },
    { slug: "ngo", word: "charities", colour: "#cdd7f9" },
    { slug: "manpower-marigold", word: "manpower agencies", colour: "#fcecc0" },
];

/** The home page's way to /website-designs: one long sentence, where every kind of business shows its website. */
export function WebsiteDesignsPreview() {
    const [on, setOn] = useState(0);
    // A picture is loaded the first time its word is pointed at, then kept so it can fade.
    const [seen, setSeen] = useState([0]);
    const show = (i: number) => {
        setOn(i);
        setSeen((s) => (s.includes(i) ? s : [...s, i]));
    };
    return (
        <section id="websites" aria-labelledby="websites-title" style={{ backgroundColor: KINDS[on].colour }} className="scroll-mt-20 border-y border-ink-950/[0.09] py-16 transition-colors duration-700 md:py-24">
            <div className="mx-auto grid max-w-[1360px] items-center gap-x-14 gap-y-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:px-10">
                <div>
                    <h2 id="websites-title" className="font-display text-[30px] font-extrabold leading-[1.28] tracking-[-0.028em] text-ink-950 sm:text-[42px] sm:leading-[1.22]">
                        We design websites for{" "}
                        {KINDS.map((k, i) => (
                            <span key={k.slug}>
                                {i === KINDS.length - 1 && "and "}
                                <Link
                                    href={`/website-designs/${k.slug}`}
                                    onPointerEnter={() => show(i)}
                                    onFocus={() => show(i)}
                                    className={`underline decoration-[3px] underline-offset-[7px] transition-colors duration-300 ${on === i ? "text-apricot-600 decoration-apricot-500" : "decoration-ink-950/20 hover:decoration-apricot-500"}`}
                                >
                                    {k.word}
                                </Link>
                                {i < KINDS.length - 1 ? ", " : "."}
                            </span>
                        ))}
                    </h2>
                    <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed text-ink-700">Twenty website designs are open for you to try. Type your business name and see it on each one.</p>
                    <Link href="/website-designs" className="btn-navy mt-8 !px-7 !py-4 !text-base">
                        See all 20 website designs <HiArrowRight aria-hidden className="h-4 w-4" />
                    </Link>
                </div>
                <div aria-hidden className="overflow-hidden rounded-2xl border border-ink-950/10 bg-white shadow-[0_34px_70px_-32px_rgba(11,22,44,0.45)]">
                    <div className="flex h-7 items-center gap-1.5 border-b border-ink-950/10 px-3.5">
                        {[0, 1, 2].map((i) => (
                            <span key={i} className="h-2 w-2 rounded-full bg-ink-950/15" />
                        ))}
                    </div>
                    <div className="relative aspect-[8/5]">
                        {seen.map((i) => (
                            <Image
                                key={i}
                                src={`/website-designs/${KINDS[i].slug}/home.webp`}
                                alt=""
                                fill
                                sizes="(min-width: 1024px) 620px, 92vw"
                                className={`object-cover object-left-top transition-opacity duration-500 ${on === i ? "opacity-100" : "opacity-0"}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
