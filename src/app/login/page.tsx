"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useLang } from "@/contexts/language";

export default function LoginPage() {
  const { lang } = useLang();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setErrorMsg(error.message);
        setStatus("error");
        return;
      }
      router.push(email === adminEmail ? "/admin" : "/client/dashboard");
    } else {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setErrorMsg(error.message);
        setStatus("error");
        return;
      }
      router.push("/client/dashboard");
    }
  };

  return (
    <div className="py-16 px-4 animate-pageIn min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold gold-text">
            {mode === "login"
              ? lang === "en"
                ? "Client Login"
                : "ဖောက်သည် ဝင်ရောက်ရန်"
              : lang === "en"
                ? "Create Account"
                : "အကောင့်ဖွင့်ရန်"}
          </h1>
          <div className="gold-line w-16 mx-auto mt-4" />
        </div>

        <form onSubmit={handleSubmit} className="glass p-8 space-y-5">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 outline-none focus:border-[#d4a843]/50"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">
              {lang === "en" ? "Password" : "စကားဝှက်"}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full bg-[#030712] border border-[#d4a843]/20 rounded-lg px-4 py-3 text-slate-200 outline-none focus:border-[#d4a843]/50"
            />
          </div>

          {errorMsg && <p className="text-red-400 text-sm">{errorMsg}</p>}

          <button type="submit" disabled={status === "loading"} className="btn-gold w-full">
            {status === "loading"
              ? "..."
              : mode === "login"
                ? lang === "en"
                  ? "Sign In"
                  : "ဝင်ရောက်ရန်"
                : lang === "en"
                  ? "Sign Up"
                  : "စာရင်းသွင်းရန်"}
          </button>

          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="w-full text-sm text-[#d4a843] hover:underline"
          >
            {mode === "login"
              ? lang === "en"
                ? "Need an account? Sign up"
                : "အကောင့်မရှိဘူးလား? စာရင်းသွင်းပါ"
              : lang === "en"
                ? "Already have an account? Sign in"
                : "အကောင့်ရှိပြီးသားလား? ဝင်ရောက်ပါ"}
          </button>
        </form>
      </div>
    </div>
  );
}
