import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { BLOG_POSTS, getPost } from "@/lib/blog-posts";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPost(params.slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: "AI Agency" },
    publisher: {
      "@type": "Organization",
      name: "AI Agency",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/og.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
  };

  return (
  <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="py-16 px-4 animate-pageIn">
        <div className="max-w-3xl mx-auto">
          <Link href="/blog" className="text-[#d4a843] text-sm hover:underline mb-6 inline-block">
            ← Back to Blog
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="badge">{post.category}</span>
            <span className="text-slate-500 text-sm">{post.date}</span>
            <span className="text-slate-500 text-sm">· {post.readTime}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold gold-text mb-8">{post.title}</h1>
          <div className="prose prose-invert prose-gold max-w-none text-slate-300 [&_a]:text-[#d4a843] [&_h2]:text-[#d4a843] [&_h2]:mt-8 [&_h2]:mb-4">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </div>
      </article>
    </>
  );
}
