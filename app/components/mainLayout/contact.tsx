"use client";
import { useState } from "react";
import { COMPANY_EMAIL, CONTACT_INFO, SOCIAL_LINKS } from "@/app/constants";

export function Contact({ simple }: { simple?: boolean; dark?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [d, setD] = useState({ name: "", email: "", subject: "", message: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${COMPANY_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: d.name, email: d.email, _subject: d.subject || "New inquiry", message: d.message }),
      });
      if (r.ok) {
        setState("success");
        setD({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setState("idle"), 4500);
      } else {
        setState("error");
        setTimeout(() => setState("idle"), 4500);
      }
    } catch {
      setState("error");
      setTimeout(() => setState("idle"), 4500);
    }
  };

  return (
    <section className="bleed-section">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div id="contact" aria-hidden className="absolute -top-px scroll-mt-24" />
        {!simple && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="bleed-eyebrow mb-2.5">Get In Touch</span>
            <h2 className="bleed-title text-4xl sm:text-5xl mb-3">Ready to build? Let&apos;s talk.</h2>
            <p className="text-[15.5px] text-ink-500">Tell us about your project, product, or team needs — we reply within 24 hours from Kathmandu.</p>
          </div>
        )}

        <div className="grid lg:grid-cols-5 gap-6 items-start">
          <div className="lg:col-span-2 space-y-4">
            {CONTACT_INFO.map((info, i) => (
              <div key={i} className="bleed-panel p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-navy-900 text-white flex items-center justify-center shrink-0">
                  <info.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-400 mb-0.5">{info.title}</p>
                  {info.link ? (
                    <a href={info.link} className="font-display text-[15px] font-extrabold text-ink-950 hover:text-apricot-600 transition-colors">{info.content}</a>
                  ) : (
                    <p className="font-display text-[15px] font-extrabold text-ink-950">{info.content}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="bleed-panel p-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-400 mb-3">Connect</p>
              <div className="flex gap-2.5">
                {SOCIAL_LINKS.map(({ Icon, href, name }) => (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-pearl border border-ink-950/10 flex items-center justify-center text-ink-700 hover:bg-apricot-500 hover:text-white hover:border-apricot-500 transition-all" aria-label={name}>
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] overflow-hidden border border-ink-950/[0.09] bg-white shadow-sm">
              <iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1000!2d85.3339263!3d27.7664155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!1s0x0%3A0x0!5e0!3m2!1sen!2snp" width="100%" height="220" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Ojas Technologies - Tokha, Kathmandu" />
            </div>
          </div>

          <div className="lg:col-span-3">
            <form onSubmit={submit} className="bleed-panel p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1.5">Full Name *</label>
                  <input type="text" required value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} className="input-bleed" placeholder="Jane Doe" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1.5">Work Email *</label>
                  <input type="email" required value={d.email} onChange={(e) => setD({ ...d, email: e.target.value })} className="input-bleed" placeholder="jane@company.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1.5">Subject</label>
                <input type="text" value={d.subject} onChange={(e) => setD({ ...d, subject: e.target.value })} className="input-bleed" placeholder="Dedicated team, custom app, or AI integration" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1.5">Message *</label>
                <textarea required rows={6} value={d.message} onChange={(e) => setD({ ...d, message: e.target.value })} className="input-bleed resize-none" placeholder="Tell us about your product, stack, timeline, or squad size…" />
              </div>
              <button type="submit" disabled={state === "sending"} className={`btn-apricot w-full !py-3.5 ${state === "sending" ? "opacity-60 cursor-not-allowed" : ""}`}>
                {state === "sending" ? "Sending…" : "Send Message →"}
              </button>
              {state === "success" && <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm text-center font-semibold">✓ Message sent! We&apos;ll reply within 24 hours.</div>}
              {state === "error" && <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm text-center font-medium">Something went wrong. Please email us directly at {COMPANY_EMAIL}.</div>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
