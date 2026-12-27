import type { Metadata } from "next";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/mainLayout/footer";
import { COMPANY_LEGAL } from "../constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Ojas Technologies — how we collect, use, and protect your data.",
  alternates: { canonical: "https://ojastech.io/privacy" },
  openGraph: {
    title: "Privacy Policy | Ojas Technologies",
    description: "Privacy Policy for Ojas Technologies — how we collect, use, and protect your data.",
    url: "https://ojastech.io/privacy",
    siteName: "Ojas Technologies",
    type: "website",
    images: [{ url: "/img/og-ojas.png", width: 1200, height: 630, alt: "Ojas Technologies Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Ojas Technologies",
    description: "Privacy Policy for Ojas Technologies — how we collect, use, and protect your data.",
    images: ["/img/og-ojas.png"],
  },
};

export default function PrivacyPage() {
  return (
    <>
      <main className="min-h-screen bg-pearl text-ink-950 overflow-x-hidden">
        <Navbar />
        <section className="pt-[116px] md:pt-[134px] pb-10">
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            <span className="bleed-eyebrow mb-3">Legal</span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink-950 mb-3">
              Privacy <span className="text-navy-900">Policy</span>
            </h1>
            <p className="font-mono text-xs text-ink-500">Last updated: {new Date().getFullYear()}</p>
          </div>
        </section>
        <div className="max-w-3xl mx-auto px-5 sm:px-8 pb-20">
          <div className="bleed-panel p-6 sm:p-10 md:p-12">
            <div className="prose-bleed space-y-8 prose-h2:mt-0 break-words">
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">1. Information We Collect</h2><p className="text-ink-500 leading-relaxed">When you contact us through our website, we collect the information you provide: your name, email address, phone number (if provided), and the content of your message. We also collect standard web server logs including IP address, browser type, referring pages, and timestamps for security and analytics purposes.</p></section>
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">2. How We Use Your Information</h2><p className="text-ink-500 leading-relaxed">We use the information you provide to respond to your inquiries, discuss potential projects, provide estimates and proposals, and communicate about our services. We do not sell, rent, or share your personal information with third parties for their marketing purposes.</p></section>
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">3. Data Storage &amp; Security</h2><p className="text-ink-500 leading-relaxed">Your data is stored securely and accessed only by authorized Ojas Technologies personnel. We implement industry-standard security measures including encryption, access controls, and regular security reviews to protect your information.</p></section>
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">4. Cookies</h2><p className="text-ink-500 leading-relaxed">Our website may use essential cookies for functionality and analytics. You can control cookie settings through your browser preferences. We do not use tracking cookies for advertising purposes.</p></section>
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">5. Third-Party Services</h2><p className="text-ink-500 leading-relaxed">Our contact form uses FormSubmit.co to process form submissions. Google Maps is embedded to show our office location. These services have their own privacy policies governing the data they collect.</p></section>
              <section><h2 className="text-xl md:text-2xl font-extrabold mb-2">6. Your Rights</h2><p className="text-ink-500 leading-relaxed">You have the right to request access to, correction of, or deletion of your personal data. To exercise these rights, contact us at contact@ojastech.io. We will respond within 30 days.</p></section>
              <section>
                <h2 className="text-xl md:text-2xl font-extrabold mb-2">7. Contact Us</h2>
                <p className="text-ink-500 leading-relaxed">If you have questions about this Privacy Policy, please contact us at:</p>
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
