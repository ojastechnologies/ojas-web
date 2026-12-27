"use client";
import { motion } from "framer-motion";
import { MotionProvider } from "@/app/components/motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HiArrowRight, HiCheck, HiCheckCircle, HiClock } from "react-icons/hi";
import { SiBlazor, SiDocker, SiDotnet, SiReact, SiTypescript } from "react-icons/si";
import { TbBrandAzure, TbBrandReactNative } from "react-icons/tb";

const ROLES = [
  { id: "lead", label: "Tech Lead", desc: "Architecture & delivery", badge: "7+ yrs" },
  { id: "dotnet", label: ".NET (dotnet) / Blazor", desc: "ASP.NET Core, C# & Blazor", badge: "Primary" },
  { id: "react", label: "React, Next.js & UI/UX", desc: "Web apps & modern web design", badge: "Primary" },
  { id: "mobile", label: "Mobile & Desktop", desc: ".NET MAUI (Multi-Platform) & React Native", badge: "Multi-Platform" },
  { id: "cloud", label: "Azure / DevOps", desc: "AKS, Docker & CI/CD", badge: "99.9% SLA" },
  { id: "ai", label: "AI, RAG & Agents", desc: "AI assistants & agentic workflows", badge: "Applied AI" },
];

const techs = [
  { name: ".NET (dotnet) / C#", level: "Primary", Icon: SiDotnet },
  { name: "Blazor", level: "Specialized", Icon: SiBlazor },
  { name: ".NET MAUI", level: "Mobile & Desktop", Icon: SiDotnet },
  { name: "React / Next.js & UI/UX", level: "Primary", Icon: SiReact },
  { name: "React Native", level: "Mobile", Icon: TbBrandReactNative },
  { name: "Azure Cloud", level: "Primary", Icon: TbBrandAzure },
  { name: "Semantic Kernel / RAG", level: "Agentic AI", Icon: SiDotnet },
  { name: "TypeScript", level: "Primary", Icon: SiTypescript },
  { name: "Docker & K8s", level: "Strong", Icon: SiDocker },
];

const steps = [
  { step: "01", title: "Share Requirements", desc: "Tell us your stack, team size, and timeline. We propose the right squad shape within 24 hours." },
  { step: "02", title: "Team Matching", desc: "Handpicked engineers aligned to your architecture. Interview every candidate before committing." },
  { step: "03", title: "Onboarding", desc: "Direct integration into Slack, Jira, GitHub, and daily standups — no middleman friction." },
  { step: "04", title: "Ongoing Delivery", desc: "Two-week sprints, automated reviews, and transparent velocity. Scale up or down monthly." },
];

const teams = [
  { title: "SaaS Development Team", members: "2x .NET Backend + 2x React Frontend + 1x Azure DevOps", best: "Building or scaling a multi-tenant SaaS platform" },
  { title: "Blazor Full-Stack Team", members: "2x Blazor/.NET + 1x .NET MAUI (Mobile & Desktop) + 1x Azure Cloud", best: "Microsoft-ecosystem web, mobile & desktop products" },
  { title: "API & Microservices Team", members: "3x .NET Core + 1x Docker/K8s + 1x QA Automation", best: "Backend platform engineering at scale" },
];

