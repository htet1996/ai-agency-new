"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { downloadInvoicePDF, InvoiceData } from "@/lib/invoice-pdf";
import { useLang } from "@/contexts/language";
import { cn } from "@/lib/utils";

interface PaymentRequest extends InvoiceData {
  payment_method?: string;
  transaction_id?: string;
  screenshot_url?: string;
}

export default function ClientDashboardPage() {
  const { lang } = useLang();
  const router = useRouter();
  const [payments, setPayments] = useState<PaymentRequest[]>([]);
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push("/login");
        return;
      }
      const userEmail = session.user.email!;
      setEmail(userEmail);
      fetchPayments(userEmail);

      const channel = supabase
        .channel("payment_requests")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "payment_requests",
            filter: `client_email=eq.${userEmail}`,
          },
          () => fetchPayments(userEmail)
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    });
  }, [router]);

  const fetchPayments = async (userEmail: string) => {
    const { data } = await supabase
      .from("payment_requests")
      .select("*")
      .eq("client_email", userEmail)
      .order("created_at", { ascending: false });
    setPayments((data as PaymentRequest[]) ?? []);
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const statusColor = (s: string) => {
    if (s === "confirmed") return "text-green-400";
    if (s === "rejected") return "text-red-400";
    return "text-orange-400";
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400">
        {lang === "en" ? "Loading dashboard..." : "ဒက်ရှ်ဘုတ် ဖွင့်နေသည်..."}
      </div>
    );
  }

  return (
    <div className="py-16 px-4 animate-pageIn">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold gold-text">
              {lang === "en" ? "Client Dashboard" : "ဖောက်သည် ဒက်ရှ်ဘုတ်"}
            </h1>
            <p className="text-slate-500 text-sm mt-1">{email}</p>
          </div>
          <button onClick={handleLogout} className="btn-outline text-sm py-2 px-4">
            {lang === "en" ? "Logout" : "ထွက်ရန်"}
          </button>
        </div>

        <div className="gold-line mb-8" />

        <h2 className="text-lg font-semibold text-[#d4a843] mb-4">
          {lang === "en" ? "Payment Requests" : "ငွေပေးချေမှု တောင်းဆိုချက်များ"}
        </h2>

        {payments.length === 0 ? (
          <div className="glass p-8 text-center text-slate-400">
            {lang === "en" ? "No payment requests yet." : "ငွေပေးချေမှု တောင်းဆိုချက် မရှိသေးပါ။"}
          </div>
        ) : (
          <div className="space-y-4">
            {payments.map((p) => (
              <div key={p.id} className="glass p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-200">{p.service}</p>
                  <p className="text-[#d4a843] font-bold">{p.amount}</p>
                  <p className={cn("text-sm capitalize mt-1", statusColor(p.status))}>
                    {p.status}
                  </p>
                  <p className="text-slate-500 text-xs mt-1">
                    {new Date(p.created_at).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => downloadInvoicePDF(p)}
                  className="btn-outline text-sm py-2 px-4 whitespace-nowrap"
                >
                  📄 {lang === "en" ? "Download PDF" : "PDF ဒေါင်းလုဒ်"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
