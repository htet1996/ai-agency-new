"use client";

import { useEffect } from "react";

export default function CalendlyEmbed() {
  const url = process.env.NEXT_PUBLIC_CALENDLY_URL;

  useEffect(() => {
    if (!url) return;
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, [url]);

  if (!url) {
    return (
      <div className="glass p-8 text-center">
        <p className="text-4xl mb-4">📅</p>
        <p className="text-slate-300">Calendly URL not configured.</p>
        <p className="text-slate-500 text-sm mt-2">Set NEXT_PUBLIC_CALENDLY_URL in .env.local</p>
      </div>
    );
  }

  const darkUrl = `${url}?background_color=05091a&text_color=e2e8f0&primary_color=d4a843`;

  return (
    <div
      className="calendly-inline-widget"
      data-url={darkUrl}
      style={{ minWidth: 320, height: 700, borderRadius: 20 }}
    />
  );
}
