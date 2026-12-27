import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Products, Multi-Platform Apps, Web Design & .NET Case Studies",
    description:
        "Explore Ojas Technologies products and client case studies — including easyShram SaaS, multi-platform .NET MAUI mobile & Windows desktop healthcare apps (SearchMED), .NET Core legal billing microservices (LeanLaw), custom website design in Nepal, and AI-powered applications.",
    alternates: {
        canonical: "https://ojastech.io/portfolio",
    },
    keywords: [
        "easyShram",
        ".NET development case studies",
        "dotnet portfolio",
        ".NET MAUI mobile and desktop apps",
        "React Native mobile apps",
        "best website design portfolio Nepal",
        "Blazor healthcare portal",
        "AI assistant healthcare app",
        "legal billing microservices",
        "Ojas Technologies products",
    ],
    openGraph: {
        title: "Products, Portfolio & Case Studies | Ojas Technologies",
        description:
            "Explore easyShram and custom software projects by Ojas Technologies — HIPAA-compliant healthcare platforms, microservices billing systems, and multi-platform apps built with Next.js, .NET, Blazor, .NET MAUI, and Azure.",
        url: "https://ojastech.io/portfolio",
        siteName: "Ojas Technologies",
        type: "website",
        images: [{ url: "/img/og-ojas.png", width: 1200, height: 630, alt: "Ojas Technologies Portfolio" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Products, Portfolio & Case Studies | Ojas Technologies",
        description:
            "Explore easyShram and custom software projects by Ojas Technologies — HIPAA-compliant healthcare platforms, microservices billing systems, and multi-platform apps built with Next.js, .NET, Blazor, .NET MAUI, and Azure.",
        images: ["/img/og-ojas.png"],
    },
};

const portfolioJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://ojastech.io/portfolio#collection",
    url: "https://ojastech.io/portfolio",
    name: "Ojas Technologies Products, Portfolio & Case Studies",
    isPartOf: { "@id": "https://ojastech.io/#website" },
    mainEntity: {
        "@type": "ItemList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "easyShram", url: "https://easyshram.com" },
            { "@type": "ListItem", position: 2, name: "SearchMED Platform", url: "https://searchmed.com" },
            { "@type": "ListItem", position: 3, name: "SearchMED Provider App", url: "https://provider.searchmed.com" },
            { "@type": "ListItem", position: 4, name: "SearchMED Scheduler (Windows Desktop)", url: "https://apps.microsoft.com/detail/9pfdtw1mmhz6?hl=en-US&gl=US&ocid=pdpshare" },
            { "@type": "ListItem", position: 5, name: "SearchMED Patient Portal (Android)", url: "https://play.google.com/store/apps/details?id=com.searchmed.portal&pli=1" },
            { "@type": "ListItem", position: 6, name: "SearchMED Patient Portal (iOS)", url: "https://apps.apple.com/us/app/searchmed-patient-portal/id6745996128" },
            { "@type": "ListItem", position: 7, name: "LeanLaw", url: "https://leanlaw.co" },
            { "@type": "ListItem", position: 8, name: "Custom Filler", url: "https://customfiller.com" },
            { "@type": "ListItem", position: 9, name: "Vision Sign Advertising", url: "https://visionsignadvertising.com.np" },
        ],
    },
};

export default function PortfolioLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioJsonLd) }}
            />
            {children}
        </>
    );
}
