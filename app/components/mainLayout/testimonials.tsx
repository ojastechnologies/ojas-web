"use client";
import Image from "next/image";
import { TbQuote } from "react-icons/tb";

const testimonials = [
  {
    q: "Ojas built our patient app and provider portal from the ground up, and they still look after our Azure setup today. They take HIPAA seriously without slowing everything down, and they feel like part of our own engineering team.",
    n: "Rafael Morel",
    t: "CTO, SearchMED Inc.",
    l: "Fort Lauderdale, FL",
    logo: "/img/clients/searchmed-mark.png",
    company: "SearchMED",
    wide: false,
    dark: false,
  },
  {
    q: "Their engineers fit into our team with almost no hand-holding. They picked up the legal-billing side of things quickly and were shipping production code from the first sprint.",
    n: "Fred Willerup",
    t: "CTO, LeanLaw",
    l: "Boise, ID",
    logo: "/img/clients/leanlaw.png",
    company: "LeanLaw",
    wide: true,
    dark: false,
  },
  {
    q: "We wanted a fast, good-looking site our team could actually manage. Ojas delivered it quickly, kept us in the loop the whole way, and were easy to work with.",
    n: "Scott Hofman",
    t: "CEO, AeroTechLabs",
    l: "Fort Lauderdale, FL",
    logo: "/img/clients/aerotechlabs.png",
    company: "AeroTechLabs",
    wide: true,
    dark: true,
  },
];

export function Testimonials() {
  return (
    <section className="bleed-section">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="bleed-eyebrow mb-2.5">Client Testimonials</span>
            <h2 className="bleed-title text-3xl sm:text-5xl">Long-term partners, not vendors.</h2>
          </div>
          <p className="text-sm text-ink-500 max-w-sm">Trusted by CTOs and founders shipping production software in the US and Nepal.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <figure key={t.n} className="bleed-panel p-7 flex flex-col min-w-0 break-words">
              <TbQuote className="w-8 h-8 text-apricot-500/60 mb-4" />
              <blockquote className="text-[14.5px] text-ink-700 leading-relaxed flex-1 mb-7">
                &ldquo;{t.q}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-3 pt-5 border-t border-ink-950/[0.08]">
                <div className={`${t.wide ? "w-24 px-2" : "w-11 p-1.5"} h-11 rounded-xl flex items-center justify-center border border-ink-950/[0.08] shrink-0 ${t.dark ? "bg-ink-950" : "bg-pearl"}`}>
                  <Image src={t.logo} alt={`${t.company} logo`} width={t.wide ? 80 : 36} height={36} className="object-contain max-h-7 w-auto h-auto" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-extrabold text-ink-950">{t.n}</div>
                  <div className="text-xs text-ink-500">{t.t} · {t.l}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
