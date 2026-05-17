import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights on AI, web development, automation, and digital strategy for Myanmar businesses.",
  openGraph: {
    title: "Blog | AI Agency",
    description: "Insights on AI, web development, and automation.",
  },
};

export default function BlogPage() {
  return (
    <div className="py-16 px-4 animate-pageIn">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="badge">Blog</span>
          <h1 className="text-4xl md:text-5xl font-bold gold-text mt-4">Insights & Updates</h1>
          <div className="gold-line w-24 mx-auto mt-4" />
          <p className="text-slate-400 mt-4">
            AI, automation, and web development tips for modern businesses.
          </p>
        </div>

        <div className="space-y-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="glass p-6 block hover:border-[#d4a843]/40 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="badge">{post.category}</span>
                <span className="text-slate-500 text-xs">{post.date}</span>
                <span className="text-slate-500 text-xs">· {post.readTime}</span>
              </div>
              <h2 className="text-xl font-semibold text-[#d4a843] mb-2">{post.title}</h2>
              <p className="text-slate-400 text-sm">{post.excerpt}</p>
              <span className="text-[#d4a843] text-sm mt-3 inline-block">Read more →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
