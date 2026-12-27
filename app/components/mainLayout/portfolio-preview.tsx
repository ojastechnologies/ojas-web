"use client";
import Image from "next/image";
import Link from "next/link";
import { HiExternalLink } from "react-icons/hi";
import { EASYSHRAM_APP_URL, EASYSHRAM_URL } from "@/app/constants";

export function PortfolioPreview() {
  return (
    <section id="work" className="w-full scroll-mt-20">
      {/* Row 1: 50/50 Split Full-Bleed Panels — easyShram (branding + live site) | SearchMed (latest live homepage) */}
      <div className="grid md:grid-cols-2 border-b border-ink-950/[0.09]">
        {/* easyShram */}
        <article className="group relative bg-peach px-5 sm:px-8 pt-6 pb-[108px] flex flex-col justify-center overflow-hidden min-h-[420px] md:min-h-[460px]">
          <div className="w-full aspect-[16/10] relative rounded-2xl overflow-hidden bg-white border border-ink-950/10 shadow-[0_24px_52px_-20px_rgba(17,24,39,0.22)]">
            <Image
              src="/img/portfolio/easyshram-web.png"
              alt="easyShram current live website homepage — manpower compliance software in Nepal"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </div>

          <div className="absolute left-4 right-4 sm:left-6 sm:right-6 bottom-4 bg-white/95 backdrop-blur-md border border-ink-950/[0.09] rounded-[18px] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-3 min-w-0">
              <Image
                src="/img/clients/easyshram.png"
                alt="easyShram brand mark"
                width={34}
                height={34}
                className="rounded-lg object-cover shrink-0 border border-ink-950/10"
              />
              <div className="min-w-0">
                <h3 className="font-display text-[17px] font-extrabold text-ink-950 leading-tight">
                  easyShram
                </h3>
                <p className="text-[11.5px] text-ink-500 truncate">
                  Independent platform · Not affiliated with DoFE/FEIMS
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={EASYSHRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="chip-apricot hover:bg-apricot-500 hover:text-white transition-colors"
              >
                easyshram.com <HiExternalLink className="w-3 h-3" />
              </a>
              <a
                href={EASYSHRAM_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex chip-navy hover:bg-navy-900 hover:text-white transition-colors"
              >
                App ↗
              </a>
            </div>
          </div>
        </article>

        {/* SearchMED — Latest Live Homepage & Current Official Branding */}
        <article className="group relative bg-navy-50 px-5 sm:px-8 pt-6 pb-[108px] flex flex-col justify-center overflow-hidden min-h-[420px] md:min-h-[460px] border-t md:border-t-0 md:border-l border-ink-950/[0.09]">
          <Link href="/portfolio" className="block w-full aspect-[16/10] relative rounded-2xl overflow-hidden bg-white border border-ink-950/10 shadow-[0_24px_52px_-20px_rgba(30,58,138,0.22)]">
            <Image
              src="/img/portfolio/searchmed-web-laptop.webp"
              alt="SearchMED website on a laptop — 4M+ verified US healthcare providers"
              fill
              quality={95}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </Link>

          <div className="absolute left-4 right-4 sm:left-6 sm:right-6 bottom-4 bg-white/95 backdrop-blur-md border border-ink-950/[0.09] rounded-[18px] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-3 min-w-0">
              <Image
                src="/img/clients/searchmed-mark.png"
                alt="SearchMED brand mark"
                width={34}
                height={34}
                className="object-contain shrink-0 rounded-lg"
              />
              <div className="min-w-0">
                <h3 className="font-display text-[17px] font-extrabold text-ink-950 leading-tight">
                  SearchMED
                </h3>
                <p className="text-[11.5px] text-ink-500 truncate">
                  4M+ verified US providers · Dr. Find AI · HIPAA
                </p>
              </div>
            </div>
            <Link href="/portfolio" className="chip-navy shrink-0">
              Healthcare
            </Link>
          </div>
        </article>
      </div>

      {/* Row 2: 50/50 Split Full-Bleed Panels — LeanLaw | Custom Filler */}
      <div className="grid md:grid-cols-2 border-b border-ink-950/[0.09]">
        <article className="group relative bg-peach px-5 sm:px-8 pt-6 pb-[108px] flex flex-col justify-center overflow-hidden min-h-[400px] md:min-h-[440px]">
          <Link href="/portfolio" className="block w-full aspect-[16/10] relative rounded-2xl overflow-hidden bg-white border border-ink-950/10 shadow-[0_24px_52px_-20px_rgba(17,24,39,0.2)]">
            <Image
              src="/img/portfolio/leanlaw-web.png"
              alt="LeanLaw legal billing platform screenshot"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </Link>

          <div className="absolute left-4 right-4 sm:left-6 sm:right-6 bottom-4 bg-white/95 backdrop-blur-md border border-ink-950/[0.09] rounded-[18px] px-4 py-3.5 flex items-center justify-between gap-3 shadow-sm">
            <div className="min-w-0">
              <h3 className="font-display text-[17px] font-extrabold text-ink-950 leading-tight">
                LeanLaw
              </h3>
              <p className="text-[11.5px] text-ink-500 truncate">
                $2B+ annual invoices · 1,000+ law firms · 99.9% uptime
              </p>
            </div>
            <Link href="/portfolio" className="chip-apricot shrink-0">
              LegalTech
            </Link>
          </div>
        </article>

        <article className="group relative bg-navy-50 px-5 sm:px-8 pt-6 pb-[108px] flex flex-col justify-center overflow-hidden min-h-[400px] md:min-h-[440px] border-t md:border-t-0 md:border-l border-ink-950/[0.09]">
          <Link href="/portfolio" className="block w-full aspect-[16/10] relative rounded-2xl overflow-hidden bg-white border border-ink-950/10 shadow-[0_24px_52px_-20px_rgba(30,58,138,0.2)]">
            <Image
              src="/img/portfolio/customfiller-web.png"
              alt="Custom Filler web platform by AeroTechLabs"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </Link>

          <div className="absolute left-4 right-4 sm:left-6 sm:right-6 bottom-4 bg-white/95 backdrop-blur-md border border-ink-950/[0.09] rounded-[18px] px-4 py-3.5 flex items-center justify-between gap-3 shadow-sm">
            <div className="min-w-0">
              <h3 className="font-display text-[17px] font-extrabold text-ink-950 leading-tight">
                Custom Filler
              </h3>
              <p className="text-[11.5px] text-ink-500 truncate">
                AeroTechLabs · Next.js, Supabase &amp; Stripe
              </p>
            </div>
            <Link href="/portfolio" className="chip-navy shrink-0">
              Web SaaS
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
