"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HiExternalLink } from "react-icons/hi";
import { BrowserFrame, panel } from "./browser-frame";

/** What a card needs. Passed in, so the long texts stay out of the browser's download. */
export type GalleryItem = { slug: string; demo: string; name: string; heading: string; line: string; colour: string; group: string };

/** Two wide cards, then three smaller ones. */
const SPANS = ["lg:col-span-6", "lg:col-span-6", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];
/** The last tile fills what is left of its row. */
const LAST = ["lg:col-span-12", "lg:col-span-6", "lg:col-span-12", "lg:col-span-8", "lg:col-span-4"];

function Card({ item, small }: { item: GalleryItem; small: boolean }) {
    // The long photo loads only when someone points at the card or tabs to it.
    const [near, setNear] = useState(false);
    return (
        <article className="group relative flex h-full flex-col" onPointerEnter={() => setNear(true)} onFocus={() => setNear(true)}>
            <div style={panel(item.colour)} className={`relative overflow-hidden rounded-[26px] px-6 pt-7 sm:px-9 sm:pt-9 ${small ? "lg:px-6 lg:pt-6" : ""}`}>
                <BrowserFrame className="rounded-b-none border-b-0 shadow-[0_24px_50px_-26px_rgba(11,22,44,0.4)] transition-transform duration-500 group-focus-within:-translate-y-1.5 group-hover:-translate-y-1.5 motion-reduce:transform-none">
                    <div className="design-window relative aspect-[8/5] overflow-hidden">
                        <Image src={`/website-designs/${item.slug}/home.webp`} alt={`${item.heading}: ${item.name}, first screen`} fill sizes={small ? "(min-width: 1024px) 370px, 92vw" : "(min-width: 1024px) 560px, 92vw"} className="object-cover object-left-top" />
                        {near && (
                            // eslint-disable-next-line @next/next/no-img-element -- one long photo, already small, shown on hover only
                            <img src={`/website-designs/${item.slug}/long.webp`} alt="" className="design-long absolute inset-x-0 top-0 w-full" />
                        )}
                    </div>
                </BrowserFrame>
                <div aria-hidden className={`absolute -bottom-5 right-3 w-[72px] overflow-hidden rounded-[12px] border-[3px] border-navy-900 bg-white sm:right-5 sm:w-[112px] sm:rounded-[14px] ${small ? "lg:right-3 lg:w-[68px]" : "lg:w-[104px]"}`}>
                    <Image src={`/website-designs/${item.slug}/phone.webp`} alt="" width={280} height={606} sizes="112px" className="w-full" />
                </div>
            </div>
            <h3 className="mt-5 font-display text-[22px] font-extrabold leading-tight tracking-[-0.02em] text-ink-950">
                <Link href={`/website-designs/${item.slug}`} className="outline-none after:absolute after:inset-0 after:rounded-[26px] group-hover:text-apricot-600 focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-apricot-500">
                    {item.heading}
                </Link>
            </h3>
            <p className="mt-1.5 max-w-[50ch] text-[16px] leading-relaxed text-ink-500">
                <span className="font-semibold text-ink-700">{item.name}.</span> {item.line}
            </p>
            <a href={item.demo} target="_blank" rel="noopener" className="relative z-10 mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-1 text-[15px] font-semibold text-apricot-600 underline-offset-4 hover:underline">
                Open the live sample <span className="sr-only">of {item.name} (new tab)</span>
                <HiExternalLink aria-hidden className="h-4 w-4" />
            </a>
        </article>
    );
}

/** Every design as a photo of the real sample. All are in the HTML; the buttons only narrow the list. */
export function Gallery({ items, groups }: { items: GalleryItem[]; groups: { key: string; label: string }[] }) {
    const [group, setGroup] = useState("all");
    const shown = group === "all" ? items : items.filter((i) => i.group === group);
    return (
        <>
            <div role="group" aria-label="Show designs for" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
                {[{ key: "all", label: "All" }, ...groups].map(({ key, label }) => (
                    <button
                        key={key}
                        type="button"
                        aria-pressed={group === key}
                        onClick={() => setGroup(key)}
                        className={`min-h-11 shrink-0 rounded-full border px-5 text-[15px] font-semibold transition-colors ${group === key ? "border-navy-900 bg-navy-900 text-white" : "border-ink-950/15 bg-white text-ink-950 hover:border-apricot-500 hover:text-apricot-600"}`}
                    >
                        {label}
                    </button>
                ))}
            </div>
            <p role="status" className="sr-only">
                {shown.length} designs
            </p>
            <ul className="mt-9 grid gap-x-7 gap-y-12 lg:grid-cols-12 lg:gap-y-14">
                {shown.map((item, i) => (
                    <li key={item.slug} className={`design-card ${SPANS[i % 5]}`}>
                        <Card item={item} small={i % 5 > 1} />
                    </li>
                ))}
                <li className={LAST[shown.length % 5]}>
                    <div className="flex h-full min-h-[260px] flex-col justify-center rounded-[26px] bg-peach-deep p-8 sm:p-10">
                        <p className="font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-ink-950">Your business isn’t here?</p>
                        <p className="mt-2 max-w-[46ch] text-[17px] leading-relaxed text-ink-700">Most websites start from an empty page anyway. Tell us what you do, and we will draw one for it.</p>
                        <a href="#build" className="btn-navy mt-6 self-start">
                            Tell us about it
                        </a>
                    </div>
                </li>
            </ul>
        </>
    );
}
