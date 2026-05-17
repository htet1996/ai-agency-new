"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useLang } from "@/contexts/language";
import { cn } from "@/lib/utils";

type Tab = "payments" | "leads";

interface PaymentRow {
  id: string;
  client_name: string;
  client_email: string;
  service: string;
  amount: string;
  payment_method: string;
  status: string;
  created_at: string;
}

interface LeadRow {
  id: string;
  name: string;
  email: string;
  project_type: string;
  budget: string;
  message: string;
  status?: string;
  created_at: string;
}

export default function AdminPage() {
  const { lang } = useLang();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("payments");
  const [payments, setPayments] = useState<PaymentRow[]>([]);
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const expectedAdmin = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session || session.user.email !== expectedAdmin) {
        router.push("/login");
        return;
      }
      setAdminEmail(session.user.email ?? null);
      loadData();
    });
  }, [router]);

  const loadData = async () => {
    const [payRes, leadRes] = await Promise.all([
      supabase.from("payment_requests").select("*").order("created_at", { ascending: false }),
      supabase.from("leads").select("*").order("created_at", { ascending: false }),
    ]);
    setPayments((payRes.data as PaymentRow[]) ?? []);
    setLeads((leadRes.data as LeadRow[]) ?? []);
    setLoading(false);
  };

  const adminAction = async (action: string, id: string, status?: string) => {
    if (!adminEmail) return;
    await fetch("/api/admin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-email": adminEmail,
      },
      body: JSON.stringify({ action, id, status }),
    });
    loadData();
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400">
        {lang === "en" ? "Loading admin..." : "အက်မင် ဖွင့်နေသည်..."}
      </div>
    );
  }

  return (
    <div className="py-16 px-4 animate-pageIn">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold gold-text mb-2">
          {lang === "en" ? "Admin Dashboard" : "အက်မင် ဒက်ရှ်ဘုတ်"}
        </h1>
        <p className="text-slate-500 text-sm mb-8">{adminEmail}</p>

        <div className="flex gap-2 mb-8">
          {(["payments", "leads"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium capitalize",
                tab === t
                  ? "bg-[#d4a843] text-[#05091a]"
                  : "border border-[#d4a843]/30 text-[#d4a843]"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "payments" && (
          <div className="space-y-4">
            {payments.length === 0 ? (
              <p className="text-slate-400">{lang === "en" ? "No payments." : "ငွေပေးချေမှု မရှိပါ။"}</p>
            ) : (
              payments.map((p) => (
                <div key={p.id} className="glass p-5">
                  <div className="flex flex-wrap justify-between gap-2 mb-2">
                    <div>
                      <p className="font-semibold text-slate-200">
                        {p.client_name} · {p.service}
                      </p>
                      <p className="text-[#d4a843]">{p.amount}</p>
                      <p className="text-slate-500 text-xs">
                        {p.client_email} · {p.payment_method}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "badge capitalize",
                        p.status === "confirmed" && "border-green-500/50 text-green-400",
                        p.status === "rejected" && "border-red-500/50 text-red-400"
                      )}
                    >
                      {p.status}
                    </span>
                  </div>
                  {p.status === "pending" && (
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => adminAction("confirm-payment", p.id)}
                        className="btn-gold text-xs py-1.5 px-3"
                      >
                        ✓ Confirm
                      </button>
                      <button
                        onClick={() => adminAction("reject-payment", p.id)}
                        className="btn-outline text-xs py-1.5 px-3"
                      >
                        ✗ Reject
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {tab === "leads" && (
          <div className="space-y-4">
            {leads.length === 0 ? (
              <p className="text-slate-400">{lang === "en" ? "No leads." : "Lead မရှိပါ။"}</p>
            ) : (
              leads.map((l) => (
                <div key={l.id} className="glass p-5">
                  <p className="font-semibold text-slate-200">
                    {l.name} · {l.project_type}
                  </p>
                  <p className="text-slate-500 text-sm">{l.email}</p>
                  <p className="text-[#d4a843] text-sm">{l.budget}</p>
                  <p className="text-slate-400 text-sm mt-2 line-clamp-2">{l.message}</p>
                  <div className="flex gap-2 mt-3">
                    {(["contacted", "closed"] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => adminAction("update-lead", l.id, s)}
                        className="btn-outline text-xs py-1 px-3 capitalize"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
