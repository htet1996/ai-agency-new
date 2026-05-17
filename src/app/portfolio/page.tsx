"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/contexts/language";
import { cn } from "@/lib/utils";

type Filter = "all" | "website" | "automation" | "bot";

interface Project {
  id: number;
  titleEn: string;
  titleMy: string;
  descEn: string;
  descMy: string;
  category: Exclude<Filter, "all">;
  tech: string[];
  emoji: string;
  href: string;
}

const PROJECTS: Project[] = [
  { id: 1, titleEn: "Yangon Retail E-Commerce", titleMy: "Yangon Retail E-Commerce", descEn: "Bilingual store with 120 products and KBZ Pay", descMy: "ထုတ်ကုန် ၁၂၀ ခု KBZ Pay ပါဝင်သော စတိုး", category: "website", tech: ["Next.js", "Supabase"], emoji: "🛍️", href: "/case-studies/yangon-retail-ecommerce" },
  { id: 2, titleEn: "Mandalay Logistics Hub", titleMy: "Mandalay Logistics Hub", descEn: "Shipment tracking dashboard with n8n automation", descMy: "n8n အလိုအလျောက်လုပ်ငန်းစဉ်ပါ tracking dashboard", category: "automation", tech: ["n8n", "Telegram"], emoji: "🚚", href: "/case-studies/mandalay-logistics-automation" },
  { id: 3, titleEn: "TechStart AI Assistant", titleMy: "TechStart AI Assistant", descEn: "Claude chatbot with Calendly booking", descMy: "Calendly ချိန်းဆိုမှုပါ Claude chatbot", category: "bot", tech: ["Claude", "RAG"], emoji: "🤖", href: "/case-studies/techstart-ai-assistant" },
  { id: 4, titleEn: "Golden Restaurant Group", titleMy: "Golden Restaurant Group", descEn: "5-location menu site with online ordering", descMy: "အွန်လိုင်းအော်ဒါပါ ၅ ခွဲဆိုင်မီနူး ဆိုဒ်", category: "website", tech: ["Next.js", "Tailwind"], emoji: "🍜", href: "/portfolio" },
  { id: 5, titleEn: "FinServe Invoice Bot", titleMy: "FinServe Invoice Bot", descEn: "Automated invoice generation via Telegram", descMy: "Telegram ဖြင့် အလိုအလျောက် invoice ထုတ်လုပ်မှု", category: "automation", tech: ["n8n", "Google Sheets"], emoji: "📊", href: "/portfolio" },
  { id: 6, titleEn: "AsiaTrade Support Bot", titleMy: "AsiaTrade Support Bot", descEn: "24/7 bilingual customer support widget", descMy: "၂၄/၇ နှစ်ဘာသာ ဖောက်သည်ပံ့ပိုးမှု widget", category: "bot", tech: ["Claude", "Next.js"], emoji: "💬", href: "/portfolio" },
];

const TABS: { id: Filter; en: string; my: string }[] = [
  { id: "all", en: "All", my: "အားလုံး" },
  { id: "website", en: "Website", my: "ဝက်ဘ်ဆိုဒ်" },
  { id: "automation", en: "Automation", my: "အလိုအလျောက်" },
  { id: "bot", en: "Bot", my: "ဘော့" },
];

export default function PortfolioPage() {
  const { lang } = useLang();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="py-16 px-4 animate-pageIn">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="badge">{lang === "en" ? "Portfolio" : "လက်ရာများ"}</span>
          <h1 className="text-4xl md:text-5xl font-bold gold-text mt-4">
            {lang === "en" ? "Our Work" : "ကျွန်ုပ်တို့၏ လက်ရာများ"}
          </h1>
          <div className="gold-line w-24 mx-auto mt-4" />
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                filter === tab.id
                  ? "bg-[#d4a843] text-[#05091a]"
                  : "border border-[#d4a843]/30 text-[#d4a843] hover:bg-[#d4a843]/10"
              )}
            >
              {lang === "en" ? tab.en : tab.my}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={project.href}
              className="group relative glass overflow-hidden block"
            >
              <div className="p-8 min-h-[220px] flex flex-col justify-between">
                <span className="text-5xl">{project.emoji}</span>
                <div>
                  <h3 className="text-lg font-semibold text-[#d4a843] mt-4">
                    {lang === "en" ? project.titleEn : project.titleMy}
                  </h3>
                  <p className="text-slate-400 text-sm mt-1">
                    {lang === "en" ? project.descEn : project.descMy}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.tech.map((t) => (
                      <span key={t} className="badge text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-[#05091a]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="btn-gold text-sm">
                  {lang === "en" ? "View Project →" : "ပရောဂျက်ကြည့်ရန် →"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
