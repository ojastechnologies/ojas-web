import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap: "https://ojastech.io/sitemap.xml",
        host: "https://ojastech.io",
    };
}
