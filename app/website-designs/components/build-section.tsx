import { FaWhatsapp } from "react-icons/fa";
import { HiMail, HiPhone } from "react-icons/hi";
import { COMPANY_EMAIL } from "@/app/constants";

const STEPS = [
    { title: "Choose a design", text: "Tell us which one you like and what you would change. Or describe your own." },
    { title: "Send your details", text: "Your name, logo, photos, prices and what you want people to do on the website." },
    { title: "Check it", text: "You see the website before anyone else does, and tell us what to correct." },
    { title: "Go live", text: "It opens on your own address, and Google is told where to find it." },
];
const QUIET = "inline-flex min-h-11 items-center gap-2 font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-white";

/** The last section above the footer: we build websites. */
export function BuildSection({ plural, name }: { plural?: string; name?: string }) {
    const message = name ? `Namaste. I would like a website like ${name} (${plural}).` : "Namaste. I would like a website for my business.";
    return (
        <section id="build" aria-labelledby="build-title" className="scroll-mt-24 bg-navy-900 py-16 text-white md:py-24">
            <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
                <h2 id="build-title" className="max-w-3xl font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.028em] sm:text-5xl">
                    {plural ? `We build websites for ${plural}` : "We design and build websites"}
                </h2>
                <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-white/85">
                    {name
                        ? `If you like ${name}, we can build it for you with your own name, photos, prices and words. Every part of it can be changed.`
                        : "Pick a design you like, or describe your own. We build it in Kathmandu with your name, photos, prices and words."}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[17px]">
                    <a href={`https://wa.me/9779714681008?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="btn-white-pill !px-7 !py-4 !text-base">
                        <FaWhatsapp aria-hidden className="h-5 w-5" /> Message us on WhatsApp
                    </a>
                    <a href="tel:+9779714681008" className={QUIET}>
                        <HiPhone aria-hidden className="h-5 w-5" /> +977-9714681008
                    </a>
                    <a href="tel:+9779714680443" className={QUIET}>
                        <HiPhone aria-hidden className="h-5 w-5" /> +977-9714680443
                    </a>
                    <a href={`mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent("A website for my business")}&body=${encodeURIComponent(message)}`} className={QUIET}>
                        <HiMail aria-hidden className="h-5 w-5" /> {COMPANY_EMAIL}
                    </a>
                </div>
                <ol className="mt-14 grid gap-x-8 gap-y-9 border-t border-white/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
                    {STEPS.map((step, i) => (
                        <li key={step.title}>
                            <span aria-hidden className="font-display text-3xl font-extrabold text-apricot-200">
                                {i + 1}
                            </span>
                            <h3 className="mt-2 font-display text-xl font-bold">{step.title}</h3>
                            <p className="mt-1.5 text-[16px] leading-relaxed text-white/80">{step.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
