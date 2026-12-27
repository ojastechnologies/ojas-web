"use client";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiCode, HiExternalLink, HiLightningBolt, HiUserGroup } from "react-icons/hi";
import { COMPANY_LEGAL, COMPANY_STATS, EASYSHRAM_URL } from "@/app/constants";
import { CountUp } from "@/app/components/motion";

export function AboutContent() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://ojastech.io" },
      { "@type": "ListItem", position: 2, name: "About", item: "https://ojastech.io/about" },
    ],
  };

  const values = [
    { icon: HiCode, title: "Microsoft (.NET / dotnet) & Multi-Platform DNA", desc: ".NET Core, C#, Blazor, .NET MAUI (iOS, Android, Windows & macOS), and Azure — paired with React Native, React, Next.js, and high-craft UI/UX website design." },
    { icon: HiLightningBolt, title: "RAG Pipelines, AI Assistants & Agentic AI", desc: "We engineer grounded enterprise RAG pipelines, domain AI assistants, and tool-calling agentic workflows alongside AI-accelerated delivery." },
    { icon: HiUserGroup, title: "Kathmandu Engineering & Design Studio", desc: "Western-quality software architecture and modern web design from Nepal with strong English fluency and US/EU timezone overlap." },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="bg-pearl pt-[116px] md:pt-[132px] pb-10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <span className="bleed-eyebrow mb-3">About Ojas Technologies</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.0] text-ink-950 max-w-4xl mb-5">
            Microsoft ecosystem specialists{" "}
            <span className="text-navy-900">in Kathmandu.</span>
          </h1>
          <p className="bleed-sub">
            {COMPANY_LEGAL.name} (Reg. No. {COMPANY_LEGAL.regNo} · PAN {COMPANY_LEGAL.pan}) — delivering {COMPANY_STATS.projectsDelivered} projects across {COMPANY_STATS.countries} countries in .NET, Blazor, MAUI, React, Next.js, and Azure alongside our owned SaaS product, easyShram.
          </p>
        </div>
      </section>

      <section className="bleed-section !pt-6">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              <div className="relative aspect-square rounded-[26px] overflow-hidden bg-white border border-ink-950/[0.09] p-2 shadow-sm">
                <div className="relative w-full h-full rounded-[18px] overflow-hidden">
                  <Image src="/img/full logo.jpeg" alt="Ojas Technologies brand mark" fill priority sizes="(max-width: 1024px) 100vw, 25vw" className="object-cover" />
                </div>
              </div>
              <div className="relative aspect-square rounded-[26px] overflow-hidden bg-peach border border-ink-950/[0.09] shadow-sm">
                <Image src="/img/art/hero-sculpture.jpg" alt="Ojas Technologies 3D sculpture" fill sizes="(max-width: 1024px) 100vw, 25vw" className="object-cover" />
              </div>

              <div className="sm:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { l: "Projects", v: COMPANY_STATS.projectsDelivered },
                  { l: "Clients", v: COMPANY_STATS.clients },
                  { l: "Experience", v: COMPANY_STATS.yearsExperience },
                  { l: "Team Size", v: COMPANY_STATS.teamSize },
                ].map((s) => (
                  <div key={s.l} className="rounded-[20px] bg-peach border border-apricot-500/20 p-4 text-center">
                    <CountUp value={s.v} className="block font-display text-2xl font-extrabold text-navy-900" />
                    <div className="text-xs text-ink-500 mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-950 mb-3">Our Story</h2>
                <p className="text-[16px] text-ink-500 leading-relaxed">
                  Ojas Technologies started in 2020 in Kathmandu, Nepal with a straightforward conviction: world-class Microsoft and modern web engineering doesn&apos;t require a Silicon Valley address. Today we partner long-term with US healthcare, legal-tech, and SaaS teams while building our own products for Nepal.
                </p>
              </div>
              <div className="space-y-3.5">
                {values.map((v) => (
                  <div key={v.title} className="bleed-card p-5 flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-navy-900 text-white flex items-center justify-center shrink-0">
                      <v.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-extrabold text-ink-950">{v.title}</h3>
                      <p className="text-sm text-ink-500 mt-1 leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* easyShram Brand + Live Screenshot Card */}
          <div className="bleed-panel p-6 sm:p-8 lg:p-10 grid lg:grid-cols-[1.08fr_0.92fr] gap-8 items-center mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src="/img/clients/easyshram.png" alt="easyShram brand icon" width={40} height={40} className="rounded-xl object-cover border border-ink-950/10" />
                <span className="chip-apricot">Our Product · Built In-House</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-950 mb-3">easyShram</h2>
              <p className="text-[15px] text-ink-500 leading-relaxed mb-4">
                We don&apos;t just ship client software — we operate our own SaaS product. easyShram is an independent, compliance-first cloud platform for licensed foreign-employment agencies in Nepal, featuring bilingual EN / नेपाली UI and dual BS / AD calendars.
              </p>
              <p className="text-xs font-semibold text-apricot-600 bg-peach border border-apricot-500/20 inline-block px-3 py-1 rounded-full mb-6">
                Independent platform · Not affiliated with DoFE/FEIMS
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={EASYSHRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-apricot">
                  Visit easyshram.com <HiExternalLink className="w-4 h-4" />
                </a>
                <Link href="/portfolio" className="btn-navy">
                  See All Work <HiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="relative aspect-[16/10] rounded-[20px] overflow-hidden border border-ink-950/10 bg-white shadow-sm">
              <Image
                src="/img/portfolio/easyshram-web.png"
                alt="easyShram live website homepage"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/hire-developers" className="btn-navy">Hire Developers <HiArrowRight className="w-4 h-4" /></Link>
            <Link href="/contact" className="btn-outline-bleed">Contact Our Team</Link>
          </div>
        </div>
      </section>
    </>
  );
}
