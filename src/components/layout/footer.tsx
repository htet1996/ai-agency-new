"use client";

import Link from "next/link";
import { useLang } from "@/contexts/language";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-[#030712] border-t border-[#d4a843]/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <p className="text-2xl font-bold gold-text mb-4">AI Agency</p>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">{t.footer.desc}</p>
            <div className="flex gap-4 mt-6">
              {[
                { label: "X", href: "https://x.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "GitHub", href: "https://github.com" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-[#d4a843]/30 flex items-center justify-center text-[#d4a843] text-xs hover:bg-[#d4a843]/10 transition-colors">
                  {s.label[0]}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[#d4a843] font-semibold mb-4">{t.footer.services}</p>
            <ul className="space-y-2">
              {t.footer.links1.map((l) => (
                <li key={l}><span className="text-slate-400 text-sm hover:text-slate-200 cursor-pointer">{l}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[#d4a843] font-semibold mb-4">{t.footer.company}</p>
            <ul className="space-y-2">
              {t.footer.links2.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-slate-400 text-sm hover:text-[#d4a843] transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="gold-line my-8" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-slate-500 text-sm">
          <p>{t.footer.copy}</p>
          <p className="text-[#d4a843]/60">{t.footer.built}</p>
        </div>
      </div>
    </footer>
  );
}
