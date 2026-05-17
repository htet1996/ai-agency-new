import type { Metadata } from "next";
import Link from "next/link";
import { CASE_STUDIES } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Real results from AI-powered websites, automation, and chatbots for Myanmar businesses.",
  openGraph: {
    title: "Case Studies | AI Agency",
    description: "Real results from AI-powered digital projects.",
  },
};

export default function CaseStudiesPage() {
  return (
    <div className="py-16 px-4 animate-pageIn">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="badge">Case Studies</span>
          <h1 className="text-4xl md:text-5xl font-bold gold-text mt-4">Proven Results</h1>
          <div className="gold-line w-24 mx-auto mt-4" />
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            See how we helped businesses launch faster, automate smarter, and convert more leads.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="glass p-6 block hover:border-[#d4a843]/40 transition-colors"
            >
              <span className="badge mb-3">{study.service}</span>
              <h2 className="text-lg font-semibold text-[#d4a843] mb-2">{study.title}</h2>
              <p className="text-slate-400 text-sm mb-4">{study.excerpt}</p>
              <p className="text-[#d4a843] font-semibold text-sm">📈 {study.result}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {study.metrics.map((m) => (
                  <span key={m.label} className="text-xs text-slate-500">
                    {m.label}: <span className="text-[#d4a843]">{m.value}</span>
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
