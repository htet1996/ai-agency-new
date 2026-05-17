"use client";

import dynamic from "next/dynamic";
import { useLang } from "@/contexts/language";

const CalendlyEmbed = dynamic(() => import("@/components/booking/calendly"), { ssr: false });

export default function BookPage() {
  const { lang } = useLang();

  return (
    <div className="py-16 px-4 animate-pageIn">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="badge">{lang === "en" ? "Book a Call" : "ခေါ်ဆိုမှု ချိန်းဆိုရန်"}</span>
          <h1 className="text-4xl font-bold gold-text mt-4">
            {lang === "en" ? "Free 30-Min Consultation" : "အခမဲ့ ၃၀ မိနစ် တိုင်ပင်ဆွေးနွေး"}
          </h1>
          <div className="gold-line w-24 mx-auto mt-4" />
          <p className="text-slate-400 mt-4">
            {lang === "en"
              ? "Pick a time that works for you. We'll discuss your project goals and timeline."
              : "သင့်အတွက် သင့်တော်သော အချိန်ရွေးပါ။ ပရောဂျက်ရည်မှန်းချက်နှင့် အချိန်ဇယားကို ဆွေးနွေးပါမည်။"}
          </p>
        </div>
        <CalendlyEmbed />
      </div>
    </div>
  );
}
