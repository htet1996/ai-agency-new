"use client";

import { useRouter } from "next/navigation";
import { useLang } from "@/contexts/language";
import { cn } from "@/lib/utils";

const TIERS = [
  {
    id: "starter",
    nameEn: "Starter",
    nameMy: "စတင်သူ",
    price: "$500",
    descEn: "Perfect for small businesses launching their first website.",
    descMy: "ပထမဆုံးဝက်ဘ်ဆိုဒ် စတင်သော လုပ်ငန်းငယ်များအတွက်။",
    featuresEn: ["5-page website", "Mobile responsive", "Contact form", "SEO basics", "30-day support"],
    featuresMy: ["စာမျက်နှာ ၅ ခု", "မိုဘိုင်းသင့်လျက်", "ဆက်သွယ်ရန်ပုံစံ", "SEO အခြေခံ", "၃၀ ရက် ပံ့ပိုးမှု"],
    popular: false,
  },
  {
    id: "pro",
    nameEn: "Pro",
    nameMy: "ပရို",
    price: "$1,200",
    descEn: "Full-featured site with automation and AI chat widget.",
    descMy: "အလိုအလျောက်လုပ်ငန်းစဉ်နှင့် AI chat widget ပါဝင်သော အပြည့်အစုံ ဆိုဒ်။",
    featuresEn: ["10-page website", "n8n automation (2 workflows)", "AI chat widget", "Analytics dashboard", "Bilingual EN/MY", "60-day support"],
    featuresMy: ["စာမျက်နှာ ၁၀ ခု", "n8n workflow ၂ ခု", "AI chat widget", "Analytics", "နှစ်ဘာသာ", "၆၀ ရက် ပံ့ပိုးမှု"],
    popular: true,
  },
  {
    id: "agency",
    nameEn: "Agency",
    nameMy: "အေဂျင်စီ",
    price: "$2,500",
    descEn: "Enterprise package with custom AI bot and unlimited revisions.",
    descMy: "စိတ်ကြိုက် AI bot နှင့် ပြင်ဆင်မှု အကန့်အသတ်မရှိသော လုပ်ငန်းအဆင့် ပက်ကေ့ချ်။",
    featuresEn: ["Unlimited pages", "Custom AI assistant", "Full n8n automation suite", "Admin dashboard", "Priority support", "3 months maintenance"],
    featuresMy: ["စာမျက်နှာ အကန့်အသတ်မရှိ", "စိတ်ကြိုက် AI assistant", "n8n အပြည့်အစုံ", "Admin dashboard", "ဦးစားပေး ပံ့ပိုးမှု", "၃ လ ထိန်းသိမ်းမှု"],
    popular: false,
  },
];

export default function PricingPage() {
  const { lang } = useLang();
  const router = useRouter();

  const handleSelect = (tierId: string, price: string) => {
    router.push(`/payment?service=${tierId}&amount=${encodeURIComponent(price)}`);
  };

  return (
    <div className="py-16 px-4 animate-pageIn">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="badge">{lang === "en" ? "Pricing" : "စျေးနှုန်း"}</span>
          <h1 className="text-4xl md:text-5xl font-bold gold-text mt-4">
            {lang === "en" ? "Simple, Transparent Pricing" : "ရိုးရှင်း၊ ပွင့်လင်းသော စျေးနှုန်း"}
          </h1>
          <div className="gold-line w-24 mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                "glass p-8 flex flex-col relative",
                tier.popular && "border-[#d4a843] animate-pulseGlow"
              )}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge">
                  {lang === "en" ? "Most Popular" : "လူကြိုက်အများဆုံး"}
                </span>
              )}
              <h2 className="text-xl font-bold text-[#d4a843]">
                {lang === "en" ? tier.nameEn : tier.nameMy}
              </h2>
              <p className="text-3xl font-bold gold-text my-4">{tier.price}</p>
              <p className="text-slate-400 text-sm mb-6">
                {lang === "en" ? tier.descEn : tier.descMy}
              </p>
              <ul className="space-y-2 mb-8 flex-1">
                {(lang === "en" ? tier.featuresEn : tier.featuresMy).map((f) => (
                  <li key={f} className="text-slate-300 text-sm flex gap-2">
                    <span className="text-[#d4a843]">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleSelect(tier.id, tier.price)}
                className={tier.popular ? "btn-gold w-full" : "btn-outline w-full"}
              >
                {lang === "en" ? "Get Started" : "စတင်ရန်"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
