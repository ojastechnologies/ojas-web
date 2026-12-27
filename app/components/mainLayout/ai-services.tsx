"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HiArrowRight } from "react-icons/hi";

const CAPS = [
  {
    id: "teams",
    label: ".NET & Dedicated Teams",
    kicker: "01 · MICROSOFT & FULL-STACK SQUADS",
    title: "Dedicated .NET (dotnet) & React Teams",
    desc: "Senior Microsoft-ecosystem (.NET Core, C#, Blazor, .NET MAUI, Azure) and React/Next.js squads embedded in your sprint cadence with US/EU overlap.",
    img: "/img/art/global-squads-3d.jpg",
    href: "/hire-developers",
    cta: "Configure a Squad",
  },
  {
    id: "web",
    label: "Web Design & SaaS",
    kicker: "02 · WEB DESIGN & FULL-STACK",
    title: "Website Design & Custom Web Apps",
    desc: "Modern UI/UX website design in Nepal and high-performance web platforms built with Next.js, React, Blazor, .NET (dotnet) Core, and PostgreSQL.",
    img: "/img/portfolio/leanlaw-web.png",
    ui: true,
    href: "/portfolio",
    cta: "View Web & Design Work",
  },
  {
    id: "mobile",
    label: "Mobile & Desktop",
    kicker: "03 · MULTI-PLATFORM APPS",
    title: "Multi-Platform Mobile & Desktop Apps",
    desc: "Production iOS, Android, Windows & macOS applications engineered with .NET MAUI (multi-platform mobile & desktop) and React Native.",
    img: "/img/portfolio/searchmed-scheduler-imac.webp",
    ui: true,
    href: "/portfolio",
    cta: "See Multi-Platform Apps",
  },
  {
    id: "cloud",
    label: "Azure & DevOps",
    kicker: "04 · MICROSOFT CLOUD",
    title: "Azure Cloud & DevOps",
    desc: "Azure cloud architecture, AKS Kubernetes, Docker & CI/CD automation keeping production platforms reliable at 99.9% SLA.",
    img: "/img/art/engineering-prism-3d.jpg",
    href: "/hire-developers",
    cta: "Meet Cloud Engineers",
  },
  {
    id: "products",
    label: "Owned Products",
    kicker: "05 · PRODUCTS",
    title: "Owned SaaS Products",
    desc: "We design, build, and operate our own software — led by easyShram, an independent compliance SaaS platform for agencies in Nepal.",
    img: "/img/portfolio/easyshram-web.png",
    ui: true,
    href: "https://easyshram.com",
    ext: true,
    cta: "Visit easyshram.com",
  },
  {
    id: "ai",
    label: "AI, RAG & Agents",
    kicker: "06 · AGENTIC AI & RAG",
    title: "AI Assistants, RAG & Agentic Workflows",
    desc: "Custom AI assistants, cited RAG pipelines, and multi-step tool-calling agentic workflows built with Semantic Kernel, LangChain, Azure OpenAI & Claude.",
    img: "/img/art/hero-sculpture.jpg",
    href: "/#rag",
    cta: "See RAG & Agentic AI",
  },
];

export function AiServices() {
  const [active, setActive] = useState("teams");
  const current = CAPS.find((c) => c.id === active) ?? CAPS[0];

  return (
    <section id="capabilities" className="bleed-section scroll-mt-24">
      <div id="ai" aria-hidden className="absolute -top-px scroll-mt-24" />
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <span className="bleed-eyebrow mb-2.5">Capabilities</span>
        <h2 className="bleed-title text-4xl sm:text-5xl mb-6">
          Six disciplines, one studio.
        </h2>

        <div className="flex flex-wrap gap-2 border-b border-ink-950/[0.09] pb-4 mb-7">
          {CAPS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(c.id)}
              className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all ${
                active === c.id
                  ? "bg-navy-900 text-white shadow-sm"
                  : "text-ink-500 hover:bg-peach hover:text-apricot-600"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="bleed-panel p-6 sm:p-9 grid lg:grid-cols-[1.02fr_0.98fr] gap-8 items-center">
          <div>
            <span className="bleed-eyebrow mb-2">{current.kicker}</span>
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-950 mb-3 leading-tight">
              {current.title}
            </h3>
            <p className="text-[15.5px] text-ink-500 leading-relaxed mb-6 max-w-xl">
              {current.desc}
            </p>
            {current.ext ? (
              <a href={current.href} target="_blank" rel="noopener noreferrer" className="btn-apricot !py-2.5 !px-5 !text-[13px]">
                {current.cta} ↗
              </a>
            ) : (
              <Link href={current.href} className="btn-navy !py-2.5 !px-5 !text-[13px]">
                {current.cta} <HiArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          <div className="relative aspect-[16/10] rounded-[20px] overflow-hidden bg-peach border border-ink-950/[0.08]">
            <Image
              key={current.img}
              src={current.img}
              alt={current.title}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className={current.ui ? "object-cover object-top" : "object-cover"}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
