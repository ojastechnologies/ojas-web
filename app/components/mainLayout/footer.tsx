"use client";
import Image from "next/image";
import Link from "next/link";
import { HiExternalLink } from "react-icons/hi";
import { COMPANY_LEGAL, CONTACT_INFO, EASYSHRAM_URL, SOCIAL_LINKS } from "@/app/constants";

export function Footer() {
  return (
    <footer className="bg-white border-t border-ink-950/[0.09] text-ink-500 pt-14 pb-8">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* 4-Column SEO Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-ink-950/[0.09]">
          {/* Brand + Legal Identity */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-[10px] bg-white border border-ink-950/10 p-1 shadow-sm">
                <Image
                  src="/img/logo.png"
                  alt="Ojas Technologies logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-display text-[17px] font-extrabold text-ink-950 block leading-tight">
                  {COMPANY_LEGAL.name}
                </span>
                <span className="text-[11px] text-ink-500">Your vision, our tech</span>
              </div>
            </Link>
            <p className="text-[13.5px] text-ink-500 leading-relaxed max-w-xs mb-4">
              Dedicated .NET (dotnet) &amp; Microsoft squads, multi-platform mobile &amp; desktop apps, modern website design, easyShram SaaS, and AI assistants, RAG &amp; agentic workflows from Kathmandu, Nepal.
            </p>
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3 py-1.5 rounded-xl bg-peach border border-apricot-500/20 font-mono text-[11px] text-ink-700">
              <span>Reg. No. <strong className="text-ink-950">{COMPANY_LEGAL.regNo}</strong></span>
              <span className="text-ink-400">|</span>
              <span>PAN <strong className="text-ink-950">{COMPANY_LEGAL.pan}</strong></span>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold text-ink-950 uppercase tracking-[0.12em] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {[
                { n: "Hire Developers", h: "/hire-developers" },
                { n: "Portfolio", h: "/portfolio" },
                { n: "In Nepal", h: "/software-development-nepal" },
                { n: "About Us", h: "/about" },
                { n: "Contact", h: "/contact" },
              ].map(({ n, h }) => (
                <li key={h}>
                  <Link href={h} className="hover:text-apricot-600 transition-colors font-medium">
                    {n}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* What We Do */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold text-ink-950 uppercase tracking-[0.12em] mb-4">
              What We Do
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {[
                { n: ".NET & Dedicated Teams", h: "/hire-developers" },
                { n: "Website Designs", h: "/website-designs" },
                { n: "Multi-Platform & Web Design", h: "/portfolio" },
                { n: "AI Assistants, RAG & Agents", h: "/#rag" },
                { n: "Web & Software Studio Nepal", h: "/software-development-nepal" },
                { n: "Blog & Engineering Guides", h: "/blog" },
              ].map(({ n, h }) => (
                <li key={h}>
                  <Link href={h} className="hover:text-apricot-600 transition-colors font-medium">
                    {n}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={EASYSHRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-apricot-600 hover:text-navy-900 font-semibold transition-colors"
                >
                  <Image
                    src="/img/clients/easyshram.png"
                    alt="easyShram"
                    width={16}
                    height={16}
                    className="rounded-sm object-cover"
                  />
                  easyShram <HiExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold text-ink-950 uppercase tracking-[0.12em] mb-4">
              Contact
            </h3>
            <div className="space-y-2.5 mb-4">
              {CONTACT_INFO.map((info, i) => (
                <a
                  key={i}
                  href={info.link || info.href}
                  target={info.link ? undefined : "_blank"}
                  rel={info.link ? undefined : "noopener noreferrer"}
                  className="flex items-start gap-2.5 text-[13.5px] text-ink-700 hover:text-apricot-600 transition-colors"
                >
                  <info.icon className="w-4 h-4 mt-0.5 shrink-0 text-navy-900" />
                  <span>{info.content}</span>
                </a>
              ))}
            </div>
            <div className="flex gap-2">
              {SOCIAL_LINKS.map(({ Icon, href, name }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-pearl border border-ink-950/10 flex items-center justify-center text-ink-700 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-all"
                  aria-label={name}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Strip with Official Reg. No. & PAN */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-[12.5px] text-ink-500">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} {COMPANY_LEGAL.name} · Reg. No. {COMPANY_LEGAL.regNo} · PAN {COMPANY_LEGAL.pan} · {COMPANY_LEGAL.address}
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <Link href="/privacy" className="hover:text-apricot-600 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-apricot-600 transition-colors">Terms</Link>
            <span className="hidden sm:inline text-ink-400">Your vision, our tech</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
