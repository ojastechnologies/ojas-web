"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { HiArrowRight, HiSearch } from "react-icons/hi";
import type { BlogPost } from "./lib";

type PostCard = Omit<BlogPost, "content">;

type TopicKey = "all" | "dotnet" | "ai" | "multiplatform" | "nepal" | "outsourcing";

const TOPICS: { id: TopicKey; label: string; match: (p: PostCard) => boolean }[] = [
  { id: "all", label: "All Guides", match: () => true },
  {
    id: "ai",
    label: "AI, RAG & Agents",
    match: (p) =>
      p.tags.some((t) => /ai|rag|llm|agent|semantic kernel/i.test(t)) ||
      /rag|agentic|ai assistant|copilot/i.test(p.title),
  },
  {
    id: "dotnet",
    label: ".NET & Microsoft",
    match: (p) =>
      p.tags.some((t) => /\.net|dotnet|blazor|c#|azure|microsoft/i.test(t)) ||
      /\.net|dotnet|blazor|azure/i.test(p.title),
  },
  {
    id: "multiplatform",
    label: "Mobile & Desktop Apps",
    match: (p) =>
      p.tags.some((t) => /maui|react native|mobile|desktop|multi-platform|cross-platform/i.test(t)) ||
      /maui|react native|multi-platform|desktop/i.test(p.title),
  },
  {
    id: "nepal",
    label: "Web Design & Nepal",
    match: (p) =>
      p.tags.some((t) => /nepal|web design|ui\/ux|next\.js|saas/i.test(t)) ||
      /nepal|website design|easyshram/i.test(p.title),
  },
  {
    id: "outsourcing",
    label: "Global Outsourcing & CTO",
    match: (p) =>
      p.tags.some((t) => /outstaffing|outsourcing|offshore|cto|hire|cost|hipaa|b2b/i.test(t)),
  },
];

export function BlogListClient({ posts }: { posts: PostCard[] }) {
  const [topic, setTopic] = useState<TopicKey>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const topicDef = TOPICS.find((t) => t.id === topic) ?? TOPICS[0];
    return posts.filter((p) => {
      const topicOk = topicDef.match(p);
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return topicOk && qOk;
    });
  }, [posts, topic, query]);

  const [lead, ...rest] = filtered;

  return (
    <>
      {/* Audience Topic Filter + Search Bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => {
            const count = posts.filter(t.match).length;
            const selected = topic === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopic(t.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                  selected
                    ? "bg-apricot-500 border-apricot-500 text-white shadow-sm"
                    : "bg-white border-ink-950/15 text-ink-700 hover:border-apricot-500/50"
                }`}
              >
                {t.label} <span className={selected ? "text-white/80 ml-0.5" : "text-ink-400 ml-0.5"}>({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full xl:w-80 shrink-0">
          <HiSearch className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search .NET, RAG, MAUI, web design…"
            aria-label="Search blog articles"
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-ink-950/15 bg-white text-sm text-ink-950 placeholder:text-ink-400 focus:outline-none focus:border-navy-900 focus:ring-2 focus:ring-navy-900/10"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bleed-panel p-12 text-center">
          <p className="font-display text-lg font-bold text-ink-950 mb-2">No matching articles</p>
          <p className="text-sm text-ink-500 mb-4">Try clearing your search or selecting All Guides.</p>
          <button
            type="button"
            onClick={() => { setTopic("all"); setQuery(""); }}
            className="btn-apricot !py-2 !px-4 !text-xs"
          >
            Show All {posts.length} Guides
          </button>
        </div>
      ) : (
        <>
          {/* Wide 2-Column Featured Lead Article */}
          {lead && (
            <Link
              href={`/blog/${lead.slug}`}
              className="group block mb-7 rounded-[28px] bg-peach border border-apricot-500/25 p-6 sm:p-9 lg:p-11 hover:border-apricot-500/60 transition-all shadow-[0_20px_48px_-26px_rgba(22,105,178,0.18)]"
            >
              <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-6 lg:gap-10 items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="chip-apricot">Featured Guide</span>
                    {lead.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="chip-bleed bg-white">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 lang={lead.lang} className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink-950 tracking-[-0.025em] leading-[1.1] mb-3.5 group-hover:text-apricot-600 transition-colors">
                    {lead.title}
                  </h2>
                  <p className="text-[15.5px] text-ink-700 leading-relaxed mb-5 max-w-3xl">
                    {lead.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-ink-500 font-mono">
                    <span>{lead.date}</span>
                    <span>·</span>
                    <span>{lead.readingTime}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-apricot-600 group-hover:text-navy-900 transition-colors">
                      Read full guide <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>

                <div className="hidden lg:flex flex-col justify-between rounded-2xl bg-white/90 border border-ink-950/10 p-6 h-full">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-apricot-600 block mb-2">
                      Ojas Engineering Journal
                    </span>
                    <p className="text-sm font-semibold text-ink-950 leading-relaxed mb-3">
                      Practical architecture notes from real client platforms &amp; our owned SaaS products.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-ink-950/[0.08]">
                    {lead.tags.map((t) => (
                      <span key={t} className="chip-navy !text-[10px]">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Responsive Wide 3-Column Grid for ALL Remaining Posts */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bleed-card p-6 md:p-7 flex flex-col"
              >
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="chip-navy !text-[10px]">
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 lang={post.lang} className="font-display text-xl font-extrabold text-ink-950 mb-3 group-hover:text-apricot-600 transition-colors leading-snug tracking-tight">
                  {post.title}
                </h2>

                <p className="text-sm text-ink-500 leading-relaxed mb-6 flex-1">
                  {post.description}
                </p>

                <div className="flex items-center justify-between gap-3 text-xs text-ink-500 pt-4 border-t border-ink-950/[0.08]">
                  <span className="font-mono">{post.date}</span>
                  <span className="flex items-center gap-1.5 font-mono">
                    {post.readingTime}
                    <HiArrowRight className="w-4 h-4 text-apricot-500 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  );
}
