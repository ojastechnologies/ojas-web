"use client";
import Image from "next/image";
import { HiArrowRight } from "react-icons/hi";
import { SiAppstore } from "react-icons/si";
import { SEARCHMED_PATIENT_APP_URL } from "@/app/constants";

const clients = [
  { name: "SearchMED", logo: "/img/clients/searchmed-wordmark.png", w: 114, h: 38, dark: false, label: false, cls: "h-[30px] w-auto" },
  { name: "LeanLaw", logo: "/img/clients/leanlaw.png", w: 102, h: 28, dark: false, label: false, cls: "h-[26px] w-auto" },
  { name: "AeroTechLabs", logo: "/img/clients/aerotechlabs.png", w: 112, h: 24, dark: true, label: false, cls: "h-[18px] w-auto" },
  { name: "Vision Sign Advertising", logo: "/img/clients/visionsign.png", w: 68, h: 34, dark: false, label: false, cls: "h-[32px] w-auto" },
  { name: "easyShram", logo: "/img/clients/easyshram.png", w: 28, h: 28, dark: false, label: true, round: true, cls: "h-[28px] w-[28px]" },
];

export function Clients() {
  return (
    <section className="bg-white border-b border-ink-950/[0.09] py-6">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3.5">
            {clients.map((c) => (
              <div
                key={c.name}
                className={`inline-flex items-center gap-2.5 ${
                  c.dark ? "bg-ink-950 px-3 py-1.5 rounded-lg" : ""
                }`}
              >
                <Image
                  src={c.logo}
                  alt={c.name}
                  width={c.w}
                  height={c.h}
                  className={`object-contain ${c.cls} ${c.round ? "rounded-md" : ""}`}
                />
                {c.label && (
                  <span className="font-display text-[15px] font-extrabold text-ink-950">
                    {c.name}
                  </span>
                )}
              </div>
            ))}
            <div className="inline-flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-rose-500 to-apricot-500 text-white font-display text-xs font-extrabold flex items-center justify-center">
                T
              </span>
              <span className="font-display text-[15px] font-extrabold text-ink-950">Tarangini</span>
            </div>
          </div>

          <a
            href={SEARCHMED_PATIENT_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-peach border border-apricot-500/20 text-xs font-semibold text-ink-950 hover:border-navy-900/40 hover:bg-navy-50 transition-all self-start lg:self-auto shrink-0"
          >
            <Image
              src="/img/clients/searchmed-mark.png"
              alt="SearchMED app icon"
              width={18}
              height={18}
              className="rounded-sm object-contain"
            />
            <SiAppstore className="w-3.5 h-3.5 text-navy-900" />
            <span>SearchMED Patient Portal</span>
            <HiArrowRight className="w-3.5 h-3.5 text-apricot-600 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
