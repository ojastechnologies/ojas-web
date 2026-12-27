import type { Metadata } from "next";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/mainLayout/footer";
import { Contact } from "../components/mainLayout/contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Ojas Technologies to start your offshore software development project. Hire dedicated .NET, Blazor, and React developers from Kathmandu, Nepal. We respond within 24 hours.",
  alternates: { canonical: "https://ojastech.io/contact" },
  keywords: [
    "contact Ojas Technologies",
    "hire developers Nepal",
    "software development inquiry",
    "IT outstaffing contact",
    "offshore .NET development Nepal",
    "AI automation agency Kathmandu",
    "start software project",
    "custom development quote",
  ],
  openGraph: {
    title: "Contact Us | Ojas Technologies",
    description:
      "Contact Ojas Technologies to hire offshore .NET, Blazor, and React developers from Nepal. Start your project today — we respond within 24 hours.",
    url: "https://ojastech.io/contact",
    siteName: "Ojas Technologies",
    type: "website",
    images: [{ url: "/img/og-ojas.png", width: 1200, height: 630, alt: "Contact Ojas Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Ojas Technologies",
    description:
      "Contact Ojas Technologies to hire offshore .NET, Blazor, and React developers from Nepal. We respond within 24 hours.",
    images: ["/img/og-ojas.png"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://ojastech.io" },
    { "@type": "ListItem", position: 2, name: "Contact", item: "https://ojastech.io/contact" },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <main className="min-h-screen bg-pearl text-ink-950">
        <Navbar />
        <section className="pt-[116px] md:pt-[134px] pb-6">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
            <span className="bleed-eyebrow mb-3">Contact</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.02] text-ink-950 mb-4 max-w-3xl">
              Let&apos;s build <span className="text-navy-900">something together.</span>
            </h1>
            <p className="bleed-sub">
              Ready to start your next product, hire a dedicated team, or discuss an integration? Send us a message and we&apos;ll reply within 24 hours.
            </p>
          </div>
        </section>
        <Contact simple />
      </main>
      <Footer />
    </>
  );
}
