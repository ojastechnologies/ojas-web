"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EASYSHRAM_URL } from "@/app/constants";
import { HERO_ART, srcSet } from "./hero-art";

type BackdropKey = "studio" | "easyshram" | "squads";

const BACKDROPS: Record<
  BackdropKey,
  {
    label: string;
    title: string;
    sub: string;
    alt: string;
  }
> = {
  studio: {
    label: "Studio",
    title: "Your vision, our tech.",
    sub: "Dedicated engineering teams, custom platforms & easyShram from Kathmandu.",
    alt: "Ojas Technologies 3D architectural glass sculpture",
  },
  easyshram: {
    label: "easyShram",
    title: "easyShram compliance SaaS.",
    sub: "The worker's journey, managed · EN / नेपाली · Dual BS / AD · Independent platform.",
    alt: "easyShram SaaS 3D architectural tiles",
  },
  squads: {
    label: "Squads",
    title: "Dedicated squads in 2 weeks.",
    sub: "Senior .NET, React, mobile & Azure engineers aligned to US & EU timezones.",
    alt: "Global software engineering collaboration 3D horizon",
  },
};

const BACKDROP_KEYS = Object.keys(BACKDROPS) as BackdropKey[];

function Backdrop({ item, first, onLoad }: { item: BackdropKey; first: boolean; onLoad: () => void }) {
  const { phone, wide } = HERO_ART[item];
  return (
    <picture>
      <source
        media="(max-width: 480px)"
        type="image/avif"
        srcSet={srcSet(phone)}
        // Crop ratio (0.78) times the hero height
        sizes="calc(0.78 * clamp(620px, 95vh, 840px))"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- already resized, see hero-art.ts */}
      <img
        src={wide[0].src}
        srcSet={srcSet(wide)}
        // The 16:9 art is cropped by height on narrow screens, so it renders wider than the viewport
        sizes="max(100vw, 1494px)"
        alt={BACKDROPS[item].alt}
        fetchPriority={first ? "high" : "auto"}
        decoding="async"
        onLoad={onLoad}
        className="absolute inset-0 h-full w-full object-cover object-[50%_40%] select-none"
      />
    </picture>
  );
}

export const Hero = () => {
  const [active, setActive] = useState<BackdropKey>("studio");
  // Only the first backdrop loads with the page; the others load when a visitor
  // reaches for their tab, and the current one stays up until they are ready.
  const [requested, setRequested] = useState<BackdropKey[]>(["studio"]);
  const [ready, setReady] = useState<BackdropKey[]>(["studio"]);
  const [lastShown, setLastShown] = useState<BackdropKey>("studio");
  const shown = ready.includes(active) ? active : lastShown;
  const current = BACKDROPS[active];

  const request = (key: BackdropKey) => setRequested((r) => (r.includes(key) ? r : [...r, key]));
  const select = (key: BackdropKey) => {
    request(key);
    setLastShown(shown);
    setActive(key);
  };

  return (
    <section className="relative h-[min(840px,95vh)] min-h-[620px] w-full overflow-hidden bg-pearl">
      {/* Full-Bleed Edge-to-Edge 4K WebP Backdrops */}
      {BACKDROP_KEYS.filter((key) => requested.includes(key)).map((key) => (
        <div
          key={key}
          aria-hidden={shown !== key}
          className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
            shown === key ? "opacity-100" : "opacity-0"
          }`}
        >
          <Backdrop
            item={key}
            first={key === "studio"}
            onLoad={() => setReady((r) => (r.includes(key) ? r : [...r, key]))}
          />
        </div>
      ))}

      {/* Palette-aware outer edge atmosphere (keeps center 3D artwork 100% crisp) */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none transition-[background] duration-300"
        style={{ background: "var(--hero-edge-glow)" }}
      />

      {/* Subtle bottom edge melt into the client strip */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-20 pointer-events-none bg-gradient-to-t from-pearl/80 via-pearl/20 to-transparent"
      />

      {/* Centered Frosted Glass Bottom Dock */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-5 sm:bottom-9 z-10 w-[min(880px,calc(100%-28px))] text-center bg-white/90 backdrop-blur-2xl border border-white/95 rounded-[28px] px-5 py-6 sm:px-9 sm:py-8 shadow-[0_32px_72px_-24px_rgba(17,24,39,0.22)]">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-3.5">
          <div
            role="tablist"
            aria-label="Hero backdrop toggle"
            className="inline-flex items-center gap-1 bg-peach border border-apricot-500/20 p-1 rounded-full"
          >
            {BACKDROP_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active === key}
                onPointerEnter={() => request(key)}
                onFocus={() => request(key)}
                onClick={() => select(key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  active === key
                    ? "bg-apricot-500 text-white shadow-sm"
                    : "text-ink-500 hover:text-ink-950"
                }`}
              >
                {BACKDROPS[key].label}
              </button>
            ))}
          </div>

          {active === "easyshram" && (
            <a
              href={EASYSHRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-ink-950/10 text-xs font-bold text-ink-950 hover:border-apricot-500 transition-colors"
            >
              <Image
                src="/img/clients/easyshram.png"
                alt="easyShram logo"
                width={18}
                height={18}
                className="rounded-sm object-cover"
              />
              easyshram.com ↗
            </a>
          )}
        </div>

        <h1 className="font-display text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold tracking-[-0.03em] leading-[1.02] text-ink-950 mb-2">
          {current.title}
        </h1>
        <p className="text-[14.5px] sm:text-[15.5px] text-ink-500 mb-5 max-w-2xl mx-auto">
          {current.sub}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Link href="/portfolio" className="btn-apricot !px-5 !py-2.5 !text-[13px]">
            Portfolio
          </Link>
          <Link href="/hire-developers" className="btn-navy !px-5 !py-2.5 !text-[13px]">
            Hire Developers
          </Link>
          <a href="#capabilities" className="btn-outline-bleed !px-5 !py-2.5 !text-[13px]">
            Capabilities
          </a>
          <Link href="/blog" className="btn-outline-bleed !px-5 !py-2.5 !text-[13px]">
            Blog
          </Link>
        </div>
      </div>
    </section>
  );
};
