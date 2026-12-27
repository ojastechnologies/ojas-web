import type { Metadata } from "next";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/mainLayout/footer";
import { COMPANY_LEGAL } from "../constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Ojas Technologies — conditions governing use of our website and services.",
  alternates: { canonical: "https://ojastech.io/terms" },
  openGraph: {
    title: "Terms of Service | Ojas Technologies",
    description: "Terms of Service for Ojas Technologies — conditions governing use of our website and services.",
    url: "https://ojastech.io/terms",
    siteName: "Ojas Technologies",
    type: "website",
    images: [{ url: "/img/og-ojas.png", width: 1200, height: 630, alt: "Ojas Technologies Terms of Service" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | Ojas Technologies",
    description: "Terms of Service for Ojas Technologies — conditions governing use of our website and services.",
    images: ["/img/og-ojas.png"],
  },
};

export default function TermsPage() {
  return (
    <>
      <main className="min-h-screen bg-pearl text-ink-950 overflow-x-hidden">
        <Navbar />
        <section className="pt-[116px] md:pt-[134px] pb-10">
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            <span className="bleed-eyebrow mb-3">Legal</span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink-950 mb-3">
              Terms of <span className="text-navy-900">Service</span>
            </h1>
            <p className="font-mono text-xs text-ink-500">Last updated: {new Date().getFullYear()}</p>
          </div>
        </section>
        <div className="max-w-3xl mx-auto px-5 sm:px-8 pb-20">
          <div className="bleed-panel p-6 sm:p-10 md:p-12">
            <div className="prose-bleed space-y-8 prose-h2:mt-0 break-words">
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">1. Acceptance of Terms</h2><p className="text-ink-500 leading-relaxed">By accessing and using the Ojas Technologies website (ojastech.io), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website.</p></section>
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">2. Services</h2><p className="text-ink-500 leading-relaxed">Ojas Technologies provides software development, IT outstaffing, web development, mobile application development, and related digital services. All services are provided under separate agreements that detail scope, deliverables, timelines, and payment terms.</p></section>
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">3. Intellectual Property</h2><p className="text-ink-500 leading-relaxed">All content on this website — including text, graphics, logos, and code — is the property of Ojas Technologies or its clients and is protected by applicable intellectual property laws. Client project work and deliverables are governed by individual service agreements.</p></section>
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">4. Limitation of Liability</h2><p className="text-ink-500 leading-relaxed">Ojas Technologies shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website. Our liability for services provided is limited to the terms specified in individual service agreements.</p></section>
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">5. Governing Law</h2><p className="text-ink-500 leading-relaxed">These terms are governed by the laws of Nepal. Any disputes shall be subject to the exclusive jurisdiction of the courts in Kathmandu, Nepal.</p></section>
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">6. Changes to Terms</h2><p className="text-ink-500 leading-relaxed">We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated date. Continued use of the website after changes constitutes acceptance.</p></section>
              <section>
                <h2 className="text-xl md:text-2xl font-extrabold mb-2">7. Contact</h2>
                <p className="text-ink-500 leading-relaxed">For questions about these Terms of Service, contact us at:</p>
                <address className="text-ink-700 not-italic mt-3 pl-4 border-l-2 border-apricot-500">
                  {COMPANY_LEGAL.name}<br />
                  Reg. No. {COMPANY_LEGAL.regNo} · PAN {COMPANY_LEGAL.pan}<br />
                  {COMPANY_LEGAL.address}<br />
                  Email: contact@ojastech.io
                </address>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
