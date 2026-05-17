"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLang } from "@/contexts/language";
import { supabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { t, lang, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
  const isAdmin = userEmail === adminEmail;
  const isLoggedIn = !!userEmail;

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUserEmail(data.session?.user?.email ?? null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUserEmail(session?.user?.email ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const links = [
    { href: "/services", label: t.nav.services },
    { href: "/portfolio", label: t.nav.portfolio },
    { href: "/pricing", label: t.nav.pricing },
    { href: "/book", label: t.nav.book },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#05091a]/80 backdrop-blur-md border-b border-[#d4a843]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold gold-text">AI Agency</Link>

          <div className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-slate-300 hover:text-[#d4a843] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button onClick={toggle} className="text-xs px-3 py-1 rounded-full border border-[#d4a843]/30 text-[#d4a843] hover:bg-[#d4a843]/10 transition-colors">
              {lang === "en" ? "🇲🇲 မြန်မာ" : "🇬🇧 EN"}
            </button>
            {isAdmin && (
              <Link href="/admin" className="text-sm text-[#d4a843]">⚙️ {t.nav.admin}</Link>
            )}
            {isLoggedIn && !isAdmin && (
              <Link href="/client/dashboard" className="text-sm text-slate-300 hover:text-[#d4a843]">{t.nav.dashboard}</Link>
            )}
            {!isLoggedIn && (
              <Link href="/login" className="text-sm text-slate-300 hover:text-[#d4a843]">{t.nav.login}</Link>
            )}
            <Link href="/contact" className="btn-gold text-sm py-2 px-4">{t.nav.cta}</Link>
          </div>

          <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            <span className={cn("block w-6 h-0.5 bg-[#d4a843] transition-all", open && "rotate-45 translate-y-2")} />
            <span className={cn("block w-6 h-0.5 bg-[#d4a843] transition-all", open && "opacity-0")} />
            <span className={cn("block w-6 h-0.5 bg-[#d4a843] transition-all", open && "-rotate-45 -translate-y-2")} />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-[#030712]/95 border-b border-[#d4a843]/20 px-4 py-4 space-y-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-slate-300 hover:text-[#d4a843] py-2">
              {l.label}
            </Link>
          ))}
          <button onClick={toggle} className="block text-[#d4a843] py-2">{lang === "en" ? "🇲🇲 မြန်မာ" : "🇬🇧 EN"}</button>
          {isAdmin && <Link href="/admin" onClick={() => setOpen(false)} className="block text-[#d4a843] py-2">⚙️ {t.nav.admin}</Link>}
          {isLoggedIn && !isAdmin && <Link href="/client/dashboard" onClick={() => setOpen(false)} className="block text-slate-300 py-2">{t.nav.dashboard}</Link>}
          {!isLoggedIn && <Link href="/login" onClick={() => setOpen(false)} className="block text-slate-300 py-2">{t.nav.login}</Link>}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn-gold block text-center mt-2">{t.nav.cta}</Link>
        </div>
      )}
    </nav>
  );
}
