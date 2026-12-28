"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { HiExternalLink, HiX } from "react-icons/hi";
import { HiComputerDesktop, HiDevicePhoneMobile, HiPlay } from "react-icons/hi2";
import { BrowserFrame, panel } from "./browser-frame";
import { useSampleName } from "./use-sample-name";

/**
 * The sample itself, in the page. A photo until someone presses "Try it here", so the page stays light.
 * On a phone the sample opens in its own tab: a website inside a website is hard to scroll there.
 */
export function LivePreview({ slug, demo, colour, heading, manpower }: { slug: string; demo: string; colour: string; heading: string; manpower: boolean }) {
    const [running, setRunning] = useState(false);
    const [phone, setPhone] = useState(false);
    const [name, setName] = useSampleName();
    const [settled, setSettled] = useState("");
    useEffect(() => {
        const t = setTimeout(() => setSettled(name), 600);
        return () => clearTimeout(t);
    }, [name]);
    const quiet = "btn-outline-bleed min-h-11 !py-2";
    return (
        <div style={panel(colour)} className="rounded-[26px] p-3 sm:p-6 lg:p-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
                <div className="hidden items-center gap-3 md:flex">
                    <div role="group" aria-label="Screen size" className="flex gap-1 rounded-full bg-white p-1">
                        {[false, true].map((p) => (
                            <button
                                key={String(p)}
                                type="button"
                                aria-pressed={running && phone === p}
                                onClick={() => {
                                    setPhone(p);
                                    setRunning(true);
                                }}
                                className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[15px] font-semibold ${running && phone === p ? "bg-navy-900 text-white" : "text-ink-950 hover:bg-peach"}`}
                            >
                                {p ? <HiDevicePhoneMobile aria-hidden className="h-4 w-4" /> : <HiComputerDesktop aria-hidden className="h-4 w-4" />}
                                {p ? "Phone" : "Computer"}
                            </button>
                        ))}
                    </div>
                    <input
                        aria-label="Your business’s name, shown inside the sample"
                        value={name}
                        maxLength={32}
                        autoComplete="off"
                        placeholder="Put your name on it"
                        onChange={(e) => {
                            setName(e.target.value);
                            setRunning(true);
                        }}
                        className="h-[52px] w-[230px] rounded-full border border-ink-950/15 bg-white px-5 text-[15px] font-semibold text-ink-950 placeholder:font-medium placeholder:text-ink-500"
                    />
                </div>
                <div className="flex gap-2">
                    {running && (
                        <button type="button" onClick={() => setRunning(false)} className={quiet}>
                            <HiX aria-hidden className="h-4 w-4" /> Stop
                        </button>
                    )}
                    <a href={demo} target="_blank" rel="noopener" className={quiet}>
                        Open the live sample <span className="sr-only">(new tab)</span>
                        <HiExternalLink aria-hidden className="h-4 w-4" />
                    </a>
                </div>
            </div>
            {running ? (
                <BrowserFrame className={`mx-auto ${phone ? "max-w-[390px] rounded-[28px]" : ""}`}>
                    <p role="status" className="absolute inset-0 flex items-center justify-center text-ink-700">
                        Opening the sample…
                    </p>
                    <iframe key={`${phone}${manpower ? settled : ""}`} src={demo} title={`Sample: ${heading}`} className="relative block h-[min(760px,80svh)] w-full border-0" />
                </BrowserFrame>
            ) : (
                <BrowserFrame>
                    <Image src={`/website-designs/${slug}/home.webp`} alt={`${heading}: the first screen of the sample`} width={1200} height={750} preload sizes="(min-width: 1360px) 1216px, 94vw" className="w-full" />
                    <button type="button" onClick={() => setRunning(true)} className="absolute inset-0 hidden items-end justify-center pb-8 md:flex">
                        <span className="btn-apricot !px-7 !py-3.5 !text-base">
                            <HiPlay aria-hidden className="h-5 w-5" /> Try it here
                        </span>
                    </button>
                </BrowserFrame>
            )}
        </div>
    );
}
