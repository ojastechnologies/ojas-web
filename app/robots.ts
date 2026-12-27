import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            // Cloudflare helper addresses, which are not pages.
            disallow: "/cdn-cgi/",
        },
        sitemap: "https://ojastech.io/sitemap.xml",
        host: "https://ojastech.io",
    };
}
