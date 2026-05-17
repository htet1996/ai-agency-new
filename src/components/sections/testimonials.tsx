"use client";

import { useState } from "react";
import { useLang } from "@/contexts/language";
import { cn } from "@/lib/utils";

type Category = "all" | "website" | "automation" | "bot";

interface Review {
  id: number;
  name: string;
  nameMy: string;
  role: string;
  roleMy: string;
  company: string;
  text: string;
  textMy: string;
  rating: number;
  category: Exclude<Category, "all">;
}

const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Thiri Aung",
    nameMy: "သီရိ အောင်",
    role: "CEO",
    roleMy: "အမှုဆောင်အရာရှိချုပ်",
    company: "Yangon Retail Co.",
    text: "Our e-commerce site launched in 3 days. Sales jumped 40% in the first month. Incredible speed and quality.",
    textMy: "ကျွန်ုပ်တို့၏ e-commerce စတိုးကို ၃ ရက်အတွင်း စတင်ခဲ့သည်။ ရောင်းအား ၄၀% တိုးခဲ့သည်။",
    rating: 5,
    category: "website",
  },
  {
    id: 2,
    name: "Ko Min Htet",
    nameMy: "ကိုမင်းထက်",
    role: "Operations Manager",
    roleMy: "လုပ်ငန်းဆောင်ရွက်မှု မန်နေဂျာ",
    company: "Mandalay Logistics",
    text: "The n8n automation saved us 15 hours every week. No more manual Telegram updates for shipments.",
    textMy: "n8n အလိုအလျောက်လုပ်ငန်းစဉ်က အပတ်စဉ် ၁၅ နာရီ ချွေတာပေးခဲ့သည်။",
    rating: 5,
    category: "automation",
  },
  {
    id: 3,
    name: "Su Myat",
    nameMy: "စုမြတ်",
    role: "Founder",
    roleMy: "တည်ထောင်သူ",
    company: "TechStart MM",
    text: "The AI chatbot tripled our qualified leads. Bilingual support was exactly what we needed for Myanmar market.",
    textMy: "AI chatbot က အရည်အသွေးရှိ lead များကို ၃ ဆ တိုးစေခဲ့သည်။",
    rating: 5,
    category: "bot",
  },
  {
    id: 4,
    name: "James Chen",
    nameMy: "ဂျိမ်းစ် ချန်",
    role: "Marketing Director",
    roleMy: "စျေးကွက်ရှာဖွေရေး ဒါရိုက်တာ",
    company: "AsiaTrade Hub",
    text: "Professional, fast, and affordable. The Next.js site loads instantly and ranks well on Google.",
    textMy: "ပရော်ဖက်ရှင်နယ်၊ မြန်ဆန်ပြီး စျေးသက်သာ။ Next.js ဆိုဒ်သည် ချက်ချင်း ဖွင့်သည်။",
    rating: 5,
    category: "website",
  },
  {
    id: 5,
    name: "Daw Khin",
    nameMy: "ဒေါ်ခင်",
    role: "Owner",
    roleMy: "ပိုင်ရှင်",
    company: "Golden Restaurant Group",
    text: "Invoice automation and daily Telegram reports changed how we run our 5 locations. Highly recommend.",
    textMy: "ငွေတောင်းခံလွှာ အလိုအလျောက်လုပ်ငန်းစဉ်နှင့် နေ့စဉ် Telegram အစီရင်ခံစာများ ပြောင်းလဲစေခဲ့သည်။",
    rating: 5,
    category: "automation",
  },
  {
    id: 6,
    name: "Aung Ko",
    nameMy: "အောင်ကို",
    role: "CTO",
    roleMy: "နည်းပညာအရာရှိချုပ်",
    company: "FinServe MM",
    text: "Their AI assistant handles 80% of support queries. We only step in for complex cases now.",
    textMy: "သူတို့၏ AI assistant က ပံ့ပိုးမှု မေးခွန်းများ ၈၀% ကို ကိုင်တွယ်သည်။",
    rating: 5,
    category: "bot",
  },
];

const TABS: { id: Category; en: string; my: string }[] = [
  { id: "all", en: "All", my: "အားလုံး" },
  { id: "website", en: "Website", my: "ဝက်ဘ်ဆိုဒ်" },
  { id: "automation", en: "Automation", my: "အလိုအလျောက်" },
  { id: "bot", en: "Bot", my: "ဘော့" },
];

const STATS = [
  { value: "50+", labelEn: "Happy Clients", labelMy: "ကျေနပ်သော ဖောက်သည်များ" },
  { value: "120+", labelEn: "Projects Done", labelMy: "ပြီးစီးသော ပရောဂျက်များ" },
  { value: "98%", labelEn: "Satisfaction", labelMy: "ကျေနပ်မှု" },
  { value: "3 days", labelEn: "Avg. Delivery", labelMy: "ပျမ်းမျှ ပေးအပ်ချိန်" },
];

export default function Testimonials() {
  const { lang } = useLang();
  const [filter, setFilter] = useState<Category>("all");

  const filtered =
    filter === "all" ? REVIEWS : REVIEWS.filter((r) => r.category === filter);

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="badge mb-4">
            {lang === "en" ? "Testimonials" : "သက်သေခံချက်များ"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold gold-text mt-2">
            {lang === "en" ? "What Our Clients Say" : "ဖောက်သည်များ ပြောကြားချက်"}
          </h2>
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filtered.map((review) => (
            <div key={review.id} className="glass p-6 animate-cardIn">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i} className="text-[#d4a843]">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                &ldquo;{lang === "en" ? review.text : review.textMy}&rdquo;
              </p>
              <div>
                <p className="font-semibold text-[#d4a843]">
                  {lang === "en" ? review.name : review.nameMy}
                </p>
                <p className="text-slate-500 text-xs">
                  {lang === "en" ? review.role : review.roleMy} · {review.company}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((stat) => (
            <div key={stat.value} className="glass p-6 text-center">
              <p className="text-2xl md:text-3xl font-bold gold-text">{stat.value}</p>
              <p className="text-slate-400 text-sm mt-1">
                {lang === "en" ? stat.labelEn : stat.labelMy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
