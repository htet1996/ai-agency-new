"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/contexts/language";
import Testimonials from "@/components/sections/testimonials";
const TECH = ["Next.js", "Claude AI", "Supabase", "n8n", "Tailwind", "Vercel"];

const WHY_US = [
  { icon: "⚡", titleEn: "3-Day Delivery", titleMy: "၃ ရက် ပေးအပ်မှု", descEn: "AI-accelerated builds without sacrificing quality.", descMy: "အရည်အသွေးမကျစေဘဲ AI ဖြင့် အမြန်တည်ဆောက်မှု။" },
  { icon: "🌐", titleEn: "Bilingual EN/MY", titleMy: "နှစ်ဘာသာ EN/MY", descEn: "Full English and Myanmar support on every project.", descMy: "ပရောဂျက်တိုင်းတွင် အင်္ဂလိပ်နှင့် မြန်မာ ပံ့ပိုးမှု။" },
  { icon: "💰", titleEn: "Affordable Pricing", titleMy: "စျေးသက်သာ", descEn: "Enterprise quality at freelancer-friendly rates.", descMy: "လုပ်ငန်းအဆင့် အရည်အသွေးကို စျေးသက်သာစွာ။" },
  { icon: "🤖", titleEn: "AI-Powered", titleMy: "AI ဖြင့် အားဖြည့်", descEn: "Claude AI drafts, designs, and develops faster.", descMy: "Claude AI ဖြင့် ပိုမိုမြန်ဆန်စွာ ဖွံ့ဖြိုးသည်။" },
  { icon: "🔒", titleEn: "Secure & Private", titleMy: "လုံခြုံပြီး ကိုယ်ပိုင်", descEn: "Your data stays on your infrastructure when needed.", descMy: "လိုအပ်ပါက သင့်ဒေတာသည် သင့်အခြေခံအဆောက်အအုံတွင် ရှိသည်။" },
  { icon: "📞", titleEn: "30-Day Support", titleMy: "၃၀ ရက် ပံ့ပိုးမှု", descEn: "Free post-launch support on every project.", descMy: "ပရောဂျက်တိုင်းတွင် အခမဲ့ ပံ့ပိုးမှု။" },
];

export default function HomePage() {
  const { t, lang } = useLang();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="animate-pageIn">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden grid-bg glow-top">
        <div className="max-w-5xl mx-auto px-4 text-center py-24">
          <span className="badge mb-6">{t.hero.badge}</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="gold-text">{t.hero.title1}</span>
            <br />
            <span className="text-slate-100">{t.hero.title2}</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">{t.hero.desc}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-gold">{t.hero.cta1}</Link>
            <Link href="/portfolio" className="btn-outline">{t.hero.cta2}</Link>
          </div>
          <div className="grid grid-cols-3 gap-6 mt-16 max-w-lg mx-auto">
            {[
              { val: "50+", label: t.hero.stats.clients },
              { val: "120+", label: t.hero.stats.projects },
              { val: "98%", label: t.hero.stats.satisfaction },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-bold gold-text">{s.val}</p>
                <p className="text-slate-500 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech banner */}
      <section className="border-y border-[#d4a843]/10 py-6 overflow-hidden">
        <div className="flex gap-12 animate-[scroll_20s_linear_infinite] whitespace-nowrap">
          {[...TECH, ...TECH].map((tech, i) => (
            <span key={i} className="text-[#d4a843]/60 font-mono text-sm">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gold-text">{t.services.title}</h2>
            <p className="text-slate-400 mt-3">{t.services.subtitle}</p>
            <div className="gold-line w-24 mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {t.services.items.map((item) => (
              <div key={item.title} className="glass p-8 hover:border-[#d4a843]/40 transition-colors">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="text-xl font-semibold text-[#d4a843] mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{item.desc}</p>
                <p className="text-[#d4a843] font-semibold">{item.price}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="btn-outline">{t.services.viewAll}</Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 bg-[#030712]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gold-text">{t.how.title}</h2>
            <p className="text-slate-400 mt-3">{t.how.subtitle}</p>
            <div className="gold-line w-24 mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {t.how.steps.map((step) => (
              <div key={step.num} className="glass p-8 text-center">
                <div className="num-circle mx-auto mb-4">{step.num}</div>
                <h3 className="text-lg font-semibold text-[#d4a843] mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold gold-text">
              {lang === "en" ? "Why Choose Us" : "ကျွန်ုပ်တို့ကို ဘာကြောင့် ရွေးချယ်ရသလဲ"}
            </h2>
            <div className="gold-line w-24 mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_US.map((item) => (
              <div key={item.titleEn} className="glass p-6">
                <span className="text-3xl mb-3 block">{item.icon}</span>
                <h3 className="font-semibold text-[#d4a843] mb-2">
                  {lang === "en" ? item.titleEn : item.titleMy}
                </h3>
                <p className="text-slate-400 text-sm">
                  {lang === "en" ? item.descEn : item.descMy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* FAQ */}
      <section className="py-20 px-4 bg-[#030712]/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold gold-text text-center mb-10">{t.faq.title}</h2>
          <div className="space-y-3">
            {t.faq.items.map((item, i) => (
              <div key={i} className="glass overflow-hidden">
                <button
                  className="w-full flex justify-between items-center p-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-medium text-slate-200">{item.q}</span>
                  <span className="text-[#d4a843] text-xl">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-slate-400 text-sm border-t border-[#d4a843]/10 pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto glass p-12 text-center animate-pulseGlow">
          <h2 className="text-3xl font-bold gold-text mb-4">{t.cta.title}</h2>
          <p className="text-slate-400 mb-8">{t.cta.desc}</p>
          <Link href="/contact" className="btn-gold">{t.cta.btn}</Link>
        </div>
      </section>
    </div>
  );
}
