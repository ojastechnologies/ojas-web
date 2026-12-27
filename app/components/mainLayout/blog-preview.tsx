import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { getAllPosts } from "@/app/blog/lib";

export function BlogPreview() {
  const allPosts = getAllPosts();
  const latest = allPosts.slice(0, 3);

  return (
    <section className="bleed-band-white">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <span className="bleed-eyebrow mb-2.5">Engineering Journal</span>
            <h2 className="bleed-title text-3xl sm:text-5xl">
              Latest from our blog.
            </h2>
          </div>
          <Link href="/blog" className="btn-outline-bleed self-start md:self-auto shrink-0">
            All {allPosts.length} Articles <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {latest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bleed-card !bg-pearl p-6 flex flex-col"
            >
              <div className="flex flex-wrap gap-1.5 mb-3">
                {post.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="chip-navy !text-[10px]">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-display text-lg font-extrabold text-ink-950 mb-2 group-hover:text-navy-900 transition-colors leading-snug">
                {post.title}
              </h3>
              <p className="text-sm text-ink-500 leading-relaxed line-clamp-3 flex-1 mb-5">
                {post.description}
              </p>
              <div className="flex items-center justify-between text-xs text-ink-500 pt-4 border-t border-ink-950/[0.08] font-mono">
                <span>{post.date}</span>
                <span className="inline-flex items-center gap-1 text-apricot-600 font-semibold font-sans">
                  Read <HiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
