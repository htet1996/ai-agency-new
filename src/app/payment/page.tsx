"use client";

import { Suspense, useState, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { PAYMENT_METHODS } from "@/config/payments";
import { supabase } from "@/lib/supabase";
import { useLang } from "@/contexts/language";
import { cn } from "@/lib/utils";

function PaymentForm() {
  const { lang } = useLang();
  const searchParams = useSearchParams();
  const prefillService = searchParams.get("service") ?? "";
  const prefillAmount = searchParams.get("amount") ?? "";

  const [method, setMethod] = useState(PAYMENT_METHODS[0].id);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [screenshotUrl, setScreenshotUrl] = useState("");

  const selectedMethod = PAYMENT_METHODS.find((m) => m.id === method)!;

  const handleFileUpload = async (file: File) => {
    const ext = file.name.split(".").pop();
    const path = `screenshots/${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("payments").upload(path, file);
    if (error) throw error;
    const { data } = supabase.storage.from("payments").getPublicUrl(path);
    return data.publicUrl;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      let url = screenshotUrl;
      const file = data.get("screenshot") as File | null;
      if (file && file.size > 0) {
        url = await handleFileUpload(file);
        setScreenshotUrl(url);
      }

      const body = {
        client_name: data.get("client_name"),
        client_email: data.get("client_email"),
        service: data.get("service"),
        amount: data.get("amount"),
        payment_method: method,
        transaction_id: data.get("transaction_id"),
        notes: data.get("notes"),
        screenshot_url: url,
      };

      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error ?? "Payment submission failed");
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setErrorMsg(lang === "en" ? "Upload or submission failed." : "တင်ခြင်း သို့မဟုတ် တင်သွင်းမှု မအောင်မြင်ပါ။");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="glass p-8 text-center max-w-lg mx-auto">
        <p className="text-4xl mb-4">✅</p>
        <p className="text-[#d4a843] font-semibold">
          {lang === "en"
            ? "Payment submitted! We'll confirm within 24 hours."
            : "ငွေပေးချေမှု တင်သွင်းပြီးပါပြီ! ၂၄ နာရီအတွင်း အတည်ပြုပါမည်။"}
        </p>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div>
        <h2 className="text-lg font-semibold text-[#d4a843] mb-4">
          {lang === "en" ? "Select Payment Method" : "ငွေပေးချေမှုနည်းလမ်း ရွေးချယ်ပါ"}
        </h2>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {PAYMENT_METHODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMethod(m.id)}
              className={cn(
                "glass p-3 text-left text-sm transition-all",
                method === m.id && "border-[#d4a843]"
              )}
            >
              <span className="text-xl">{m.icon}</span>
              <p className="font-medium text-slate-200 mt-1">{m.name}</p>
            </button>
          ))}
        </div>
        <div className="glass p-5">
          <p className="text-[#d4a843] font-semibold mb-3">{selectedMethod.name}</p>
          {selectedMethod.accounts.map((acc) => (
            <div key={acc.label} className="mb-2">
              <p className="text-slate-500 text-xs">{acc.label}</p>
              <p className="text-slate-200 font-mono text-sm select-all">{acc.value}</p>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass p-6 space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1">
            {lang === "en" ? "Full Name" : "အမည်"} *
          </label>
          <input
            name="client_name"
            required
            className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 outline-none focus:border-[#d4a843]/50"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Email *</label>
          <input
            name="client_email"
            type="email"
            required
            className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 outline-none focus:border-[#d4a843]/50"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">
            {lang === "en" ? "Service / Package" : "ဝန်ဆောင်မှု"} *
          </label>
          <input
            name="service"
            required
            defaultValue={prefillService}
            className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 outline-none focus:border-[#d4a843]/50"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">
            {lang === "en" ? "Amount" : "ပမာဏ"} *
          </label>
          <input
            name="amount"
            required
            defaultValue={prefillAmount}
            className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 outline-none focus:border-[#d4a843]/50"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">
            {lang === "en" ? "Transaction ID" : "ငွေလွှဲ ID"}
          </label>
          <input
            name="transaction_id"
            className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 outline-none focus:border-[#d4a843]/50"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">
            {lang === "en" ? "Payment Screenshot" : "ငွေပေးချေမှု screenshot"}
          </label>
          <input
            name="screenshot"
            type="file"
            accept="image/*"
            className="w-full text-slate-400 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">
            {lang === "en" ? "Notes" : "မှတ်ချက်များ"}
          </label>
          <textarea
            name="notes"
            rows={3}
            className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 outline-none resize-none focus:border-[#d4a843]/50"
          />
        </div>
        {errorMsg && <p className="text-red-400 text-sm">{errorMsg}</p>}
        <button type="submit" disabled={status === "loading"} className="btn-gold w-full">
          {status === "loading"
            ? lang === "en"
              ? "Submitting..."
              : "တင်သွင်းနေသည်..."
            : lang === "en"
              ? "Submit Payment"
              : "ငွေပေးချေမှု တင်သွင်းရန်"}
        </button>
      </form>
    </div>
  );
}

export default function PaymentPage() {
  const { lang } = useLang();

  return (
    <div className="py-16 px-4 animate-pageIn">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="badge">{lang === "en" ? "Payment" : "ငွေပေးချေမှု"}</span>
          <h1 className="text-4xl font-bold gold-text mt-4">
            {lang === "en" ? "Submit Your Payment" : "ငွေပေးချေမှု တင်သွင်းရန်"}
          </h1>
          <div className="gold-line w-24 mx-auto mt-4" />
        </div>
        <Suspense
          fallback={
            <div className="glass p-8 text-center text-slate-400">
              {lang === "en" ? "Loading..." : "ဖွင့်နေသည်..."}
            </div>
          }
        >
          <PaymentForm />
        </Suspense>
      </div>
    </div>
  );
}
