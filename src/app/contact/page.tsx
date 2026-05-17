"use client";

import { useState, FormEvent } from "react";
import { useLang } from "@/contexts/language";

const PROJECT_TYPES = [
  { value: "website", en: "Website", my: "ဝက်ဘ်ဆိုဒ်" },
  { value: "automation", en: "Automation", my: "အလိုအလျောက်" },
  { value: "bot", en: "AI Bot", my: "AI ဘော့" },
  { value: "other", en: "Other", my: "အခြား" },
];

const BUDGETS = [
  { value: "under-500", en: "Under $500", my: "$500 အောက်" },
  { value: "500-1200", en: "$500 – $1,200", my: "$500 – $1,200" },
  { value: "1200-2500", en: "$1,200 – $2,500", my: "$1,200 – $2,500" },
  { value: "2500+", en: "$2,500+", my: "$2,500+" },
];

export default function ContactPage() {
  const { lang } = useLang();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const body = Object.fromEntries(data.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error ?? "Something went wrong");
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setErrorMsg(lang === "en" ? "Network error. Please try again." : "ကွန်ရက်အမှား။ ထပ်စမ်းကြည့်ပါ။");
      setStatus("error");
    }
  };

  return (
    <div className="py-16 px-4 animate-pageIn">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <span className="badge">{lang === "en" ? "Contact" : "ဆက်သွယ်ရန်"}</span>
          <h1 className="text-4xl font-bold gold-text mt-4">
            {lang === "en" ? "Start Your Project" : "ပရောဂျက်စတင်ရန်"}
          </h1>
          <div className="gold-line w-24 mx-auto mt-4" />
        </div>

        {status === "success" ? (
          <div className="glass p-8 text-center">
            <p className="text-4xl mb-4">✅</p>
            <p className="text-[#d4a843] font-semibold">
              {lang === "en" ? "Message sent! We'll reply within 24 hours." : "မက်ဆေ့ပို့ပြီးပါပြီ! ၂၄ နာရီအတွင်း ပြန်ကြားပါမည်။"}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="glass p-8 space-y-5">
            {/* Honeypot — hidden from users, bots fill it */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="absolute opacity-0 pointer-events-none h-0 w-0"
              aria-hidden="true"
            />

            <div>
              <label className="block text-sm text-slate-400 mb-1">
                {lang === "en" ? "Name" : "အမည်"} *
              </label>
              <input
                name="name"
                required
                minLength={2}
                className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 focus:border-[#d4a843]/50 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-1">Email *</label>
              <input
                name="email"
                type="email"
                required
                className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 focus:border-[#d4a843]/50 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-1">
                {lang === "en" ? "Project Type" : "ပရောဂျက်အမျိုးအစား"} *
              </label>
              <select
                name="type"
                required
                className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 focus:border-[#d4a843]/50 outline-none"
              >
                <option value="">{lang === "en" ? "Select..." : "ရွေးချယ်ပါ..."}</option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {lang === "en" ? t.en : t.my}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-1">
                {lang === "en" ? "Budget" : "ဘတ်ဂျက်"} *
              </label>
              <select
                name="budget"
                required
                className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 focus:border-[#d4a843]/50 outline-none"
              >
                <option value="">{lang === "en" ? "Select..." : "ရွေးချယ်ပါ..."}</option>
                {BUDGETS.map((b) => (
                  <option key={b.value} value={b.value}>
                    {lang === "en" ? b.en : b.my}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-1">
                {lang === "en" ? "Message" : "မက်ဆေ့"} *
              </label>
              <textarea
                name="message"
                required
                minLength={10}
                rows={5}
                className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 focus:border-[#d4a843]/50 outline-none resize-none"
              />
            </div>

            {errorMsg && <p className="text-red-400 text-sm">{errorMsg}</p>}

            <button type="submit" disabled={status === "loading"} className="btn-gold w-full">
              {status === "loading"
                ? lang === "en"
                  ? "Sending..."
                  : "ပို့နေသည်..."
                : lang === "en"
                  ? "Send Message"
                  : "မက်ဆေ့ပို့ရန်"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
