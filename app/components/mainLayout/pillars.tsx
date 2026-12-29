"use client";
import Link from "next/link";
import { HiArrowRight, HiCloud, HiCode, HiServer } from "react-icons/hi";

const pillars = [
  {
    icon: HiServer,
    title: ".NET (dotnet) & Microsoft squads",
    description: "Embed senior .NET Core, C#, Blazor, .NET MAUI, Azure, and React/Next.js engineers directly into your sprint workflow.",
    href: "/hire-developers",
    cta: "Hire .NET & React Teams",
  },
  {
    icon: HiCode,
    title: "Multi-platform apps & web design",
    description: "Custom UI/UX website design, SaaS portals like easyShram, and multi-platform iOS, Android & Windows desktop applications.",
    href: "/portfolio",
    cta: "Explore Case Studies",
  },
  {
    icon: HiCloud,
    title: "Software company in Nepal",
    description: "Business software, mobile apps and websites from our office in Kathmandu. See our work, prices in NPR and how a project runs.",
    href: "/software-development-nepal",
    cta: "See our software company",
  },
];

export function Pillars() {
  return (
    <section className="bleed-section !pt-4">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid md:grid-cols-3 gap-5">
          {pillars.map((p) => (
            <Link key={p.title} href={p.href} className="group bleed-card p-7 flex flex-col">
              <div className="w-11 h-11 rounded-2xl bg-peach border border-apricot-500/20 flex items-center justify-center text-navy-900 mb-5 group-hover:bg-navy-900 group-hover:text-white transition-colors">
                <p.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-ink-950 mb-2">{p.title}</h3>
              <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-5">{p.description}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-apricot-600 group-hover:text-navy-900 transition-colors">
                {p.cta} <HiArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
