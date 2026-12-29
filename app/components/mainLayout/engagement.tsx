"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HiArrowRight, HiCheck } from "react-icons/hi";

const MIXES: Record<number, string> = {
  1: "1 Senior Full-Stack Engineer",
  2: "1 .NET / API · 1 React Engineer",
  3: "1 Tech Lead · 1 Backend · 1 Frontend",
  4: "1 Tech Lead · 2 Full-Stack · 1 QA / DevOps",
  5: "1 Tech Lead · 2 Backend · 1 Frontend · 1 QA",
  6: "1 Architect · 3 Engineers · 1 Mobile · 1 QA",
  7: "1 Architect · 4 Engineers · 1 DevOps · 1 QA",
  8: "2 Pods · Full Cross-Functional Delivery Unit",
};

const offers = [
  {
    step: "01",
    name: "Discovery Sprint",
    length: "2 weeks · fixed scope",
    desc: "Align on architecture, roadmap priorities, and ship a working prototype or technical plan before scaling up.",
    gets: ["Scope & milestone plan", "Architecture review", "Working prototype / POC", "Clear delivery estimate"],
  },
  {
    step: "02",
    name: "Product Build",
    length: "End-to-end delivery",
    desc: "Full design, engineering, QA, and cloud launch for web platforms, mobile apps, or AI features inside existing products.",
    gets: ["UI/UX + full-stack team", "Automated tests & CI/CD", "Production launch & SLA", "Full docs & handover"],
    highlight: true,
  },
  {
    step: "03",
    name: "Dedicated Squad",
    length: "Monthly · flexible",
    desc: "Long-term engineers embedded straight into your Slack, Jira, GitHub, and daily standups — scale up or down anytime.",
    gets: ["Senior .NET, React & Mobile", "US EST/PST & EU overlap", "Direct team management", "Zero recruiting overhead"],
  },
];

export function Engagement() {
  const [size, setSize] = useState(4);

  return (
    <section id="teams" className="w-full scroll-mt-20">
      {/* Full-Bleed Royal Navy Outsourcing Band with Squad Slider */}
      <div className="navy-surface py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-apricot-200 mb-3">
              Outsourcing · Kathmandu → Global
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.04] mb-4">
              Scale your delivery squad cleanly.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-relaxed mb-6 max-w-xl">
              Transparent monthly pods with 5+ hours US East Coast overlap and direct Slack &amp; GitHub access.
            </p>

            <div className="rounded-[22px] bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 mb-6">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-sm text-white/80 font-medium">Squad Size</span>
                <strong className="font-display text-2xl font-extrabold text-white">
                  {size} {size === 1 ? "Engineer" : "Engineers"}
                </strong>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                aria-label="Squad size"
                className="w-full accent-apricot-400 my-2 cursor-pointer"
              />
              <div className="text-[13px] text-white/80 font-mono">{MIXES[size]}</div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/hire-developers" className="btn-apricot">
                Build Your Squad <HiArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/software-development-nepal" className="btn-white-pill">
                Our software company in Nepal
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden border border-white/20 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.42)]">
            <Image
              src="/img/art/global-squads-3d.jpg"
              alt="Global software engineering squads collaborating between Kathmandu, US, and Europe"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 3 Engagement Cards */}
      <div className="bleed-section !pb-8">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid md:grid-cols-3 gap-5">
          {offers.map((o) => (
            <div
              key={o.name}
              className={`rounded-[24px] p-7 border flex flex-col ${
                o.highlight ? "bg-peach border-apricot-500/35" : "bg-white border-ink-950/[0.09]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="font-display text-3xl font-extrabold text-navy-900/25 leading-none">{o.step}</span>
                <span className={o.highlight ? "chip-apricot" : "chip-navy"}>{o.length}</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-ink-950 mb-2">{o.name}</h3>
              <p className="text-sm text-ink-500 leading-relaxed mb-5">{o.desc}</p>
              <ul className="space-y-2.5 mt-auto pt-4 border-t border-ink-950/[0.08]">
                {o.gets.map((g) => (
                  <li key={g} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <HiCheck className="w-4 h-4 text-apricot-500 shrink-0 mt-0.5" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