export function HireContent() {
  const [selected, setSelected] = useState<string[]>(["lead", "dotnet", "react"]);
  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const count = selected.length;
  const tier = count === 0 ? "Choose roles" : count <= 2 ? "Starter Squad" : count <= 4 ? "Growth Squad" : "Scale Pod";
  const eta = count === 0 ? "—" : count <= 2 ? "1–2 weeks" : count <= 4 ? "2 weeks" : "2–4 weeks";

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://ojastech.io" },
      { "@type": "ListItem", position: 2, name: "Hire Developers", item: "https://ojastech.io/hire-developers" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Royal Navy Split Hero */}
      <section className="bg-pearl pt-[108px] md:pt-[120px] pb-12 md:pb-16">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="navy-surface rounded-[28px] p-7 sm:p-10 lg:p-14 grid lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-12 items-center">
            <div>
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-apricot-200 mb-3">
                Microsoft &amp; Full-Stack Outstaffing · Dedicated Teams
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.02] text-white mb-5">
                Hire .NET (dotnet), Multi-Platform, Web &amp; AI Developers from Nepal
              </h1>
              <p className="text-[16px] text-white/80 leading-relaxed max-w-xl mb-8">
                Scale your roadmap with senior Microsoft-ecosystem (.NET Core, Blazor, .NET MAUI, Azure), React/Next.js web design, React Native, and RAG &amp; agentic AI engineers — embedded directly in your workflow.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#composer" className="btn-apricot">
                  Compose Your Squad <HiArrowRight className="w-4 h-4" />
                </a>
                <Link href="/contact" className="btn-white-pill">
                  Start a Conversation
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-[22px] overflow-hidden border border-white/15 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.42)]">
              <Image
                src="/img/art/global-squads-3d.jpg"
                alt="Dedicated engineering teams collaborating globally from Kathmandu"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Squad Composer */}
      <section id="composer" className="bleed-band-white scroll-mt-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <span className="bleed-eyebrow mb-2.5">Squad Composer</span>
              <h2 className="bleed-title text-3xl sm:text-5xl">Build your ideal team shape.</h2>
            </div>
            <p className="text-sm text-ink-500 max-w-md">
              Toggle the roles your roadmap needs to estimate recommended squad size and onboarding speed.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
              {ROLES.map((r) => {
                const active = selected.includes(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => toggle(r.id)}
                    className={`text-left rounded-[22px] p-5 border transition-all duration-200 flex items-start justify-between gap-3 ${
                      active
                        ? "bg-peach border-apricot-500 shadow-[0_14px_30px_-20px_rgba(234,88,12,0.3)]"
                        : "bg-pearl border-ink-950/[0.09] hover:border-navy-900/35"
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-navy-900 block mb-1">
                        {r.badge}
                      </span>
                      <div className="font-display text-lg font-extrabold text-ink-950">{r.label}</div>
                      <div className="text-xs text-ink-500 mt-0.5">{r.desc}</div>
                    </div>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${
                        active ? "bg-apricot-500 border-apricot-500 text-white" : "bg-white border-ink-950/15 text-ink-400"
                      }`}
                    >
                      {active ? <HiCheck className="w-4 h-4" /> : "+"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 rounded-[28px] navy-surface p-7">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/15 mb-5">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/70 block">
                    Selected Engineers
                  </span>
                  <div className="font-display text-6xl font-extrabold text-white leading-none mt-1">
                    {count}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-white text-navy-900 font-mono text-[10.5px] font-bold uppercase tracking-[0.08em]">
                  {tier}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                  <span className="font-mono text-[10px] text-white/70 uppercase block">Onboarding</span>
                  <b className="font-display text-base text-white">{eta}</b>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                  <span className="font-mono text-[10px] text-white/70 uppercase block">Overlap</span>
                  <b className="font-display text-base text-white">US / EU / AU</b>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 min-h-[34px] mb-6">
                {count > 0 ? (
                  ROLES.filter((r) => selected.includes(r.id)).map((r) => (
                    <span key={r.id} className="px-3 py-1 rounded-full bg-white/95 text-ink-950 text-xs font-bold">
                      {r.label}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-white/80">Pick at least one role to configure your squad.</span>
                )}
              </div>

              <Link href="/contact" className="btn-apricot w-full">
                Request This Squad <HiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bleed-section">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="mb-12">
            <span className="bleed-eyebrow mb-2.5">Process</span>
            <h2 className="bleed-title text-3xl sm:text-5xl">How it works.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MotionProvider>
              {steps.map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="bleed-panel p-6"
                >
                  <span className="chip-navy mb-5">{s.step}</span>
                  <h3 className="font-display text-lg font-extrabold text-ink-950 mb-2">{s.title}</h3>
                  <p className="text-sm text-ink-500 leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </MotionProvider>
          </div>
        </div>
      </section>

      {/* Tech Expertise */}
      <section className="bleed-band-peach">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="bleed-eyebrow mb-2.5">Expertise</span>
            <h2 className="bleed-title text-3xl sm:text-5xl mb-3">Technology expertise.</h2>
            <p className="text-ink-500">Microsoft ecosystem and modern React are our home turf.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-5xl mx-auto">
            {techs.map((t) => (
              <div key={t.name} className="rounded-2xl bg-white border border-ink-950/[0.09] px-4 py-3.5 flex items-center gap-3 hover:border-apricot-500/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-pearl border border-ink-950/[0.08] flex items-center justify-center text-navy-900 shrink-0">
                  <t.Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0 font-display text-sm font-extrabold text-ink-950 truncate">{t.name}</div>
                <span className={t.level === "Primary" ? "chip-apricot" : "chip-navy"}>{t.level}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-Adept + Example Teams */}
      <section className="bleed-section">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-10">
            <span className="bleed-eyebrow mb-2.5">How We Work</span>
            <h2 className="bleed-title text-3xl sm:text-5xl mb-3">AI-adept engineering.</h2>
            <p className="text-[15.5px] text-ink-500 leading-relaxed">
              Every engineer at Ojas uses AI tooling daily for reviews, tests, and specs — keeping code quality high and delivery fast without shortcuts.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mb-14">
            {[
              { title: "Code Quality", desc: "AI-assisted reviews catch edge cases before code hits production." },
              { title: "Faster Delivery", desc: "Boilerplate eliminated so engineers focus on core product logic." },
              { title: "Knowledge Capture", desc: "Documentation and technical specs stay current automatically." },
            ].map((item) => (
              <div key={item.title} className="bleed-card p-6">
                <HiCheckCircle className="w-5 h-5 text-apricot-500 mb-3" />
                <h3 className="font-display text-lg font-extrabold text-ink-950 mb-1.5">{item.title}</h3>
                <p className="text-sm text-ink-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mb-8">
            <span className="bleed-eyebrow mb-2">Team Configurations</span>
            <h2 className="bleed-title text-3xl sm:text-4xl">Example team compositions.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5 mb-6">
            {teams.map((t, i) => (
              <div
                key={t.title}
                className={`rounded-[24px] p-7 border flex flex-col ${
                  i === 0 ? "bg-peach border-apricot-500/30" : "bg-white border-ink-950/[0.09]"
                }`}
              >
                <span className="font-mono text-xs text-apricot-500 font-semibold mb-4">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-xl font-extrabold text-ink-950 mb-3">{t.title}</h3>
                <p className="font-mono text-xs leading-relaxed text-navy-900 mb-5">{t.members}</p>
                <p className="mt-auto pt-4 border-t border-ink-950/[0.08] text-sm text-ink-500">{t.best}</p>
              </div>
            ))}
          </div>

          <div className="bleed-panel p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-navy-900 text-white flex items-center justify-center shrink-0">
              <HiClock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-ink-700">
                <strong className="text-ink-950">Timezone aligned:</strong> Nepal Time (NPT) overlaps with US EST mornings and PST afternoons — supporting real-time standups and pair programming.
              </p>
              <p className="text-xs text-ink-500 mt-0.5">Custom team compositions available on request.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bleed-section !pt-0">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="navy-surface rounded-[28px] px-6 py-14 md:py-16 text-center">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-4">Ready to scale your team?</h2>
            <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto mb-8">We&apos;ll propose the right engineering squad within 24 hours.</p>
            <Link href="/contact" className="btn-apricot !px-7 !py-3.5">
              Get Started <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
