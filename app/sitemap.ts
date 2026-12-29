import type { MetadataRoute } from "next";
import { getAllPosts } from "./blog/lib";
import { DESIGNS, designPath, photo } from "./website-designs/designs";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://ojastech.io";

    // Bump when the content of these pages changes. Using the build time would
    // report every page as new on each deploy, which search engines learn to ignore.
    const PAGES_UPDATED = new Date("2026-12-28");
    const SOFTWARE_COMPANY_UPDATED = new Date("2026-12-29");

    const staticPages: MetadataRoute.Sitemap = [
        { url: baseUrl, lastModified: PAGES_UPDATED, changeFrequency: "monthly", priority: 1 },
        { url: `${baseUrl}/hire-developers`, lastModified: PAGES_UPDATED, changeFrequency: "monthly", priority: 0.9 },
        {
            url: `${baseUrl}/website-designs`,
            lastModified: PAGES_UPDATED,
            changeFrequency: "monthly",
            priority: 0.9,
            images: DESIGNS.map((d) => `${baseUrl}${photo(d.slug, "home")}`),
        },
        { url: `${baseUrl}/portfolio`, lastModified: PAGES_UPDATED, changeFrequency: "monthly", priority: 0.8 },
        { url: `${baseUrl}/about`, lastModified: PAGES_UPDATED, changeFrequency: "monthly", priority: 0.7 },
        { url: `${baseUrl}/blog`, lastModified: PAGES_UPDATED, changeFrequency: "weekly", priority: 0.7 },
        { url: `${baseUrl}/software-development-nepal`, lastModified: SOFTWARE_COMPANY_UPDATED, changeFrequency: "monthly", priority: 0.9 },
        { url: `${baseUrl}/contact`, lastModified: PAGES_UPDATED, changeFrequency: "monthly", priority: 0.6 },
        { url: `${baseUrl}/privacy`, lastModified: PAGES_UPDATED, changeFrequency: "yearly", priority: 0.3 },
        { url: `${baseUrl}/terms`, lastModified: PAGES_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    ];

    const designPages: MetadataRoute.Sitemap = DESIGNS.map((d) => ({
        url: `${baseUrl}${designPath(d.slug)}`,
        lastModified: PAGES_UPDATED,
        changeFrequency: "monthly",
        priority: 0.8,
        images: (["home", "a", "b", "c"] as const).map((p) => `${baseUrl}${photo(d.slug, p)}`),
    }));

    // Each post reports its own last edit rather than the build time, so a
    // redeploy doesn't signal that every article changed.
    const blogPages: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updated),
        changeFrequency: "monthly",
        priority: 0.6,
    }));

    return [...staticPages, ...designPages, ...blogPages];
}
