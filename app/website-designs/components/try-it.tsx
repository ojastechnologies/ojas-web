"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HiArrowRight, HiExternalLink } from "react-icons/hi";
import { BrowserFrame, panel } from "./browser-frame";
import { SampleFrame } from "./sample-frame";
import { useSampleName } from "./use-sample-name";

export type TryItem = { slug: string; demo: string; label: string; heading: string; colour: string; manpower: boolean };

const address = (name: string) => `www.${name.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "your-business"}.com.np`;

/**
 * The first screen of the list: "My business is called … and we run a …". The window under it is a photo
 * until someone fills in the sentence; then it is the real sample, with their name in it.
 */
export function TryIt({ items }: { items: TryItem[] }) {
    const [name, setName] = useSampleName();
    const [slug, setSlug] = useState(items[0].slug);
    const [live, setLive] = useState(false);
    const [phone, setPhone] = useState(false);
    const [settled, setSettled] = useState("");
    const item = items.find((i) => i.slug === slug) ?? items[0];

    useEffect(() => {
        const small = window.matchMedia("(max-width: 640px)");
        const set = () => setPhone(small.matches);
        set();
        small.addEventListener("change", set);
        return () => small.removeEventListener("change", set);
    }, []);
    // The manpower samples read the name when they open, so they open again once the typing stops.
    useEffect(() => {
        const t = setTimeout(() => setSettled(name), 600);
        return () => clearTimeout(t);
    }, [name]);

    const field = "rounded-xl border-b-[3px] border-apricot-500 bg-white px-3 py-1 font-display leading-[1.35] font-extrabold text-navy-900 placeholder:text-ink-400 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-apricot-500";
    return (
        <div>
            <p className="font-display text-[22px] font-bold leading-[1.9] tracking-[-0.02em] text-ink-950 sm:text-[28px] sm:leading-[2]">
                <label htmlFor="try-name">My business is called</label>{" "}
                <input
                    id="try-name"
                    value={name}
                    maxLength={32}
                    autoComplete="off"
                    placeholder="your name here"
                    onChange={(e) => {
                        setName(e.target.value);
                        setLive(true);
                    }}
                    className={`${field} w-full max-w-[11.5em] sm:w-[10em]`}
                />{" "}
                <label htmlFor="try-kind">and I need a website for</label>{" "}
                <select
                    id="try-kind"
                    value={slug}
                    onChange={(e) => {
                        setSlug(e.target.value);
                        setLive(true);
                    }}
                    className={`${field} max-w-full cursor-pointer`}
                >
                    {items.map((i) => (
                        <option key={i.slug} value={i.slug}>
                            {i.label}
                        </option>
                    ))}
                </select>
            </p>
            <div style={panel(item.colour)} className="mt-7 overflow-hidden rounded-[26px] px-3 pt-3 transition-colors duration-700 sm:px-8 sm:pt-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-1 sm:mb-5">
                    <p className="text-[15px] font-semibold text-ink-950" aria-live="polite">
                        {live ? (name.trim() ? `This is how it looks for ${name.trim()}.` : "This one is live. Add your name to see it there.") : "Fill in the sentence, and this window becomes your website."}
                    </p>
                    <div className="flex flex-wrap gap-x-5 text-[15px] font-semibold text-navy-900">
                        <Link href={`/website-designs/${item.slug}`} className="inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:underline">
                            About this design <HiArrowRight aria-hidden className="h-4 w-4" />
                        </Link>
                        <a href={item.demo} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:underline">
                            Open it full size <HiExternalLink aria-hidden className="h-4 w-4" />
                            <span className="sr-only">(new tab)</span>
                        </a>
                    </div>
                </div>
                <BrowserFrame address={address(name)} className="rounded-b-none border-b-0 shadow-[0_30px_70px_-30px_rgba(11,22,44,0.35)]">
                    {live ? (
                        <SampleFrame src={item.demo} title={`Sample: ${item.heading}`} width={phone ? 390 : 1360} ratio={phone ? 1.45 : 0.56} reloadOn={item.manpower ? settled : ""} />
                    ) : (
                        <div className="relative aspect-[1/1.1] sm:aspect-[1/0.56]">
                            <Image src={`/website-designs/${item.slug}/home.webp`} alt={`${item.heading}: the first screen of the sample`} fill preload sizes="(min-width: 1360px) 1216px, 94vw" className="object-cover object-left-top" />
                        </div>
                    )}
                </BrowserFrame>
            </div>
        </div>
    );
}
