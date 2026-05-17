"use client";

import Link from "next/link";
import { useLang } from "@/contexts/language";

const SERVICES = [
  {
    id: "website",
    icon: "🌐",
    titleEn: "Website Build",
    titleMy: "ဝက်ဘ်ဆိုဒ် တည်ဆောက်ခြင်း",
    descEn: "Modern, fast, mobile-first websites built with Next.js 14, Tailwind CSS, and Claude AI. Includes SEO, analytics, and bilingual EN/MY content.",
    descMy: "Next.js 14၊ Tailwind CSS နှင့် Claude AI ဖြင့် တည်ဆောက်ထားသော ခေတ်မီဝက်ဘ်ဆိုဒ်များ။ SEO၊ analytics နှင့် နှစ်ဘာသာ ပါဝင်သည်။",
    featuresEn: ["Next.js 14 App Router", "Mobile-first responsive design", "SEO & Open Graph metadata", "Google Analytics integration", "Bilingual EN/MY content", "30-day free support"],
    featuresMy: ["Next.js 14 App Router", "မိုဘိုင်းဦးစားပေး ဒီဇိုင်း", "SEO နှင့် Open Graph", "Google Analytics", "နှစ်ဘာသာ EN/MY", "၃၀ ရက် အခမဲ့ပံ့ပိုးမှု"],
    priceEn: "From $500",
    priceMy: "$500 မှစ၍",
    timelineEn: "3–5 business days",
    timelineMy: "လုပ်ငန်းရက် ၃–၅ ရက်",
  },
  {
    id: "automation",
    icon: "⚡",
    titleEn: "Workflow Automation",
    titleMy: "Workflow အလိုအလျောက်လုပ်ငန်းစဉ်",
    descEn: "n8n workflows that connect your apps — Telegram, Google Sheets, email, CRM, and payment notifications. Save hours every week.",
    descMy: "သင့်အက်ပ်များကို ချိတ်ဆက်သော n8n workflow များ — Telegram၊ Google Sheets၊ email၊ CRM နှင့် ငွေပေးချေမှု အကြောင်းကြားချက်များ။",
    featuresEn: ["Custom n8n workflows", "Telegram & email alerts", "Google Sheets sync", "KBZ/Wave Pay notifications", "Error handling & retries", "Documentation & training"],
    featuresMy: ["စိတ်ကြိုက် n8n workflow", "Telegram နှင့် email", "Google Sheets sync", "KBZ/Wave Pay အကြောင်းကြား", "Error handling", "စာရွက်စာတမ်း နှင့် လေ့ကျင့်မှု"],
    priceEn: "From $300",
    priceMy: "$300 မှစ၍",
    timelineEn: "2–5 business days",
    timelineMy: "လုပ်ငန်းရက် ၂–၅ ရက်",
  },
  {
    id: "bot",
    icon: "🤖",
    titleEn: "AI Bot & Assistant",
    titleMy: "AI ဘော့ နှင့် လက်ထောက်",
    descEn: "Custom Claude-powered chatbots with RAG, bilingual support, lead qualification, and Calendly booking integration.",
    descMy: "RAG၊ နှစ်ဘာသာပံ့ပိုးမှု၊ lead အရည်အသွေးစစ်ဆေးခြင်းနှင့် Calendly ချိတ်ဆက်မှုပါသော Claude-powered chatbot များ။",
    featuresEn: ["Claude API integration", "RAG over your documents", "Bilingual EN/MY toggle", "Lead capture & qualification", "Calendly booking", "Spam protection & rate limiting"],
    featuresMy: ["Claude API", "စာရွက်စာတမ်းများပေါ် RAG", "နှစ်ဘာသာ EN/MY", "Lead capture", "Calendly ချိန်းဆိုမှု", "Spam ကာကွယ်မှု"],
    priceEn: "From $400",
    priceMy: "$400 မှစ၍",
    timelineEn: "3–7 business days",
    timelineMy: "လုပ်ငန်းရက် ၃–၇ ရက်",
  },
];

export default function ServicesPage() {
  const { lang } = useLang();

  return (
    <div className="py-16 px-4 animate-pageIn">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="badge">
            {lang === "en" ? "Our Services" : "ကျွန်ုပ်တို့၏ ဝန်ဆောင်မှုများ"}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold gold-text mt-4">
            {lang === "en" ? "What We Build" : "ကျွန်ုပ်တို့ တည်ဆောက်သည်များ"}
          </h1>
          <div className="gold-line w-24 mx-auto mt-4" />
        </div>

        <div className="space-y-12">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="glass p-8 md:p-12 grid md:grid-cols-2 gap-8 items-start"
            >
              <div>
                <span className="text-5xl mb-4 block">{service.icon}</span>
                <h2 className="text-2xl font-bold text-[#d4a843] mb-3">
                  {lang === "en" ? service.titleEn : service.titleMy}
                </h2>
                <p className="text-slate-400 mb-4">
                  {lang === "en" ? service.descEn : service.descMy}
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <span className="badge">
                    {lang === "en" ? service.priceEn : service.priceMy}
                  </span>
                  <span className="badge">
                    ⏱ {lang === "en" ? service.timelineEn : service.timelineMy}
                  </span>
                </div>
                <Link href="/contact" className="btn-gold">
                  {lang === "en" ? "Get a Quote" : "စျေးနှုန်းမေးရန်"}
                </Link>
              </div>
              <ul className="space-y-2">
                {(lang === "en" ? service.featuresEn : service.featuresMy).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-slate-300 text-sm">
                    <span className="text-[#d4a843] mt-0.5">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
