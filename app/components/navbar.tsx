"use client";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { RiCloseLine, RiMenuLine } from "react-icons/ri";
import { NAV_ITEMS, SOCIAL_LINKS } from "@/app/constants";
import { ScrollProgress } from "@/app/components/motion";

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const pinnedUntil = useRef(0);

  useEffect(() => {
    const pin = () => {
      pinnedUntil.current = Date.now() + 1500;
      setHidden(false);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (a?.getAttribute("href")?.includes("#")) pin();
    };
    if (window.location.hash) pin();
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", pin);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", pin);
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (Date.now() < pinnedUntil.current) return;
    setHidden(y > prev && y > 240 && !open);
  });

  return (
    <>
      <ScrollProgress />
      <motion.nav
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: hidden ? -92 : 0, opacity: 1 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
        className="fixed top-4 inset-x-0 z-50 px-3 flex flex-col items-center pointer-events-none"
      >
        <div className="pointer-events-auto w-full max-w-[1160px] bg-white/90 backdrop-blur-xl border border-white/95 rounded-full pl-3 pr-2 py-2 flex items-center justify-between gap-3 shadow-[0_18px_46px_-18px_rgba(15,23,42,0.18)] ring-1 ring-ink-950/[0.06]">
          {/* Real Ojas Logo */}
          <Link href="/" className="group flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-[9px] overflow-hidden bg-white border border-ink-950/10 p-[3px] transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/img/logo.png"
                alt="Ojas Technologies logo"
                width={32}
                height={32}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <span className="font-display text-[15px] font-extrabold tracking-tight text-ink-950 whitespace-nowrap">
              Ojas Technologies
            </span>
          </Link>

          {/* Center Route Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? "text-apricot-600 bg-peach"
                      : "text-ink-500 hover:text-apricot-600 hover:bg-peach/60"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <Link href="/contact" className="btn-apricot !px-4 !py-2 !text-[12.5px]">
              Start a Project
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-ink-950 hover:bg-peach transition-colors"
            aria-label="Toggle Menu"
            aria-expanded={open}
          >
            {open ? <RiCloseLine className="w-5 h-5" /> : <RiMenuLine className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Floating Dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden pointer-events-auto w-full max-w-[1160px] mt-2 rounded-3xl bg-white/95 backdrop-blur-xl border border-ink-950/[0.09] p-4 shadow-[0_24px_60px_-20px_rgba(17,24,39,0.28)]"
            >
              <div className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors ${
                      isActive(pathname, item.href)
                        ? "bg-peach text-apricot-600"
                        : "text-ink-700 hover:bg-peach/60"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="border-t border-ink-950/[0.08] mt-3 pt-3 flex items-center justify-between gap-3">
                <div className="flex gap-2">
                  {SOCIAL_LINKS.map(({ Icon, href, name }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full border border-ink-950/10 flex items-center justify-center text-ink-700 hover:text-apricot-600"
                      aria-label={name}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="btn-apricot !px-5 !py-2.5 !text-xs"
                  onClick={() => setOpen(false)}
                >
                  Start a Project
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};
