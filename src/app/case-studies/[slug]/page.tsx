import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";

export function generateStaticParams() {
  return CASE_STUDIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const study = getCaseStudy(params.slug);
  if (!study) return { title: "Case Study Not Found" };
  return {
    title: study.title,
    description: study.excerpt,
    openGraph: { title: study.title, description: study.excerpt },
  };
}

export default function CaseStudyDetailPage({ params }: { params: { slug: string } }) {
  const study = getCaseStudy(params.slug);
  if (!study) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.excerpt,
    datePublished: study.date,
    author: { "@type": "Organization", name: "AI Agency" },
    about: { "@type": "Organization", name: study.client },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="py-16 px-4 animate-pageIn">
        <div className="max-w-4xl mx-auto">
          <Link href="/case-studies" className="text-[#d4a843] text-sm hover:underline mb-6 inline-block">
            ← Back to Case Studies
          </Link>

          <div className="flex flex-wrap gap-3 mb-4">
            <span className="badge">{study.service}</span>
            <span className="badge">{study.industry}</span>
            <span className="text-slate-500 text-sm">{study.date}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold gold-text mb-2">{study.title}</h1>
          <p className="text-slate-400 mb-8">
            Client: <span className="text-[#d4a843]">{study.client}</span> · Result:{" "}
            <span className="text-[#d4a843]">{study.result}</span>
          </p>

          <div className="grid grid-cols-3 gap-4 mb-12">
            {study.metrics.map((m) => (
              <div key={m.label} className="glass p-4 text-center">
                <p className="text-2xl font-bold gold-text">{m.value}</p>
                <p className="text-slate-500 text-xs mt-1">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            <section className="glass p-6">
              <h2 className="text-xl font-semibold text-[#d4a843] mb-3">The Challenge</h2>
              <p className="text-slate-300 leading-relaxed">{study.challenge}</p>
            </section>
            <section className="glass p-6">
              <h2 className="text-xl font-semibold text-[#d4a843] mb-3">Our Solution</h2>
              <p className="text-slate-300 leading-relaxed">{study.solution}</p>
            </section>
            <section className="glass p-6">
              <h2 className="text-xl font-semibold text-[#d4a843] mb-3">Outcomes</h2>
              <ul className="space-y-2">
                {study.outcomes.map((o) => (
                  <li key={o} className="text-slate-300 flex gap-2">
                    <span className="text-[#d4a843]">✓</span>
                    {o}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-gold">
              Start a Similar Project →
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
